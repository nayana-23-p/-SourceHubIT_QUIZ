import React, { useState } from 'react';
import { Brain, GraduationCap, Settings, BarChart3 } from 'lucide-react';
import LandingPage from './components/LandingPage';
import StudentDashboard from './components/StudentDashboard';
import TeacherDashboard from './components/TeacherDashboard';
import QuizTaking from './components/QuizTaking';

export type UserType = 'student' | 'teacher' | null;

function App() {
  const [userType, setUserType] = useState<UserType>(null);
  const [currentView, setCurrentView] = useState<string>('dashboard');
  const [selectedQuiz, setSelectedQuiz] = useState<any>(null);

  const resetToLanding = () => {
    setUserType(null);
    setCurrentView('dashboard');
    setSelectedQuiz(null);
  };

  if (!userType) {
    return <LandingPage onUserTypeSelect={setUserType} />;
  }

  if (currentView === 'taking-quiz' && selectedQuiz) {
    return (
      <QuizTaking 
        quiz={selectedQuiz} 
        onComplete={() => {
          setCurrentView('dashboard');
          setSelectedQuiz(null);
        }}
        onBack={() => {
          setCurrentView('dashboard');
          setSelectedQuiz(null);
        }}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Brain className="h-8 w-8 text-blue-600" />
                <h1 className="text-xl font-bold text-gray-900">AI Quiz Evaluator</h1>
              </div>
              <div className="hidden md:flex items-center space-x-2 text-sm text-gray-500">
                <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-md capitalize">
                  {userType} Mode
                </span>
              </div>
            </div>
            <button
              onClick={resetToLanding}
              className="text-gray-500 hover:text-gray-700 transition-colors"
            >
              Switch User
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {userType === 'student' ? (
          <StudentDashboard 
            onStartQuiz={(quiz) => {
              setSelectedQuiz(quiz);
              setCurrentView('taking-quiz');
            }}
          />
        ) : (
          <TeacherDashboard />
        )}
      </main>
    </div>
  );
}

export default App;