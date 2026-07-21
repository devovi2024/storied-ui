import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  FaUser, 
  FaCalendarAlt, 
  FaSignOutAlt, 
  FaEdit,
  FaBlog,
  FaComments,
  FaChartLine,
  FaShieldAlt
} from 'react-icons/fa';
import useAuthStore from '../store/useAuthStore';
import Button from '../components/common/Button';
import Skeleton from '../components/common/Skeleton';

const Dashboard = () => {
  const { user } = useAuthStore();
  const navigate = useNavigate();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const handleLogout = async () => {
    setIsLoggingOut(true);
    const { logout } = useAuthStore.getState();
    logout();
    navigate('/');
    setIsLoggingOut(false);
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50">
        <nav className="bg-white shadow-sm border-b border-gray-200 px-4 py-3">
          <div className="max-w-7xl mx-auto flex justify-between items-center">
            <Skeleton variant="title" width="150px" />
            <div className="flex items-center gap-4">
              <Skeleton width="60px" />
              <Skeleton width="80px" />
            </div>
          </div>
        </nav>

        <div className="max-w-7xl mx-auto px-4 py-8">
          <Skeleton variant="title" width="200px" className="mb-2" />
          <Skeleton width="300px" className="mb-8" />
          
          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
            <div className="flex items-center gap-6">
              <Skeleton variant="avatar" />
              <div className="flex-1 space-y-3">
                <Skeleton variant="title" width="60%" />
                <Skeleton width="40%" />
                <Skeleton width="30%" />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
                <Skeleton variant="title" width="60%" />
                <Skeleton width="80%" className="mt-2" />
                <Skeleton width="40%" className="mt-2" />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <h1 className="text-xl font-bold text-gray-800 flex items-center gap-2">
              <FaBlog className="text-blue-600" />
              <span className="text-blue-600">Blog</span>Platform
            </h1>

            <div className="flex items-center gap-4">
              {/* ✅ Admin Link - শুধু Admin দেখতে পাবে */}
              {user?.role === 'admin' && (
                <Link 
                  to="/admin" 
                  className="flex items-center gap-1 text-sm bg-blue-50 text-blue-600 px-3 py-1 rounded-lg hover:bg-blue-100 transition-colors"
                >
                  <FaShieldAlt />
                  <span>Admin</span>
                </Link>
              )}

              <span className="text-sm text-gray-600 hidden sm:block">
                {user?.name}
              </span>
              
              <Link 
                to="/profile" 
                className="text-gray-600 hover:text-blue-600 transition-colors"
                title="Profile"
              >
                <FaUser className="text-lg" />
              </Link>

              <Button
                variant="ghost"
                size="sm"
                onClick={handleLogout}
                isLoading={isLoggingOut}
                loadingText="Logging out..."
                className="text-red-600 hover:text-red-700 hover:bg-red-50"
              >
                <FaSignOutAlt className="mr-1" /> 
                <span className="hidden sm:inline">Logout</span>
              </Button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800">
            Welcome back, {user?.name}! 🎯
          </h1>
          <p className="text-gray-600 mt-1">
            Here's what's happening with your blog today.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Total Posts</p>
                <p className="text-2xl font-bold text-gray-800">0</p>
              </div>
              <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center">
                <FaBlog className="text-blue-600 text-xl" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Total Comments</p>
                <p className="text-2xl font-bold text-gray-800">0</p>
              </div>
              <div className="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center">
                <FaComments className="text-green-600 text-xl" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Total Views</p>
                <p className="text-2xl font-bold text-gray-800">0</p>
              </div>
              <div className="w-12 h-12 bg-purple-50 rounded-full flex items-center justify-center">
                <FaChartLine className="text-purple-600 text-xl" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Member Since</p>
                <p className="text-lg font-semibold text-gray-800">
                  {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}
                </p>
              </div>
              <div className="w-12 h-12 bg-orange-50 rounded-full flex items-center justify-center">
                <FaCalendarAlt className="text-orange-600 text-xl" />
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Link 
            to="/profile" 
            className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 hover:shadow-md transition-all hover:border-blue-300 group"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center group-hover:bg-green-100 transition-colors">
                <FaUser className="text-green-600 text-xl" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-800">Edit Profile</h3>
                <p className="text-sm text-gray-600 mt-1">Update your personal information</p>
              </div>
            </div>
          </Link>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 opacity-50 cursor-not-allowed">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center">
                <FaEdit className="text-gray-400 text-xl" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-400">Write New Post</h3>
                <p className="text-sm text-gray-400 mt-1">Coming soon...</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;