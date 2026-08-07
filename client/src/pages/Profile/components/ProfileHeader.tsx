import { motion } from "framer-motion";
import { Camera, Pencil, Trophy, ShieldCheck } from "lucide-react";
import Button from "../../../components/ui/Button";

interface ProfileHeaderProps {
  name: string;
  avatar?: string;
  interviewIqScore: number;
  tier: string;
}

function ProfileHeader({
  name,
  avatar,
  interviewIqScore,
  tier,
}: ProfileHeaderProps) {
  const initials = name
    .split(" ")
    .map((part) => part.charAt(0))
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="relative"
    >
      {/* Premium gradient cover */}
      <div className="relative h-44 sm:h-56 rounded-2xl overflow-hidden border border-border-default">
        <div className="absolute inset-0 bg-gradient-to-br from-accent-500 via-purple-600 to-indigo-800" />
        <div className="absolute inset-0 bg-gradient-to-t from-bg-primary via-transparent to-transparent" />
        <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full bg-white/10 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 -left-10 w-72 h-72 rounded-full bg-purple-400/20 blur-3xl pointer-events-none" />
      </div>

      {/* Profile info overlay */}
      <div className="relative -mt-16 sm:-mt-20 px-5 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end gap-4">
          {/* Avatar / Profile picture */}
          <div className="relative">
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl border-4 border-bg-primary overflow-hidden shadow-xl shadow-black/40 bg-bg-tertiary">
              {avatar ? (
                <img
                  src={avatar}
                  alt={name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-accent-500 to-purple-600 text-white text-heading-2 font-bold">
                  {initials}
                </div>
              )}
            </div>
            {/* Camera overlay for future edit */}
            <span className="absolute bottom-1 right-1 w-7 h-7 rounded-lg bg-bg-secondary/90 border border-border-default backdrop-blur-md flex items-center justify-center text-text-secondary">
              <Camera className="w-3.5 h-3.5" />
            </span>
          </div>

          {/* Name + tier */}
          <div className="flex-1 min-w-0 pb-1">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-heading-2 sm:text-heading-1 font-bold text-text-primary truncate">
                {name}
              </h1>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-500/10 text-accent-300 border border-accent-500/20 px-3 py-1 text-caption font-semibold uppercase tracking-wider">
                <ShieldCheck className="w-3.5 h-3.5" />
                {tier}
              </span>
            </div>
            <div className="mt-2 flex items-center gap-2 text-body-sm text-text-secondary">
              <Trophy className="w-4 h-4 text-warning" />
              <span>
                InterviewIQ Score{" "}
                <span className="font-bold text-text-primary">
                  {interviewIqScore}
                </span>{" "}
                XP
              </span>
            </div>
          </div>

          {/* Edit Profile button */}
          <div className="pb-1">
            <Button
              variant="secondary"
              size="md"
              icon={<Pencil className="w-4 h-4" />}
              iconPosition="left"
            >
              Edit Profile
            </Button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default ProfileHeader;
