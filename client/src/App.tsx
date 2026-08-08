import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import { AuthProvider } from "./store/AuthProvider";
import ErrorBoundary from "./components/common/ErrorBoundary";
import ProtectedRoute from "./routes/ProtectedRoute";
import PublicRoute from "./routes/PublicRoute";

import Landing from "./pages/Landing/Landing";
import Login from "./pages/Login/Login";
import Register from "./pages/Register/Register";
import Dashboard from "./pages/Dashboard/Dashboard";
import ResumeAnalyzer from "./pages/ResumeAnalyzer/ResumeAnalyzer";
import MockInterview from "./pages/MockInterview/MockInterview";
import CareerRoadmap from "./pages/CareerRoadmap/CareerRoadmap";
import JobTracker from "./pages/JobTracker/JobTracker";
import SettingsPage from "./pages/SettingsPage/SettingsPage";
import Profile from "./pages/Profile/Profile";
import PublicUserProfile from "./pages/Profile/PublicUserProfile";
import Assessment from "./pages/Assessment/Assessment";
import ForgotPassword from "./pages/ForgotPassword/ForgotPassword";
import ResetPassword from "./pages/ResetPassword/ResetPassword";

// Community — lazy-loaded for code splitting
const CommunityLayout = lazy(() => import("./pages/Community/CommunityLayout"));
const CommunityHome = lazy(() => import("./pages/Community/CommunityHome"));
const Discussions = lazy(
  () => import("./pages/Community/Discussions/Discussions"),
);
const DiscussionDetail = lazy(
  () => import("./pages/Community/Discussions/DiscussionDetail"),
);
const CreateDiscussion = lazy(
  () => import("./pages/Community/Discussions/CreateDiscussion"),
);
const Questions = lazy(() => import("./pages/Community/Questions/Questions"));
const QuestionDetail = lazy(
  () => import("./pages/Community/Questions/QuestionDetail"),
);
const CreateQuestion = lazy(
  () => import("./pages/Community/Questions/CreateQuestion"),
);
const Experiences = lazy(
  () => import("./pages/Community/Experiences/Experiences"),
);
const ExperienceDetail = lazy(
  () => import("./pages/Community/Experiences/ExperienceDetail"),
);
const ShareExperience = lazy(
  () => import("./pages/Community/Experiences/ShareExperience"),
);
const Articles = lazy(() => import("./pages/Community/Articles/Articles"));
const ArticleDetail = lazy(
  () => import("./pages/Community/Articles/ArticleDetail"),
);
const MyArticles = lazy(() => import("./pages/Community/Articles/MyArticles"));
const CreateArticle = lazy(
  () => import("./pages/Community/Articles/CreateArticle"),
);

const LoadingFallback = () => (
  <div className="min-h-[40vh] flex items-center justify-center text-body-sm text-text-secondary">
    Loading...
  </div>
);

function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <Routes>
          {/* Public landing */}
          <Route path="/" element={<Landing />} />

          {/* Auth routes — redirect to /dashboard if logged in */}
          <Route
            path="/login"
            element={
              <PublicRoute>
                <Login />
              </PublicRoute>
            }
          />
          <Route
            path="/register"
            element={
              <PublicRoute>
                <Register />
              </PublicRoute>
            }
          />
          <Route
            path="/forgot-password"
            element={
              <PublicRoute>
                <ForgotPassword />
              </PublicRoute>
            }
          />
          <Route
            path="/reset-password"
            element={
              <PublicRoute>
                <ResetPassword />
              </PublicRoute>
            }
          />

          {/* Protected routes — redirect to /login if not authenticated */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/resume-analyzer"
            element={
              <ProtectedRoute>
                <ResumeAnalyzer />
              </ProtectedRoute>
            }
          />
          <Route
            path="/mock-interview"
            element={
              <ProtectedRoute>
                <MockInterview />
              </ProtectedRoute>
            }
          />
          <Route
            path="/career-roadmap"
            element={
              <ProtectedRoute>
                <CareerRoadmap />
              </ProtectedRoute>
            }
          />
          <Route
            path="/job-tracker"
            element={
              <ProtectedRoute>
                <JobTracker />
              </ProtectedRoute>
            }
          />
          <Route
            path="/settings"
            element={
              <ProtectedRoute>
                <SettingsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />
          <Route
            path="/assessment"
            element={
              <ProtectedRoute>
                <Assessment />
              </ProtectedRoute>
            }
          />

          {/* Community routes — protected, nested under CommunityLayout */}
          <Route
            path="/community"
            element={
              <ProtectedRoute>
                <Suspense fallback={<LoadingFallback />}>
                  <CommunityLayout />
                </Suspense>
              </ProtectedRoute>
            }
          >
            <Route index element={<CommunityHome />} />
            <Route path="discussions" element={<Discussions />} />
            <Route path="discussions/new" element={<CreateDiscussion />} />
            <Route path="discussions/:id" element={<DiscussionDetail />} />
            <Route path="questions" element={<Questions />} />
            <Route path="questions/new" element={<CreateQuestion />} />
            <Route path="questions/:id" element={<QuestionDetail />} />
            <Route path="interview-experiences" element={<Experiences />} />
            <Route
              path="interview-experiences/new"
              element={<ShareExperience />}
            />
            <Route
              path="interview-experiences/:id"
              element={<ExperienceDetail />}
            />
            <Route path="articles" element={<Articles />} />
            <Route path="articles/new" element={<CreateArticle />} />
            <Route path="articles/my" element={<MyArticles />} />
            <Route path="articles/:id" element={<ArticleDetail />} />
          </Route>

          {/* Public user profile — coexists with /profile */}
          <Route
            path="/u/:userId"
            element={
              <ProtectedRoute>
                <PublicUserProfile />
              </ProtectedRoute>
            }
          />

          {/* 404 catch-all */}
          <Route
            path="*"
            element={
              <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center gap-4">
                <h1 className="text-6xl font-bold text-indigo-400">404</h1>
                <p className="text-slate-400 text-lg">Page not found</p>
                <a
                  href="/"
                  className="text-indigo-400 hover:text-indigo-300 transition font-medium"
                >
                  Go home
                </a>
              </div>
            }
          />
        </Routes>
      </AuthProvider>
    </ErrorBoundary>
  );
}

export default App;
