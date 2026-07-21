import { Link } from 'react-router-dom';
import { useQuizzes } from '../hooks/useQuiz';
import QuizCard from '../components/quiz/QuizCard';
import { Plus } from 'lucide-react';
import useAuthStore from '../store/useAuthStore';

const QuizListPage = () => {
  const { data, isLoading, error } = useQuizzes();
  const { user } = useAuthStore();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">Loading quizzes...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center text-red-600">Failed to load quizzes</div>
      </div>
    );
  }

  const quizzes = data?.data || [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Quizzes</h1>
        {user && (
          <Link
            to="/quiz/create"
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
          >
            <Plus className="w-5 h-5" />
            Create Quiz
          </Link>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {quizzes.map((quiz) => (
          <QuizCard key={quiz._id} quiz={quiz} />
        ))}
      </div>

      {quizzes.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500">No quizzes available yet.</p>
        </div>
      )}
    </div>
  );
};

export default QuizListPage;