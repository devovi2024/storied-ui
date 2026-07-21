import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  FaArrowLeft,
  FaEnvelope,
  FaLock,
  FaCamera,
  FaSpinner,
  FaEdit,
  FaTrophy,
  FaClock,
  FaCheckCircle,
  FaTimesCircle,
  FaChartLine,
  FaBookOpen,
  FaUser,
  FaCalendar,
  FaMapMarkerAlt,
  FaBookmark,
  FaImage
} from 'react-icons/fa';
import useAuthStore from '../store/useAuthStore';
import {
  useProfile,
  useUpdateProfile,
  useChangePassword,
  useUploadProfilePic
} from '../hooks/useAuth';
import { useMyAttempts, useMyResults } from '../hooks/useQuiz';
import { validateChangePasswordForm } from '../utils/validators';
import Input from '../components/common/Input';
import Button from '../components/common/Button';
import Skeleton, { ProfileSkeleton } from '../components/common/Skeleton';

const Profile = () => {
  const { user, logout } = useAuthStore();
  const { data: profileData, isLoading: profileLoading } = useProfile();
  const { mutate: updateProfile, isPending: updatePending } = useUpdateProfile();
  const { mutate: changePassword, isPending: passwordPending } = useChangePassword();
  const { mutate: uploadProfilePic, isPending: uploadPending } = useUploadProfilePic();
  const { data: attemptsData, isLoading: attemptsLoading } = useMyAttempts();
  const { data: resultsData, isLoading: resultsLoading } = useMyResults();

  const fileInputRef = useRef(null);
  const [activeTab, setActiveTab] = useState('overview');
  const [animatedStats, setAnimatedStats] = useState({
    bookmarks: 0,
    blogs: 0,
    reading: 0,
    quizzes: 0,
    averageScore: 0
  });
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || 'todayOned',
    profilePic: user?.profilePic || '',
    bio: user?.bio || "I believe that no one should ever have to choose between a career we love and living our lives with authenticity and integrity",
    location: user?.location || '',
    website: user?.website || '',
  });
  const [passwordData, setPasswordData] = useState({
    oldPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [touched, setTouched] = useState({});
  const [passwordErrors, setPasswordErrors] = useState({});

  const bookmarkBlogs = [
    {
      id: 1,
      title: "10 Tips for Better Productivity",
      image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=400&h=250&fit=crop",
      category: "Productivity",
      date: "2026-07-10"
    },
    {
      id: 2,
      title: "Mastering React in 2026",
      image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=250&fit=crop",
      category: "Development",
      date: "2026-07-08"
    },
    {
      id: 3,
      title: "The Future of AI Technology",
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&h=250&fit=crop",
      category: "Technology",
      date: "2026-07-05"
    },
    {
      id: 4,
      title: "Healthy Lifestyle Habits",
      image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=250&fit=crop",
      category: "Health",
      date: "2026-07-03"
    },
    {
      id: 5,
      title: "Design Principles for Developers",
      image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=250&fit=crop",
      category: "Design",
      date: "2026-06-28"
    },
    {
      id: 6,
      title: "Remote Work Best Practices",
      image: "https://images.unsplash.com/photo-1587560699334-cc4ff634909a?w=400&h=250&fit=crop",
      category: "Work",
      date: "2026-06-25"
    }
  ];

  useEffect(() => {
    const targetStats = {
      bookmarks: 291,
      blogs: 45,
      reading: 120,
      quizzes: resultsData?.data?.length || 0,
      averageScore: resultsData?.data?.length > 0
        ? resultsData.data.reduce((acc, r) => acc + (r.percentage || 0), 0) / resultsData.data.length
        : 0
    };

    const duration = 2000;
    const steps = 60;
    const stepTime = duration / steps;
    let currentStep = 0;

    const interval = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps;

      setAnimatedStats({
        bookmarks: Math.round(targetStats.bookmarks * progress),
        blogs: Math.round(targetStats.blogs * progress),
        reading: Math.round(targetStats.reading * progress),
        quizzes: Math.round(targetStats.quizzes * progress),
        averageScore: targetStats.averageScore * progress
      });

      if (currentStep >= steps) {
        setAnimatedStats({
          bookmarks: targetStats.bookmarks,
          blogs: targetStats.blogs,
          reading: targetStats.reading,
          quizzes: targetStats.quizzes,
          averageScore: targetStats.averageScore
        });
        clearInterval(interval);
      }
    }, stepTime);

    return () => clearInterval(interval);
  }, [resultsData]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    updateProfile(formData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setFormData({
      name: user?.name || 'todayOned',
      profilePic: user?.profilePic || '',
      bio: user?.bio || "I believe that no one should ever have to choose between a career we love and living our lives with authenticity and integrity",
      location: user?.location || '',
      website: user?.website || '',
    });
    setIsEditing(false);
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        alert('File size must be less than 5MB');
        return;
      }
      const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
      if (!allowedTypes.includes(file.type)) {
        alert('Only images are allowed (jpeg, jpg, png, gif, webp)');
        return;
      }
      uploadProfilePic(file);
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswordData({ ...passwordData, [name]: value });
    setTouched({ ...touched, [name]: true });
  };

  const handlePasswordBlur = (e) => {
    const { name } = e.target;
    setTouched({ ...touched, [name]: true });
    const validation = validateChangePasswordForm(passwordData);
    setPasswordErrors(validation.errors);
  };

  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    const validation = validateChangePasswordForm(passwordData);
    setPasswordErrors(validation.errors);

    if (validation.isValid) {
      changePassword({
        oldPassword: passwordData.oldPassword,
        newPassword: passwordData.newPassword,
      });
      setPasswordData({ oldPassword: '', newPassword: '', confirmPassword: '' });
      setTouched({});
    }
  };

  const handleLogout = () => {
    logout();
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Easy': return 'bg-green-100 text-green-800';
      case 'Medium': return 'bg-yellow-100 text-yellow-800';
      case 'Hard': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Pass': return 'text-green-600 bg-green-50';
      case 'Fail': return 'text-red-600 bg-red-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  if (profileLoading) {
    return (
      <div className="min-h-screen bg-gray-50 py-8 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-2 mb-6">
            <Skeleton width="100px" height="20px" />
          </div>
          <Skeleton variant="title" width="200px" className="mb-8" />
          <ProfileSkeleton />
          <div className="mt-6">
            <Skeleton variant="card" height="300px" />
          </div>
        </div>
      </div>
    );
  }

  const userData = {
    ...profileData?.user,
    name: 'todayOned',
    email: 'todayone@gmail.com',
    location: 'Location not set',
    createdAt: '2026-07-14',
    role: 'user'
  };
  const attempts = attemptsData?.data || [];
  const results = resultsData?.data || [];

  const totalAttempts = attempts.length;
  const completedAttempts = attempts.filter(a => a.status === 'Submitted').length;
  const totalQuizzes = results.length;
  const passedQuizzes = results.filter(r => r.status === 'Pass').length;
  const failedQuizzes = results.filter(r => r.status === 'Fail').length;
  const averageScore = results.length > 0
    ? results.reduce((acc, r) => acc + (r.percentage || 0), 0) / results.length
    : 0;
  const bestScore = results.length > 0
    ? Math.max(...results.map(r => r.percentage || 0))
    : 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 py-4 sm:py-8 px-3 sm:px-4">
      <div className="max-w-6xl mx-auto">
        <Link
          to="/dashboard"
          className="inline-flex items-center text-blue-600 hover:text-blue-800 transition-colors mb-4 sm:mb-6 text-sm sm:text-base"
        >
          <FaArrowLeft className="mr-2" /> Back to Dashboard
        </Link>

        <div className="bg-white rounded-xl sm:rounded-2xl shadow-lg sm:shadow-xl overflow-hidden border border-gray-100 mb-4 sm:mb-6">
          <div className="h-20 sm:h-32"></div>

          <div className="px-4 sm:px-6 pb-4 sm:pb-6 relative">
            <div className="flex flex-col sm:flex-row items-center sm:items-end -mt-10 sm:-mt-12 gap-3 sm:gap-4">
              <div className="relative group">
                <div className="w-20 h-20 sm:w-28 sm:h-28 rounded-full border-4 border-white shadow-lg overflow-hidden bg-blue-100">
                  {userData?.profilePic ? (
                    <img
                      src={userData.profilePic}
                      alt={userData.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <span className="text-3xl sm:text-5xl text-blue-600 font-bold">
                        {userData?.name?.charAt(0)?.toUpperCase() || 'T'}
                      </span>
                    </div>
                  )}
                </div>

                <button
                  onClick={handleUploadClick}
                  disabled={uploadPending}
                  className="absolute bottom-0 right-0 bg-blue-600 hover:bg-blue-700 text-white rounded-full p-1.5 sm:p-2 shadow-lg transition-colors disabled:opacity-50"
                  title="Upload Profile Picture"
                >
                  {uploadPending ? (
                    <FaSpinner className="h-3 w-3 sm:h-4 sm:w-4 animate-spin" />
                  ) : (
                    <FaCamera className="h-3 w-3 sm:h-4 sm:w-4" />
                  )}
                </button>

                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  accept="image/jpeg,image/jpg,image/png,image/gif,image/webp"
                  className="hidden"
                />
              </div>

              <div className="flex-1 text-center sm:text-left mt-2 sm:mt-0">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4">
                  <div>
                    <h1 className="text-xl sm:text-2xl font-bold text-gray-900">{userData?.name}</h1>
                    <p className="text-gray-600 flex items-center justify-center sm:justify-start gap-2 text-sm">
                      <FaEnvelope className="text-sm" /> {userData?.email}
                    </p>
                    <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 sm:gap-3 mt-1 text-xs sm:text-sm text-gray-500">
                      <span className="flex items-center gap-1">
                        <FaMapMarkerAlt className="text-blue-500" /> {userData?.location || 'Location not set'}
                      </span>
                      <span className="flex items-center gap-1">
                        <FaCalendar className="text-blue-500" /> {userData?.createdAt ? new Date(userData.createdAt).toLocaleDateString() : 'N/A'}
                      </span>
                      <span className="flex items-center gap-1">
                        <FaUser className="text-blue-500" /> {userData?.role || 'User'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-3 sm:mt-4 text-center sm:text-left">
              <p className="text-gray-700 italic text-xs sm:text-sm max-w-2xl mx-auto sm:mx-0">
                {formData.bio || "I believe that no one should ever have to choose between a career we love and living our lives with authenticity and integrity"}
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 sm:gap-4 mb-4 sm:mb-6">
          <div className="bg-white rounded-lg sm:rounded-xl shadow-md sm:shadow-lg p-3 sm:p-4 text-center hover:shadow-xl transition-shadow cursor-pointer group h-full flex flex-col justify-center">
            <div className="text-lg sm:text-2xl font-bold text-blue-600 group-hover:scale-110 transition-transform">
              {animatedStats.bookmarks}
            </div>
            <div className="text-xs sm:text-sm text-gray-500">Bookmarks</div>
          </div>
          <div className="bg-white rounded-lg sm:rounded-xl shadow-md sm:shadow-lg p-3 sm:p-4 text-center hover:shadow-xl transition-shadow cursor-pointer group h-full flex flex-col justify-center">
            <div className="text-lg sm:text-2xl font-bold text-blue-600 group-hover:scale-110 transition-transform">
              {animatedStats.blogs}
            </div>
            <div className="text-xs sm:text-sm text-gray-500">Blogs</div>
          </div>
          <div className="bg-white rounded-lg sm:rounded-xl shadow-md sm:shadow-lg p-3 sm:p-4 text-center hover:shadow-xl transition-shadow cursor-pointer group h-full flex flex-col justify-center">
            <div className="text-lg sm:text-2xl font-bold text-blue-600 group-hover:scale-110 transition-transform">
              {animatedStats.reading}
            </div>
            <div className="text-xs sm:text-sm text-gray-500">Reading</div>
          </div>
          <div className="bg-white rounded-lg sm:rounded-xl shadow-md sm:shadow-lg p-3 sm:p-4 text-center hover:shadow-xl transition-shadow cursor-pointer group h-full flex flex-col justify-center">
            <div className="text-lg sm:text-2xl font-bold text-blue-600 group-hover:scale-110 transition-transform">
              {animatedStats.quizzes}
            </div>
            <div className="text-xs sm:text-sm text-gray-500">Quizzes</div>
          </div>
          <div className="bg-white rounded-lg sm:rounded-xl shadow-md sm:shadow-lg p-3 sm:p-4 text-center hover:shadow-xl transition-shadow cursor-pointer group col-span-2 sm:col-span-3 lg:col-span-1 h-full flex flex-col justify-center">
            <div className="text-lg sm:text-2xl font-bold text-blue-600 group-hover:scale-110 transition-transform">
              {animatedStats.averageScore.toFixed(1)}%
            </div>
            <div className="text-xs sm:text-sm text-gray-500">Avg Score</div>
          </div>
        </div>

        <div className="flex gap-2 mb-4 sm:mb-6 border-b border-gray-200 overflow-x-auto">
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-4 sm:px-6 py-2 sm:py-3 font-medium transition-colors whitespace-nowrap text-sm sm:text-base ${
              activeTab === 'overview'
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Overview
          </button>
          <button
            onClick={() => setActiveTab('bookmarks')}
            className={`px-4 sm:px-6 py-2 sm:py-3 font-medium transition-colors whitespace-nowrap text-sm sm:text-base ${
              activeTab === 'bookmarks'
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <FaBookmark className="inline mr-1" /> Bookmark Blogs
          </button>
          <button
            onClick={() => setActiveTab('quizzes')}
            className={`px-4 sm:px-6 py-2 sm:py-3 font-medium transition-colors whitespace-nowrap text-sm sm:text-base ${
              activeTab === 'quizzes'
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Quiz History
          </button>
          <button
            onClick={() => setActiveTab('settings')}
            className={`px-4 sm:px-6 py-2 sm:py-3 font-medium transition-colors whitespace-nowrap text-sm sm:text-base ${
              activeTab === 'settings'
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Settings
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
          <div className="lg:col-span-2">
            {activeTab === 'overview' && (
              <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6 border border-gray-100">
                <h2 className="text-lg sm:text-xl font-semibold text-gray-800 mb-3 sm:mb-4">About Me</h2>
                <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
                  {formData.bio || "I believe that no one should ever have to choose between a career we love and living our lives with authenticity and integrity"}
                </p>

                <div className="mt-4 sm:mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <div className="bg-gray-50 rounded-lg p-2.5 sm:p-3">
                    <p className="text-xs text-gray-500">Website</p>
                    <p className="text-sm font-medium text-blue-600 truncate">
                      {userData?.website || 'Not set'}
                    </p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-2.5 sm:p-3">
                    <p className="text-xs text-gray-500">Location</p>
                    <p className="text-sm font-medium text-gray-700">
                      {userData?.location || 'Not set'}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'bookmarks' && (
              <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6 border border-gray-100">
                <div className="flex items-center justify-between mb-4 sm:mb-6">
                  <h2 className="text-lg sm:text-xl font-semibold text-gray-800 flex items-center gap-2">
                    <FaBookmark className="text-blue-600" /> Bookmarked Blogs
                  </h2>
                  <span className="text-sm text-gray-500">{bookmarkBlogs.length} blogs</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                  {bookmarkBlogs.map((blog) => (
                    <div
                      key={blog.id}
                      className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 border border-gray-100 group"
                    >
                      <div className="relative h-40 sm:h-48 overflow-hidden bg-gray-200">
                        {blog.image ? (
                          <img
                            src={blog.image}
                            alt={blog.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-100 to-blue-200">
                            <FaImage className="text-4xl text-blue-400" />
                          </div>
                        )}
                        <div className="absolute top-2 right-2 bg-blue-600 text-white text-xs px-2 py-1 rounded-full">
                          {blog.category}
                        </div>
                      </div>
                      <div className="p-3 sm:p-4">
                        <h3 className="font-semibold text-gray-800 text-sm sm:text-base line-clamp-2 group-hover:text-blue-600 transition-colors">
                          {blog.title}
                        </h3>
                        <div className="flex items-center justify-between mt-2">
                          <span className="text-xs text-gray-500">
                            <FaCalendar className="inline mr-1 text-xs" />
                            {new Date(blog.date).toLocaleDateString()}
                          </span>
                          <button className="text-blue-600 hover:text-blue-800 text-xs font-medium flex items-center gap-1">
                            Read More <span className="text-lg">→</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'quizzes' && (
              <>
                <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6 border border-gray-100 mb-4 sm:mb-6">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 sm:gap-0 mb-3 sm:mb-4">
                    <h2 className="text-lg sm:text-xl font-semibold text-gray-800 flex items-center gap-2">
                      <FaChartLine /> Recent Quiz Results
                    </h2>
                    <Link to="/quizzes" className="text-blue-600 hover:text-blue-800 text-sm">
                      View All →
                    </Link>
                  </div>

                  {resultsLoading || attemptsLoading ? (
                    <div className="text-center py-6 sm:py-8">
                      <FaSpinner className="animate-spin mx-auto text-blue-500 text-2xl" />
                      <p className="text-gray-500 mt-2 text-sm">Loading results...</p>
                    </div>
                  ) : results.length === 0 ? (
                    <div className="text-center py-6 sm:py-8">
                      <p className="text-gray-500 text-sm">No quiz results yet.</p>
                      <Link to="/quizzes" className="text-blue-600 hover:text-blue-800 mt-2 inline-block text-sm">
                        Start your first quiz →
                      </Link>
                    </div>
                  ) : (
                    <div className="space-y-3 sm:space-y-4">
                      {results.slice(0, 5).map((result) => (
                        <div key={result._id} className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-3 sm:p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors gap-2 sm:gap-0">
                          <div className="flex-1 w-full sm:w-auto">
                            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                              <h3 className="font-medium text-gray-800 text-sm sm:text-base">{result.quizId?.title || 'Unknown Quiz'}</h3>
                              <span className={`px-2 py-0.5 sm:py-1 rounded-full text-xs font-medium ${getStatusColor(result.status)}`}>
                                {result.status}
                              </span>
                            </div>
                            <div className="flex flex-wrap items-center gap-2 sm:gap-4 mt-1 text-xs sm:text-sm text-gray-500">
                              <span className="flex items-center gap-1">
                                <FaCheckCircle className="text-green-500" /> {result.correctAnswers} correct
                              </span>
                              <span className="flex items-center gap-1">
                                <FaTimesCircle className="text-red-500" /> {result.wrongAnswers} wrong
                              </span>
                              <span className="flex items-center gap-1">
                                <FaTrophy className="text-yellow-500" /> {result.score}/{result.totalMarks}
                              </span>
                            </div>
                          </div>
                          <div className="text-right w-full sm:w-auto">
                            <span className="text-base sm:text-lg font-bold text-blue-600">{result.percentage?.toFixed(1)}%</span>
                            <p className="text-xs text-gray-500 flex items-center justify-end gap-1">
                              <FaClock className="text-xs" />
                              {new Date(result.completedAt || result.createdAt).toLocaleDateString()}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6 border border-gray-100">
                  <h2 className="text-lg sm:text-xl font-semibold text-gray-800 mb-3 sm:mb-4 flex items-center gap-2">
                    <FaClock /> Recent Quiz Attempts
                  </h2>

                  {attemptsLoading ? (
                    <div className="text-center py-6 sm:py-8">
                      <FaSpinner className="animate-spin mx-auto text-blue-500 text-2xl" />
                      <p className="text-gray-500 mt-2 text-sm">Loading attempts...</p>
                    </div>
                  ) : attempts.length === 0 ? (
                    <div className="text-center py-6 sm:py-8">
                      <p className="text-gray-500 text-sm">No quiz attempts yet.</p>
                    </div>
                  ) : (
                    <div className="space-y-2 sm:space-y-3">
                      {attempts.slice(0, 5).map((attempt) => (
                        <div key={attempt._id} className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-2.5 sm:p-3 bg-gray-50 rounded-lg gap-2 sm:gap-0">
                          <div className="w-full sm:w-auto">
                            <p className="font-medium text-gray-800 text-sm sm:text-base">{attempt.quizId?.title || 'Unknown Quiz'}</p>
                            <div className="flex flex-wrap items-center gap-2 sm:gap-3 mt-1 text-xs sm:text-sm text-gray-500">
                              <span className={`px-2 py-0.5 rounded-full text-xs ${getDifficultyColor(attempt.quizId?.difficulty)}`}>
                                {attempt.quizId?.difficulty || 'N/A'}
                              </span>
                              <span>Status: {attempt.status}</span>
                              <span>Score: {attempt.score || 0}</span>
                            </div>
                          </div>
                          <div className="text-right text-xs sm:text-sm text-gray-500 w-full sm:w-auto">
                            {new Date(attempt.createdAt).toLocaleDateString()}
                            {attempt.status === 'Submitted' && (
                              <Link
                                to={`/quiz/${attempt.quizId?._id}/result`}
                                className="block text-blue-600 hover:text-blue-800 text-xs mt-1"
                              >
                                View Result →
                              </Link>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </>
            )}

            {activeTab === 'settings' && (
              <>
                <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6 border border-gray-100">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-0 mb-4 sm:mb-6">
                    <h2 className="text-lg sm:text-xl font-semibold text-gray-800">Profile Information</h2>
                    {!isEditing && (
                      <Button
                        onClick={() => setIsEditing(true)}
                        variant="outline"
                        size="sm"
                      >
                        <FaEdit className="mr-1" /> Edit Profile
                      </Button>
                    )}
                  </div>

                  {isEditing ? (
                    <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
                      <Input
                        label="Full Name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Enter your name"
                        required
                      />
                      <Input
                        label="Bio"
                        name="bio"
                        value={formData.bio}
                        onChange={handleChange}
                        placeholder="Tell us about yourself"
                      />
                      <Input
                        label="Location"
                        name="location"
                        value={formData.location}
                        onChange={handleChange}
                        placeholder="Your location"
                      />
                      <Input
                        label="Website"
                        name="website"
                        value={formData.website}
                        onChange={handleChange}
                        placeholder="Your website URL"
                      />
                      <Input
                        label="Profile Picture URL"
                        name="profilePic"
                        value={formData.profilePic}
                        onChange={handleChange}
                        placeholder="https://example.com/photo.jpg"
                      />
                      <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 pt-2">
                        <Button
                          type="submit"
                          variant="primary"
                          isLoading={updatePending}
                          loadingText="Saving..."
                        >
                          Save Changes
                        </Button>
                        <Button
                          type="button"
                          variant="secondary"
                          onClick={handleCancel}
                        >
                          Cancel
                        </Button>
                      </div>
                    </form>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                      <div>
                        <p className="text-xs sm:text-sm text-gray-500">Full Name</p>
                        <p className="font-medium text-gray-800 text-sm sm:text-base">{userData?.name}</p>
                      </div>
                      <div>
                        <p className="text-xs sm:text-sm text-gray-500">Email Address</p>
                        <p className="font-medium text-gray-800 text-sm sm:text-base">{userData?.email}</p>
                      </div>
                      <div>
                        <p className="text-xs sm:text-sm text-gray-500">Role</p>
                        <p className="font-medium text-gray-800 capitalize text-sm sm:text-base">{userData?.role || 'User'}</p>
                      </div>
                      <div>
                        <p className="text-xs sm:text-sm text-gray-500">Member Since</p>
                        <p className="font-medium text-gray-800 text-sm sm:text-base">
                          {userData?.createdAt ? new Date(userData.createdAt).toLocaleDateString() : 'N/A'}
                        </p>
                      </div>
                      <div className="sm:col-span-2">
                        <p className="text-xs sm:text-sm text-gray-500">Bio</p>
                        <p className="font-medium text-gray-800 text-sm sm:text-base">{formData.bio || 'No bio set'}</p>
                      </div>
                      <div>
                        <p className="text-xs sm:text-sm text-gray-500">Location</p>
                        <p className="font-medium text-gray-800 text-sm sm:text-base">{formData.location || 'Not set'}</p>
                      </div>
                      <div>
                        <p className="text-xs sm:text-sm text-gray-500">Website</p>
                        <p className="font-medium text-gray-800 text-sm sm:text-base">{formData.website || 'Not set'}</p>
                      </div>
                    </div>
                  )}
                </div>

                <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6 border border-gray-100 mt-4 sm:mt-6">
                  <h2 className="text-lg sm:text-xl font-semibold text-gray-800 mb-4 sm:mb-6">Change Password 🔒</h2>

                  <form onSubmit={handlePasswordSubmit} className="space-y-3 sm:space-y-4">
                    <Input
                      label="Current Password"
                      name="oldPassword"
                      type="password"
                      icon={<FaLock className="text-gray-400" />}
                      value={passwordData.oldPassword}
                      onChange={handlePasswordChange}
                      onBlur={handlePasswordBlur}
                      error={passwordErrors.oldPassword}
                      touched={touched.oldPassword}
                      placeholder="Enter current password"
                      required
                    />
                    <Input
                      label="New Password"
                      name="newPassword"
                      type="password"
                      icon={<FaLock className="text-gray-400" />}
                      value={passwordData.newPassword}
                      onChange={handlePasswordChange}
                      onBlur={handlePasswordBlur}
                      error={passwordErrors.newPassword}
                      touched={touched.newPassword}
                      placeholder="Min 6 characters"
                      required
                    />
                    <Input
                      label="Confirm New Password"
                      name="confirmPassword"
                      type="password"
                      icon={<FaLock className="text-gray-400" />}
                      value={passwordData.confirmPassword}
                      onChange={handlePasswordChange}
                      onBlur={handlePasswordBlur}
                      error={passwordErrors.confirmPassword}
                      touched={touched.confirmPassword}
                      placeholder="Confirm new password"
                      required
                    />
                    <Button
                      type="submit"
                      variant="primary"
                      isLoading={passwordPending}
                      loadingText="Changing..."
                    >
                      Change Password
                    </Button>
                  </form>
                </div>
              </>
            )}
          </div>

          <div className="lg:col-span-1">
            <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg p-4 sm:p-6 text-white lg:sticky top-6">
              <h3 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4 flex items-center gap-2">
                <FaTrophy /> Quiz Stats
              </h3>

              <div className="space-y-2 sm:space-y-3">
                <div className="flex justify-between items-center bg-white/10 rounded-lg p-2.5 sm:p-3 hover:bg-white/20 transition-colors cursor-default">
                  <span className="text-xs sm:text-sm opacity-90">Total Attempts</span>
                  <span className="font-bold text-base sm:text-lg">{totalAttempts}</span>
                </div>
                <div className="flex justify-between items-center bg-white/10 rounded-lg p-2.5 sm:p-3 hover:bg-white/20 transition-colors cursor-default">
                  <span className="text-xs sm:text-sm opacity-90">Completed</span>
                  <span className="font-bold text-base sm:text-lg">{completedAttempts}</span>
                </div>
                <div className="flex justify-between items-center bg-white/10 rounded-lg p-2.5 sm:p-3 hover:bg-white/20 transition-colors cursor-default">
                  <span className="text-xs sm:text-sm opacity-90">Quizzes Taken</span>
                  <span className="font-bold text-base sm:text-lg">{totalQuizzes}</span>
                </div>
                <div className="flex justify-between items-center bg-white/10 rounded-lg p-2.5 sm:p-3 hover:bg-white/20 transition-colors cursor-default">
                  <span className="text-xs sm:text-sm opacity-90">Passed</span>
                  <span className="font-bold text-base sm:text-lg text-green-300">{passedQuizzes}</span>
                </div>
                <div className="flex justify-between items-center bg-white/10 rounded-lg p-2.5 sm:p-3 hover:bg-white/20 transition-colors cursor-default">
                  <span className="text-xs sm:text-sm opacity-90">Failed</span>
                  <span className="font-bold text-base sm:text-lg text-red-300">{failedQuizzes}</span>
                </div>
                <div className="flex justify-between items-center bg-white/10 rounded-lg p-2.5 sm:p-3 hover:bg-white/20 transition-colors cursor-default">
                  <span className="text-xs sm:text-sm opacity-90">Average Score</span>
                  <span className="font-bold text-base sm:text-lg">{averageScore.toFixed(1)}%</span>
                </div>
                <div className="flex justify-between items-center bg-white/10 rounded-lg p-2.5 sm:p-3 hover:bg-white/20 transition-colors cursor-default">
                  <span className="text-xs sm:text-sm opacity-90">Best Score</span>
                  <span className="font-bold text-base sm:text-lg text-yellow-300">{bestScore.toFixed(1)}%</span>
                </div>
              </div>

              <Link
                to="/quizzes"
                className="mt-3 sm:mt-4 block w-full text-center bg-white text-blue-600 py-2 rounded-lg font-semibold hover:bg-blue-50 transition-colors text-sm sm:text-base"
              >
                <FaBookOpen className="inline mr-2" /> Browse Quizzes
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;