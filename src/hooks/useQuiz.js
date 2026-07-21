import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { quizApi } from '../api/quiz.api';
import toast from 'react-hot-toast';

export const useQuizzes = () => {
  return useQuery({
    queryKey: ['quizzes'],
    queryFn: quizApi.getAllQuizzes,
  });
};

export const useQuiz = (id) => {
  return useQuery({
    queryKey: ['quiz', id],
    queryFn: () => quizApi.getQuizById(id),
    enabled: !!id,
  });
};

export const useQuizQuestions = (quizId) => {
  return useQuery({
    queryKey: ['quiz-questions', quizId],
    queryFn: () => quizApi.getQuestionsByQuiz(quizId),
    enabled: !!quizId,
  });
};

export const useCreateQuiz = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: quizApi.createQuiz,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['quizzes'] });
      toast.success('Quiz created successfully');
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || 'Failed to create quiz');
    },
  });
};

export const useUpdateQuiz = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }) => quizApi.updateQuiz(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['quizzes'] });
      queryClient.invalidateQueries({ queryKey: ['quiz', variables.id] });
      toast.success('Quiz updated successfully');
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || 'Failed to update quiz');
    },
  });
};

export const useDeleteQuiz = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: quizApi.deleteQuiz,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['quizzes'] });
      toast.success('Quiz deleted successfully');
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || 'Failed to delete quiz');
    },
  });
};

export const useCreateQuestion = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: quizApi.createQuestion,
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['quiz-questions', variables.quizId] });
      toast.success('Question created successfully');
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || 'Failed to create question');
    },
  });
};

export const useUpdateQuestion = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }) => quizApi.updateQuestion(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['quiz-questions'] });
      toast.success('Question updated successfully');
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || 'Failed to update question');
    },
  });
};

export const useDeleteQuestion = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: quizApi.deleteQuestion,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['quiz-questions'] });
      toast.success('Question deleted successfully');
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || 'Failed to delete question');
    },
  });
};

export const useStartAttempt = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: quizApi.startAttempt,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['my-attempts'] });
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || 'Failed to start quiz');
    },
  });
};

export const useSaveAnswer = () => {
  return useMutation({
    mutationFn: ({ attemptId, data }) => quizApi.saveAnswer(attemptId, data),
    onError: (error) => {
      toast.error(error.response?.data?.message || 'Failed to save answer');
    },
  });
};

export const useSubmitAttempt = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ attemptId, data }) => quizApi.submitAttempt(attemptId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['my-attempts'] });
      queryClient.invalidateQueries({ queryKey: ['my-results'] });
      toast.success('Quiz submitted successfully');
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || 'Failed to submit quiz');
    },
  });
};

export const useMyAttempts = () => {
  return useQuery({
    queryKey: ['my-attempts'],
    queryFn: quizApi.getMyAttempts,
  });
};

export const useMyResults = () => {
  return useQuery({
    queryKey: ['my-results'],
    queryFn: quizApi.getMyResults,
  });
};

export const useResultByAttempt = (attemptId) => {
  return useQuery({
    queryKey: ['result', attemptId],
    queryFn: () => quizApi.getResultByAttempt(attemptId),
    enabled: !!attemptId,
  });
};