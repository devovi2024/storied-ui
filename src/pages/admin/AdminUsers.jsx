import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  FaUsers, 
  FaSearch, 
  FaFilter,
  FaTimes,
  FaTrash,
  FaEdit,
  FaUserShield,
  FaUser,
  FaBan,
  FaCheckCircle,
  FaSpinner,
  FaEnvelope,
  FaCalendarAlt
} from 'react-icons/fa';
import { 
  useUsers, 
  useUpdateUserRole, 
  useDeleteUser 
} from '../../hooks/useAdmin';
import Skeleton from '../../components/common/Skeleton';
import Button from '../../components/common/Button';

const AdminUsers = () => {
  const [page, setPage] = useState(1);
  const [roleFilter, setRoleFilter] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [searchInput, setSearchInput] = useState('');

  const { data, isLoading, isError } = useUsers({ 
    page, 
    limit: 10, 
    role: roleFilter || undefined,
    search: searchTerm || undefined
  });
  
  const { mutate: updateRole, isPending: updatingRole } = useUpdateUserRole();
  const { mutate: deleteUser, isPending: deleting } = useDeleteUser();

  const users = data?.users || [];
  const total = data?.total || 0;
  const totalPages = data?.totalPages || 0;

  const handleSearch = (e) => {
    e.preventDefault();
    setSearchTerm(searchInput);
    setPage(1);
  };

  const clearSearch = () => {
    setSearchInput('');
    setSearchTerm('');
    setPage(1);
  };

  const handleRoleChange = (userId, newRole) => {
    if (window.confirm(`Change this user's role to "${newRole}"?`)) {
      updateRole({ id: userId, role: newRole });
    }
  };

  const handleDelete = (userId, userName) => {
    if (window.confirm(`Are you sure you want to permanently delete "${userName}"? This action cannot be undone.`)) {
      deleteUser(userId);
    }
  };

  // Role badge colors
  const roleColors = {
    admin: 'bg-violet-100 text-violet-700',
    user: 'bg-blue-100 text-blue-700'
  };

  if (isLoading) {
    return (
      <div className="p-4 md:p-6">
        <div className="flex justify-between items-center mb-6">
          <Skeleton variant="title" width="200px" />
          <Skeleton variant="button" width="150px" />
        </div>
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-sm border border-indigo-100/30">
          <div className="space-y-4">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="flex items-center gap-4 p-3 bg-indigo-50/50 rounded-xl">
                <Skeleton variant="avatar" className="w-10 h-10 rounded-full" />
                <div className="flex-1">
                  <Skeleton variant="title" width="60%" />
                  <Skeleton width="40%" />
                </div>
                <Skeleton width="80px" />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="text-center py-12">
        <p className="text-rose-500">Failed to load users. Please try again.</p>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-800 flex items-center gap-2">
            <FaUsers className="text-indigo-500" />
            Users
          </h1>
          <p className="text-slate-500 text-sm">Manage all registered users</p>
        </div>
        <div className="flex items-center gap-2 text-sm text-slate-500 bg-white/70 backdrop-blur-sm px-4 py-2 rounded-xl border border-indigo-100/30">
          <span className="font-medium text-slate-700">{total}</span>
          <span>total users</span>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 shadow-sm border border-indigo-100/30 mb-6">
        <div className="flex flex-col md:flex-row md:items-center gap-4">
          <form onSubmit={handleSearch} className="flex-1 flex gap-2">
            <div className="relative flex-1">
              <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search users by name or email..."
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-indigo-200/50 rounded-xl focus:ring-2 focus:ring-indigo-400 focus:border-transparent bg-white/70 backdrop-blur-sm text-sm"
              />
              {searchInput && (
                <button
                  type="button"
                  onClick={clearSearch}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  <FaTimes />
                </button>
              )}
            </div>
            <Button type="submit" variant="primary" size="sm">Search</Button>
          </form>

          <div className="flex items-center gap-3">
            <FaFilter className="text-slate-400" />
            <select
              value={roleFilter}
              onChange={(e) => { setRoleFilter(e.target.value); setPage(1); }}
              className="border border-indigo-200/50 rounded-xl px-3 py-2 bg-white/70 backdrop-blur-sm focus:ring-2 focus:ring-indigo-400 text-sm"
            >
              <option value="">All Roles</option>
              <option value="admin">Admin</option>
              <option value="user">User</option>
            </select>
          </div>
        </div>
      </div>

      {/* Users Table */}
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-sm border border-indigo-100/30 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-indigo-50/50 border-b border-indigo-100/50">
              <tr>
                <th className="text-left p-3 font-semibold text-slate-600">#</th>
                <th className="text-left p-3 font-semibold text-slate-600">User</th>
                <th className="text-left p-3 font-semibold text-slate-600 hidden md:table-cell">Email</th>
                <th className="text-left p-3 font-semibold text-slate-600">Role</th>
                <th className="text-left p-3 font-semibold text-slate-600 hidden lg:table-cell">Joined</th>
                <th className="text-left p-3 font-semibold text-slate-600">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center py-8 text-slate-400">
                    No users found.
                  </td>
                </tr>
              ) : (
                users.map((user, index) => (
                  <tr key={user._id} className="border-b border-indigo-50/50 hover:bg-indigo-50/30 transition-colors">
                    <td className="p-3 text-slate-500">{(page - 1) * 10 + index + 1}</td>
                    <td className="p-3">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-100 to-violet-100 flex items-center justify-center text-indigo-700 font-bold text-sm shadow-inner flex-shrink-0">
                          {user.name?.charAt(0)?.toUpperCase() || 'U'}
                        </div>
                        <span className="font-medium text-slate-700">{user.name}</span>
                      </div>
                    </td>
                    <td className="p-3 text-slate-600 hidden md:table-cell">
                      <div className="flex items-center gap-2">
                        <FaEnvelope className="text-slate-400 text-xs" />
                        {user.email}
                      </div>
                    </td>
                    <td className="p-3">
                      <div className="flex items-center gap-2">
                        <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${roleColors[user.role] || 'bg-slate-100 text-slate-600'}`}>
                          {user.role}
                        </span>
                        {user.role === 'admin' && (
                          <FaUserShield className="text-violet-500 text-xs" />
                        )}
                      </div>
                    </td>
                    <td className="p-3 text-slate-500 hidden lg:table-cell">
                      <div className="flex items-center gap-2">
                        <FaCalendarAlt className="text-slate-400 text-xs" />
                        {new Date(user.createdAt).toLocaleDateString()}
                      </div>
                    </td>
                    <td className="p-3">
                      <div className="flex items-center gap-2 flex-wrap">
                        {/* Role Change */}
                        <div className="relative">
                          <select
                            onChange={(e) => handleRoleChange(user._id, e.target.value)}
                            value={user.role}
                            disabled={updatingRole}
                            className="text-xs border border-indigo-200/50 rounded-lg px-2 py-1 bg-white/70 focus:ring-1 focus:ring-indigo-400 disabled:opacity-50"
                          >
                            <option value="user">User</option>
                            <option value="admin">Admin</option>
                          </select>
                        </div>

                        {/* Delete */}
                        <button
                          onClick={() => handleDelete(user._id, user.name)}
                          disabled={deleting}
                          className="text-rose-500 hover:text-rose-600 transition-colors disabled:opacity-50"
                          title="Delete User"
                        >
                          <FaTrash />
                        </button>

                        <Link to={`/admin/users/${user._id}`} className="text-slate-400 hover:text-indigo-600 transition-colors" title="View Details">
                          <FaEdit />
                        </Link>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-between items-center p-4 border-t border-indigo-100/50">
            <span className="text-sm text-slate-500">Showing {((page - 1) * 10) + 1} - {Math.min(page * 10, total)} of {total}</span>
            <div className="flex gap-2">
              <button
                onClick={() => setPage(p => Math.max(1, p - 1))}
                disabled={page === 1}
                className="px-3 py-1 border border-indigo-200/50 rounded-lg disabled:opacity-50 hover:bg-indigo-50 transition-colors text-sm"
              >
                Prev
              </button>
              <span className="px-3 py-1 text-sm font-medium text-indigo-600">{page}</span>
              <button
                onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                className="px-3 py-1 border border-indigo-200/50 rounded-lg disabled:opacity-50 hover:bg-indigo-50 transition-colors text-sm"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminUsers;