import React, { useState } from 'react';
import { Play, Clock, Award, TrendingUp, BookOpen, CheckCircle } from 'lucide-react';

interface Quiz {
  id: string;
  title: string;
  subject: string;
  questions: number;
  duration: number;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  completed?: boolean;
  score?: number;
}

interface StudentDashboardProps {
  onStartQuiz: (quiz: Quiz) => void;
}

const StudentDashboard: React.FC<StudentDashboardProps> = ({ onStartQuiz }) => {
  const [activeTab, setActiveTab] = useState<'available' | 'completed'>('available');

  const availableQuizzes: Quiz[] = [
    {
      id: '1',
      title: 'Introduction to Machine Learning',
      subject: 'Computer Science',
      questions: 15,
      duration: 30,
      difficulty: 'Medium'
    },
    {
      id: '2',
      title: 'World War II History',
      subject: 'History',
      questions: 20,
      duration: 45,
      difficulty: 'Hard'
    },
    {
      id: '3',
      title: 'Basic Calculus Concepts',
      subject: 'Mathematics',
      questions: 12,
      duration: 25,
      difficulty: 'Easy'
    },
    {
      id: '4',
      title: 'Environmental Science Basics',
      subject: 'Science',
      questions: 18,
      duration: 35,
      difficulty: 'Medium'
    }
  ];

  const completedQuizzes: Quiz[] = [
    {
      id: '5',
      title: 'Python Programming Fundamentals',
      subject: 'Computer Science',
      questions: 25,
      duration: 50,
      difficulty: 'Medium',
      completed: true,
      score: 85
    },
    {
      id: '6',
      title: 'Ancient Civilizations',
      subject: 'History',
      questions: 15,
      duration: 30,
      difficulty: 'Easy',
      completed: true,
      score: 92
    }
  ];

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'text-green-600 bg-green-100';
      case 'Medium': return 'text-yellow-600 bg-yellow-100';
      case 'Hard': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600 bg-green-100';
    if (score >= 70) return 'text-yellow-600 bg-yellow-100';
    return 'text-red-600 bg-red-100';
  };

  return (
    <div className="space-y-8">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Quizzes Completed</p>
              <p className="text-3xl font-bold text-gray-900">12</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <CheckCircle className="h-6 w-6 text-blue-600" />
            </div>
          </div>
          <div className="mt-4">
            <div className="flex items-center text-green-600">
              <TrendingUp className="h-4 w-4 mr-1" />
              <span className="text-sm font-medium">+2 this week</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Average Score</p>
              <p className="text-3xl font-bold text-gray-900">87%</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <Award className="h-6 w-6 text-green-600" />
            </div>
          </div>
          <div className="mt-4">
            <div className="flex items-center text-green-600">
              <TrendingUp className="h-4 w-4 mr-1" />
              <span className="text-sm font-medium">+5% improvement</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Study Streak</p>
              <p className="text-3xl font-bold text-gray-900">7 days</p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <BookOpen className="h-6 w-6 text-purple-600" />
            </div>
          </div>
          <div className="mt-4">
            <div className="flex items-center text-purple-600">
              <span className="text-sm font-medium">Keep it up! 🔥</span>
            </div>
          </div>
        </div>
      </div>

      {/* Quiz Tabs */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6">
            <button
              onClick={() => setActiveTab('available')}
              className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'available'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Available Quizzes ({availableQuizzes.length})
            </button>
            <button
              onClick={() => setActiveTab('completed')}
              className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'completed'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Completed ({completedQuizzes.length})
            </button>
          </nav>
        </div>

        <div className="p-6">
          {activeTab === 'available' && (
            <div className="grid gap-4">
              {availableQuizzes.map((quiz) => (
                <div key={quiz.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">{quiz.title}</h3>
                      <div className="flex items-center space-x-4 text-sm text-gray-600 mb-4">
                        <span className="flex items-center">
                          <BookOpen className="h-4 w-4 mr-1" />
                          {quiz.subject}
                        </span>
                        <span className="flex items-center">
                          <Clock className="h-4 w-4 mr-1" />
                          {quiz.duration} min
                        </span>
                        <span>{quiz.questions} questions</span>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(quiz.difficulty)}`}>
                          {quiz.difficulty}
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={() => onStartQuiz(quiz)}
                      className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition-colors font-medium"
                    >
                      <Play className="h-4 w-4" />
                      <span>Start Quiz</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'completed' && (
            <div className="grid gap-4">
              {completedQuizzes.map((quiz) => (
                <div key={quiz.id} className="border border-gray-200 rounded-lg p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">{quiz.title}</h3>
                      <div className="flex items-center space-x-4 text-sm text-gray-600 mb-4">
                        <span className="flex items-center">
                          <BookOpen className="h-4 w-4 mr-1" />
                          {quiz.subject}
                        </span>
                        <span className="flex items-center">
                          <Clock className="h-4 w-4 mr-1" />
                          {quiz.duration} min
                        </span>
                        <span>{quiz.questions} questions</span>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(quiz.difficulty)}`}>
                          {quiz.difficulty}
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className={`text-2xl font-bold mb-1 ${getScoreColor(quiz.score!)}`}>
                        {quiz.score}%
                      </div>
                      <div className="text-sm text-gray-500">Final Score</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;