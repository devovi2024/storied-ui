import React from 'react';
import { Link } from 'react-router-dom';
import { 
  FaUsers, 
  FaFileAlt, 
  FaComments, 
  FaEye,
  FaUserPlus,
  FaClock,
  FaStar,
  FaSpinner,
  FaCalendarAlt,
  FaPenFancy,
  FaNewspaper
} from 'react-icons/fa';
import { useStats, useRecentActivity, useTopPosts } from '../../hooks/useAdmin';
import Skeleton from '../../components/common/Skeleton';

// Premium African-inspired Admin Dashboard
const AdminDashboard = () => {
  const { data: statsData, isLoading: statsLoading } = useStats();
  const { data: activityData, isLoading: activityLoading } = useRecentActivity();
  const { data: topPostsData, isLoading: topPostsLoading } = useTopPosts(5);

  if (statsLoading) {
    return (
      <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="bg-amber-50/80 rounded-2xl p-6 shadow-xl border border-amber-200/30 backdrop-blur-sm">
            <Skeleton variant="title" width="60%" className="bg-amber-200/50" />
            <Skeleton variant="title" width="40%" className="mt-2 bg-amber-300/50" />
          </div>
        ))}
      </div>
    );
  }

  const stats = statsData?.stats || {};
  const activity = activityData?.activity || {};
  const topPosts = topPostsData?.posts || [];

  const statCards = [
    {
      title: 'Total Users',
      value: stats.users || 0,
      icon: <FaUsers className="text-4xl text-amber-600" />,
      bg: 'from-amber-100 to-amber-200',
      border: 'border-amber-300/50'
    },
    {
      title: 'Total Posts',
      value: stats.posts || 0,
      icon: <FaFileAlt className="text-4xl text-emerald-600" />,
      bg: 'from-emerald-100 to-emerald-200',
      border: 'border-emerald-300/50'
    },
    {
      title: 'Total Comments',
      value: stats.comments || 0,
      icon: <FaComments className="text-4xl text-purple-600" />,
      bg: 'from-purple-100 to-purple-200',
      border: 'border-purple-300/50'
    },
    {
      title: 'Total Views',
      value: stats.views || 0,
      icon: <FaEye className="text-4xl text-orange-600" />,
      bg: 'from-orange-100 to-orange-200',
      border: 'border-orange-300/50'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50/30 to-amber-100/50 p-6 font-serif relative overflow-hidden">
      {/* Decorative African Pattern (subtle background) */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute top-0 left-0 w-64 h-64 bg-[radial-gradient(circle_at_30%_30%,#D4AF37_2px,transparent_2px)] bg-[length:40px_40px]"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-[radial-gradient(circle_at_70%_70%,#8D6E63_2px,transparent_2px)] bg-[length:60px_60px]"></div>
      </div>

      <div className="relative z-10">
        {/* Header */}
        <div className="mb-10 flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-amber-900 tracking-tight flex items-center gap-3">
              <span className="bg-gradient-to-r from-amber-600 to-yellow-600 bg-clip-text text-transparent">Dashboard</span>
              <span className="text-3xl">👑</span>
            </h1>
            <p className="text-amber-700/80 text-lg mt-1 flex items-center gap-2">
              <span className="w-8 h-0.5 bg-amber-400 inline-block"></span>
              Welcome back, Admin — your kingdom awaits
            </p>
          </div>
          <div className="mt-4 md:mt-0 flex items-center gap-3 bg-white/60 backdrop-blur-sm px-4 py-2 rounded-full shadow-md border border-amber-200/50">
            <FaCalendarAlt className="text-amber-600" />
            <span className="text-amber-800 font-medium">{new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {statCards.map((card, idx) => (
            <div
              key={idx}
              className={`group relative bg-gradient-to-br ${card.bg} rounded-2xl p-6 shadow-xl border ${card.border} backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:-translate-y-1`}
            >
              <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-amber-200/30 to-transparent rounded-full blur-2xl -z-10"></div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm uppercase tracking-wider text-amber-800/70 font-medium">{card.title}</p>
                  <p className="text-4xl font-bold text-amber-900 mt-1">{card.value}</p>
                </div>
                <div className="bg-white/60 p-3 rounded-full shadow-inner">
                  {card.icon}
                </div>
              </div>
              <div className="mt-3 flex items-center gap-1 text-amber-700/60 text-xs">
                <span className="w-6 h-0.5 bg-amber-400/50 inline-block"></span>
                <span>+12% this week</span>
              </div>
            </div>
          ))}
        </div>

        {/* Secondary Stats (Pending, Drafts, New Users) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="relative bg-gradient-to-br from-yellow-50 to-yellow-100/50 rounded-2xl p-6 border border-yellow-200/50 shadow-lg hover:shadow-xl transition-shadow group">
            <div className="absolute top-0 right-0 w-16 h-16 bg-yellow-200/30 rounded-full blur-2xl"></div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-yellow-800/70 font-medium">Pending Comments</p>
                <p className="text-3xl font-bold text-yellow-700 mt-1">{stats.pendingComments || 0}</p>
              </div>
              <div className="bg-yellow-200/50 p-3 rounded-full">
                <FaClock className="text-yellow-700 text-2xl" />
              </div>
            </div>
            <Link to="/admin/comments" className="mt-3 inline-block text-sm font-medium text-yellow-700 hover:text-yellow-800 underline-offset-2 hover:underline transition-colors">
              Moderate Now →
            </Link>
          </div>

          <div className="relative bg-gradient-to-br from-gray-100 to-gray-200/50 rounded-2xl p-6 border border-gray-200/50 shadow-lg hover:shadow-xl transition-shadow group">
            <div className="absolute top-0 right-0 w-16 h-16 bg-gray-300/30 rounded-full blur-2xl"></div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-700/70 font-medium">Draft Posts</p>
                <p className="text-3xl font-bold text-gray-700 mt-1">{stats.draftPosts || 0}</p>
              </div>
              <div className="bg-gray-200/50 p-3 rounded-full">
                <FaFileAlt className="text-gray-700 text-2xl" />
              </div>
            </div>
            <Link to="/admin/posts" className="mt-3 inline-block text-sm font-medium text-gray-700 hover:text-gray-800 underline-offset-2 hover:underline transition-colors">
              View Drafts →
            </Link>
          </div>

          <div className="relative bg-gradient-to-br from-green-50 to-green-100/50 rounded-2xl p-6 border border-green-200/50 shadow-lg hover:shadow-xl transition-shadow group">
            <div className="absolute top-0 right-0 w-16 h-16 bg-green-200/30 rounded-full blur-2xl"></div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-green-800/70 font-medium">New Users Today</p>
                <p className="text-3xl font-bold text-green-700 mt-1">{stats.newUsersToday || 0}</p>
              </div>
              <div className="bg-green-200/50 p-3 rounded-full">
                <FaUserPlus className="text-green-700 text-2xl" />
              </div>
            </div>
            <Link to="/admin/users" className="mt-3 inline-block text-sm font-medium text-green-700 hover:text-green-800 underline-offset-2 hover:underline transition-colors">
              View All Users →
            </Link>
          </div>
        </div>

        {/* Journal & Activity Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Journal (Top Posts) */}
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl border border-amber-200/30 p-6 transition-all hover:shadow-amber-200/20">
            <div className="flex items-center gap-3 mb-6">
              <FaNewspaper className="text-amber-600 text-2xl" />
              <h2 className="text-2xl font-bold text-amber-900">Journal Entries</h2>
              <span className="ml-auto text-xs text-amber-600 bg-amber-100 px-3 py-1 rounded-full">Top 5</span>
            </div>
            {topPostsLoading ? (
              <div className="space-y-4">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="flex items-center gap-4 p-3 bg-amber-50/50 rounded-xl">
                    <Skeleton variant="avatar" className="w-10 h-10 rounded-full bg-amber-200/50" />
                    <div className="flex-1">
                      <Skeleton variant="title" width="70%" className="bg-amber-200/50" />
                      <Skeleton width="40%" className="bg-amber-200/30" />
                    </div>
                  </div>
                ))}
              </div>
            ) : topPosts.length === 0 ? (
              <p className="text-amber-600/60 text-center py-8">No journal entries yet.</p>
            ) : (
              <div className="space-y-4">
                {topPosts.map((post, index) => (
                  <div
                    key={post._id}
                    className="group flex items-center gap-4 p-3 rounded-xl bg-gradient-to-r from-amber-50/50 to-transparent hover:from-amber-100/50 transition-all duration-300 border border-transparent hover:border-amber-200/50"
                  >
                    <span className="flex-shrink-0 w-8 h-8 rounded-full bg-amber-200 flex items-center justify-center text-amber-800 font-bold text-sm shadow-inner">
                      {index + 1}
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-amber-900 truncate">{post.title}</p>
                      <div className="flex items-center gap-3 text-xs text-amber-600/70">
                        <span>By {post.author?.name || 'Unknown'}</span>
                        <span>•</span>
                        <span>👁️ {post.views || 0}</span>
                        <span>💬 {post.commentsCount || 0}</span>
                      </div>
                    </div>
                    <div className="flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Link to={`/admin/posts/${post._id}`} className="text-amber-600 hover:text-amber-800">
                        <FaPenFancy />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
            <Link to="/admin/posts" className="mt-6 inline-block text-sm font-medium text-amber-700 hover:text-amber-800 underline-offset-2 hover:underline transition-colors">
              View All Journal Entries →
            </Link>
          </div>

          {/* Recent Activity */}
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl border border-amber-200/30 p-6 transition-all hover:shadow-amber-200/20">
            <div className="flex items-center gap-3 mb-6">
              <FaClock className="text-amber-600 text-2xl" />
              <h2 className="text-2xl font-bold text-amber-900">Recent Activity</h2>
            </div>
            {activityLoading ? (
              <div className="space-y-4">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="flex items-center gap-4 p-3 bg-amber-50/50 rounded-xl">
                    <Skeleton variant="avatar" className="w-10 h-10 rounded-full bg-amber-200/50" />
                    <div className="flex-1">
                      <Skeleton variant="title" width="60%" className="bg-amber-200/50" />
                      <Skeleton width="30%" className="bg-amber-200/30" />
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                {activity.newUsers?.slice(0, 3).map((user) => (
                  <div key={user._id} className="flex items-center gap-3 p-3 bg-blue-50/60 rounded-xl border border-blue-100/50">
                    <div className="w-10 h-10 rounded-full bg-blue-200 flex items-center justify-center text-blue-700 font-bold text-sm shadow-inner">
                      {user.name?.charAt(0)?.toUpperCase() || 'U'}
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-gray-800">{user.name}</p>
                      <p className="text-xs text-blue-600/70">Joined as new user</p>
                    </div>
                    <span className="text-xs text-gray-400">{new Date(user.createdAt).toLocaleDateString()}</span>
                  </div>
                ))}
                {activity.newPosts?.slice(0, 3).map((post) => (
                  <div key={post._id} className="flex items-center gap-3 p-3 bg-green-50/60 rounded-xl border border-green-100/50">
                    <FaFileAlt className="text-green-600 text-lg flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-gray-800 truncate">{post.title}</p>
                      <p className="text-xs text-green-600/70">New post by {post.author?.name || 'Unknown'}</p>
                    </div>
                    <span className="text-xs text-gray-400">{new Date(post.createdAt).toLocaleDateString()}</span>
                  </div>
                ))}
                {activity.newComments?.slice(0, 3).map((comment) => (
                  <div key={comment._id} className="flex items-center gap-3 p-3 bg-purple-50/60 rounded-xl border border-purple-100/50">
                    <FaComments className="text-purple-600 text-lg flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-gray-800 truncate">{comment.content}</p>
                      <p className="text-xs text-purple-600/70">Comment by {comment.author?.name || 'Unknown'}</p>
                    </div>
                    <span className="text-xs text-gray-400">{new Date(comment.createdAt).toLocaleDateString()}</span>
                  </div>
                ))}
                {activity.newUsers?.length === 0 && activity.newPosts?.length === 0 && activity.newComments?.length === 0 && (
                  <p className="text-amber-600/60 text-center py-8">No recent activity.</p>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Footer signature */}
        <div className="mt-12 text-center text-amber-700/40 text-sm border-t border-amber-200/20 pt-6">
          <span>✦ Premium African Dashboard — Designed with heritage & elegance ✦</span>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;