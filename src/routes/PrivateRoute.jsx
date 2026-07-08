import { Navigate, Outlet } from 'react-router-dom';
import useAuthStore from '../store/useAuthStore';
import useFirebaseAuth from '../store/useFirebaseAuth';
import Loader from '../components/common/Loader';

const PrivateRoute = () => {
  const { isAuthenticated: backendAuth, isLoading: backendLoading } = useAuthStore();
  const { isAuthenticated: firebaseAuth, isLoading: firebaseLoading } = useFirebaseAuth();

  if (backendLoading || firebaseLoading) {
    return <Loader fullScreen text="Checking authentication..." />;
  }

  const isAuthenticated = backendAuth || firebaseAuth;

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
};

export default PrivateRoute;