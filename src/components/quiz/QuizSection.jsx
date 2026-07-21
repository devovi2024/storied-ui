// src/components/QuizSection.jsx
import { useState, useRef, useCallback, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  FiArrowRight,
  FiCheckCircle,
  FiXCircle,
  FiAward,
  FiZap,
  FiThumbsUp,
  FiAlertCircle,
} from 'react-icons/fi';

class QuizData {
  static questions = [
    {
      id: 1,
      question: "What is the meaning of life?",
      options: [
        { id: 'a', text: "42", correct: false },
        { id: 'b', text: "To seek truth and wisdom", correct: true },
        { id: 'c', text: "To accumulate wealth", correct: false },
        { id: 'd', text: "There is no meaning", correct: false },
      ],
    },
    {
      id: 2,
      question: "Which philosopher said 'I think, therefore I am'?",
      options: [
        { id: 'a', text: "Socrates", correct: false },
        { id: 'b', text: "Plato", correct: false },
        { id: 'c', text: "Descartes", correct: true },
        { id: 'd', text: "Nietzsche", correct: false },
      ],
    },
    {
      id: 3,
      question: "What is the ultimate goal of human existence?",
      options: [
        { id: 'a', text: "Happiness", correct: false },
        { id: 'b', text: "Knowledge", correct: false },
        { id: 'c', text: "Virtue", correct: false },
        { id: 'd', text: "All of the above", correct: true },
      ],
    },
    {
      id: 4,
      question: "Is the universe deterministic or probabilistic?",
      options: [
        { id: 'a', text: "Deterministic", correct: false },
        { id: 'b', text: "Probabilistic", correct: false },
        { id: 'c', text: "Both", correct: true },
        { id: 'd', text: "Neither", correct: false },
      ],
    },
  ];

  static getQuestions = () => QuizData.questions;
  static getTotalQuestions = () => QuizData.questions.length;
}

const QuizSection = () => {
  const sectionRef = useRef(null);
  const [state, setState] = useState({
    currentIndex: 0,
    selectedOption: null,
    answerStatus: null,
    score: 0,
    completed: false,
    showFeedback: false,
  });

  const questions = useMemo(() => QuizData.getQuestions(), []);
  const totalQuestions = useMemo(() => QuizData.getTotalQuestions(), []);
  const currentQuestion = questions[state.currentIndex];
  const progress = ((state.currentIndex + 1) / totalQuestions) * 100;

  const handleOptionClick = useCallback((optionId) => {
    if (state.showFeedback) return;

    const isCorrect = currentQuestion.options.find(opt => opt.id === optionId).correct;
    
    setState(prev => ({
      ...prev,
      selectedOption: optionId,
      answerStatus: isCorrect ? 'correct' : 'wrong',
      score: isCorrect ? prev.score + 1 : prev.score,
      showFeedback: true,
    }));
  }, [state.showFeedback, currentQuestion]);

  const handleNext = useCallback(() => {
    if (state.currentIndex < totalQuestions - 1) {
      setState(prev => ({
        ...prev,
        currentIndex: prev.currentIndex + 1,
        selectedOption: null,
        answerStatus: null,
        showFeedback: false,
      }));
    } else {
      setState(prev => ({ ...prev, completed: true }));
    }
  }, [state.currentIndex, totalQuestions]);

  const handleRestart = useCallback(() => {
    setState({
      currentIndex: 0,
      selectedOption: null,
      answerStatus: null,
      score: 0,
      completed: false,
      showFeedback: false,
    });
  }, []);

  const getOptionStyles = useCallback((option) => {
    const isSelected = state.selectedOption === option.id;
    const isCorrect = option.correct;
    let styles = 'bg-gray-50 hover:bg-gray-100 border-gray-200 text-gray-800';

    if (state.showFeedback && isSelected) {
      styles = isCorrect 
        ? 'bg-green-50 border-green-500 text-green-800'
        : 'bg-red-50 border-red-500 text-red-800';
    } else if (state.showFeedback && isCorrect && !isSelected) {
      styles = 'bg-green-50/50 border-green-300 text-green-700';
    }

    return styles;
  }, [state.selectedOption, state.showFeedback]);

  return (
    <section ref={sectionRef} className="relative py-12 sm:py-16 md:py-20 lg:py-24 overflow-hidden bg-white">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -left-40 size-125 bg-indigo-100/40 blur-3xl" />
        <div className="absolute -bottom-40 -right-40 size-125 bg-purple-100/30 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-100 sm:size-125 bg-cyan-100/20 blur-3xl" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-8 sm:mb-10 md:mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800 mb-3 sm:mb-4">
            Try <span className="text-indigo-600">Quiz</span>
          </h2>
          <p className="text-base sm:text-lg text-gray-00 max-w-2xl mx-auto px-4">
            Challenge mind with deep questions and discover new perspectives
          </p>
        </div>

        <div className="max-w-3xl mx-auto bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-6 md:p-8 shadow-xl border border-gray-100">
          {!state.completed ? (
            <>
              <div className="mb-5 sm:mb-6">
                <div className="flex justify-between text-xs sm:text-sm text-gray-600 mb-1">
                  <span>Question {state.currentIndex + 1} of {totalQuestions}</span>
                  <span>{Math.round(progress)}%</span>
                </div>
                <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-linear-to-r from-indigo-500 to-purple-500 rounded-full transition-all duration-500"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>

              <div className="mb-6 sm:mb-8">
                <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mb-2">
                  {currentQuestion.question}
                </h3>
                <div className="text-xs sm:text-sm text-gray-500">Choose the best answer</div>
              </div>

              <div className="space-y-2.5 sm:space-y-3">
                {currentQuestion.options.map((option) => (
                  <button
                    key={option.id}
                    onClick={() => handleOptionClick(option.id)}
                    disabled={state.showFeedback}
                    className={`w-full text-left flex items-center justify-between p-3 sm:p-4 rounded-xl sm:rounded-2xl border-2 transition-all duration-300 text-sm sm:text-base ${getOptionStyles(option)}`}
                  >
                    <span className="font-medium">{option.text}</span>
                    {state.showFeedback && state.selectedOption === option.id && (
                      <span className="shrink-0 ml-2">
                        {option.correct ? (
                          <FiCheckCircle className="text-green-500 size-4 sm:size-5" />
                        ) : (
                          <FiXCircle className="text-red-500 size-4 sm:size-5" />
                        )}
                      </span>
                    )}
                    {state.showFeedback && option.correct && state.selectedOption !== option.id && (
                      <span className="text-[10px] sm:text-xs text-green-600 font-semibold shrink-0 ml-2">
                        <FiCheckCircle className="inline size-3 sm:size-4 mr-1" />
                        Correct
                      </span>
                    )}
                  </button>
                ))}
              </div>

              {state.showFeedback && (
                <div className="mt-5 sm:mt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-0">
                  <div className={`text-xs sm:text-sm font-medium flex items-center gap-2 ${state.answerStatus === 'correct' ? 'text-green-600' : 'text-red-600'}`}>
                    {state.answerStatus === 'correct' ? (
                      <>
                        <FiThumbsUp className="size-4" />
                        Correct! Well done.
                      </>
                    ) : (
                      <>
                        <FiAlertCircle className="size-4" />
                        Not quite. The correct answer is highlighted.
                      </>
                    )}
                  </div>
                  <button
                    onClick={handleNext}
                    className="w-full sm:w-auto px-5 sm:px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-full font-medium transition-all flex items-center justify-center gap-2 shadow-md hover:shadow-lg text-sm sm:text-base"
                  >
                    {state.currentIndex === totalQuestions - 1 ? 'See Results' : 'Next'}
                    <FiArrowRight className="size-4" />
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-6 sm:py-8">
              <div className="mb-4 sm:mb-6">
                <div className="inline-flex p-3 sm:p-4 bg-linear-to-r from-indigo-100 to-purple-100 rounded-full">
                  <FiAward className="size-12 sm:size-16 text-indigo-600" />
                </div>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-2">Quiz Completed!</h3>
              <p className="text-sm sm:text-base text-gray-600 mb-4 sm:mb-6">
                You scored <span className="text-indigo-600 font-bold">{state.score}</span> out of {totalQuestions}
              </p>
              <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-3 sm:gap-4">
                <button
                  onClick={handleRestart}
                  className="w-full sm:w-auto px-6 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-full font-medium transition-all text-sm sm:text-base"
                >
                  Retry Quiz
                </button>
                <Link to="/quiz" className="w-full sm:w-auto">
                  <button className="w-full sm:w-auto px-6 py-2 bg-linear-to-r from-indigo-600 to-purple-600 hover:shadow-lg hover:shadow-indigo-500/30 text-white rounded-full font-medium transition-all flex items-center justify-center gap-2 text-sm sm:text-base">
                    Full Quiz
                    <FiArrowRight className="size-4" />
                  </button>
                </Link>
              </div>
            </div>
          )}
        </div>

        <div className="text-center mt-8 sm:mt-10 md:mt-12">
          <Link to="/quiz">
            <button className="group relative inline-flex items-center gap-2 sm:gap-3 px-6 sm:px-8 md:px-10 py-3 sm:py-4 bg-linear-to-r from-indigo-600 to-purple-600 text-white rounded-full font-semibold shadow-xl shadow-indigo-600/30 hover:shadow-indigo-600/50 transition-all duration-300 text-sm sm:text-base">
              <span>Take Full Quiz</span>
              <FiZap className="size-4 sm:size-5" />
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default QuizSection;