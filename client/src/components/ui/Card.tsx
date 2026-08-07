import { type ReactNode } from "react";

type CardVariant =
  | "default"
  | "elevated"
  | "interactive"
  | "glass"
  | "gradient-border";

interface CardProps {
  children?: ReactNode;
  title?: string;
  description?: string;
  icon?: ReactNode;
  variant?: CardVariant;
  hover?: boolean;
  className?: string;
  footer?: ReactNode;
}

const variantClasses: Record<CardVariant, string> = {
  default: "bg-bg-secondary border border-border-default",
  elevated:
    "bg-bg-secondary border border-border-default shadow-xl shadow-black/20 hover:shadow-2xl hover:shadow-black/30",
  interactive:
    "bg-bg-secondary border border-border-default cursor-pointer hover:border-border-hover hover:shadow-lg hover:shadow-black/20 hover:-translate-y-1 transition-all duration-300",
  glass: "bg-hover-bg border border-border-default backdrop-blur-xl",
  "gradient-border":
    "bg-bg-secondary p-px bg-gradient-to-br from-accent-500/40 to-purple-600/40",
};

export default function Card({
  children,
  title,
  description,
  icon,
  variant = "default",
  hover = false,
  className = "",
  footer,
}: CardProps) {
  const base = variantClasses[variant];
  const hoverClasses = hover
    ? "hover:-translate-y-1 transition-all duration-300"
    : "";

  return (
    <div className={`${base} ${hoverClasses} rounded-2xl h-full ${className}`}>
      {variant === "gradient-border" ? (
        <div className="bg-bg-secondary rounded-2xl h-full p-6">
          <CardContent
            icon={icon}
            title={title}
            description={description}
            footer={footer}
          >
            {children}
          </CardContent>
        </div>
      ) : (
        <div className="p-6 h-full">
          <CardContent
            icon={icon}
            title={title}
            description={description}
            footer={footer}
          >
            {children}
          </CardContent>
        </div>
      )}
    </div>
  );
}

function CardContent({
  icon,
  title,
  description,
  footer,
  children,
}: {
  icon?: ReactNode;
  title?: string;
  description?: string;
  footer?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <div className="flex flex-col h-full">
      {icon && (
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent-500 to-purple-600 flex items-center justify-center text-white mb-5 shadow-lg shadow-accent-500/20">
          {icon}
        </div>
      )}
      {title && (
        <h3 className="text-heading-4 font-semibold text-text-primary mb-2">
          {title}
        </h3>
      )}
      {description && (
        <p className="text-body-sm text-text-secondary leading-relaxed">
          {description}
        </p>
      )}
      {children}
      {footer && <div className="mt-auto pt-4">{footer}</div>}
    </div>
  );
}
