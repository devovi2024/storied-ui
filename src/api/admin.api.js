import axiosInstance from './axios.config';

export const getStatsAPI = async () => {
  const response = await axiosInstance.get('/admin/stats');
  return response.data;
};

export const getUserStatsAPI = async () => {
  const response = await axiosInstance.get('/admin/stats/users');
  return response.data;
};

export const getPostStatsAPI = async () => {
  const response = await axiosInstance.get('/admin/stats/posts');
  return response.data;
};

export const getCommentStatsAPI = async () => {
  const response = await axiosInstance.get('/admin/stats/comments');
  return response.data;
};

export const getDailyStatsAPI = async (days = 30) => {
  const response = await axiosInstance.get(`/admin/stats/daily?days=${days}`);
  return response.data;
};

export const getTopPostsAPI = async (limit = 10) => {
  const response = await axiosInstance.get(`/admin/stats/top-posts?limit=${limit}`);
  return response.data;
};

export const getRecentActivityAPI = async (limit = 10) => {
  const response = await axiosInstance.get(`/admin/stats/recent-activity?limit=${limit}`);
  return response.data;
};

export const getUsersAPI = async (params = {}) => {
  const response = await axiosInstance.get('/admin/users', { params });
  return response.data;
};

export const getUserByIdAPI = async (id) => {
  const response = await axiosInstance.get(`/admin/users/${id}`);
  return response.data;
};

export const updateUserRoleAPI = async (id, role) => {
  const response = await axiosInstance.put(`/admin/users/${id}/role`, { role });
  return response.data;
};

export const deleteUserAPI = async (id) => {
  const response = await axiosInstance.delete(`/admin/users/${id}`);
  return response.data;
};

export const getCommentsAPI = async (params = {}) => {
  const response = await axiosInstance.get('/admin/comments', { params });
  return response.data;
};

export const getCommentByIdAPI = async (id) => {
  const response = await axiosInstance.get(`/admin/comments/${id}`);
  return response.data;
};

export const getPendingCommentsAPI = async () => {
  const response = await axiosInstance.get('/admin/comments/pending');
  return response.data;
};

export const approveCommentAPI = async (id) => {
  const response = await axiosInstance.patch(`/admin/comments/${id}/approve`);
  return response.data;
};

export const deleteCommentAPI = async (id) => {
  const response = await axiosInstance.delete(`/admin/comments/${id}`);
  return response.data;
};

export const markSpamAPI = async (id) => {
  const response = await axiosInstance.patch(`/admin/comments/${id}/spam`);
  return response.data;
};

export const hideCommentAPI = async (id) => {
  const response = await axiosInstance.patch(`/admin/comments/${id}/hide`);
  return response.data;
};

export const updateCommentAPI = async (id, data) => {
  const response = await axiosInstance.put(`/admin/comments/${id}`, data);
  return response.data;
};

export const bulkDeleteCommentsAPI = async (commentIds) => {
  const response = await axiosInstance.delete('/admin/comments/bulk', { data: { commentIds } });
  return response.data;
};

export const getSettingsAPI = async () => {
  const response = await axiosInstance.get('/admin/settings');
  return response.data;
};

export const updateSettingsAPI = async (data) => {
  const response = await axiosInstance.put('/admin/settings', data);
  return response.data;
};