import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthLayout from "../../components/auth/AuthLayout";
import AuthCard from "../../components/auth/AuthCard";
import AuthInput from "../../components/auth/AuthInput";
import PasswordInput from "../../components/auth/PasswordInput";
import PasswordStrengthBar from "../../components/auth/PasswordStrengthBar";
import SocialButton from "../../components/auth/SocialButton";
import Divider from "../../components/auth/Divider";
import AuthSubmitButton from "../../components/auth/AuthSubmitButton";
import { useForm } from "../../hooks/useForm";
import { useToast } from "../../hooks/useToast";
import { registerUser } from "../../services/auth.service";
import {
  validateEmail,
  validatePasswordRegister,
  validateConfirmPassword,
  validateName,
} from "../../utils/validators";

interface RegisterFormValues {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

function Register() {
  const navigate = useNavigate();
  const { showSuccess } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);

  const validate = (values: RegisterFormValues) => ({
    name: validateName(values.name),
    email: validateEmail(values.email),
    password: validatePasswordRegister(values.password),
    confirmPassword: validateConfirmPassword(
      values.confirmPassword,
      values.password,
    ),
  });

  const handleRegisterSubmit = async (values: RegisterFormValues) => {
    setApiError(null);
    setIsSubmitting(true);

    try {
      const result = await registerUser({
        name: values.name,
        email: values.email,
        password: values.password,
        confirmPassword: values.confirmPassword,
      });

      if (result.success) {
        showSuccess("Account created successfully!");
        await new Promise((resolve) => setTimeout(resolve, 1000));
        navigate("/login");
      } else {
        setApiError(result.error || "Registration failed. Please try again.");
      }
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "An unexpected error occurred. Please try again.";
      setApiError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const { values, errors, touched, handleChange, handleBlur, handleSubmit } =
    useForm<RegisterFormValues>({
      initialValues: { name: "", email: "", password: "", confirmPassword: "" },
      validate,
      onSubmit: handleRegisterSubmit,
    });

  return (
    <AuthLayout>
      <AuthCard
        title="Create an account"
        subtitle="Start your interview preparation journey"
      >
        <form onSubmit={handleSubmit} noValidate>
          <AuthInput
            label="Full name"
            name="name"
            icon="user"
            placeholder="John Doe"
            value={values.name}
            onChange={handleChange}
            onBlur={handleBlur}
            error={touched.name ? errors.name : undefined}
            autoComplete="name"
          />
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
          <PasswordInput
            label="Password"
            name="password"
            value={values.password}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="Create a strong password"
            error={touched.password ? errors.password : undefined}
            autoComplete="new-password"
          />
          <PasswordStrengthBar password={values.password} />
          <PasswordInput
            label="Confirm password"
            name="confirmPassword"
            value={values.confirmPassword}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="Re-enter your password"
            error={touched.confirmPassword ? errors.confirmPassword : undefined}
            autoComplete="new-password"
          />
          <AuthSubmitButton isLoading={isSubmitting}>
            {isSubmitting ? "Creating account..." : "Create account"}
          </AuthSubmitButton>
          {apiError && (
            <div className="mt-4 p-3 bg-red-900/30 border border-red-700 rounded-lg text-red-400 text-sm text-center">
              {apiError}
            </div>
          )}
        </form>
        <p className="text-xs text-slate-500 text-center mt-4">
          By creating an account, you agree to our{" "}
          <span className="text-indigo-400 cursor-pointer hover:text-indigo-300 transition">
            Terms of Service
          </span>{" "}
          and{" "}
          <span className="text-indigo-400 cursor-pointer hover:text-indigo-300 transition">
            Privacy Policy
          </span>
        </p>
        <Divider />
        <div className="flex flex-col gap-3">
          <SocialButton provider="google" />
          <SocialButton provider="linkedin" />
          <SocialButton provider="github" />
        </div>
        <p className="text-center text-sm text-slate-400 mt-6">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-indigo-400 hover:text-indigo-300 transition font-medium"
          >
            Sign in
          </Link>
        </p>
      </AuthCard>
    </AuthLayout>
  );
}

export default Register;
