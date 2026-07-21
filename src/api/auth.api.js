import { axiosInstance, axiosMultipart } from './axios.config';

const call = (method, url, data, config) => 
  axiosInstance[method](url, data, config).then(r => r.data);

// ✅ Register
const register = async (userData) => {
  try {
    const response = await axiosInstance.post('/users/register', userData);
    const data = response.data;
    
    if (data.success && data.token) {
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      axiosInstance.defaults.withCredentials = true;
      axiosInstance.defaults.headers.common['Authorization'] = `Bearer ${data.token}`;
      axiosInstance.defaults.headers.common['authorization'] = `Bearer ${data.token}`;
    }
    
    return data;
  } catch (error) {
    console.error('Register error:', error);
    throw error;
  }
};

// ✅ Login
const login = async (credentials) => {
  try {
    console.log('📤 Sending login request:', credentials.email);
    
    const response = await axiosInstance.post('/users/login', credentials);
    const data = response.data;
    
    console.log('📥 Login response:', data);
    
    if (data.success && data.token) {
      // ✅ Store token in localStorage
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      
      // ✅ Set default authorization header
      axiosInstance.defaults.withCredentials = true;
      axiosInstance.defaults.headers.common['Authorization'] = `Bearer ${data.token}`;
      axiosInstance.defaults.headers.common['authorization'] = `Bearer ${data.token}`;
      
      console.log('✅ Token stored successfully!');
      console.log('✅ User stored:', data.user);
    } else {
      console.warn('⚠️ No token in response:', data);
    }
    
    return data;
  } catch (error) {
    console.error('❌ Login error:', error);
    throw error;
  }
};

const profile = () => call('get', '/users/profile');
const updateProfile = (d) => call('put', '/users/profile', d);
const changePassword = (d) => call('put', '/users/change-password', d);
const forgotPassword = (e) => call('post', '/users/forgot-password', { email: e });
const resetPassword = (t, p) => call('post', '/users/reset-password', { token: t, newPassword: p });

const logout = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  delete axiosInstance.defaults.headers.common['Authorization'];
  return { success: true };
};

const uploadProfilePic = (f) => {
  const fd = new FormData();
  fd.append('profilePic', f);
  return axiosMultipart.post('/users/upload-profile-pic', fd).then(r => r.data);
};

const getAllUsers = (p) => call('get', '/users', null, { params: p });
const deleteUser = (id) => call('delete', `/users/${id}`);

export default {
  register,
  login,
  profile,
  updateProfile,
  changePassword,
  forgotPassword,
  resetPassword,
  logout,
  uploadProfilePic,
  getAllUsers,
  deleteUser,
};