import React from 'react';
import { Brain, GraduationCap, Settings, CheckCircle, Clock, BarChart3 } from 'lucide-react';

interface LandingPageProps {
  onUserTypeSelect: (type: 'student' | 'teacher') => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onUserTypeSelect }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Brain className="h-8 w-8 text-blue-600" />
              <h1 className="text-xl font-bold text-gray-900">AI Quiz Evaluator</h1>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-5xl font-bold text-gray-900 mb-6">
              Smart Quiz Evaluation with
              <span className="text-blue-600"> AI Precision</span>
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Revolutionize education with our AI-powered quiz evaluation system. 
              Get instant, unbiased grading and detailed feedback for better learning outcomes.
            </p>
          </div>

          {/* User Type Selection */}
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto mt-16">
            <div className="group">
              <button
                onClick={() => onUserTypeSelect('student')}
                className="w-full p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border-2 border-transparent hover:border-blue-500 group-hover:scale-105"
              >
                <div className="text-center">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-200 transition-colors">
                    <GraduationCap className="h-8 w-8 text-blue-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">I'm a Student</h3>
                  <p className="text-gray-600 mb-6">
                    Take quizzes and receive instant AI-powered feedback on your answers
                  </p>
                  <div className="space-y-2">
                    <div className="flex items-center justify-center space-x-2 text-sm text-gray-500">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>Instant feedback</span>
                    </div>
                    <div className="flex items-center justify-center space-x-2 text-sm text-gray-500">
                      <Clock className="h-4 w-4 text-green-500" />
                      <span>Real-time scoring</span>
                    </div>
                  </div>
                </div>
              </button>
            </div>

            <div className="group">
              <button
                onClick={() => onUserTypeSelect('teacher')}
                className="w-full p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border-2 border-transparent hover:border-blue-500 group-hover:scale-105"
              >
                <div className="text-center">
                  <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-indigo-200 transition-colors">
                    <Settings className="h-8 w-8 text-indigo-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">I'm a Teacher</h3>
                  <p className="text-gray-600 mb-6">
                    Create quizzes, manage questions, and analyze student performance
                  </p>
                  <div className="space-y-2">
                    <div className="flex items-center justify-center space-x-2 text-sm text-gray-500">
                      <BarChart3 className="h-4 w-4 text-green-500" />
                      <span>Detailed analytics</span>
                    </div>
                    <div className="flex items-center justify-center space-x-2 text-sm text-gray-500">
                      <Brain className="h-4 w-4 text-green-500" />
                      <span>AI-powered grading</span>
                    </div>
                  </div>
                </div>
              </button>
            </div>
          </div>

          {/* Features */}
          <div className="grid md:grid-cols-3 gap-8 mt-20 max-w-6xl mx-auto">
            <div className="text-center p-6 bg-white/60 rounded-xl backdrop-blur-sm">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Brain className="h-6 w-6 text-green-600" />
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">AI-Powered Evaluation</h4>
              <p className="text-gray-600">Advanced NLP algorithms ensure accurate and fair grading</p>
            </div>

            <div className="text-center p-6 bg-white/60 rounded-xl backdrop-blur-sm">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="h-6 w-6 text-blue-600" />
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">Instant Feedback</h4>
              <p className="text-gray-600">Get immediate results and detailed explanations</p>
            </div>

            <div className="text-center p-6 bg-white/60 rounded-xl backdrop-blur-sm">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <BarChart3 className="h-6 w-6 text-purple-600" />
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">Smart Analytics</h4>
              <p className="text-gray-600">Track progress and identify learning patterns</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;