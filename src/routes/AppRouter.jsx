import { lazy, Suspense, useEffect, useRef } from 'react';
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
} from 'react-router-dom';
import {
  QueryClient,
  QueryClientProvider,
} from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';

import useAuthStore from '../store/useAuthStore';
import useFirebaseAuth from '../store/useFirebaseAuth';
import useUIStore from '../store/useUIStore';

import Loader from '../components/common/Loader';
import PrivateRoute from './PrivateRoute';
import AdminRoute from './AdminRoute';

import Navbar from '../pages/Navbar';
import Footer from '../pages/Footer/Footer';
import About from '../pages/About/About';

const Api = lazy(() => import('../pages/Api'));

const Login = lazy(() => import('../pages/Login'));
const Register = lazy(() => import('../pages/Register'));
const ForgotPassword = lazy(() => import('../pages/ForgotPassword'));
const ResetPassword = lazy(() => import('../pages/ResetPassword'));

const BlogList = lazy(() => import('../pages/BlogList'));
const BlogDetail = lazy(() => import('../pages/BlogDetail'));

const Dashboard = lazy(() => import('../pages/Dashboard'));
const Profile = lazy(() => import('../pages/Profile'));
const Home = lazy(() => import('../pages/Home'));
const Books = lazy(() => import('../pages/Books'));

const ProgrammingList = lazy(() => import('../pages/ProgrammingList'));
const ProgrammingDetail = lazy(() => import('../pages/ProgrammingDetail'));
const ProgrammingTopic = lazy(() => import('../pages/ProgrammingTopic'));

const QuizListPage = lazy(() => import('../pages/QuizListPage'));
const QuizAttemptPage = lazy(() => import('../pages/QuizAttemptPage'));
const QuizResultPage = lazy(() => import('../pages/QuizResultPage'));
const CreateQuizPage = lazy(() => import('../pages/CreateQuizPage'));
const ManageQuizPage = lazy(() => import('../pages/ManageQuizPage'));

const CodeEditor = lazy(() => import('../pages/CodeEditor/CodeEditor'));
const CodeHistory = lazy(() => import('../pages/CodeEditor/CodeHistory'));
const CodeDetail = lazy(() => import('../pages/CodeEditor/CodeDetail'));

const AdminLayout = lazy(() => import('../components/layout/AdminLayout'));
const AdminDashboard = lazy(() => import('../pages/admin/AdminDashboard'));
const AdminPosts = lazy(() => import('../pages/admin/AdminPosts'));
const AdminComments = lazy(() => import('../pages/admin/AdminComments'));
const AdminUsers = lazy(() => import('../pages/admin/AdminUsers'));
const AdminCategories = lazy(() => import('../pages/admin/AdminCategories'));
const AdminTags = lazy(() => import('../pages/admin/AdminTags'));
const AdminSettings = lazy(() => import('../pages/admin/AdminSettings'));

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
      staleTime: 5 * 60 * 1000,
    },
  },
});

const AppRouter = () => {
  const {
    loadProfileFromStorage,
    isProfileLoaded,
  } = useAuthStore();

  const {
    init,
    isLoading: firebaseLoading,
  } = useFirebaseAuth();

  const {
    isLoading,
    loadingMessage,
  } = useUIStore();

  const effectRan = useRef(false);

  const isAppLoading =
    isLoading ||
    firebaseLoading ||
    !isProfileLoaded;

  useEffect(() => {
    if (effectRan.current) {
      return;
    }

    effectRan.current = true;

    const unsubscribe = init();

    if (!isProfileLoaded) {
      loadProfileFromStorage();
    }

    return () => {
      if (typeof unsubscribe === 'function') {
        unsubscribe();
      }

      effectRan.current = false;
    };
  }, [
    init,
    isProfileLoaded,
    loadProfileFromStorage,
  ]);

  if (isAppLoading) {
    return (
      <Loader
        fullScreen
        text={loadingMessage || 'Loading...'}
      />
    );
  }

  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter
        future={{
          v7_startTransition: true,
          v7_relativeSplatPath: true,
        }}
      >
        <Navbar />

        <Suspense
          fallback={
            <Loader
              fullScreen
              text="Loading page..."
            />
          }
        >
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route
              path="/forgot-password"
              element={<ForgotPassword />}
            />
            <Route
              path="/reset-password"
              element={<ResetPassword />}
            />

            <Route path="/posts" element={<BlogList />} />
            <Route
              path="/posts/:slug"
              element={<BlogDetail />}
            />

            <Route path="/books" element={<Books />} />

            <Route
              path="/programming"
              element={<ProgrammingList />}
            />
            <Route
              path="/programming/:slug"
              element={<ProgrammingDetail />}
            />
            <Route
              path="/programming/:languageSlug/topic/:topicSlug"
              element={<ProgrammingTopic />}
            />

            <Route
              path="/quizzes"
              element={<QuizListPage />}
            />
            <Route
              path="/quizzes/:id"
              element={<QuizAttemptPage />}
            />
            <Route
              path="/quizzes/:id/result"
              element={<QuizResultPage />}
            />

            <Route path="/apis" element={<Api />} />
            <Route
              path="/apis/:actId"
              element={<Api />}
            />

            <Route element={<PrivateRoute />}>
              <Route
                path="/dashboard"
                element={<Dashboard />}
              />
              <Route
                path="/profile"
                element={<Profile />}
              />
              <Route
                path="/quizzes/create"
                element={<CreateQuizPage />}
              />
              <Route
                path="/quizzes/:id/manage"
                element={<ManageQuizPage />}
              />

              <Route
                path="/code/editor"
                element={<CodeEditor />}
              />
              <Route
                path="/code/history"
                element={<CodeHistory />}
              />
              <Route
                path="/code/:id"
                element={<CodeDetail />}
              />
            </Route>

            <Route element={<AdminRoute />}>
              <Route
                path="/admin"
                element={<AdminLayout />}
              >
                <Route
                  index
                  element={<AdminDashboard />}
                />
                <Route
                  path="posts"
                  element={<AdminPosts />}
                />
                <Route
                  path="comments"
                  element={<AdminComments />}
                />
                <Route
                  path="users"
                  element={<AdminUsers />}
                />
                <Route
                  path="categories"
                  element={<AdminCategories />}
                />
                <Route
                  path="tags"
                  element={<AdminTags />}
                />
                <Route
                  path="settings"
                  element={<AdminSettings />}
                />
              </Route>
            </Route>

            <Route
              path="*"
              element={<Navigate to="/" replace />}
            />
          </Routes>
        </Suspense>

        <Footer />

        <ReactQueryDevtools initialIsOpen={false} />
      </BrowserRouter>
    </QueryClientProvider>
  );
};

export default AppRouter;