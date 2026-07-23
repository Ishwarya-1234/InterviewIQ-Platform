import { motion } from "framer-motion";
import { getPasswordStrength } from "../../utils/validators";

interface PasswordStrengthBarProps {
  password: string;
}

const barColors: Record<string, string> = {
  empty: "bg-slate-700",
  weak: "bg-red-500",
  fair: "bg-orange-500",
  good: "bg-yellow-500",
  strong: "bg-green-500",
  "very-strong": "bg-emerald-400",
};

const segmentCount = 5;

function PasswordStrengthBar({ password }: PasswordStrengthBarProps) {
  const { level, score, label } = getPasswordStrength(password);

  if (level === "empty") return null;

  return (
    <div
      className="mb-4"
      role="status"
      aria-label={`Password strength: ${label}`}
    >
      <div className="flex gap-1 mb-1.5">
        {Array.from({ length: segmentCount }).map((_, index) => (
          <div
            key={index}
            className="flex-1 h-1.5 rounded-full bg-slate-700 overflow-hidden"
          >
            <motion.div
              initial={{ width: 0 }}
              animate={{
                width: index < score ? "100%" : "0%",
              }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className={`h-full rounded-full ${barColors[level]}`}
            />
          </div>
        ))}
      </div>
      <p
        className={`text-xs font-medium ${
          level === "weak"
            ? "text-red-400"
            : level === "fair"
              ? "text-orange-400"
              : level === "good"
                ? "text-yellow-400"
                : level === "strong"
                  ? "text-green-400"
                  : "text-emerald-400"
        }`}
      >
        {label}
      </p>
    </div>
  );
}

export default PasswordStrengthBar;
