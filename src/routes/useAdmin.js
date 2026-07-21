import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import {
  getStatsAPI,
  getUserStatsAPI,
  getPostStatsAPI,
  getCommentStatsAPI,
  getDailyStatsAPI,
  getTopPostsAPI,
  getRecentActivityAPI,
  getUsersAPI,
  getUserByIdAPI,
  updateUserRoleAPI,
  deleteUserAPI,
  getPendingCommentsAPI,
  approveCommentAPI,
  deleteCommentAPI,
  markSpamAPI,
  getCommentsAPI,
  getCommentByIdAPI,
  updateCommentAPI,
  hideCommentAPI,
  bulkDeleteCommentsAPI
} from '../api/admin.api';

// ============================================
// 📊 STATS QUERIES
// ============================================

export const useStats = () => {
  return useQuery({
    queryKey: ['admin-stats'],
    queryFn: getStatsAPI,
    staleTime: 2 * 60 * 1000,
  });
};

export const useUserStats = () => {
  return useQuery({
    queryKey: ['admin-user-stats'],
    queryFn: getUserStatsAPI,
    staleTime: 2 * 60 * 1000,
  });
};

export const usePostStats = () => {
  return useQuery({
    queryKey: ['admin-post-stats'],
    queryFn: getPostStatsAPI,
    staleTime: 2 * 60 * 1000,
  });
};

export const useCommentStats = () => {
  return useQuery({
    queryKey: ['admin-comment-stats'],
    queryFn: getCommentStatsAPI,
    staleTime: 2 * 60 * 1000,
  });
};

export const useDailyStats = (days = 30) => {
  return useQuery({
    queryKey: ['admin-daily-stats', days],
    queryFn: () => getDailyStatsAPI(days),
    staleTime: 5 * 60 * 1000,
  });
};

export const useTopPosts = (limit = 10) => {
  return useQuery({
    queryKey: ['admin-top-posts', limit],
    queryFn: () => getTopPostsAPI(limit),
    staleTime: 5 * 60 * 1000,
  });
};

export const useRecentActivity = (limit = 10) => {
  return useQuery({
    queryKey: ['admin-recent-activity', limit],
    queryFn: () => getRecentActivityAPI(limit),
    staleTime: 2 * 60 * 1000,
  });
};

// ============================================
// 👤 USER MANAGEMENT QUERIES & MUTATIONS
// ============================================

export const useUsers = (params = {}) => {
  return useQuery({
    queryKey: ['admin-users', params],
    queryFn: () => getUsersAPI(params),
    staleTime: 2 * 60 * 1000,
  });
};

export const useUser = (id) => {
  return useQuery({
    queryKey: ['admin-user', id],
    queryFn: () => getUserByIdAPI(id),
    enabled: !!id,
    staleTime: 2 * 60 * 1000,
  });
};

export const useUpdateUserRole = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, role }) => updateUserRoleAPI(id, role),
    onSuccess: () => {
      toast.success('User role updated! ✅');
      queryClient.invalidateQueries(['admin-users']);
    },
    onError: (error) => {
      toast.error('Failed to update role: ' + error.message);
    }
  });
};

export const useDeleteUser = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteUserAPI,
    onSuccess: () => {
      toast.success('User deleted! 🗑️');
      queryClient.invalidateQueries(['admin-users']);
      queryClient.invalidateQueries(['admin-stats']);
    },
    onError: (error) => {
      toast.error('Failed to delete user: ' + error.message);
    }
  });
};

// ============================================
// 💬 COMMENT MANAGEMENT — COMPLETE
// ============================================

// 📋 Get all comments (with pagination, filters)
export const useComments = (params = {}) => {
  return useQuery({
    queryKey: ['admin-comments', params],
    queryFn: () => getCommentsAPI(params),
    staleTime: 1 * 60 * 1000,
  });
};

// 👀 Get single comment by ID
export const useComment = (id) => {
  return useQuery({
    queryKey: ['admin-comment', id],
    queryFn: () => getCommentByIdAPI(id),
    enabled: !!id,
    staleTime: 1 * 60 * 1000,
  });
};

// ⏳ Get pending comments (quick moderation)
export const usePendingComments = () => {
  return useQuery({
    queryKey: ['admin-pending-comments'],
    queryFn: getPendingCommentsAPI,
    staleTime: 1 * 60 * 1000,
  });
};

// ✅ Approve comment
export const useApproveComment = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: approveCommentAPI,
    onSuccess: () => {
      toast.success('Comment approved! ✅');
      queryClient.invalidateQueries(['admin-comments']);
      queryClient.invalidateQueries(['admin-pending-comments']);
      queryClient.invalidateQueries(['admin-comment-stats']);
      queryClient.invalidateQueries(['comments']);
    },
    onError: (error) => {
      toast.error('Failed to approve comment: ' + error.message);
    }
  });
};

// 🗑️ Delete comment (permanent)
export const useDeleteComment = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteCommentAPI,
    onSuccess: () => {
      toast.success('Comment deleted! 🗑️');
      queryClient.invalidateQueries(['admin-comments']);
      queryClient.invalidateQueries(['admin-pending-comments']);
      queryClient.invalidateQueries(['admin-comment-stats']);
      queryClient.invalidateQueries(['comments']);
    },
    onError: (error) => {
      toast.error('Failed to delete comment: ' + error.message);
    }
  });
};

// 🚫 Mark as spam
export const useMarkSpam = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: markSpamAPI,
    onSuccess: () => {
      toast.success('Comment marked as spam! 🚫');
      queryClient.invalidateQueries(['admin-comments']);
      queryClient.invalidateQueries(['admin-pending-comments']);
      queryClient.invalidateQueries(['admin-comment-stats']);
    },
    onError: (error) => {
      toast.error('Failed to mark as spam: ' + error.message);
    }
  });
};

// 🙈 Hide comment (soft delete)
export const useHideComment = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: hideCommentAPI,
    onSuccess: () => {
      toast.success('Comment hidden! 🙈');
      queryClient.invalidateQueries(['admin-comments']);
      queryClient.invalidateQueries(['admin-pending-comments']);
    },
    onError: (error) => {
      toast.error('Failed to hide comment: ' + error.message);
    }
  });
};

// ✏️ Update comment (admin edit)
export const useUpdateComment = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }) => updateCommentAPI(id, data),
    onSuccess: () => {
      toast.success('Comment updated! ✅');
      queryClient.invalidateQueries(['admin-comments']);
      queryClient.invalidateQueries(['admin-comment', id]);
    },
    onError: (error) => {
      toast.error('Failed to update comment: ' + error.message);
    }
  });
};

// 🗑️ Bulk delete comments
export const useBulkDeleteComments = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: bulkDeleteCommentsAPI,
    onSuccess: (data) => {
      toast.success(data.message || 'Comments deleted! 🗑️');
      queryClient.invalidateQueries(['admin-comments']);
      queryClient.invalidateQueries(['admin-pending-comments']);
      queryClient.invalidateQueries(['admin-comment-stats']);
    },
    onError: (error) => {
      toast.error('Failed to delete comments: ' + error.message);
    }
  });
};