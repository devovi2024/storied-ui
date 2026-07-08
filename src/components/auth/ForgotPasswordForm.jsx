import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaEnvelope, FaArrowLeft } from 'react-icons/fa';
import { useForgotPassword } from '../../hooks/useAuth';
import Input from '../common/Input';
import Button from '../common/Button';

const ForgotPasswordForm = () => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [touched, setTouched] = useState(false);

  const { mutate: forgotPassword, isPending, isSuccess } = useForgotPassword();

  const handleChange = (e) => {
    setEmail(e.target.value);
    setTouched(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) {
      setError('Email is required');
      return;
    }
    forgotPassword(email);
  };

  if (isSuccess) {
    return (
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
          <div className="text-6xl mb-4">📧</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Check Your Email</h2>
          <p className="text-gray-600">
            We've sent a password reset link to <strong>{email}</strong>
          </p>
          <p className="text-sm text-gray-500 mt-4">
            Didn't receive the email?{' '}
            <button
              onClick={() => window.location.reload()}
              className="text-blue-600 hover:text-blue-800 hover:underline"
            >
              Try again
            </button>
          </p>
          <Link
            to="/login"
            className="inline-block mt-6 text-blue-600 hover:text-blue-800 hover:underline"
          >
            <FaArrowLeft className="inline mr-2" />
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
          <h2 className="text-3xl font-bold text-gray-800">Forgot Password? 🔑</h2>
          <p className="text-gray-600 mt-2">Enter your email to receive a reset link</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <Input
            label="Email Address"
            name="email"
            type="email"
            icon={<FaEnvelope className="text-gray-400" />}
            value={email}
            onChange={handleChange}
            error={error}
            touched={touched}
            placeholder="you@example.com"
            required
            autoComplete="email"
          />

          <Button
            type="submit"
            variant="primary"
            size="lg"
            fullWidth
            isLoading={isPending}
            loadingText="Sending..."
          >
            Send Reset Link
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

export default ForgotPasswordForm;