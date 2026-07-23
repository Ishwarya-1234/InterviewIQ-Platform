import { Link } from "react-router-dom";

interface AuthLayoutProps {
  children: React.ReactNode;
}

function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center px-4 relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(99,102,241,0.15)_0%,_transparent_60%)] pointer-events-none" />
      <Link to="/" className="absolute top-8 left-8 text-indigo-400 hover:text-indigo-300 transition font-bold text-xl z-10">
        InterviewIQ
      </Link>
      <div className="relative z-10 w-full flex justify-center">{children}</div>
    </div>
  );
}

export default AuthLayout;
