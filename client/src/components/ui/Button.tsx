import { type ButtonHTMLAttributes, type ReactNode, forwardRef } from "react";
import LoadingSpinner from "../common/LoadingSpinner";

type ButtonVariant = "primary" | "secondary" | "ghost" | "danger" | "gradient";
type ButtonSize = "sm" | "md" | "lg" | "xl";
type ButtonIconPosition = "left" | "right";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: ReactNode;
  iconPosition?: ButtonIconPosition;
  loading?: boolean;
  className?: string;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-accent-600 hover:bg-accent-500 text-white shadow-sm hover:shadow-md",
  secondary:
    "bg-bg-tertiary hover:bg-bg-elevated text-text-primary border border-border-default hover:border-border-hover",
  ghost:
    "bg-transparent hover:bg-hover-bg text-text-secondary hover:text-text-primary",
  danger:
    "bg-error/10 hover:bg-error/20 text-error border border-error/20 hover:border-error/30",
  gradient:
    "bg-gradient-to-r from-accent-600 to-purple-600 hover:opacity-90 text-white shadow-sm hover:shadow-glow-purple",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-sm gap-1.5",
  md: "px-5 py-2.5 text-sm gap-2",
  lg: "px-6 py-3 text-base gap-2",
  xl: "px-8 py-4 text-base gap-2.5",
};

const iconSizes: Record<ButtonSize, string> = {
  sm: "w-4 h-4",
  md: "w-4 h-4",
  lg: "w-5 h-5",
  xl: "w-5 h-5",
};

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      children,
      variant = "primary",
      size = "md",
      icon,
      iconPosition = "left",
      loading = false,
      disabled = false,
      className = "",
      ...props
    },
    ref,
  ) => {
    const isDisabled = disabled || loading;

    return (
      <button
        ref={ref}
        disabled={isDisabled}
        aria-busy={loading}
        className={`
          inline-flex items-center justify-center font-medium
          rounded-lg transition-all duration-200
          cursor-pointer focus-visible:ring-2 focus-visible:ring-accent-500 focus-visible:ring-offset-2 focus-visible:ring-offset-bg-primary
          ${variantStyles[variant]}
          ${sizeStyles[size]}
          ${isDisabled ? "opacity-50 cursor-not-allowed pointer-events-none" : ""}
          ${className}
        `.trim()}
        {...props}
      >
        {loading ? (
          <>
            <LoadingSpinner size="sm" />
            <span>{children}</span>
          </>
        ) : (
          <>
            {icon && iconPosition === "left" && (
              <span
                className={`flex-shrink-0 ${iconSizes[size]}`}
                aria-hidden="true"
              >
                {icon}
              </span>
            )}
            <span>{children}</span>
            {icon && iconPosition === "right" && (
              <span
                className={`flex-shrink-0 ${iconSizes[size]}`}
                aria-hidden="true"
              >
                {icon}
              </span>
            )}
          </>
        )}
      </button>
    );
  },
);

Button.displayName = "Button";

export default Button;
