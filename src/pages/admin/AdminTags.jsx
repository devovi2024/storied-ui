import React, { useState } from 'react';
import { 
  FaTags, 
  FaPlus, 
  FaEdit, 
  FaTrash, 
  FaSearch, 
  FaTimes,
  FaSave,
  FaTimesCircle,
  FaSpinner,
  FaHashtag
} from 'react-icons/fa';
import { 
  useTags, 
  useCreateTag, 
  useUpdateTag, 
  useDeleteTag 
} from '../../hooks/useBlog';
import Skeleton from '../../components/common/Skeleton';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';

const AdminTags = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [searchInput, setSearchInput] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTag, setEditingTag] = useState(null);
  const [formData, setFormData] = useState({ name: '' });
  const [formErrors, setFormErrors] = useState({});

  const { data, isLoading, isError } = useTags();
  const { mutate: createTag, isPending: creating } = useCreateTag();
  const { mutate: updateTag, isPending: updating } = useUpdateTag();
  const { mutate: deleteTag, isPending: deleting } = useDeleteTag();

  const tags = data?.tags || [];

  // Filter tags based on search
  const filteredTags = tags.filter(tag =>
    tag.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSearch = (e) => {
    e.preventDefault();
    setSearchTerm(searchInput);
  };

  const clearSearch = () => {
    setSearchInput('');
    setSearchTerm('');
  };

  const openCreateModal = () => {
    setEditingTag(null);
    setFormData({ name: '' });
    setFormErrors({});
    setIsModalOpen(true);
  };

  const openEditModal = (tag) => {
    setEditingTag(tag);
    setFormData({ name: tag.name });
    setFormErrors({});
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingTag(null);
    setFormData({ name: '' });
    setFormErrors({});
  };

  const validateForm = () => {
    const errors = {};
    if (!formData.name.trim()) errors.name = 'Tag name is required';
    if (formData.name.length < 2) errors.name = 'Name must be at least 2 characters';
    if (formData.name.length > 30) errors.name = 'Name cannot exceed 30 characters';
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    if (editingTag) {
      updateTag(
        { id: editingTag._id, data: formData },
        {
          onSuccess: () => {
            closeModal();
          }
        }
      );
    } else {
      createTag(formData, {
        onSuccess: () => {
          closeModal();
        }
      });
    }
  };

  const handleDelete = (id, name) => {
    if (window.confirm(`Are you sure you want to delete tag "${name}"? This will remove it from all posts.`)) {
      deleteTag(id);
    }
  };

  // Generate slug preview
  const getSlug = (name) => {
    return name.toLowerCase().trim().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
  };

  if (isLoading) {
    return (
      <div className="p-4 md:p-6">
        <div className="flex justify-between items-center mb-6">
          <Skeleton variant="title" width="200px" />
          <Skeleton variant="button" width="150px" />
        </div>
        <div className="flex flex-wrap gap-3">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="bg-white/80 backdrop-blur-sm rounded-xl px-4 py-2 shadow-sm border border-indigo-100/30">
              <Skeleton variant="title" width="80px" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="text-center py-12">
        <p className="text-rose-500">Failed to load tags. Please try again.</p>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-800 flex items-center gap-2">
            <FaTags className="text-indigo-500" />
            Tags
          </h1>
          <p className="text-slate-500 text-sm">Manage blog tags</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-sm text-slate-500 bg-white/70 backdrop-blur-sm px-3 py-1.5 rounded-xl border border-indigo-100/30">
            <span className="font-medium text-slate-700">{tags.length}</span> total tags
          </div>
          <button
            onClick={openCreateModal}
            className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-xl transition-colors shadow-sm hover:shadow-md text-sm font-medium"
          >
            <FaPlus /> New Tag
          </button>
        </div>
      </div>

      {/* Search */}
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 shadow-sm border border-indigo-100/30 mb-6">
        <form onSubmit={handleSearch} className="flex gap-2">
          <div className="relative flex-1">
            <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search tags..."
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
      </div>

      {/* Tags Grid */}
      {filteredTags.length === 0 ? (
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-12 text-center shadow-sm border border-indigo-100/30">
          <FaTags className="text-6xl text-slate-300 mx-auto mb-4" />
          <p className="text-slate-400">No tags found.</p>
          <button
            onClick={openCreateModal}
            className="mt-4 text-indigo-600 hover:text-indigo-700 font-medium"
          >
            Create your first tag →
          </button>
        </div>
      ) : (
        <div className="flex flex-wrap gap-3">
          {filteredTags.map((tag) => (
            <div
              key={tag._id}
              className="group relative bg-white/80 backdrop-blur-sm rounded-xl px-4 py-2.5 shadow-sm border border-indigo-100/30 hover:shadow-md hover:border-indigo-300/50 transition-all duration-200 flex items-center gap-2"
            >
              <FaHashtag className="text-indigo-400 text-sm" />
              <span className="font-medium text-slate-700">{tag.name}</span>
              <span className="text-xs text-slate-400">({tag.postCount || 0})</span>
              
              <div className="flex items-center gap-1 ml-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                  onClick={() => openEditModal(tag)}
                  className="p-1 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                  title="Edit"
                >
                  <FaEdit size={12} />
                </button>
                <button
                  onClick={() => handleDelete(tag._id, tag.name)}
                  disabled={deleting}
                  className="p-1 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors disabled:opacity-50"
                  title="Delete"
                >
                  <FaTrash size={12} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Create/Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/30 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 border border-indigo-100/50">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                <FaTags className="text-indigo-500" />
                {editingTag ? 'Edit Tag' : 'Create New Tag'}
              </h2>
              <button
                onClick={closeModal}
                className="text-slate-400 hover:text-slate-600 transition-colors"
              >
                <FaTimesCircle />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Tag Name <span className="text-rose-500">*</span>
                </label>
                <Input
                  name="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. JavaScript"
                  error={formErrors.name}
                  touched={true}
                  required
                />
              </div>

              {formData.name && (
                <div className="text-xs text-slate-400 bg-indigo-50/50 rounded-lg px-3 py-2">
                  Slug: <span className="font-mono text-indigo-600">#{getSlug(formData.name)}</span>
                </div>
              )}

              <div className="flex gap-3 pt-2">
                <Button
                  type="submit"
                  variant="primary"
                  fullWidth
                  isLoading={creating || updating}
                  loadingText={editingTag ? 'Updating...' : 'Creating...'}
                >
                  {editingTag ? <FaSave className="mr-2" /> : <FaPlus className="mr-2" />}
                  {editingTag ? 'Update Tag' : 'Create Tag'}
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

export default AdminTags;