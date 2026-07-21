import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuiz, useQuizQuestions, useStartAttempt, useSaveAnswer, useSubmitAttempt } from '../hooks/useQuiz';
import useQuizStore from '../store/useQuizStore';
import QuestionCard from '../components/quiz/QuestionCard';
import useAuthStore from '../store/useAuthStore';

const QuizAttemptPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const { data: quizData } = useQuiz(id);
  const { data: questionsData, isLoading: questionsLoading } = useQuizQuestions(id);
  
  const {
    currentAttempt,
    answers,
    currentQuestionIndex,
    setCurrentQuiz,
    setCurrentAttempt,
    addAnswer,
    clearAttempt,
    nextQuestion,
    previousQuestion,
    setIsSubmitting,
    isSubmitting,
  } = useQuizStore();

  const startAttempt = useStartAttempt();
  const saveAnswer = useSaveAnswer();
  const submitAttempt = useSubmitAttempt();

  const [error, setError] = useState(null);

  const quiz = quizData?.data;
  const questions = questionsData?.data || [];

  useEffect(() => {
    if (quiz) {
      setCurrentQuiz(quiz);
    }
    return () => clearAttempt();
  }, [quiz]);

  useEffect(() => {
    if (user && quiz && !currentAttempt) {
      startAttempt.mutate(
        { userId: user._id, quizId: id },
        {
          onSuccess: (data) => {
            setCurrentAttempt(data.data);
          },
          onError: (err) => {
            setError(err.response?.data?.message || 'Failed to start quiz');
          },
        }
      );
    }
  }, [user, quiz]);

  const handleSelectAnswer = (selectedAnswer) => {
    const currentQuestion = questions[currentQuestionIndex];
    addAnswer(currentQuestion._id, selectedAnswer);
    
    if (currentAttempt) {
      saveAnswer.mutate({
        attemptId: currentAttempt._id,
        data: {
          questionId: currentQuestion._id,
          selectedAnswer,
        },
      });
    }
  };

  const handleNext = () => {
    if (currentQuestionIndex === questions.length - 1) {
      handleSubmit();
    } else {
      nextQuestion();
    }
  };

  const handleSubmit = async () => {
    if (!currentAttempt) return;
    
    setIsSubmitting(true);
    submitAttempt.mutate(
      {
        attemptId: currentAttempt._id,
        data: { userId: user?._id },
      },
      {
        onSuccess: (data) => {
          setIsSubmitting(false);
          navigate(`/quiz/${id}/result`);
        },
        onError: (err) => {
          setIsSubmitting(false);
          setError(err.response?.data?.message || 'Failed to submit quiz');
        },
      }
    );
  };

  if (questionsLoading || startAttempt.isPending) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">Loading quiz...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center text-red-600">{error}</div>
      </div>
    );
  }

  if (!quiz || !questions.length) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">Quiz not found</div>
      </div>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];
  const selectedAnswer = useQuizStore.getState().getAnswerForQuestion(currentQuestion?._id);

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">{quiz.title}</h1>
        <p className="text-gray-600">{quiz.description}</p>
        <div className="flex gap-4 mt-2 text-sm text-gray-500">
          <span>Difficulty: {quiz.difficulty}</span>
          <span>Category: {quiz.category}</span>
          <span>Questions: {questions.length}</span>
        </div>
      </div>

      {currentQuestion && (
        <QuestionCard
          question={currentQuestion}
          index={currentQuestionIndex}
          total={questions.length}
          selectedAnswer={selectedAnswer}
          onSelect={handleSelectAnswer}
          onNext={handleNext}
          onPrevious={previousQuestion}
          isLast={currentQuestionIndex === questions.length - 1}
        />
      )}

      <div className="mt-4 flex justify-between text-sm text-gray-500">
        <span>Progress: {currentQuestionIndex + 1} / {questions.length}</span>
        <span>{Math.round(((currentQuestionIndex + 1) / questions.length) * 100)}%</span>
      </div>
    </div>
  );
};

export default QuizAttemptPage;