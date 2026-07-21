import axiosInstance from './axios.config';

const codeAPI = {
    // কোড রান করানো (Private - Token Required)
    runCode: async (code, language) => {
        const response = await axiosInstance.post('/code/run', { code, language });
        return response.data;
    },

    // Supported languages লিস্ট (Public - No Token Required)
    getLanguages: async () => {
        const response = await axiosInstance.get('/code/languages');
        return response.data;
    },

    // ইউজারের কোড হিস্টোরি (Private)
    getHistory: async (limit = 10) => {
        const response = await axiosInstance.get(`/code/history?limit=${limit}`);
        return response.data;
    },

    // নির্দিষ্ট কোডের ডিটেইলস (Private)
    getCodeDetails: async (id) => {
        const response = await axiosInstance.get(`/code/${id}`);
        return response.data;
    },

    // কোড ডিলিট (Private)
    deleteCode: async (id) => {
        const response = await axiosInstance.delete(`/code/${id}`);
        return response.data;
    }
};

export default codeAPI;