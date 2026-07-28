import type { ReactNode } from "react";

interface StatCardProps {
  icon: ReactNode;
  label: string;
  value: string | number;
  color: "indigo" | "emerald" | "amber" | "rose";
}

const colorMap = {
  indigo: {
    bg: "bg-indigo-600/10",
    border: "border-indigo-600/20",
    text: "text-indigo-400",
    iconBg: "bg-indigo-600/20",
  },
  emerald: {
    bg: "bg-emerald-600/10",
    border: "border-emerald-600/20",
    text: "text-emerald-400",
    iconBg: "bg-emerald-600/20",
  },
  amber: {
    bg: "bg-amber-600/10",
    border: "border-amber-600/20",
    text: "text-amber-400",
    iconBg: "bg-amber-600/20",
  },
  rose: {
    bg: "bg-rose-600/10",
    border: "border-rose-600/20",
    text: "text-rose-400",
    iconBg: "bg-rose-600/20",
  },
};

function StatCard({ icon, label, value, color }: StatCardProps) {
  const styles = colorMap[color];

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border ${styles.border} ${styles.bg} p-6 transition-all duration-300 hover:scale-[1.02] hover:shadow-lg`}
    >
      <div className="flex items-start justify-between">
        <div className="space-y-2">
          <p className="text-sm font-medium text-slate-400">{label}</p>
          <p className={`text-3xl font-bold tracking-tight ${styles.text}`}>
            {value}
          </p>
        </div>
        <div
          className={`flex-shrink-0 rounded-xl ${styles.iconBg} p-3 ring-1 ring-white/5`}
        >
          {icon}
        </div>
      </div>
    </div>
  );
}

export default StatCard;
