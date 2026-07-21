import { Link } from 'react-router-dom';
import { CheckCircle, XCircle, Award, Clock } from 'lucide-react';

const ResultCard = ({ result }) => {
  const isPassed = result.status === 'Pass';

  return (
    <div className="bg-white rounded-lg shadow-lg p-8 max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <div className={`inline-flex items-center justify-center w-20 h-20 rounded-full ${
          isPassed ? 'bg-green-100' : 'bg-red-100'
        } mb-4`}>
          {isPassed ? (
            <Award className="w-10 h-10 text-green-600" />
          ) : (
            <XCircle className="w-10 h-10 text-red-600" />
          )}
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          {isPassed ? 'Congratulations!' : 'Better Luck Next Time!'}
        </h2>
        <p className="text-gray-600">
          You {isPassed ? 'passed' : 'failed'} the quiz
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-8">
        <div className="bg-gray-50 p-4 rounded-lg text-center">
          <p className="text-sm text-gray-600">Score</p>
          <p className="text-2xl font-bold text-blue-600">
            {result.score} / {result.totalMarks}
          </p>
        </div>
        <div className="bg-gray-50 p-4 rounded-lg text-center">
          <p className="text-sm text-gray-600">Percentage</p>
          <p className="text-2xl font-bold text-blue-600">
            {result.percentage?.toFixed(1)}%
          </p>
        </div>
        <div className="bg-gray-50 p-4 rounded-lg text-center">
          <p className="text-sm text-gray-600">Correct</p>
          <p className="text-2xl font-bold text-green-600">
            {result.correctAnswers}
          </p>
        </div>
        <div className="bg-gray-50 p-4 rounded-lg text-center">
          <p className="text-sm text-gray-600">Wrong</p>
          <p className="text-2xl font-bold text-red-600">
            {result.wrongAnswers}
          </p>
        </div>
      </div>

      <div className="flex gap-4">
        <Link
          to="/quizzes"
          className="flex-1 text-center bg-blue-600 text-white py-3 rounded-md hover:bg-blue-700 transition-colors"
        >
          Browse More Quizzes
        </Link>
        <Link
          to="/dashboard"
          className="flex-1 text-center bg-gray-100 text-gray-700 py-3 rounded-md hover:bg-gray-200 transition-colors"
        >
          Go to Dashboard
        </Link>
      </div>
    </div>
  );
};

export default ResultCard;