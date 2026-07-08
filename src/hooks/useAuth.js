import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import useAuthStore from '../store/useAuthStore';
import authAPI from '../api/auth.api';

export const useRegister = () => {
  const navigate = useNavigate();
  return useMutation({
    mutationFn: authAPI.register,
    onSuccess: () => {
      toast.success('Registration successful! Please login.');
      navigate('/login');
    },
    onError: (error) => toast.error('Registration failed: ' + error.message),
  });
};

export const useLogin = () => {
  const navigate = useNavigate();
  const { setUser } = useAuthStore();
  return useMutation({
    mutationFn: authAPI.login,
    onSuccess: (data) => {
      if (data.success) {
        setUser(data.user, data.token);
        navigate('/dashboard');
      }
    },
    onError: (error) => toast.error('Login failed: ' + error.message),
  });
};

export const useProfile = () => {
  const { isAuthenticated } = useAuthStore();
  return useQuery({
    queryKey: ['profile'],
    queryFn: authAPI.profile,
    enabled: isAuthenticated,
    staleTime: 5 * 60 * 1000,
  });
};

export const useUpdateProfile = () => {
  const queryClient = useQueryClient();
  const { updateUser } = useAuthStore();
  return useMutation({
    mutationFn: authAPI.updateProfile,
    onSuccess: (data) => {
      if (data.success) {
        updateUser(data.user);
        queryClient.setQueryData(['profile'], data);
        toast.success('Profile updated successfully!');
      }
    },
    onError: (error) => toast.error('Failed to update profile: ' + error.message),
  });
};

export const useChangePassword = () => {
  return useMutation({
    mutationFn: authAPI.changePassword,
    onSuccess: () => toast.success('Password changed successfully!'),
    onError: (error) => toast.error('Failed to change password: ' + error.message),
  });
};

export const useForgotPassword = () => {
  return useMutation({
    mutationFn: authAPI.forgotPassword,
    onSuccess: () => toast.success('Password reset link sent to your email!'),
    onError: (error) => toast.error('Failed to send reset link: ' + error.message),
  });
};

export const useResetPassword = () => {
  const navigate = useNavigate();
  return useMutation({
    mutationFn: ({ token, newPassword }) => authAPI.resetPassword(token, newPassword),
    onSuccess: () => {
      toast.success('Password reset successfully! Please login.');
      navigate('/login');
    },
    onError: (error) => toast.error('Failed to reset password: ' + error.message),
  });
};

export const useUploadProfilePic = () => {
  const queryClient = useQueryClient();
  const { updateUser } = useAuthStore();
  return useMutation({
    mutationFn: authAPI.uploadProfilePic,
    onSuccess: (data) => {
      if (data.success) {
        updateUser(data.user);
        queryClient.setQueryData(['profile'], data);
        toast.success('Profile picture updated!');
      }
    },
    onError: (error) => toast.error('Failed to upload: ' + error.message),
  });
};

export const useLogout = () => {
  const { logout } = useAuthStore();
  const queryClient = useQueryClient();
  return async () => {
    await authAPI.logout();
    logout();
    queryClient.clear();
  };
};

export const useAllUsers = (params) => {
  return useQuery({
    queryKey: ['users', params],
    queryFn: () => authAPI.getAllUsers(params),
    enabled: !!params,
    staleTime: 2 * 60 * 1000,
  });
};

export const useDeleteUser = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: authAPI.deleteUser,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] });
      toast.success('User deleted successfully!');
    },
    onError: (error) => toast.error('Failed to delete user: ' + error.message),
  });
};