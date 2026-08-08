import { NavLink, Outlet } from "react-router-dom";
import { motion } from "framer-motion";
import { MessagesSquare, HelpCircle, Mic, FileText } from "lucide-react";
import DashboardLayout from "../../components/dashboard/DashboardLayout";

const tabs = [
  { label: "Home", path: "/community", icon: null, end: true },
  {
    label: "Discussions",
    path: "/community/discussions",
    icon: <MessagesSquare className="w-4 h-4" />,
  },
  {
    label: "Questions",
    path: "/community/questions",
    icon: <HelpCircle className="w-4 h-4" />,
  },
  {
    label: "Experiences",
    path: "/community/interview-experiences",
    icon: <Mic className="w-4 h-4" />,
  },
  {
    label: "Articles",
    path: "/community/articles",
    icon: <FileText className="w-4 h-4" />,
  },
];

function CommunityLayout() {
  return (
    <DashboardLayout>
      <div className="flex flex-col gap-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-text-primary">
            Community
          </h1>
          <p className="mt-1 text-body-sm text-text-secondary">
            Learn together, grow faster. Discuss, ask, share, and write.
          </p>
        </div>

        {/* Category / tab navigation */}
        <nav
          aria-label="Community sections"
          className="flex flex-wrap gap-1.5 border-b border-border-default pb-3"
        >
          {tabs.map((tab) => (
            <NavLink
              key={tab.path}
              to={tab.path}
              end={tab.end}
              className={({ isActive }) =>
                `inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-body-sm font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-accent-500/15 text-accent-300 border border-accent-500/40"
                    : "text-text-secondary hover:text-text-primary hover:bg-hover-bg border border-transparent"
                }`
              }
            >
              {tab.icon}
              {tab.label}
            </NavLink>
          ))}
        </nav>

        {/* Routed content */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
        >
          <Outlet />
        </motion.div>
      </div>
    </DashboardLayout>
  );
}

export default CommunityLayout;
