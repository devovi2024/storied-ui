import { FaGoogle, FaGithub } from 'react-icons/fa';
import useFirebaseAuth from '../../store/useFirebaseAuth';
import Button from '../common/Button';

const SocialLogin = () => {
  const { loginWithGoogle, loginWithGithub, isLoading } = useFirebaseAuth();

  return (
    <div className="space-y-3">
      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-gray-300" />
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="px-2 bg-white text-gray-500">Or continue with</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <Button
          type="button"
          variant="outline"
          size="md"
          fullWidth
          onClick={loginWithGoogle}
          isLoading={isLoading}
          className="border-gray-300 hover:bg-gray-50 transition-colors"
          icon={<FaGoogle className="text-red-500 text-lg" />}
        >
          Google
        </Button>

        <Button
          type="button"
          variant="outline"
          size="md"
          fullWidth
          onClick={loginWithGithub}
          isLoading={isLoading}
          className="border-gray-300 hover:bg-gray-50 transition-colors"
          icon={<FaGithub className="text-gray-700 text-lg" />}
        >
          GitHub
        </Button>
      </div>
    </div>
  );
};

export default SocialLogin;