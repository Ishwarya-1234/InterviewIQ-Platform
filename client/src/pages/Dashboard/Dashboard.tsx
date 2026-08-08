import { useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import DashboardLayout from "../../components/dashboard/DashboardLayout";
import StatCard from "../../components/dashboard/StatCard";
import QuickActionCard from "../../components/dashboard/QuickActionCard";
import {
  FileText,
  Mic,
  Code,
  Briefcase,
  Sparkles,
  ScrollText,
  Activity,
} from "lucide-react";

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return "Good Morning";
  if (hour < 17) return "Good Afternoon";
  return "Good Evening";
}

function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const stats = [
    {
      icon: <ScrollText className="w-6 h-6" />,
      label: "Resume Score",
      value: "--",
      color: "indigo" as const,
    },
    {
      icon: <Mic className="w-6 h-6" />,
      label: "Mock Interviews",
      value: 0,
      color: "emerald" as const,
    },
    {
      icon: <Briefcase className="w-6 h-6" />,
      label: "Applications",
      value: 0,
      color: "amber" as const,
    },
    {
      icon: <Sparkles className="w-6 h-6" />,
      label: "AI Suggestions",
      value: 0,
      color: "rose" as const,
    },
  ];

  const quickActions = [
    {
      icon: <FileText className="w-5 h-5" />,
      title: "Upload Resume",
      description: "Get AI-powered analysis and improvement suggestions",
      path: "/resume-analyzer",
    },
    {
      icon: <Mic className="w-5 h-5" />,
      title: "Start Mock Interview",
      description: "Practice with realistic AI-generated interview questions",
      path: "/mock-interview",
    },
    {
      icon: <Code className="w-5 h-5" />,
      title: "Practice DSA",
      description: "Solve coding challenges and improve problem-solving skills",
      path: "/career-roadmap",
    },
    {
      icon: <Briefcase className="w-5 h-5" />,
      title: "Job Recommendations",
      description: "Discover opportunities matching your profile and skills",
      path: "/job-tracker",
    },
  ];

  const firstName = user?.name?.split(" ")[0] || "User";

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white">
            {getGreeting()}, {firstName} 👋
          </h1>
          <p className="mt-1 text-slate-400">
            Here&apos;s an overview of your career preparation journey.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <StatCard
              key={stat.label}
              icon={stat.icon}
              label={stat.label}
              value={stat.value}
              color={stat.color}
            />
          ))}
        </div>

        <div>
          <div className="flex items-center gap-2 mb-4">
            <Activity className="w-5 h-5 text-indigo-400" />
            <h2 className="text-lg font-semibold text-white">Quick Actions</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {quickActions.map((action) => (
              <QuickActionCard
                key={action.title}
                icon={action.icon}
                title={action.title}
                description={action.description}
                onClick={() => navigate(action.path)}
              />
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

export default Dashboard;
