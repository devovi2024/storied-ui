import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  FaComments, 
  FaSearch, 
  FaFilter,
  FaTimes,
  FaCheck,
  FaTrash,
  FaBan,
  FaEye,
  FaEyeSlash,
  FaSpinner,
  FaClock
} from 'react-icons/fa';
import { 
  useComments, 
  useApproveComment, 
  useDeleteComment, 
  useMarkSpam,
  usePendingComments 
} from '../../hooks/useAdmin';
import Skeleton from '../../components/common/Skeleton';
import Button from '../../components/common/Button';
import Loader from '../../components/common/Loader';

const AdminComments = () => {
  const [page, setPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [searchInput, setSearchInput] = useState('');

  const { data, isLoading, isError } = useComments({ 
    page, 
    limit: 10, 
    status: statusFilter || undefined,
    search: searchTerm || undefined
  });
  
  const { mutate: approveComment, isPending: approving } = useApproveComment();
  const { mutate: deleteComment, isPending: deleting } = useDeleteComment();
  const { mutate: markSpam, isPending: spamming } = useMarkSpam();

  const comments = data?.comments || [];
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

  const handleApprove = (id) => {
    if (window.confirm('Approve this comment?')) {
      approveComment(id);
    }
  };

  const handleDelete = (id) => {
    if (window.confirm('Permanently delete this comment?')) {
      deleteComment(id);
    }
  };

  const handleMarkSpam = (id) => {
    if (window.confirm('Mark this comment as spam?')) {
      markSpam(id);
    }
  };

  // Status badge colors
  const statusColors = {
    pending: 'bg-amber-100 text-amber-700',
    approved: 'bg-emerald-100 text-emerald-700',
    spam: 'bg-rose-100 text-rose-700',
    deleted: 'bg-slate-100 text-slate-400'
  };

  if (isLoading) {
    return (
      <div className="p-6">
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
        <p className="text-rose-500">Failed to load comments. Please try again.</p>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-800 flex items-center gap-2">
            <FaComments className="text-indigo-500" />
            Comments
          </h1>
          <p className="text-slate-500 text-sm">Moderate all user comments</p>
        </div>
        <Link to="/admin/comments/pending" className="flex items-center gap-2 bg-amber-100 hover:bg-amber-200 text-amber-700 px-4 py-2 rounded-xl transition-colors shadow-sm text-sm font-medium">
          <FaClock /> Pending Moderation
        </Link>
      </div>

      {/* Filters & Search */}
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 shadow-sm border border-indigo-100/30 mb-6">
        <div className="flex flex-col md:flex-row md:items-center gap-4">
          <form onSubmit={handleSearch} className="flex-1 flex gap-2">
            <div className="relative flex-1">
              <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search comments by content..."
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
              value={statusFilter}
              onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}
              className="border border-indigo-200/50 rounded-xl px-3 py-2 bg-white/70 backdrop-blur-sm focus:ring-2 focus:ring-indigo-400 text-sm"
            >
              <option value="">All Status</option>
              <option value="pending">Pending</option>
              <option value="approved">Approved</option>
              <option value="spam">Spam</option>
              <option value="deleted">Deleted</option>
            </select>
          </div>
        </div>
      </div>

      {/* Comments Table */}
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-sm border border-indigo-100/30 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-indigo-50/50 border-b border-indigo-100/50">
              <tr>
                <th className="text-left p-3 font-semibold text-slate-600">#</th>
                <th className="text-left p-3 font-semibold text-slate-600">Content</th>
                <th className="text-left p-3 font-semibold text-slate-600 hidden md:table-cell">Author</th>
                <th className="text-left p-3 font-semibold text-slate-600 hidden lg:table-cell">Post</th>
                <th className="text-left p-3 font-semibold text-slate-600">Status</th>
                <th className="text-left p-3 font-semibold text-slate-600 hidden sm:table-cell">Date</th>
                <th className="text-left p-3 font-semibold text-slate-600">Actions</th>
              </tr>
            </thead>
            <tbody>
              {comments.length === 0 ? (
                <tr>
                  <td colSpan="7" className="text-center py-8 text-slate-400">
                    No comments found.
                  </td>
                </tr>
              ) : (
                comments.map((comment, index) => (
                  <tr key={comment._id} className="border-b border-indigo-50/50 hover:bg-indigo-50/30 transition-colors">
                    <td className="p-3 text-slate-500">{(page - 1) * 10 + index + 1}</td>
                    <td className="p-3 text-slate-700 truncate max-w-[200px]">
                      {comment.content}
                    </td>
                    <td className="p-3 text-slate-600 hidden md:table-cell">{comment.author?.name || 'Unknown'}</td>
                    <td className="p-3 text-slate-600 hidden lg:table-cell">
                      <Link to={`/posts/${comment.post?.slug}`} className="hover:text-indigo-600" target="_blank">
                        {comment.post?.title || 'Unknown'}
                      </Link>
                    </td>
                    <td className="p-3">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${statusColors[comment.status] || 'bg-slate-100 text-slate-600'}`}>
                        {comment.status}
                      </span>
                    </td>
                    <td className="p-3 text-slate-500 hidden sm:table-cell">
                      {new Date(comment.createdAt).toLocaleDateString()}
                    </td>
                    <td className="p-3">
                      <div className="flex items-center gap-2 flex-wrap">
                        {comment.status === 'pending' && (
                          <button
                            onClick={() => handleApprove(comment._id)}
                            disabled={approving}
                            className="text-emerald-500 hover:text-emerald-600 transition-colors disabled:opacity-50"
                            title="Approve"
                          >
                            <FaCheck />
                          </button>
                        )}
                        <button
                          onClick={() => handleMarkSpam(comment._id)}
                          disabled={spamming}
                          className="text-amber-500 hover:text-amber-600 transition-colors disabled:opacity-50"
                          title="Mark as Spam"
                        >
                          <FaBan />
                        </button>
                        <button
                          onClick={() => handleDelete(comment._id)}
                          disabled={deleting}
                          className="text-rose-500 hover:text-rose-600 transition-colors disabled:opacity-50"
                          title="Delete"
                        >
                          <FaTrash />
                        </button>
                        <Link to={`/admin/comments/${comment._id}`} className="text-slate-400 hover:text-indigo-600 transition-colors" title="View">
                          <FaEye />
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

export default AdminComments;