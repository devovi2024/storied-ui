import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { FaLock, FaArrowLeft } from 'react-icons/fa';
import { useResetPassword } from '../../hooks/useAuth';
import { validateResetPasswordForm } from '../../utils/validators';
import Input from '../common/Input';
import Button from '../common/Button';

const ResetPasswordForm = () => {
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token');

  const [formData, setFormData] = useState({
    newPassword: '',
    confirmPassword: '',
  });
  const [touched, setTouched] = useState({});
  const [errors, setErrors] = useState({});

  const { mutate: resetPassword, isPending } = useResetPassword();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    setTouched({ ...touched, [name]: true });
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched({ ...touched, [name]: true });
    const validation = validateResetPasswordForm(formData);
    setErrors(validation.errors);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validation = validateResetPasswordForm(formData);
    setErrors(validation.errors);

    if (validation.isValid && token) {
      resetPassword({
        token,
        newPassword: formData.newPassword,
      });
    }
  };

  if (!token) {
    return (
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
          <div className="text-6xl mb-4">❌</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Invalid Link</h2>
          <p className="text-gray-600">The password reset link is invalid or expired.</p>
          <Link
            to="/login"
            className="inline-block mt-4 text-blue-600 hover:text-blue-800 hover:underline"
          >
            <FaArrowLeft className="inline mr-1" />
            Back to Login
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-md">
      <div className="bg-white rounded-2xl shadow-xl p-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-800">Reset Password 🔒</h2>
          <p className="text-gray-600 mt-2">Enter your new password</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <Input
            label="New Password"
            name="newPassword"
            type="password"
            icon={<FaLock className="text-gray-400" />}
            value={formData.newPassword}
            onChange={handleChange}
            onBlur={handleBlur}
            error={errors.newPassword}
            touched={touched.newPassword}
            placeholder="Min 6 characters"
            required
            autoComplete="new-password"
          />

          <Input
            label="Confirm Password"
            name="confirmPassword"
            type="password"
            icon={<FaLock className="text-gray-400" />}
            value={formData.confirmPassword}
            onChange={handleChange}
            onBlur={handleBlur}
            error={errors.confirmPassword}
            touched={touched.confirmPassword}
            placeholder="Confirm your password"
            required
            autoComplete="new-password"
          />

          <Button
            type="submit"
            variant="primary"
            size="lg"
            fullWidth
            isLoading={isPending}
            loadingText="Resetting..."
          >
            Reset Password
          </Button>
        </form>

        <div className="mt-6 text-center">
          <Link
            to="/login"
            className="text-sm text-blue-600 hover:text-blue-800 hover:underline"
          >
            <FaArrowLeft className="inline mr-1" />
            Back to Login
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ResetPasswordForm;