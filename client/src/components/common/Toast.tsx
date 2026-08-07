import { motion, AnimatePresence } from "framer-motion";
import {
  CheckCircle2,
  AlertCircle,
  AlertTriangle,
  Info,
  X,
} from "lucide-react";
import type { Toast as ToastType, ToastVariant } from "../../types/common";

interface ToastContainerProps {
  toasts: ToastType[];
  onDismiss: (id: string) => void;
}

// ─── Variant Styles ────────────────────────────────────────
const variantStyles: Record<
  ToastVariant,
  { bg: string; icon: string; border: string; Icon: typeof CheckCircle2 }
> = {
  success: {
    bg: "bg-success/10 backdrop-blur-sm",
    icon: "text-success",
    border: "border-success/20",
    Icon: CheckCircle2,
  },
  error: {
    bg: "bg-error/10 backdrop-blur-sm",
    icon: "text-error",
    border: "border-error/20",
    Icon: AlertCircle,
  },
  warning: {
    bg: "bg-warning/10 backdrop-blur-sm",
    icon: "text-warning",
    border: "border-warning/20",
    Icon: AlertTriangle,
  },
  info: {
    bg: "bg-info/10 backdrop-blur-sm",
    icon: "text-info",
    border: "border-info/20",
    Icon: Info,
  },
};

// ─── Single Toast Item ─────────────────────────────────────
function ToastItem({
  toast,
  onDismiss,
}: {
  toast: ToastType;
  onDismiss: (id: string) => void;
}) {
  const styles = variantStyles[toast.variant];
  const Icon = styles.Icon;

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
      <Icon
        className={`w-5 h-5 flex-shrink-0 ${styles.icon}`}
        aria-hidden="true"
      />
      <p className="flex-1 text-sm text-text-primary">{toast.message}</p>
      <button
        type="button"
        onClick={() => onDismiss(toast.id)}
        className="text-text-tertiary hover:text-text-primary transition cursor-pointer flex-shrink-0"
        aria-label="Dismiss notification"
      >
        <X className="w-4 h-4" aria-hidden="true" />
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
