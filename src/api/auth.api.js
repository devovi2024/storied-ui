import { axiosInstance, axiosMultipart } from './axios.config';

const call = (method, url, data, config) => 
  axiosInstance[method](url, data, config).then(r => r.data);

export default {
  register: d => call('post', '/users/register', d),
  login: d => call('post', '/users/login', d),
  profile: () => call('get', '/users/profile'),
  updateProfile: d => call('put', '/users/profile', d),
  changePassword: d => call('put', '/users/change-password', d),
  forgotPassword: e => call('post', '/users/forgot-password', { email: e }),
  resetPassword: (t, p) => call('post', '/users/reset-password', { token: t, newPassword: p }),
  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    return { success: true };
  },
  uploadProfilePic: f => {
    const fd = new FormData();
    fd.append('profilePic', f);
    return axiosMultipart.post('/users/upload-profile-pic', fd).then(r => r.data);
  },
  getAllUsers: p => call('get', '/users', null, { params: p }),
  deleteUser: id => call('delete', `/users/${id}`),
};