import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import codeAPI from '../api/code.api';

// কোড রান করার হুক
export const useRunCode = () => {
    return useMutation({
        mutationFn: ({ code, language }) => codeAPI.runCode(code, language),
        onSuccess: (data) => {
            if (data.success) {
                toast.success('Code executed successfully! 🚀');
            } else {
                toast.error('Code execution failed!');
            }
        },
        onError: (error) => {
            if (error.response?.status === 401) {
                toast.error('Please login to run code');
            } else {
                toast.error('Failed to execute code: ' + error.message);
            }
        }
    });
};

// Supported languages পাওয়ার হুক (Public)
export const useLanguages = () => {
    return useQuery({
        queryKey: ['languages'],
        queryFn: codeAPI.getLanguages,
        staleTime: 24 * 60 * 60 * 1000, // 24 hours
        retry: 1,
        onError: (error) => {
            // Languages লোড না হলেও অ্যাপ ক্র্যাশ হবে না
            console.error('Failed to load languages:', error);
        }
    });
};

// কোড হিস্টোরি পাওয়ার হুক
export const useCodeHistory = (limit = 10) => {
    return useQuery({
        queryKey: ['codeHistory', limit],
        queryFn: () => codeAPI.getHistory(limit),
        staleTime: 5 * 60 * 1000, // 5 minutes
        enabled: !!localStorage.getItem('token'), // শুধু লগইন থাকলেই
    });
};

// নির্দিষ্ট কোড ডিটেইলস পাওয়ার হুক
export const useCodeDetails = (id) => {
    return useQuery({
        queryKey: ['codeDetails', id],
        queryFn: () => codeAPI.getCodeDetails(id),
        enabled: !!id && !!localStorage.getItem('token'),
        staleTime: 5 * 60 * 1000,
    });
};

// কোড ডিলিট করার হুক
export const useDeleteCode = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: codeAPI.deleteCode,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['codeHistory'] });
            toast.success('Code record deleted successfully! 🗑️');
        },
        onError: (error) => {
            if (error.response?.status === 401) {
                toast.error('Please login to delete code');
            } else {
                toast.error('Failed to delete code: ' + error.message);
            }
        }
    });
};