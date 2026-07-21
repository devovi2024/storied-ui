import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import {
  getPostsAPI,
  getPostBySlugAPI,
  getCategoriesAPI,
  getTagsAPI,
  getPostCommentsAPI,
  createCommentAPI,
  updateCommentAPI,
  deleteCommentAPI,
  likeCommentAPI,
  unlikeCommentAPI,
  toggleLikePostAPI,
  createPostAPI,
  adminGetPostsAPI,
  adminGetPostByIdAPI,
  adminUpdatePostAPI,
  adminDeletePostAPI,
  adminChangeStatusAPI,
  adminToggleFeaturedAPI,
  uploadFeaturedImageAPI,
  createCategoryAPI,
  updateCategoryAPI,
  deleteCategoryAPI,
  createTagAPI,
  updateTagAPI,
  deleteTagAPI
} from '../api/blog.api';

export const usePosts = (params = {}) => {
  return useQuery({
    queryKey: ['posts', params],
    queryFn: () => getPostsAPI(params),
    staleTime: 5 * 60 * 1000,
  });
};

export const usePost = (slug) => {
  return useQuery({
    queryKey: ['post', slug],
    queryFn: () => getPostBySlugAPI(slug),
    enabled: !!slug,
    staleTime: 5 * 60 * 1000,
  });
};

export const useCategories = () => {
  return useQuery({
    queryKey: ['categories'],
    queryFn: getCategoriesAPI,
    staleTime: 10 * 60 * 1000,
  });
};

export const useTags = () => {
  return useQuery({
    queryKey: ['tags'],
    queryFn: getTagsAPI,
    staleTime: 10 * 60 * 1000,
  });
};

export const usePostComments = (slug) => {
  return useQuery({
    queryKey: ['comments', slug],
    queryFn: () => getPostCommentsAPI(slug),
    enabled: !!slug,
    staleTime: 2 * 60 * 1000,
  });
};

export const useCreateComment = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ slug, content }) => createCommentAPI(slug, content),
    onSuccess: (data, variables) => {
      toast.success('Comment posted! 💬');
      queryClient.invalidateQueries(['comments', variables.slug]);
      queryClient.invalidateQueries(['post', variables.slug]);
      queryClient.invalidateQueries(['posts']);
    },
    onError: (error) => {
      toast.error('Failed to post comment: ' + error.message);
    }
  });
};

export const useUpdateComment = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ commentId, content }) => updateCommentAPI(commentId, content),
    onSuccess: () => {
      toast.success('Comment updated! ✅');
      queryClient.invalidateQueries(['comments']);
    },
    onError: (error) => {
      toast.error('Failed to update comment: ' + error.message);
    }
  });
};

export const useDeleteComment = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteCommentAPI,
    onSuccess: () => {
      toast.success('Comment deleted! 🗑️');
      queryClient.invalidateQueries(['comments']);
    },
    onError: (error) => {
      toast.error('Failed to delete comment: ' + error.message);
    }
  });
};

export const useLikeComment = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: likeCommentAPI,
    onSuccess: () => {
      queryClient.invalidateQueries(['comments']);
    },
    onError: (error) => {
      toast.error('Failed to like comment: ' + error.message);
    }
  });
};

export const useUnlikeComment = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: unlikeCommentAPI,
    onSuccess: () => {
      queryClient.invalidateQueries(['comments']);
    },
    onError: (error) => {
      toast.error('Failed to unlike comment: ' + error.message);
    }
  });
};
export const useToggleLikePost = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: toggleLikePostAPI,
    onSuccess: (data) => {
      // ✅ Update cache without refetch
      queryClient.setQueryData(['post', data.post.slug], data);
    },
    onError: (error) => {
      toast.error('Failed to toggle like: ' + error.message);
    }
  });
};

export const useAdminPosts = (params = {}) => {
  return useQuery({
    queryKey: ['admin-posts', params],
    queryFn: () => adminGetPostsAPI(params),
    staleTime: 2 * 60 * 1000,
  });
};

export const useAdminPost = (id) => {
  return useQuery({
    queryKey: ['admin-post', id],
    queryFn: () => adminGetPostByIdAPI(id),
    enabled: !!id,
    staleTime: 2 * 60 * 1000,
  });
};

export const useCreatePost = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createPostAPI,
    onSuccess: () => {
      toast.success('Post created successfully! 🎉');
      queryClient.invalidateQueries(['admin-posts']);
      queryClient.invalidateQueries(['posts']);
    },
    onError: (error) => {
      toast.error('Failed to create post: ' + error.message);
    }
  });
};

export const useUpdatePost = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }) => adminUpdatePostAPI(id, data),
    onSuccess: (data) => {
      toast.success('Post updated successfully! ✅');
      queryClient.invalidateQueries(['admin-posts']);
      queryClient.invalidateQueries(['admin-post', data.post?._id]);
      queryClient.invalidateQueries(['posts']);
    },
    onError: (error) => {
      toast.error('Failed to update post: ' + error.message);
    }
  });
};

export const useDeletePost = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: adminDeletePostAPI,
    onSuccess: () => {
      toast.success('Post deleted successfully! 🗑️');
      queryClient.invalidateQueries(['admin-posts']);
      queryClient.invalidateQueries(['posts']);
    },
    onError: (error) => {
      toast.error('Failed to delete post: ' + error.message);
    }
  });
};

export const useChangePostStatus = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, status }) => adminChangeStatusAPI(id, status),
    onSuccess: () => {
      toast.success('Post status updated! ✅');
      queryClient.invalidateQueries(['admin-posts']);
    },
    onError: (error) => {
      toast.error('Failed to change status: ' + error.message);
    }
  });
};

export const useToggleFeatured = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: adminToggleFeaturedAPI,
    onSuccess: () => {
      toast.success('Featured status toggled! ⭐');
      queryClient.invalidateQueries(['admin-posts']);
      queryClient.invalidateQueries(['posts']);
    },
    onError: (error) => {
      toast.error('Failed to toggle featured: ' + error.message);
    }
  });
};

export const useUploadFeaturedImage = () => {
  return useMutation({
    mutationFn: uploadFeaturedImageAPI,
    onSuccess: () => {
      toast.success('Image uploaded successfully! 📸');
    },
    onError: (error) => {
      toast.error('Failed to upload image: ' + error.message);
    }
  });
};

export const useCreateCategory = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createCategoryAPI,
    onSuccess: () => {
      toast.success('Category created! 📂');
      queryClient.invalidateQueries(['categories']);
    },
    onError: (error) => {
      toast.error('Failed to create category: ' + error.message);
    }
  });
};

export const useUpdateCategory = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }) => updateCategoryAPI(id, data),
    onSuccess: () => {
      toast.success('Category updated! ✅');
      queryClient.invalidateQueries(['categories']);
    },
    onError: (error) => {
      toast.error('Failed to update category: ' + error.message);
    }
  });
};

export const useDeleteCategory = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteCategoryAPI,
    onSuccess: () => {
      toast.success('Category deleted! 🗑️');
      queryClient.invalidateQueries(['categories']);
    },
    onError: (error) => {
      toast.error('Failed to delete category: ' + error.message);
    }
  });
};

export const useCreateTag = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createTagAPI,
    onSuccess: () => {
      toast.success('Tag created! 🏷️');
      queryClient.invalidateQueries(['tags']);
    },
    onError: (error) => {
      toast.error('Failed to create tag: ' + error.message);
    }
  });
};

export const useUpdateTag = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }) => updateTagAPI(id, data),
    onSuccess: () => {
      toast.success('Tag updated! ✅');
      queryClient.invalidateQueries(['tags']);
    },
    onError: (error) => {
      toast.error('Failed to update tag: ' + error.message);
    }
  });
};

export const useDeleteTag = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteTagAPI,
    onSuccess: () => {
      toast.success('Tag deleted! 🗑️');
      queryClient.invalidateQueries(['tags']);
    },
    onError: (error) => {
      toast.error('Failed to delete tag: ' + error.message);
    }
  });
};