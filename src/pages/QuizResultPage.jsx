import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useResultByAttempt } from '../hooks/useQuiz';
import useQuizStore from '../store/useQuizStore';
import ResultCard from '../components/quiz/ResultCard';
import Loader from '../components/common/Loader';

const QuizResultPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { currentAttempt, clearAttempt } = useQuizStore();
  
  const { data, isLoading, error } = useResultByAttempt(currentAttempt?._id);

  useEffect(() => {
    if (!currentAttempt) {
      navigate('/quizzes');
    }
    return () => clearAttempt();
  }, [currentAttempt]);

  if (isLoading) {
    return <Loader fullScreen text="Loading results..." />;
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center text-red-600">
          Failed to load results. Please try again.
        </div>
      </div>
    );
  }

  const result = data?.data;

  if (!result) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">No results found</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-center text-gray-900 mb-8">
          Quiz Results
        </h1>
        <ResultCard result={result} />
      </div>
    </div>
  );
};

export default QuizResultPage;