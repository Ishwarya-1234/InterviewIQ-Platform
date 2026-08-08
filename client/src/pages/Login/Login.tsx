import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";
import AuthLayout from "../../components/auth/AuthLayout";
import AuthCard from "../../components/auth/AuthCard";
import AuthInput from "../../components/auth/AuthInput";
import PasswordInput from "../../components/auth/PasswordInput";
import SocialButton from "../../components/auth/SocialButton";
import Divider from "../../components/auth/Divider";
import AuthSubmitButton from "../../components/auth/AuthSubmitButton";
import { useForm } from "../../hooks/useForm";
import { useToast } from "../../hooks/useToast";
import { useAuth } from "../../hooks/useAuth";
import { validateEmail, validatePassword } from "../../utils/validators";

interface LoginFormValues {
  email: string;
  password: string;
  remember: boolean;
}

function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { showSuccess } = useToast();
  const { login, isAuthenticated, isLoading, isSubmitting, error } = useAuth();
  const [apiError, setApiError] = useState<string | null>(null);
  const [showLogoutSuccess] = useState(() => {
    const state = location.state as { logoutSuccess?: boolean } | null;
    return state?.logoutSuccess ?? false;
  });

  // Clear the logout flag from navigation state once so a refresh doesn't re-show it
  useEffect(() => {
    if (showLogoutSuccess) {
      navigate(location.pathname, { replace: true, state: null });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Navigate when login succeeds
  useEffect(() => {
    if (isAuthenticated && !isLoading) {
      showSuccess("Login successful!");
      const timer = setTimeout(() => navigate("/dashboard"), 900);
      return () => clearTimeout(timer);
    }
  }, [isAuthenticated, isLoading, navigate, showSuccess]);

  // Sync auth context error to local display
  useEffect(() => {
    if (error) {
      setApiError(error);
    }
  }, [error]);

  const validate = (values: LoginFormValues) => ({
    email: validateEmail(values.email),
    password: validatePassword(values.password),
  });

  const handleLoginSubmit = async (values: LoginFormValues) => {
    setApiError(null);
    await login({
      email: values.email,
      password: values.password,
    });
  };

  const { values, errors, touched, handleChange, handleBlur, handleSubmit } =
    useForm<LoginFormValues>({
      initialValues: { email: "", password: "", remember: false },
      validate,
      onSubmit: handleLoginSubmit,
    });

  return (
    <AuthLayout>
      <AuthCard
        title="Welcome back"
        subtitle="Sign in to your account to continue"
      >
        {showLogoutSuccess && (
          <div className="mb-4 flex items-center gap-2 p-3 bg-emerald-900/30 border border-emerald-700 rounded-lg text-emerald-400 text-sm">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            Logged out successfully.
          </div>
        )}
        <form onSubmit={handleSubmit} noValidate>
          <AuthInput
            label="Email"
            type="email"
            name="email"
            icon="mail"
            placeholder="you@example.com"
            value={values.email}
            onChange={handleChange}
            onBlur={handleBlur}
            error={touched.email ? errors.email : undefined}
            autoComplete="email"
          />
          <div className="mb-1">
            <PasswordInput
              label="Password"
              name="password"
              value={values.password}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="Enter your password"
              error={touched.password ? errors.password : undefined}
              autoComplete="current-password"
            />
          </div>
          <div className="flex items-center justify-between mb-6">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                name="remember"
                checked={values.remember}
                onChange={handleChange}
                className="w-4 h-4 rounded border-slate-700 bg-slate-800 text-indigo-600 focus:ring-indigo-500 focus:ring-offset-0"
              />
              <span className="text-sm text-slate-400">Remember me</span>
            </label>
            <Link
              to="/forgot-password"
              className="text-sm text-indigo-400 hover:text-indigo-300 transition"
            >
              Forgot password?
            </Link>
          </div>
          <AuthSubmitButton isLoading={isSubmitting}>
            {isSubmitting ? "Signing in..." : "Sign in"}
          </AuthSubmitButton>
          {apiError && (
            <div className="mt-4 p-3 bg-red-900/30 border border-red-700 rounded-lg text-red-400 text-sm text-center">
              {apiError}
            </div>
          )}
        </form>
        <Divider />
        <div className="flex flex-col gap-3">
          <SocialButton provider="google" />
          <SocialButton provider="linkedin" />
          <SocialButton provider="github" />
        </div>
        <p className="text-center text-sm text-slate-400 mt-6">
          Don't have an account?{" "}
          <Link
            to="/register"
            className="text-indigo-400 hover:text-indigo-300 transition font-medium"
          >
            Create Account
          </Link>
        </p>
      </AuthCard>
    </AuthLayout>
  );
}

export default Login;
