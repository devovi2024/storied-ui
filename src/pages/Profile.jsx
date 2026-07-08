import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { 
  FaArrowLeft, 
  FaEnvelope, 
  FaLock,
  FaCamera,
  FaSpinner,
  FaEdit
} from 'react-icons/fa';
import useAuthStore from '../store/useAuthStore';
import { 
  useProfile, 
  useUpdateProfile, 
  useChangePassword, 
  useUploadProfilePic 
} from '../hooks/useAuth';
import { validateChangePasswordForm } from '../utils/validators';
import Input from '../components/common/Input';
import Button from '../components/common/Button';
import Skeleton, { ProfileSkeleton } from '../components/common/Skeleton';

const Profile = () => {
  const { user } = useAuthStore();
  const { data: profileData, isLoading: profileLoading } = useProfile();
  const { mutate: updateProfile, isPending: updatePending } = useUpdateProfile();
  const { mutate: changePassword, isPending: passwordPending } = useChangePassword();
  const { mutate: uploadProfilePic, isPending: uploadPending } = useUploadProfilePic();

  const fileInputRef = useRef(null);

  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    profilePic: user?.profilePic || '',
  });

  const [passwordData, setPasswordData] = useState({
    oldPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [touched, setTouched] = useState({});
  const [passwordErrors, setPasswordErrors] = useState({});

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
      name: user?.name || '',
      profilePic: user?.profilePic || '',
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

  if (profileLoading) {
    return (
      <div className="min-h-screen bg-gray-50 py-8 px-4">
        <div className="max-w-3xl mx-auto">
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

  const userData = profileData?.user || user;

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-3xl mx-auto">
        <Link
          to="/dashboard"
          className="inline-flex items-center text-blue-600 hover:text-blue-800 transition-colors mb-6"
        >
          <FaArrowLeft className="mr-2" /> Back to Dashboard
        </Link>

        <h1 className="text-3xl font-bold text-gray-800 mb-8">Profile Settings 👤</h1>

        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-800">Profile Information</h2>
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
            <form onSubmit={handleSubmit} className="space-y-4">
              <Input
                label="Full Name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your name"
                required
              />

              <Input
                label="Profile Picture URL"
                name="profilePic"
                value={formData.profilePic}
                onChange={handleChange}
                placeholder="https://example.com/photo.jpg"
              />

              <div className="flex gap-3 pt-2">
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
            <>
              <div className="flex items-center gap-6">
                <div className="relative group">
                  {userData?.profilePic ? (
                    <img
                      src={userData.profilePic}
                      alt={userData.name}
                      className="w-24 h-24 rounded-full object-cover border-2 border-blue-500"
                    />
                  ) : (
                    <div className="w-24 h-24 rounded-full bg-blue-100 flex items-center justify-center border-2 border-blue-500">
                      <span className="text-4xl text-blue-600 font-bold">
                        {userData?.name?.charAt(0)?.toUpperCase() || 'U'}
                      </span>
                    </div>
                  )}

                  <button
                    onClick={handleUploadClick}
                    disabled={uploadPending}
                    className="absolute bottom-0 right-0 bg-blue-600 hover:bg-blue-700 text-white rounded-full p-2 shadow-lg transition-colors disabled:opacity-50"
                    title="Upload Profile Picture"
                  >
                    {uploadPending ? (
                      <FaSpinner className="h-4 w-4 animate-spin" />
                    ) : (
                      <FaCamera className="h-4 w-4" />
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

                <div>
                  <h2 className="text-2xl font-semibold text-gray-800">{userData?.name}</h2>
                  <p className="text-gray-600 flex items-center gap-2">
                    <FaEnvelope className="text-sm" /> {userData?.email}
                  </p>
                  <p className="text-sm text-gray-500 mt-1">
                    Role: {userData?.role || 'User'}
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-gray-100">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-500">Full Name</p>
                    <p className="font-medium text-gray-800">{userData?.name}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Email Address</p>
                    <p className="font-medium text-gray-800">{userData?.email}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Role</p>
                    <p className="font-medium text-gray-800 capitalize">{userData?.role || 'User'}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Member Since</p>
                    <p className="font-medium text-gray-800">
                      {userData?.createdAt ? new Date(userData.createdAt).toLocaleDateString() : 'N/A'}
                    </p>
                  </div>
                  {userData?.profilePic && (
                    <div className="md:col-span-2">
                      <p className="text-sm text-gray-500">Profile Picture URL</p>
                      <p className="font-medium text-gray-800 text-sm break-all">{userData.profilePic}</p>
                    </div>
                  )}
                </div>
              </div>
            </>
          )}
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100 mt-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-6">Change Password 🔒</h2>

          <form onSubmit={handlePasswordSubmit} className="space-y-4">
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
      </div>
    </div>
  );
};

export default Profile;