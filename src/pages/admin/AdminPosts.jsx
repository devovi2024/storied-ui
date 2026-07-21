import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  FaPlus, 
  FaEdit, 
  FaTrash, 
  FaEye, 
  FaSearch, 
  FaFilter,
  FaTimes,
  FaCheck,
  FaStar,
  FaRegStar,
  FaFileAlt,
  FaImage,
  FaTags,
  FaFolderOpen,
  FaSpinner,
  FaSave,
  FaTimesCircle
} from 'react-icons/fa';
import { 
  useAdminPosts, 
  useDeletePost, 
  useChangePostStatus, 
  useToggleFeatured,
  useCreatePost,
  useCategories,
  useTags
} from '../../hooks/useBlog';
import Skeleton from '../../components/common/Skeleton';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';

const AdminPosts = () => {
  const [page, setPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [searchInput, setSearchInput] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    excerpt: '',
    featuredImage: '',
    category: '',
    tags: [],
    status: 'draft',
    isFeatured: false
  });
  const [formErrors, setFormErrors] = useState({});
  const [selectedTags, setSelectedTags] = useState([]);

  const { data, isLoading, isError } = useAdminPosts({ 
    page, 
    limit: 10, 
    status: statusFilter || undefined,
    search: searchTerm || undefined
  });
  const { mutate: deletePost, isPending: deleting } = useDeletePost();
  const { mutate: changeStatus, isPending: changingStatus } = useChangePostStatus();
  const { mutate: toggleFeatured, isPending: togglingFeatured } = useToggleFeatured();
  const { mutate: createPost, isPending: creating } = useCreatePost();
  const { data: categoriesData } = useCategories();
  const { data: tagsData } = useTags();

  const posts = data?.posts || [];
  const total = data?.total || 0;
  const totalPages = data?.totalPages || 0;
  const categories = categoriesData?.categories || [];
  const tags = tagsData?.tags || [];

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

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      deletePost(id);
    }
  };

  const handleStatusChange = (id, newStatus) => {
    changeStatus({ id, status: newStatus });
  };

  const handleToggleFeatured = (id) => {
    toggleFeatured(id);
  };

  const openCreateModal = () => {
    setFormData({
      title: '',
      content: '',
      excerpt: '',
      featuredImage: '',
      category: '',
      tags: [],
      status: 'draft',
      isFeatured: false
    });
    setSelectedTags([]);
    setFormErrors({});
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setFormData({
      title: '',
      content: '',
      excerpt: '',
      featuredImage: '',
      category: '',
      tags: [],
      status: 'draft',
      isFeatured: false
    });
    setSelectedTags([]);
    setFormErrors({});
  };

  const handleFormChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleTagToggle = (tagId) => {
    setSelectedTags(prev => {
      if (prev.includes(tagId)) {
        return prev.filter(id => id !== tagId);
      } else {
        return [...prev, tagId];
      }
    });
  };

  const validateForm = () => {
    const errors = {};
    if (!formData.title.trim()) errors.title = 'Title is required';
    if (formData.title.length < 5) errors.title = 'Title must be at least 5 characters';
    if (!formData.content.trim()) errors.content = 'Content is required';
    if (formData.content.length < 20) errors.content = 'Content must be at least 20 characters';
    if (!formData.category) errors.category = 'Please select a category';
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleCreatePost = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    const postData = {
      ...formData,
      tags: selectedTags
    };

    createPost(postData, {
      onSuccess: () => {
        closeModal();
      }
    });
  };

  const statusColors = {
    draft: 'bg-slate-100 text-slate-600',
    published: 'bg-emerald-100 text-emerald-700',
    archived: 'bg-amber-100 text-amber-700'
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
        <p className="text-rose-500">Failed to load posts. Please try again.</p>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-800 flex items-center gap-2">
            <FaFileAlt className="text-indigo-500" />
            Posts
          </h1>
          <p className="text-slate-500 text-sm">Manage all blog posts</p>
        </div>
        <button
          onClick={openCreateModal}
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-xl transition-colors shadow-sm hover:shadow-md text-sm font-medium"
        >
          <FaPlus /> New Post
        </button>
      </div>

      <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 shadow-sm border border-indigo-100/30 mb-6">
        <div className="flex flex-col md:flex-row md:items-center gap-4">
          <form onSubmit={handleSearch} className="flex-1 flex gap-2">
            <div className="relative flex-1">
              <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search posts by title..."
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
              <option value="draft">Draft</option>
              <option value="published">Published</option>
              <option value="archived">Archived</option>
            </select>
          </div>
        </div>
      </div>

      <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-sm border border-indigo-100/30 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-indigo-50/50 border-b border-indigo-100/50">
              <tr>
                <th className="text-left p-3 font-semibold text-slate-600">#</th>
                <th className="text-left p-3 font-semibold text-slate-600">Title</th>
                <th className="text-left p-3 font-semibold text-slate-600 hidden md:table-cell">Author</th>
                <th className="text-left p-3 font-semibold text-slate-600 hidden lg:table-cell">Category</th>
                <th className="text-left p-3 font-semibold text-slate-600">Status</th>
                <th className="text-left p-3 font-semibold text-slate-600 hidden sm:table-cell">Views</th>
                <th className="text-left p-3 font-semibold text-slate-600">Featured</th>
                <th className="text-left p-3 font-semibold text-slate-600">Actions</th>
              </tr>
            </thead>
            <tbody>
              {posts.length === 0 ? (
                <tr>
                  <td colSpan="8" className="text-center py-8 text-slate-400">
                    No posts found. Create your first post!
                  </td>
                </tr>
              ) : (
                posts.map((post, index) => (
                  <tr key={post._id} className="border-b border-indigo-50/50 hover:bg-indigo-50/30 transition-colors">
                    <td className="p-3 text-slate-500">{(page - 1) * 10 + index + 1}</td>
                    <td className="p-3 font-medium text-slate-700 truncate max-w-[200px]">
                      <Link to={`/admin/posts/${post._id}`} className="hover:text-indigo-600">
                        {post.title}
                      </Link>
                    </td>
                    <td className="p-3 text-slate-600 hidden md:table-cell">{post.author?.name || 'Unknown'}</td>
                    <td className="p-3 text-slate-600 hidden lg:table-cell">{post.category?.name || 'Uncategorized'}</td>
                    <td className="p-3">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${statusColors[post.status] || 'bg-slate-100 text-slate-600'}`}>
                        {post.status}
                      </span>
                    </td>
                    <td className="p-3 text-slate-500 hidden sm:table-cell">{post.views || 0}</td>
                    <td className="p-3">
                      <button
                        onClick={() => handleToggleFeatured(post._id)}
                        disabled={togglingFeatured}
                        className="text-amber-400 hover:text-amber-500 transition-colors disabled:opacity-50"
                      >
                        {post.isFeatured ? <FaStar /> : <FaRegStar />}
                      </button>
                    </td>
                    <td className="p-3">
                      <div className="flex items-center gap-2 flex-wrap">
                        <Link to={`/posts/${post.slug}`} target="_blank" className="text-slate-400 hover:text-indigo-600 transition-colors" title="View">
                          <FaEye />
                        </Link>
                        <Link to={`/admin/posts/${post._id}/edit`} className="text-slate-400 hover:text-indigo-600 transition-colors" title="Edit">
                          <FaEdit />
                        </Link>
                        <button
                          onClick={() => handleDelete(post._id)}
                          disabled={deleting}
                          className="text-slate-400 hover:text-rose-500 transition-colors disabled:opacity-50"
                          title="Delete"
                        >
                          <FaTrash />
                        </button>
                        {post.status !== 'published' && (
                          <button
                            onClick={() => handleStatusChange(post._id, 'published')}
                            disabled={changingStatus}
                            className="text-emerald-400 hover:text-emerald-500 transition-colors disabled:opacity-50 text-xs"
                            title="Publish"
                          >
                            <FaCheck />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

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

      {/* ===== CREATE POST MODAL ===== */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/30 backdrop-blur-sm overflow-y-auto">
          <div className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 border border-indigo-100/50">
            <div className="flex items-center justify-between mb-4 sticky top-0 bg-white pb-4 border-b border-indigo-100/50">
              <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                <FaPlus className="text-indigo-500" />
                Create New Post
              </h2>
              <button
                onClick={closeModal}
                className="text-slate-400 hover:text-slate-600 transition-colors"
              >
                <FaTimesCircle size={24} />
              </button>
            </div>

            <form onSubmit={handleCreatePost} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Title <span className="text-rose-500">*</span>
                </label>
                <Input
                  name="title"
                  value={formData.title}
                  onChange={handleFormChange}
                  placeholder="Enter post title"
                  error={formErrors.title}
                  touched={true}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Content <span className="text-rose-500">*</span>
                </label>
                <textarea
                  name="content"
                  value={formData.content}
                  onChange={handleFormChange}
                  placeholder="Write your post content here..."
                  className={`w-full px-3 py-2 border rounded-xl focus:ring-2 focus:ring-indigo-400 focus:border-transparent bg-white/70 backdrop-blur-sm text-sm min-h-[150px] resize-y ${
                    formErrors.content ? 'border-rose-500 focus:ring-rose-400' : 'border-indigo-200/50'
                  }`}
                />
                {formErrors.content && (
                  <p className="text-rose-500 text-sm mt-1">{formErrors.content}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Excerpt (optional)
                </label>
                <textarea
                  name="excerpt"
                  value={formData.excerpt}
                  onChange={handleFormChange}
                  placeholder="Short summary of your post..."
                  className="w-full px-3 py-2 border border-indigo-200/50 rounded-xl focus:ring-2 focus:ring-indigo-400 focus:border-transparent bg-white/70 backdrop-blur-sm text-sm min-h-[60px] resize-y"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Featured Image URL (optional)
                </label>
                <Input
                  name="featuredImage"
                  value={formData.featuredImage}
                  onChange={handleFormChange}
                  placeholder="https://example.com/image.jpg"
                  icon={<FaImage className="text-slate-400" />}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Category <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <FaFolderOpen className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <select
                      name="category"
                      value={formData.category}
                      onChange={handleFormChange}
                      className={`w-full pl-10 pr-4 py-2 border rounded-xl focus:ring-2 focus:ring-indigo-400 focus:border-transparent bg-white/70 backdrop-blur-sm text-sm appearance-none ${
                        formErrors.category ? 'border-rose-500 focus:ring-rose-400' : 'border-indigo-200/50'
                      }`}
                    >
                      <option value="">Select a category</option>
                      {categories.map((cat) => (
                        <option key={cat._id} value={cat._id}>{cat.name}</option>
                      ))}
                    </select>
                  </div>
                  {formErrors.category && (
                    <p className="text-rose-500 text-sm mt-1">{formErrors.category}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Status
                  </label>
                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleFormChange}
                    className="w-full px-3 py-2 border border-indigo-200/50 rounded-xl focus:ring-2 focus:ring-indigo-400 focus:border-transparent bg-white/70 backdrop-blur-sm text-sm"
                  >
                    <option value="draft">Draft</option>
                    <option value="published">Published</option>
                    <option value="archived">Archived</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Tags
                </label>
                <div className="flex flex-wrap gap-2">
                  {tags.length === 0 ? (
                    <p className="text-sm text-slate-400">No tags available. Create tags first.</p>
                  ) : (
                    tags.map((tag) => (
                      <button
                        key={tag._id}
                        type="button"
                        onClick={() => handleTagToggle(tag._id)}
                        className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                          selectedTags.includes(tag._id)
                            ? 'bg-indigo-600 text-white hover:bg-indigo-700'
                            : 'bg-indigo-50 text-indigo-600 hover:bg-indigo-100'
                        }`}
                      >
                        <FaTags className="inline mr-1 text-xs" />
                        {tag.name}
                      </button>
                    ))
                  )}
                </div>
              </div>

              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  name="isFeatured"
                  checked={formData.isFeatured}
                  onChange={handleFormChange}
                  className="w-4 h-4 text-indigo-600 border-indigo-300 rounded focus:ring-indigo-500"
                />
                <label className="text-sm font-medium text-slate-700">
                  Feature this post (⭐)
                </label>
              </div>

              <div className="flex gap-3 pt-4 border-t border-indigo-100/50">
                <Button
                  type="submit"
                  variant="primary"
                  fullWidth
                  isLoading={creating}
                  loadingText="Creating..."
                >
                  <FaSave className="mr-2" />
                  Create Post
                </Button>
                <Button
                  type="button"
                  variant="secondary"
                  onClick={closeModal}
                >
                  Cancel
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPosts;