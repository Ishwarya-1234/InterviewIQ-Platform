import { type ReactNode } from "react";
import LoadingSpinner from "../common/LoadingSpinner";

interface AuthSubmitButtonProps {
  isLoading: boolean;
  children: ReactNode;
  disabled?: boolean;
  successMessage?: string;
  showSuccess?: boolean;
}

function AuthSubmitButton({
  isLoading,
  children,
  disabled = false,
  successMessage = "Done!",
  showSuccess = false,
}: AuthSubmitButtonProps) {
  // Success state — transient checkmark
  if (showSuccess) {
    return (
      <button
        type="button"
        disabled
        className="w-full bg-emerald-600 text-white font-medium py-2.5 rounded-lg flex items-center justify-center gap-2 cursor-default"
      >
        <svg
          className="w-5 h-5"
          viewBox="0 0 20 20"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
            clipRule="evenodd"
          />
        </svg>
        {successMessage}
      </button>
    );
  }

  return (
    <button
      type="submit"
      disabled={isLoading || disabled}
      aria-busy={isLoading}
      className={`w-full font-medium py-2.5 rounded-lg transition flex items-center justify-center gap-2 cursor-pointer ${
        isLoading || disabled
          ? "bg-indigo-600/50 text-white/50 cursor-not-allowed"
          : "bg-indigo-600 hover:bg-indigo-500 text-white"
      }`}
    >
      {isLoading ? (
        <>
          <LoadingSpinner size="sm" />
          <span>Processing...</span>
        </>
      ) : (
        children
      )}
    </button>
  );
}

export default AuthSubmitButton;
