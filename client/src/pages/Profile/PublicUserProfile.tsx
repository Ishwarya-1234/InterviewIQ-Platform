import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Trophy, ShieldCheck, MessagesSquare } from "lucide-react";
import DashboardLayout from "../../components/dashboard/DashboardLayout";
import { communityService } from "../../services/community.service";
import type { CommunityAuthor, CommunityPost } from "../../types/community";
import AboutCard from "../Profile/components/AboutCard";
import SkillsCard from "../Profile/components/SkillsCard";
import LanguagesCard from "../Profile/components/LanguagesCard";
import CommunityCard from "../Profile/components/CommunityCard";
import ReputationCard from "../Profile/components/ReputationCard";
import DiscussionCard from "../../components/community/DiscussionCard";
import QuestionCard from "../../components/community/QuestionCard";
import ExperienceCard from "../../components/community/ExperienceCard";
import ArticleCard from "../../components/community/ArticleCard";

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

function PublicUserProfile() {
  const { userId } = useParams<{ userId: string }>();
  const [author, setAuthor] = useState<CommunityAuthor | null>(null);
  const [posts, setPosts] = useState<CommunityPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);
    Promise.all([
      communityService.getAuthorById(userId ?? ""),
      communityService.getPostsByAuthor(userId ?? ""),
    ]).then(([foundAuthor, foundPosts]) => {
      if (active) {
        setAuthor(foundAuthor);
        setPosts(foundPosts);
        setLoading(false);
      }
    });
    return () => {
      active = false;
    };
  }, [userId]);

  if (loading) {
    return (
      <DashboardLayout>
        <div className="py-16 text-center text-body-sm text-text-secondary">
          Loading profile...
        </div>
      </DashboardLayout>
    );
  }

  if (!author) {
    return (
      <DashboardLayout>
        <div className="py-16 text-center">
          <p className="text-heading-4 font-semibold text-text-primary">
            User not found
          </p>
          <Link
            to="/community"
            className="inline-flex items-center gap-2 mt-4 text-body-sm text-accent-400 hover:text-accent-300"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to community
          </Link>
        </div>
      </DashboardLayout>
    );
  }

  const initials = author.name
    .split(" ")
    .map((part) => part.charAt(0))
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <Link
          to="/community"
          className="inline-flex items-center gap-2 text-body-sm text-text-secondary hover:text-accent-300 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to community
        </Link>

        {/* Public profile header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="relative"
        >
          <div className="relative h-44 sm:h-56 rounded-2xl overflow-hidden border border-border-default">
            <div className="absolute inset-0 bg-gradient-to-br from-accent-500 via-purple-600 to-indigo-800" />
            <div className="absolute inset-0 bg-gradient-to-t from-bg-primary via-transparent to-transparent" />
            <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full bg-white/10 blur-3xl pointer-events-none" />
          </div>

          <div className="relative -mt-16 sm:-mt-20 px-5 sm:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end gap-4">
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl border-4 border-bg-primary overflow-hidden shadow-xl shadow-black/40 bg-bg-tertiary flex items-center justify-center bg-gradient-to-br from-accent-500 to-purple-600 text-white text-heading-2 font-bold">
                {initials}
              </div>
              <div className="flex-1 min-w-0 pb-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-heading-2 sm:text-heading-1 font-bold text-text-primary truncate">
                    {author.name}
                  </h1>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-500/10 text-accent-300 border border-accent-500/20 px-3 py-1 text-caption font-semibold uppercase tracking-wider">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    Gold
                  </span>
                </div>
                <div className="mt-2 flex items-center gap-2 text-body-sm text-text-secondary">
                  <Trophy className="w-4 h-4 text-warning" />
                  <span>
                    InterviewIQ Score{" "}
                    <span className="font-bold text-text-primary">845</span> XP
                  </span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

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

            {/* Posts by this author */}
            <motion.div variants={itemVariants}>
              <div className="flex items-center gap-2 mb-4">
                <MessagesSquare className="w-5 h-5 text-accent-400" />
                <h2 className="text-heading-4 font-semibold text-text-primary">
                  {author.name}&apos;s Community Posts
                </h2>
              </div>
              {posts.length === 0 ? (
                <div className="rounded-2xl border border-border-default bg-bg-secondary/60 backdrop-blur-sm p-8 text-center">
                  <p className="text-body-sm text-text-secondary">
                    This member hasn&apos;t shared any public posts yet.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {posts.map((post) => {
                    if (post.type === "discussion") {
                      return <DiscussionCard key={post.id} post={post} />;
                    }
                    if (post.type === "question") {
                      return <QuestionCard key={post.id} post={post} />;
                    }
                    if (post.type === "experience") {
                      return <ExperienceCard key={post.id} post={post} />;
                    }
                    return <ArticleCard key={post.id} post={post} />;
                  })}
                </div>
              )}
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </DashboardLayout>
  );
}

export default PublicUserProfile;
