import type { ReactNode } from "react";

interface QuickActionCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  onClick?: () => void;
}

function QuickActionCard({
  icon,
  title,
  description,
  onClick,
}: QuickActionCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group flex items-start gap-4 rounded-2xl border border-slate-800 bg-slate-900/50 p-5 text-left transition-all duration-300 hover:border-indigo-600/30 hover:bg-slate-900 hover:shadow-lg hover:shadow-indigo-600/5 cursor-pointer w-full"
    >
      <div className="flex-shrink-0 rounded-xl bg-indigo-600/10 p-3 text-indigo-400 ring-1 ring-white/5 transition-colors duration-300 group-hover:bg-indigo-600/20 group-hover:text-indigo-300">
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <h3 className="text-sm font-semibold text-slate-200 transition-colors duration-300 group-hover:text-white">
          {title}
        </h3>
        <p className="mt-1 text-xs text-slate-500">{description}</p>
      </div>
      <svg
        className="mt-1 h-4 w-4 flex-shrink-0 text-slate-600 transition-colors duration-300 group-hover:text-indigo-400"
        viewBox="0 0 20 20"
        fill="currentColor"
        aria-hidden="true"
      >
        <path
          fillRule="evenodd"
          d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z"
          clipRule="evenodd"
        />
      </svg>
    </button>
  );
}

export default QuickActionCard;
