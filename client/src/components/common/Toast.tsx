import { motion, AnimatePresence } from "framer-motion";
import type { Toast as ToastType, ToastVariant } from "../../types/common";

interface ToastContainerProps {
  toasts: ToastType[];
  onDismiss: (id: string) => void;
}

// ─── Variant Styles ────────────────────────────────────────
const variantStyles: Record<
  ToastVariant,
  { bg: string; icon: string; border: string }
> = {
  success: {
    bg: "bg-emerald-900/80 backdrop-blur-sm",
    icon: "text-emerald-400",
    border: "border-emerald-700/50",
  },
  error: {
    bg: "bg-red-900/80 backdrop-blur-sm",
    icon: "text-red-400",
    border: "border-red-700/50",
  },
  warning: {
    bg: "bg-amber-900/80 backdrop-blur-sm",
    icon: "text-amber-400",
    border: "border-amber-700/50",
  },
  info: {
    bg: "bg-indigo-900/80 backdrop-blur-sm",
    icon: "text-indigo-400",
    border: "border-indigo-700/50",
  },
};

// ─── Icons ─────────────────────────────────────────────────
function ToastIcon({ variant }: { variant: ToastVariant }) {
  const styles = variantStyles[variant];

  if (variant === "success") {
    return (
      <svg
        className={`w-5 h-5 ${styles.icon}`}
        viewBox="0 0 20 20"
        fill="currentColor"
        aria-hidden="true"
      >
        <path
          fillRule="evenodd"
          d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
          clipRule="evenodd"
        />
      </svg>
    );
  }
  if (variant === "error") {
    return (
      <svg
        className={`w-5 h-5 ${styles.icon}`}
        viewBox="0 0 20 20"
        fill="currentColor"
        aria-hidden="true"
      >
        <path
          fillRule="evenodd"
          d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
          clipRule="evenodd"
        />
      </svg>
    );
  }
  if (variant === "warning") {
    return (
      <svg
        className={`w-5 h-5 ${styles.icon}`}
        viewBox="0 0 20 20"
        fill="currentColor"
        aria-hidden="true"
      >
        <path
          fillRule="evenodd"
          d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
          clipRule="evenodd"
        />
      </svg>
    );
  }
  return (
    <svg
      className={`w-5 h-5 ${styles.icon}`}
      viewBox="0 0 20 20"
      fill="currentColor"
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
        clipRule="evenodd"
      />
    </svg>
  );
}

// ─── Single Toast Item ─────────────────────────────────────
function ToastItem({
  toast,
  onDismiss,
}: {
  toast: ToastType;
  onDismiss: (id: string) => void;
}) {
  const styles = variantStyles[toast.variant];

  return (
    <motion.div
      initial={{ opacity: 0, x: 100, scale: 0.95 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: 100, scale: 0.95 }}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
      role="alert"
      aria-live="assertive"
      className={`flex items-start gap-3 px-4 py-3 rounded-lg border ${styles.bg} ${styles.border} shadow-lg min-w-[320px] max-w-[420px]`}
    >
      <ToastIcon variant={toast.variant} />
      <p className="flex-1 text-sm text-slate-200">{toast.message}</p>
      <button
        type="button"
        onClick={() => onDismiss(toast.id)}
        className="text-slate-500 hover:text-slate-300 transition cursor-pointer flex-shrink-0"
        aria-label="Dismiss notification"
      >
        <svg
          className="w-4 h-4"
          viewBox="0 0 20 20"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
            clipRule="evenodd"
          />
        </svg>
      </button>
    </motion.div>
  );
}

// ─── Toast Container ───────────────────────────────────────
function ToastContainer({ toasts, onDismiss }: ToastContainerProps) {
  if (toasts.length === 0) return null;

  return (
    <div
      aria-label="Notifications"
      className="fixed bottom-6 right-6 z-50 flex flex-col gap-3"
    >
      <AnimatePresence mode="popLayout">
        {toasts.map((toast) => (
          <ToastItem key={toast.id} toast={toast} onDismiss={onDismiss} />
        ))}
      </AnimatePresence>
    </div>
  );
}

export default ToastContainer;
