import axiosInstance from './axios.config';

export const getPostsAPI = async (params = {}) => {
  const response = await axiosInstance.get('/posts', { params });
  return response.data;
};


export const getPostBySlugAPI = async (slug) => {
  const response = await axiosInstance.get(`/posts/${slug}`);
  return response.data;
};

export const getCategoriesAPI = async () => {
  const response = await axiosInstance.get('/categories');
  return response.data;
};

export const getTagsAPI = async () => {
  const response = await axiosInstance.get('/tags');
  return response.data;
};

export const getPostCommentsAPI = async (slug) => {
  const response = await axiosInstance.get(`/posts/${slug}/comments`);
  return response.data;
};

export const createCommentAPI = async (slug, content) => {
  const response = await axiosInstance.post(`/posts/${slug}/comments`, { content });
  return response.data;
};

export const updateCommentAPI = async (commentId, content) => {
  const response = await axiosInstance.put(`/comments/${commentId}`, { content });
  return response.data;
};

export const deleteCommentAPI = async (commentId) => {
  const response = await axiosInstance.delete(`/comments/${commentId}`);
  return response.data;
};

export const likeCommentAPI = async (commentId) => {
  const response = await axiosInstance.post(`/comments/${commentId}/like`);
  return response.data;
};

export const unlikeCommentAPI = async (commentId) => {
  const response = await axiosInstance.delete(`/comments/${commentId}/like`);
  return response.data;
};

export const toggleLikePostAPI = async (postId) => {
  const response = await axiosInstance.post(`/posts/${postId}/like`);
  return response.data;
};

export const createPostAPI = async (data) => {
  const response = await axiosInstance.post('/admin/posts', data);
  return response.data;
};

export const adminGetPostsAPI = async (params = {}) => {
  const response = await axiosInstance.get('/admin/posts', { params });
  return response.data;
};

export const adminGetPostByIdAPI = async (id) => {
  const response = await axiosInstance.get(`/admin/posts/${id}`);
  return response.data;
};

export const adminUpdatePostAPI = async (id, data) => {
  const response = await axiosInstance.put(`/admin/posts/${id}`, data);
  return response.data;
};

export const adminDeletePostAPI = async (id) => {
  const response = await axiosInstance.delete(`/admin/posts/${id}`);
  return response.data;
};

export const adminChangeStatusAPI = async (id, status) => {
  const response = await axiosInstance.patch(`/admin/posts/${id}/status`, { status });
  return response.data;
};

export const adminToggleFeaturedAPI = async (id) => {
  const response = await axiosInstance.patch(`/admin/posts/${id}/featured`);
  return response.data;
};

export const uploadFeaturedImageAPI = async (file) => {
  const formData = new FormData();
  formData.append('featuredImage', file);
  const response = await axiosInstance.post('/admin/upload-featured-image', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  });
  return response.data;
};

export const createCategoryAPI = async (data) => {
  const response = await axiosInstance.post('/admin/categories', data);
  return response.data;
};

export const updateCategoryAPI = async (id, data) => {
  const response = await axiosInstance.put(`/admin/categories/${id}`, data);
  return response.data;
};

export const deleteCategoryAPI = async (id) => {
  const response = await axiosInstance.delete(`/admin/categories/${id}`);
  return response.data;
};

export const createTagAPI = async (data) => {
  const response = await axiosInstance.post('/admin/tags', data);
  return response.data;
};

export const updateTagAPI = async (id, data) => {
  const response = await axiosInstance.put(`/admin/tags/${id}`, data);
  return response.data;
};

export const deleteTagAPI = async (id) => {
  const response = await axiosInstance.delete(`/admin/tags/${id}`);
  return response.data;
};