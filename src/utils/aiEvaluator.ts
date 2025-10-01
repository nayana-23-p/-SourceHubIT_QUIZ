interface Question {
  id: string;
  type: 'multiple-choice' | 'short-answer' | 'essay';
  question: string;
  options?: string[];
  correctAnswer: string;
  points: number;
}

interface EvaluationResult {
  questionId: string;
  isCorrect: boolean;
  pointsEarned: number;
  confidence: number;
  feedback: string;
}

interface QuizEvaluation {
  score: number;
  totalPoints: number;
  correctAnswers: number;
  results: { [key: string]: EvaluationResult };
}

class AIEvaluator {
  private static calculateSimilarity(str1: string, str2: string): number {
    // Simple similarity calculation using word overlap
    const words1 = str1.toLowerCase().split(/\s+/).filter(word => word.length > 2);
    const words2 = str2.toLowerCase().split(/\s+/).filter(word => word.length > 2);
    
    const intersection = words1.filter(word => words2.includes(word));
    const union = [...new Set([...words1, ...words2])];
    
    return union.length > 0 ? (intersection.length / union.length) * 100 : 0;
  }

  private static evaluateMultipleChoice(question: Question, userAnswer: string): EvaluationResult {
    const isCorrect = userAnswer === question.correctAnswer;
    
    return {
      questionId: question.id,
      isCorrect,
      pointsEarned: isCorrect ? question.points : 0,
      confidence: 100, // Multiple choice has definitive answers
      feedback: isCorrect 
        ? "Correct! Well done."
        : `Incorrect. The correct answer is: "${question.correctAnswer}"`
    };
  }

  private static evaluateShortAnswer(question: Question, userAnswer: string): EvaluationResult {
    if (!userAnswer.trim()) {
      return {
        questionId: question.id,
        isCorrect: false,
        pointsEarned: 0,
        confidence: 100,
        feedback: "No answer provided."
      };
    }

    const similarity = this.calculateSimilarity(userAnswer, question.correctAnswer);
    const confidence = Math.min(95, Math.max(60, similarity + Math.random() * 15));
    
    let pointsEarned = 0;
    let feedback = "";
    let isCorrect = false;

    if (similarity >= 70) {
      isCorrect = true;
      pointsEarned = question.points;
      feedback = "Excellent answer! Your response demonstrates a good understanding of the concept.";
    } else if (similarity >= 40) {
      pointsEarned = Math.ceil(question.points * 0.7);
      feedback = "Good attempt, but your answer could be more complete. Consider including more specific details about the key concepts.";
    } else {
      pointsEarned = Math.ceil(question.points * 0.3);
      feedback = "Your answer touches on some relevant points but misses key concepts. Review the material and focus on the core principles.";
    }

    return {
      questionId: question.id,
      isCorrect,
      pointsEarned,
      confidence: Math.round(confidence),
      feedback
    };
  }

  private static evaluateEssay(question: Question, userAnswer: string): EvaluationResult {
    if (!userAnswer.trim()) {
      return {
        questionId: question.id,
        isCorrect: false,
        pointsEarned: 0,
        confidence: 100,
        feedback: "No answer provided."
      };
    }

    const wordCount = userAnswer.trim().split(/\s+/).length;
    const expectedKeywords = question.correctAnswer.toLowerCase().split(/\s+/)
      .filter(word => word.length > 4);
    
    const userWords = userAnswer.toLowerCase().split(/\s+/);
    const keywordMatches = expectedKeywords.filter(keyword => 
      userWords.some(word => word.includes(keyword) || keyword.includes(word))
    ).length;
    
    const keywordScore = expectedKeywords.length > 0 ? (keywordMatches / expectedKeywords.length) * 100 : 50;
    const lengthScore = Math.min(100, (wordCount / 50) * 50); // Expect at least 50 words for full length score
    const overallScore = (keywordScore * 0.7) + (lengthScore * 0.3);
    
    const confidence = Math.min(90, Math.max(65, overallScore + Math.random() * 10));
    
    let pointsEarned = 0;
    let feedback = "";
    let isCorrect = false;

    if (overallScore >= 75) {
      isCorrect = true;
      pointsEarned = question.points;
      feedback = "Outstanding essay! Your response demonstrates comprehensive understanding with well-structured arguments and relevant examples.";
    } else if (overallScore >= 60) {
      pointsEarned = Math.ceil(question.points * 0.8);
      feedback = "Good essay with solid understanding. Consider expanding on key points and providing more specific examples to strengthen your argument.";
    } else if (overallScore >= 40) {
      pointsEarned = Math.ceil(question.points * 0.6);
      feedback = "Your essay shows basic understanding but needs more depth. Focus on developing your main points with better explanations and examples.";
    } else {
      pointsEarned = Math.ceil(question.points * 0.3);
      feedback = "Your essay needs significant improvement. Make sure to address all aspects of the question and provide more detailed explanations with supporting evidence.";
    }

    return {
      questionId: question.id,
      isCorrect,
      pointsEarned,
      confidence: Math.round(confidence),
      feedback
    };
  }

  static async evaluateQuiz(questions: Question[], answers: { [key: string]: string }): Promise<QuizEvaluation> {
    // Simulate AI processing delay
    await new Promise(resolve => setTimeout(resolve, 3000));

    const results: { [key: string]: EvaluationResult } = {};
    let totalPointsEarned = 0;
    let correctAnswers = 0;
    const totalPossiblePoints = questions.reduce((sum, q) => sum + q.points, 0);

    for (const question of questions) {
      const userAnswer = answers[question.id] || '';
      let result: EvaluationResult;

      switch (question.type) {
        case 'multiple-choice':
          result = this.evaluateMultipleChoice(question, userAnswer);
          break;
        case 'short-answer':
          result = this.evaluateShortAnswer(question, userAnswer);
          break;
        case 'essay':
          result = this.evaluateEssay(question, userAnswer);
          break;
        default:
          result = {
            questionId: question.id,
            isCorrect: false,
            pointsEarned: 0,
            confidence: 0,
            feedback: "Unknown question type"
          };
      }

      results[question.id] = result;
      totalPointsEarned += result.pointsEarned;
      if (result.isCorrect) correctAnswers++;
    }

    const score = Math.round((totalPointsEarned / totalPossiblePoints) * 100);

    return {
      score,
      totalPoints: totalPointsEarned,
      correctAnswers,
      results
    };
  }
}

export default AIEvaluator;