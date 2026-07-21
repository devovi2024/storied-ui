import { useQuery } from '@tanstack/react-query';
import {
  getLanguagesAPI,
  getLanguageBySlugAPI,
  getTopicBySlugAPI
} from '../api/programming.api';

export const useLanguages = (params = {}) => {
  return useQuery({
    queryKey: ['programming-languages', params],
    queryFn: () => getLanguagesAPI(params),
    staleTime: 5 * 60 * 1000,
  });
};

export const useLanguage = (slug) => {
  return useQuery({
    queryKey: ['programming-language', slug],
    queryFn: () => getLanguageBySlugAPI(slug),
    enabled: !!slug,
    staleTime: 5 * 60 * 1000,
  });
};

export const useTopic = (languageSlug, topicSlug) => {
  return useQuery({
    queryKey: ['programming-topic', languageSlug, topicSlug],
    queryFn: () => getTopicBySlugAPI(languageSlug, topicSlug),
    enabled: !!languageSlug && !!topicSlug,
    staleTime: 5 * 60 * 1000,
  });
};