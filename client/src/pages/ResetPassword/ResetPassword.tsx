import { Link, useSearchParams } from "react-router-dom";
import { CheckCircle, AlertCircle } from "lucide-react";
import { lazy, Suspense } from "react";
import AuthLayout from "../../components/auth/AuthLayout";
import AuthCard from "../../components/auth/AuthCard";
import PasswordInput from "../../components/auth/PasswordInput";
import PasswordStrengthBar from "../../components/auth/PasswordStrengthBar";
import AuthSubmitButton from "../../components/auth/AuthSubmitButton";
import { useAuth } from "../../hooks/useAuth";
import { useForm } from "../../hooks/useForm";
import { useToast } from "../../hooks/useToast";
import {
  validatePasswordRegister,
  validateConfirmPassword,
  validateToken,
} from "../../utils/validators";

interface ResetPasswordFormValues {
  password: string;
  confirmPassword: string;
}

function ResetPassword() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");
  const { resetPassword, isSubmitting } = useAuth();
  const { showSuccess, showError } = useToast();

  const tokenError = validateToken(token);

  const validate = (values: ResetPasswordFormValues) => ({
    password: validatePasswordRegister(values.password),
    confirmPassword: validateConfirmPassword(
      values.confirmPassword,
      values.password,
    ),
  });

  const handleResetSubmit = async (values: ResetPasswordFormValues) => {
    if (!token) return;
    await resetPassword({
      token,
      password: values.password,
      confirmPassword: values.confirmPassword,
    });
    showSuccess("Password reset successfully! You can now sign in.");
  };

  const { values, errors, touched, handleChange, handleBlur, handleSubmit } =
    useForm<ResetPasswordFormValues>({
      initialValues: { password: "", confirmPassword: "" },
      validate,
      onSubmit: handleResetSubmit,
    });

  // Invalid / missing token
  if (!token || tokenError) {
    return (
      <AuthLayout>
        <AuthCard
          title="Invalid link"
          subtitle="This password reset link is invalid or has expired"
        >
          <div className="flex flex-col items-center text-center">
            <div className="w-14 h-14 rounded-full bg-red-500/10 flex items-center justify-center mb-4">
              <AlertCircle className="w-7 h-7 text-red-400" />
            </div>
            <p className="text-slate-300 text-sm mb-6">
              Please request a new password reset link to continue.
            </p>
            <Link
              to="/forgot-password"
              className="text-sm text-indigo-400 hover:text-indigo-300 transition font-medium"
            >
              Request new link
            </Link>
          </div>
        </AuthCard>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout>
      <AuthCard
        title="Set new password"
        subtitle="Enter your new password below"
      >
        <form onSubmit={handleSubmit} noValidate>
          <PasswordInput
            label="New password"
            name="password"
            value={values.password}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="Enter your new password"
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
            placeholder="Re-enter your new password"
            error={touched.confirmPassword ? errors.confirmPassword : undefined}
            autoComplete="new-password"
          />
          <AuthSubmitButton isLoading={isSubmitting}>
            Reset password
          </AuthSubmitButton>
        </form>
        <p className="text-center text-sm text-slate-400 mt-6">
          <Link
            to="/login"
            className="text-indigo-400 hover:text-indigo-300 transition font-medium"
          >
            Back to sign in
          </Link>
        </p>
      </AuthCard>
    </AuthLayout>
  );
}

export default ResetPassword;
