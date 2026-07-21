import axiosInstance from './axios.config';

export const quizApi = {
  createQuiz: async (data) => {
    const response = await axiosInstance.post('/v1/quizzes', data);
    return response.data;
  },

  getAllQuizzes: async () => {
    const response = await axiosInstance.get('/v1/quizzes');
    return response.data;
  },

  getQuizById: async (id) => {
    const response = await axiosInstance.get(`/v1/quizzes/${id}`);
    return response.data;
  },

  updateQuiz: async (id, data) => {
    const response = await axiosInstance.patch(`/v1/quizzes/${id}`, data);
    return response.data;
  },

  deleteQuiz: async (id) => {
    const response = await axiosInstance.delete(`/v1/quizzes/${id}`);
    return response.data;
  },

  getQuestionsByQuiz: async (quizId) => {
    const response = await axiosInstance.get(`/v1/questions/quiz/${quizId}`);
    return response.data;
  },

  createQuestion: async (data) => {
    const response = await axiosInstance.post('/v1/questions', data);
    return response.data;
  },

  updateQuestion: async (id, data) => {
    const response = await axiosInstance.patch(`/v1/questions/${id}`, data);
    return response.data;
  },

  deleteQuestion: async (id) => {
    const response = await axiosInstance.delete(`/v1/questions/${id}`);
    return response.data;
  },

  startAttempt: async (data) => {
    const response = await axiosInstance.post('/v1/attempts/start', data);
    return response.data;
  },

  saveAnswer: async (attemptId, data) => {
    const response = await axiosInstance.put(`/v1/attempts/save-answer/${attemptId}`, data);
    return response.data;
  },

  submitAttempt: async (attemptId, data) => {
    const response = await axiosInstance.put(`/v1/attempts/submit/${attemptId}`, data);
    return response.data;
  },

  getMyAttempts: async () => {
    const response = await axiosInstance.get('/v1/attempts/my-attempts');
    return response.data;
  },

  getResultByAttempt: async (attemptId) => {
    const response = await axiosInstance.get(`/v1/results/attempt/${attemptId}`);
    return response.data;
  },

  getMyResults: async () => {
    const response = await axiosInstance.get('/v1/results/me');
    return response.data;
  },

  getResultById: async (id) => {
    const response = await axiosInstance.get(`/v1/results/${id}`);
    return response.data;
  },
};