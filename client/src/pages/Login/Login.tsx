import { type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthLayout from "../../components/auth/AuthLayout";
import AuthCard from "../../components/auth/AuthCard";
import AuthInput from "../../components/auth/AuthInput";
import PasswordInput from "../../components/auth/PasswordInput";
import SocialButton from "../../components/auth/SocialButton";
import Divider from "../../components/auth/Divider";
import AuthSubmitButton from "../../components/auth/AuthSubmitButton";
import { useAuth } from "../../hooks/useAuth";
import { useForm } from "../../hooks/useForm";
import { useToast } from "../../hooks/useToast";
import { validateEmail, validatePassword } from "../../utils/validators";
import type { LoginPayload } from "../../types/auth";

interface LoginFormValues {
  email: string;
  password: string;
  remember: boolean;
}

function Login() {
  const { login, isSubmitting } = useAuth();
  const navigate = useNavigate();
  const { showError, showSuccess } = useToast();

  const validate = (values: LoginFormValues) => ({
    email: validateEmail(values.email),
    password: validatePassword(values.password),
  });

  const handleLoginSubmit = async (values: LoginFormValues) => {
    await login({
      email: values.email,
      password: values.password,
      remember: values.remember,
    } as LoginPayload);
    // AuthProvider handles dispatching success/failure
    // On success the PublicRoute will redirect to /dashboard
    showSuccess("Welcome back!");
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
          <AuthSubmitButton isLoading={isSubmitting}>Sign in</AuthSubmitButton>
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
            Create one
          </Link>
        </p>
      </AuthCard>
    </AuthLayout>
  );
}

export default Login;
