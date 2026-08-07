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
import Assessment from "./pages/Assessment/Assessment";
import ForgotPassword from "./pages/ForgotPassword/ForgotPassword";
import ResetPassword from "./pages/ResetPassword/ResetPassword";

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
