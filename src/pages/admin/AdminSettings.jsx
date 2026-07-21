import React, { useState, useEffect } from 'react';
import { 
  FaCog, 
  FaSave, 
  FaGlobe, 
  FaEnvelope, 
  FaFacebook, 
  FaTwitter, 
  FaInstagram, 
  FaGithub, 
  FaYoutube,
  FaSpinner,
  FaCheckCircle,
  FaTimesCircle,
  FaPalette,
  FaSearch,
  FaComments,
  FaHeart,
  FaShareAlt,
  FaRss
} from 'react-icons/fa';
import { useSettings, useUpdateSettings } from '../../hooks/useAdmin';
import Skeleton from '../../components/common/Skeleton';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import toast from 'react-hot-toast';

const AdminSettings = () => {
  const { data, isLoading, isError } = useSettings();
  const { mutate: updateSettings, isPending: updating } = useUpdateSettings();

  const [formData, setFormData] = useState({
    siteName: '',
    siteDescription: '',
    siteLogo: '',
    siteUrl: '',
    adminEmail: '',
    socialLinks: {
      facebook: '',
      twitter: '',
      instagram: '',
      github: '',
      youtube: ''
    },
    seo: {
      metaTitle: '',
      metaDescription: '',
      metaKeywords: ''
    },
    features: {
      comments: true,
      likes: true,
      sharing: true,
      subscriptions: false
    }
  });

  const [activeTab, setActiveTab] = useState('general');
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Load settings when data arrives
  useEffect(() => {
    if (data?.settings) {
      setFormData(data.settings);
    }
  }, [data]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSocialChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      socialLinks: { ...prev.socialLinks, [name]: value }
    }));
  };

  const handleSeoChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      seo: { ...prev.seo, [name]: value }
    }));
  };

  const handleFeatureToggle = (feature) => {
    setFormData(prev => ({
      ...prev,
      features: { ...prev.features, [feature]: !prev.features[feature] }
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    updateSettings(formData, {
      onSuccess: () => {
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
      }
    });
  };

  const tabs = [
    { id: 'general', label: 'General', icon: <FaCog /> },
    { id: 'social', label: 'Social Links', icon: <FaGlobe /> },
    { id: 'seo', label: 'SEO', icon: <FaSearch /> },
    { id: 'features', label: 'Features', icon: <FaPalette /> }
  ];

  if (isLoading) {
    return (
      <div className="p-4 md:p-6">
        <div className="flex justify-between items-center mb-6">
          <Skeleton variant="title" width="200px" />
        </div>
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-sm border border-indigo-100/30">
          <div className="space-y-4">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="flex items-center gap-4">
                <Skeleton variant="title" width="150px" />
                <Skeleton variant="title" width="300px" />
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
        <p className="text-rose-500">Failed to load settings. Please try again.</p>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-800 flex items-center gap-2">
            <FaCog className="text-indigo-500" />
            Settings
          </h1>
          <p className="text-slate-500 text-sm">Configure your blog platform</p>
        </div>
        {saveSuccess && (
          <div className="flex items-center gap-2 text-emerald-600 bg-emerald-50 px-4 py-2 rounded-xl border border-emerald-200">
            <FaCheckCircle />
            <span className="text-sm font-medium">Settings saved successfully!</span>
          </div>
        )}
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 mb-6 bg-white/70 backdrop-blur-sm rounded-2xl p-2 shadow-sm border border-indigo-100/30">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`
              flex items-center gap-2 px-4 py-2 rounded-xl transition-all duration-200 text-sm font-medium
              ${activeTab === tab.id 
                ? 'bg-indigo-600 text-white shadow-sm' 
                : 'text-slate-600 hover:bg-indigo-50'}
            `}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>

      {/* Settings Form */}
      <form onSubmit={handleSubmit} className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-sm border border-indigo-100/30">
        {/* General Settings */}
        {activeTab === 'general' && (
          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-slate-800 mb-4">General Settings</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Site Name</label>
                <Input
                  name="siteName"
                  value={formData.siteName}
                  onChange={handleChange}
                  placeholder="My Blog"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Site URL</label>
                <Input
                  name="siteUrl"
                  value={formData.siteUrl}
                  onChange={handleChange}
                  placeholder="https://myblog.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Site Description</label>
              <textarea
                name="siteDescription"
                value={formData.siteDescription}
                onChange={handleChange}
                placeholder="A modern blog platform"
                className="w-full px-3 py-2 border border-indigo-200/50 rounded-xl focus:ring-2 focus:ring-indigo-400 focus:border-transparent bg-white/70 backdrop-blur-sm text-sm min-h-[80px] resize-y"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Site Logo URL</label>
              <Input
                name="siteLogo"
                value={formData.siteLogo}
                onChange={handleChange}
                placeholder="https://myblog.com/logo.png"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Admin Email</label>
              <Input
                name="adminEmail"
                type="email"
                value={formData.adminEmail}
                onChange={handleChange}
                placeholder="admin@myblog.com"
              />
            </div>
          </div>
        )}

        {/* Social Links */}
        {activeTab === 'social' && (
          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-slate-800 mb-4">Social Links</h2>
            
            <div className="grid grid-cols-1 gap-4">
              <div className="flex items-center gap-3 bg-indigo-50/50 rounded-xl px-4 py-2 border border-indigo-100/30">
                <FaFacebook className="text-blue-600 text-xl" />
                <Input
                  name="facebook"
                  value={formData.socialLinks.facebook}
                  onChange={handleSocialChange}
                  placeholder="https://facebook.com/yourpage"
                  className="flex-1"
                />
              </div>
              
              <div className="flex items-center gap-3 bg-indigo-50/50 rounded-xl px-4 py-2 border border-indigo-100/30">
                <FaTwitter className="text-sky-500 text-xl" />
                <Input
                  name="twitter"
                  value={formData.socialLinks.twitter}
                  onChange={handleSocialChange}
                  placeholder="https://twitter.com/yourhandle"
                  className="flex-1"
                />
              </div>
              
              <div className="flex items-center gap-3 bg-indigo-50/50 rounded-xl px-4 py-2 border border-indigo-100/30">
                <FaInstagram className="text-pink-500 text-xl" />
                <Input
                  name="instagram"
                  value={formData.socialLinks.instagram}
                  onChange={handleSocialChange}
                  placeholder="https://instagram.com/yourhandle"
                  className="flex-1"
                />
              </div>
              
              <div className="flex items-center gap-3 bg-indigo-50/50 rounded-xl px-4 py-2 border border-indigo-100/30">
                <FaGithub className="text-slate-700 text-xl" />
                <Input
                  name="github"
                  value={formData.socialLinks.github}
                  onChange={handleSocialChange}
                  placeholder="https://github.com/yourusername"
                  className="flex-1"
                />
              </div>
              
              <div className="flex items-center gap-3 bg-indigo-50/50 rounded-xl px-4 py-2 border border-indigo-100/30">
                <FaYoutube className="text-red-600 text-xl" />
                <Input
                  name="youtube"
                  value={formData.socialLinks.youtube}
                  onChange={handleSocialChange}
                  placeholder="https://youtube.com/yourchannel"
                  className="flex-1"
                />
              </div>
            </div>
          </div>
        )}

        {/* SEO Settings */}
        {activeTab === 'seo' && (
          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-slate-800 mb-4">SEO Settings</h2>
            
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Meta Title</label>
              <Input
                name="metaTitle"
                value={formData.seo.metaTitle}
                onChange={handleSeoChange}
                placeholder="My Blog - Best Blog Platform"
              />
              <p className="text-xs text-slate-400 mt-1">Recommended: 50-60 characters</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Meta Description</label>
              <textarea
                name="metaDescription"
                value={formData.seo.metaDescription}
                onChange={handleSeoChange}
                placeholder="A modern blog platform built with MERN Stack"
                className="w-full px-3 py-2 border border-indigo-200/50 rounded-xl focus:ring-2 focus:ring-indigo-400 focus:border-transparent bg-white/70 backdrop-blur-sm text-sm min-h-[80px] resize-y"
              />
              <p className="text-xs text-slate-400 mt-1">Recommended: 150-160 characters</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Meta Keywords</label>
              <Input
                name="metaKeywords"
                value={formData.seo.metaKeywords}
                onChange={handleSeoChange}
                placeholder="blog, mern, react, nodejs, mongodb"
              />
              <p className="text-xs text-slate-400 mt-1">Comma separated keywords</p>
            </div>
          </div>
        )}

        {/* Feature Toggles */}
        {activeTab === 'features' && (
          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-slate-800 mb-4">Feature Toggles</h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div 
                className={`flex items-center justify-between p-4 rounded-xl border transition-all cursor-pointer ${
                  formData.features.comments 
                    ? 'border-emerald-200 bg-emerald-50/50' 
                    : 'border-slate-200 bg-white/50'
                }`}
                onClick={() => handleFeatureToggle('comments')}
              >
                <div className="flex items-center gap-3">
                  <FaComments className={formData.features.comments ? 'text-emerald-600' : 'text-slate-400'} />
                  <span className="font-medium text-slate-700">Comments</span>
                </div>
                <div className={`w-12 h-6 rounded-full transition-colors ${formData.features.comments ? 'bg-emerald-500' : 'bg-slate-300'}`}>
                  <div className={`w-5 h-5 rounded-full bg-white shadow-md transition-transform ${formData.features.comments ? 'translate-x-6' : 'translate-x-0.5'} mt-0.5`} />
                </div>
              </div>

              <div 
                className={`flex items-center justify-between p-4 rounded-xl border transition-all cursor-pointer ${
                  formData.features.likes 
                    ? 'border-rose-200 bg-rose-50/50' 
                    : 'border-slate-200 bg-white/50'
                }`}
                onClick={() => handleFeatureToggle('likes')}
              >
                <div className="flex items-center gap-3">
                  <FaHeart className={formData.features.likes ? 'text-rose-600' : 'text-slate-400'} />
                  <span className="font-medium text-slate-700">Likes</span>
                </div>
                <div className={`w-12 h-6 rounded-full transition-colors ${formData.features.likes ? 'bg-rose-500' : 'bg-slate-300'}`}>
                  <div className={`w-5 h-5 rounded-full bg-white shadow-md transition-transform ${formData.features.likes ? 'translate-x-6' : 'translate-x-0.5'} mt-0.5`} />
                </div>
              </div>

              <div 
                className={`flex items-center justify-between p-4 rounded-xl border transition-all cursor-pointer ${
                  formData.features.sharing 
                    ? 'border-blue-200 bg-blue-50/50' 
                    : 'border-slate-200 bg-white/50'
                }`}
                onClick={() => handleFeatureToggle('sharing')}
              >
                <div className="flex items-center gap-3">
                  <FaShareAlt className={formData.features.sharing ? 'text-blue-600' : 'text-slate-400'} />
                  <span className="font-medium text-slate-700">Social Sharing</span>
                </div>
                <div className={`w-12 h-6 rounded-full transition-colors ${formData.features.sharing ? 'bg-blue-500' : 'bg-slate-300'}`}>
                  <div className={`w-5 h-5 rounded-full bg-white shadow-md transition-transform ${formData.features.sharing ? 'translate-x-6' : 'translate-x-0.5'} mt-0.5`} />
                </div>
              </div>

              <div 
                className={`flex items-center justify-between p-4 rounded-xl border transition-all cursor-pointer ${
                  formData.features.subscriptions 
                    ? 'border-purple-200 bg-purple-50/50' 
                    : 'border-slate-200 bg-white/50'
                }`}
                onClick={() => handleFeatureToggle('subscriptions')}
              >
                <div className="flex items-center gap-3">
                  <FaRss className={formData.features.subscriptions ? 'text-purple-600' : 'text-slate-400'} />
                  <span className="font-medium text-slate-700">Newsletter</span>
                </div>
                <div className={`w-12 h-6 rounded-full transition-colors ${formData.features.subscriptions ? 'bg-purple-500' : 'bg-slate-300'}`}>
                  <div className={`w-5 h-5 rounded-full bg-white shadow-md transition-transform ${formData.features.subscriptions ? 'translate-x-6' : 'translate-x-0.5'} mt-0.5`} />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Save Button */}
        <div className="mt-6 pt-6 border-t border-indigo-100/50 flex flex-col sm:flex-row items-center gap-3">
          <Button
            type="submit"
            variant="primary"
            size="lg"
            fullWidth
            isLoading={updating}
            loadingText="Saving..."
          >
            <FaSave className="mr-2" />
            Save Settings
          </Button>
          {saveSuccess && (
            <div className="flex items-center gap-2 text-emerald-600 animate-fade-in">
              <FaCheckCircle />
              <span className="text-sm font-medium">Saved!</span>
            </div>
          )}
        </div>
      </form>
    </div>
  );
};

export default AdminSettings;