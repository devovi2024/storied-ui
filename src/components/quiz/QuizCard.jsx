import { Link } from 'react-router-dom';

const QuizCard = ({ quiz }) => {
  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Easy': return 'bg-green-100 text-green-800';
      case 'Medium': return 'bg-yellow-100 text-yellow-800';
      case 'Hard': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-semibold text-gray-900">{quiz.title}</h3>
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(quiz.difficulty)}`}>
            {quiz.difficulty}
          </span>
        </div>
        
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">{quiz.description}</p>
        
        <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
          <span>Category: {quiz.category}</span>
          <span>{quiz.totalQuestions || 0} Questions</span>
          <span className={`px-2 py-1 rounded-full text-xs ${
            quiz.status === 'Published' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
          }`}>
            {quiz.status || 'Draft'}
          </span>
        </div>
        
        <Link
          to={`/quiz/${quiz._id}`}
          className="block w-full text-center bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition-colors"
        >
          Start Quiz
        </Link>
      </div>
    </div>
  );
};

export default QuizCard;