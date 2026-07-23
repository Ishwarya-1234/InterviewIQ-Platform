import { useState } from "react";
import { Link } from "react-router-dom";
import { CheckCircle } from "lucide-react";
import AuthLayout from "../../components/auth/AuthLayout";
import AuthCard from "../../components/auth/AuthCard";
import AuthInput from "../../components/auth/AuthInput";
import AuthSubmitButton from "../../components/auth/AuthSubmitButton";
import { useAuth } from "../../hooks/useAuth";
import { useForm } from "../../hooks/useForm";
import { useToast } from "../../hooks/useToast";
import { validateEmail } from "../../utils/validators";

interface ForgotPasswordFormValues {
  email: string;
}

function ForgotPassword() {
  const [sent, setSent] = useState(false);
  const { forgotPassword, isSubmitting } = useAuth();
  const { showSuccess, showError } = useToast();

  const validate = (values: ForgotPasswordFormValues) => ({
    email: validateEmail(values.email),
  });

  const handleForgotSubmit = async (values: ForgotPasswordFormValues) => {
    await forgotPassword({ email: values.email });
    setSent(true);
    showSuccess("Reset link sent! Check your inbox.");
  };

  const { values, errors, touched, handleChange, handleBlur, handleSubmit } =
    useForm<ForgotPasswordFormValues>({
      initialValues: { email: "" },
      validate,
      onSubmit: handleForgotSubmit,
    });

  if (sent) {
    return (
      <AuthLayout>
        <AuthCard
          title="Check your inbox"
          subtitle="We've sent a reset link to your email"
        >
          <div className="flex flex-col items-center text-center">
            <div className="w-14 h-14 rounded-full bg-indigo-500/10 flex items-center justify-center mb-4">
              <CheckCircle className="w-7 h-7 text-indigo-400" />
            </div>
            <p className="text-slate-300 text-sm mb-6">
              If an account with{" "}
              <span className="text-white font-medium">{values.email}</span>{" "}
              exists, you'll receive a password reset link shortly.
            </p>
            <Link
              to="/login"
              className="text-sm text-indigo-400 hover:text-indigo-300 transition font-medium"
            >
              Back to sign in
            </Link>
          </div>
        </AuthCard>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout>
      <AuthCard
        title="Forgot password?"
        subtitle="Enter your email and we'll send you a reset link"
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
          <AuthSubmitButton isLoading={isSubmitting}>
            Send reset link
          </AuthSubmitButton>
        </form>
        <p className="text-center text-sm text-slate-400 mt-6">
          Remember your password?{" "}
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

export default ForgotPassword;
