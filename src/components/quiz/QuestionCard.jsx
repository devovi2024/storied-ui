
const QuestionCard = ({ question, index, total, selectedAnswer, onSelect, onNext, onPrevious, isLast }) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="mb-4">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm text-gray-500">Question {index + 1} of {total}</span>
          <span className="text-sm font-medium text-blue-600">{question.marks || 1} marks</span>
        </div>
        <h3 className="text-lg font-semibold text-gray-900">{question.question}</h3>
      </div>

      <div className="space-y-3 mb-6">
        {question.options.map((option, idx) => (
          <label
            key={idx}
            className={`flex items-center p-3 border rounded-lg cursor-pointer transition-colors ${
              selectedAnswer === option
                ? 'border-blue-500 bg-blue-50'
                : 'border-gray-200 hover:bg-gray-50'
            }`}
          >
            <input
              type="radio"
              name="question"
              value={option}
              checked={selectedAnswer === option}
              onChange={() => onSelect(option)}
              className="w-4 h-4 text-blue-600 mr-3"
            />
            <span className="text-gray-700">{option}</span>
          </label>
        ))}
      </div>

      {question.explanation && (
        <div className="mb-4 p-3 bg-gray-50 rounded-lg">
          <p className="text-sm text-gray-600">{question.explanation}</p>
        </div>
      )}

      <div className="flex justify-between">
        <button
          onClick={onPrevious}
          disabled={index === 0}
          className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Previous
        </button>
        <button
          onClick={onNext}
          className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700"
        >
          {isLast ? 'Submit' : 'Next'}
        </button>
      </div>
    </div>
  );
};

export default QuestionCard;