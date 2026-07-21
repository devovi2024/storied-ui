import { create } from 'zustand';

const useQuizStore = create((set, get) => ({
  currentQuiz: null,
  currentAttempt: null,
  answers: [],
  currentQuestionIndex: 0,
  isSubmitting: false,

  setCurrentQuiz: (quiz) => set({ currentQuiz: quiz }),
  
  setCurrentAttempt: (attempt) => set({ currentAttempt: attempt }),
  
  addAnswer: (questionId, selectedAnswer) => {
    const { answers } = get();
    const existingIndex = answers.findIndex(a => a.questionId === questionId);
    
    if (existingIndex !== -1) {
      const newAnswers = [...answers];
      newAnswers[existingIndex] = { questionId, selectedAnswer };
      set({ answers: newAnswers });
    } else {
      set({ answers: [...answers, { questionId, selectedAnswer }] });
    }
  },
  
  getAnswerForQuestion: (questionId) => {
    const { answers } = get();
    const answer = answers.find(a => a.questionId === questionId);
    return answer?.selectedAnswer || null;
  },
  
  clearAttempt: () => set({ 
    currentAttempt: null, 
    answers: [], 
    currentQuestionIndex: 0,
    isSubmitting: false 
  }),
  
  setCurrentQuestionIndex: (index) => set({ currentQuestionIndex: index }),
  
  nextQuestion: () => {
    const { currentQuestionIndex } = get();
    set({ currentQuestionIndex: currentQuestionIndex + 1 });
  },
  
  previousQuestion: () => {
    const { currentQuestionIndex } = get();
    set({ currentQuestionIndex: Math.max(0, currentQuestionIndex - 1) });
  },
  
  setIsSubmitting: (loading) => set({ isSubmitting: loading }),
}));

export default useQuizStore;