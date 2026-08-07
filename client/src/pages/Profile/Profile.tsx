import { motion } from "framer-motion";
import DashboardLayout from "../../components/dashboard/DashboardLayout";
import { useAuth } from "../../hooks/useAuth";
import ProfileHeader from "./components/ProfileHeader";
import AboutCard from "./components/AboutCard";
import SkillsCard from "./components/SkillsCard";
import LanguagesCard from "./components/LanguagesCard";
import CommunityCard from "./components/CommunityCard";
import ReputationCard from "./components/ReputationCard";
import ActivityTimeline from "./components/ActivityTimeline";

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" as const },
  },
};

function Profile() {
  const { user } = useAuth();

  return (
    <DashboardLayout>
      <div className="max-w-5xl mx-auto space-y-6">
        <ProfileHeader
          name={user?.name || "User"}
          avatar={user?.avatar}
          interviewIqScore={845}
          tier="Gold"
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 lg:grid-cols-3 gap-6"
        >
          {/* Left column */}
          <motion.div variants={itemVariants} className="space-y-6">
            <AboutCard />
            <SkillsCard />
            <LanguagesCard />
          </motion.div>

          {/* Right column */}
          <motion.div
            variants={itemVariants}
            className="lg:col-span-2 space-y-6"
          >
            <CommunityCard />
            <ReputationCard />
            <ActivityTimeline />
          </motion.div>
        </motion.div>
      </div>
    </DashboardLayout>
  );
}

export default Profile;
