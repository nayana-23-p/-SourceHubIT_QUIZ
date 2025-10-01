import React, { useState, useEffect } from 'react';
import { Clock, ChevronLeft, ChevronRight, Flag, AlertCircle, CheckCircle } from 'lucide-react';
import AIEvaluator from '../utils/aiEvaluator';

interface Question {
  id: string;
  type: 'multiple-choice' | 'short-answer' | 'essay';
  question: string;
  options?: string[];
  correctAnswer: string;
  points: number;
}

interface Quiz {
  id: string;
  title: string;
  subject: string;
  questions: number;
  duration: number;
  difficulty: string;
}

interface QuizTakingProps {
  quiz: Quiz;
  onComplete: () => void;
  onBack: () => void;
}

const QuizTaking: React.FC<QuizTakingProps> = ({ quiz, onComplete, onBack }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<{ [key: string]: string }>({});
  const [timeRemaining, setTimeRemaining] = useState(quiz.duration * 60);
  const [showResults, setShowResults] = useState(false);
  const [evaluation, setEvaluation] = useState<any>(null);
  const [isEvaluating, setIsEvaluating] = useState(false);

  // Sample questions based on quiz
  const questions: Question[] = [
    {
      id: '1',
      type: 'multiple-choice',
      question: 'What is the primary goal of machine learning?',
      options: [
        'To replace human intelligence',
        'To enable computers to learn and improve from experience',
        'To create robots',
        'To process large amounts of data'
      ],
      correctAnswer: 'To enable computers to learn and improve from experience',
      points: 2
    },
    {
      id: '2',
      type: 'short-answer',
      question: 'Explain the difference between supervised and unsupervised learning.',
      correctAnswer: 'Supervised learning uses labeled data to train models, while unsupervised learning finds patterns in unlabeled data without predefined outcomes.',
      points: 3
    },
    {
      id: '3',
      type: 'essay',
      question: 'Discuss the ethical implications of AI in decision-making systems. Provide examples and potential solutions.',
      correctAnswer: 'AI ethics in decision-making involves bias, transparency, accountability, and fairness. Examples include hiring algorithms, loan approvals, and criminal justice systems. Solutions include diverse training data, algorithmic auditing, human oversight, and regulatory frameworks.',
      points: 5
    },
    {
      id: '4',
      type: 'multiple-choice',
      question: 'Which algorithm is commonly used for classification problems?',
      options: [
        'K-means clustering',
        'Decision trees',
        'Principal Component Analysis',
        'DBSCAN'
      ],
      correctAnswer: 'Decision trees',
      points: 2
    },
    {
      id: '5',
      type: 'short-answer',
      question: 'What is overfitting in machine learning and how can it be prevented?',
      correctAnswer: 'Overfitting occurs when a model learns the training data too well, including noise and outliers, leading to poor performance on new data. It can be prevented through cross-validation, regularization, pruning, and using more training data.',
      points: 3
    }
  ];

  const currentQuestion = questions[currentQuestionIndex];

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          handleSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleAnswerChange = (value: string) => {
    setAnswers({
      ...answers,
      [currentQuestion.id]: value
    });
  };

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const handleSubmit = async () => {
    setIsEvaluating(true);
    
    // Simulate AI evaluation
    const evaluationResult = await AIEvaluator.evaluateQuiz(questions, answers);
    setEvaluation(evaluationResult);
    setIsEvaluating(false);
    setShowResults(true);
  };

  if (isEvaluating) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="bg-white rounded-xl p-8 shadow-lg max-w-md w-full mx-4 text-center">
          <div className="animate-spin w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full mx-auto mb-4"></div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">Evaluating Your Answers</h3>
          <p className="text-gray-600">Our AI is analyzing your responses and providing detailed feedback...</p>
        </div>
      </div>
    );
  }

  if (showResults) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            {/* Results Header */}
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-8">
              <div className="text-center">
                <div className="w-20 h-20 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="h-10 w-10" />
                </div>
                <h2 className="text-3xl font-bold mb-2">Quiz Completed!</h2>
                <p className="text-blue-100">Here are your results with AI-powered feedback</p>
              </div>
            </div>

            {/* Score Summary */}
            <div className="p-8 border-b border-gray-200">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                <div>
                  <div className="text-3xl font-bold text-gray-900">{evaluation?.score}%</div>
                  <div className="text-gray-600">Overall Score</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-gray-900">{evaluation?.correctAnswers}/{questions.length}</div>
                  <div className="text-gray-600">Correct Answers</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-gray-900">{evaluation?.totalPoints}/{questions.reduce((sum, q) => sum + q.points, 0)}</div>
                  <div className="text-gray-600">Points Earned</div>
                </div>
              </div>
            </div>

            {/* Detailed Results */}
            <div className="p-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-6">Detailed Feedback</h3>
              <div className="space-y-6">
                {questions.map((question, index) => {
                  const result = evaluation?.results[question.id];
                  const isCorrect = result?.isCorrect;
                  const confidence = result?.confidence || 0;
                  
                  return (
                    <div key={question.id} className="border border-gray-200 rounded-lg p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <h4 className="font-medium text-gray-900 mb-2">
                            Question {index + 1}: {question.question}
                          </h4>
                        </div>
                        <div className="flex items-center space-x-2">
                          {isCorrect ? (
                            <CheckCircle className="h-5 w-5 text-green-600" />
                          ) : (
                            <AlertCircle className="h-5 w-5 text-red-600" />
                          )}
                          <span className={`text-sm font-medium ${isCorrect ? 'text-green-600' : 'text-red-600'}`}>
                            {result?.pointsEarned || 0}/{question.points} pts
                          </span>
                        </div>
                      </div>

                      <div className="space-y-3">
                        <div>
                          <span className="text-sm font-medium text-gray-700">Your Answer:</span>
                          <div className="mt-1 p-3 bg-gray-50 rounded border">
                            {answers[question.id] || 'No answer provided'}
                          </div>
                        </div>

                        {!isCorrect && (
                          <div>
                            <span className="text-sm font-medium text-gray-700">Expected Answer:</span>
                            <div className="mt-1 p-3 bg-green-50 rounded border border-green-200">
                              {question.correctAnswer}
                            </div>
                          </div>
                        )}

                        <div>
                          <span className="text-sm font-medium text-gray-700">AI Feedback:</span>
                          <div className="mt-1 p-3 bg-blue-50 rounded border border-blue-200">
                            {result?.feedback}
                          </div>
                          <div className="mt-2 flex items-center space-x-2">
                            <span className="text-xs text-gray-500">Confidence Level:</span>
                            <div className="flex-1 bg-gray-200 rounded-full h-2 max-w-24">
                              <div 
                                className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                                style={{ width: `${confidence}%` }}
                              ></div>
                            </div>
                            <span className="text-xs text-gray-500">{confidence}%</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="p-8 border-t border-gray-200 text-center">
              <button
                onClick={onComplete}
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg transition-colors font-medium"
              >
                Return to Dashboard
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <button
                onClick={onBack}
                className="flex items-center text-gray-600 hover:text-gray-900 transition-colors"
              >
                <ChevronLeft className="h-5 w-5 mr-1" />
                Back
              </button>
              <div>
                <h1 className="text-lg font-semibold text-gray-900">{quiz.title}</h1>
                <p className="text-sm text-gray-600">{quiz.subject}</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 text-orange-600 bg-orange-100 px-3 py-2 rounded-lg">
                <Clock className="h-4 w-4" />
                <span className="font-medium">{formatTime(timeRemaining)}</span>
              </div>
              <span className="text-sm text-gray-500">
                {currentQuestionIndex + 1} of {questions.length}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          {/* Progress Bar */}
          <div className="bg-gray-200 h-2">
            <div
              className="bg-blue-600 h-2 transition-all duration-300"
              style={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}
            ></div>
          </div>

          {/* Question */}
          <div className="p-8">
            <div className="mb-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-medium text-blue-600 bg-blue-100 px-3 py-1 rounded-full">
                  Question {currentQuestionIndex + 1}
                </span>
                <span className="text-sm text-gray-500">{currentQuestion.points} points</span>
              </div>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                {currentQuestion.question}
              </h2>
            </div>

            {/* Answer Input */}
            <div className="space-y-4">
              {currentQuestion.type === 'multiple-choice' && currentQuestion.options && (
                <div className="space-y-3">
                  {currentQuestion.options.map((option, index) => (
                    <label key={index} className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
                      <input
                        type="radio"
                        name={currentQuestion.id}
                        value={option}
                        checked={answers[currentQuestion.id] === option}
                        onChange={(e) => handleAnswerChange(e.target.value)}
                        className="text-blue-600 focus:ring-blue-500 mr-4"
                      />
                      <span className="text-gray-900">{option}</span>
                    </label>
                  ))}
                </div>
              )}

              {currentQuestion.type === 'short-answer' && (
                <textarea
                  value={answers[currentQuestion.id] || ''}
                  onChange={(e) => handleAnswerChange(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
                  rows={4}
                  placeholder="Type your answer here..."
                />
              )}

              {currentQuestion.type === 'essay' && (
                <textarea
                  value={answers[currentQuestion.id] || ''}
                  onChange={(e) => handleAnswerChange(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
                  rows={8}
                  placeholder="Write your detailed answer here..."
                />
              )}
            </div>
          </div>

          {/* Navigation */}
          <div className="flex justify-between items-center p-8 border-t border-gray-200">
            <button
              onClick={handlePrevious}
              disabled={currentQuestionIndex === 0}
              className="flex items-center space-x-2 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="h-4 w-4" />
              <span>Previous</span>
            </button>

            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-500">
                Progress: {currentQuestionIndex + 1}/{questions.length}
              </span>
            </div>

            {currentQuestionIndex < questions.length - 1 ? (
              <button
                onClick={handleNext}
                className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition-colors"
              >
                <span>Next</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                className="flex items-center space-x-2 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg transition-colors"
              >
                <Flag className="h-4 w-4" />
                <span>Submit Quiz</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuizTaking;