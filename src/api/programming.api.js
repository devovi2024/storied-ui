import axiosInstance from './axios.config';

export const getLanguagesAPI = async (params = {}) => {
  const response = await axiosInstance.get('/programming/languages', { params });
  return response.data;
};

export const getLanguageBySlugAPI = async (slug) => {
  const response = await axiosInstance.get(`/programming/languages/${slug}`);
  return response.data;
};

export const getTopicBySlugAPI = async (languageSlug, topicSlug) => {
  const response = await axiosInstance.get(
    `/programming/languages/${languageSlug}/topics/${topicSlug}`
  );
  return response.data;
};