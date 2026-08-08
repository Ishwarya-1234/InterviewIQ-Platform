import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  MessagesSquare,
  HelpCircle,
  Mic,
  FileText,
  Users,
  ArrowRight,
  Flame,
  Sparkles,
} from "lucide-react";
import Button from "../../components/ui/Button";
import { communityService } from "../../services/community.service";
import type {
  CommunityCategory,
  CommunityPost,
  SortOption,
} from "../../types/community";
import DiscussionCard from "../../components/community/DiscussionCard";
import ExperienceCard from "../../components/community/ExperienceCard";

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" as const },
  },
};

const stats = [
  {
    label: "Discussions",
    value: "12K+",
    icon: <MessagesSquare className="w-5 h-5" />,
    path: "/community/discussions",
  },
  {
    label: "Questions",
    value: "4.8K",
    icon: <HelpCircle className="w-5 h-5" />,
    path: "/community/questions",
  },
  {
    label: "Experiences",
    value: "2.1K",
    icon: <Mic className="w-5 h-5" />,
    path: "/community/interview-experiences",
  },
  {
    label: "Articles",
    value: "3.4K",
    icon: <FileText className="w-5 h-5" />,
    path: "/community/articles",
  },
];

function CommunityHome() {
  const [categories, setCategories] = useState<CommunityCategory[]>([]);
  const [trending, setTrending] = useState<CommunityPost[]>([]);
  const [recentExperiences, setRecentExperiences] = useState<CommunityPost[]>(
    [],
  );
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);

    Promise.all([
      communityService.getCategories(),
      communityService.getPosts({
        type: "discussion",
        sort: "trending" as SortOption,
      }),
      communityService.getPosts({
        type: "experience",
        sort: "latest" as SortOption,
      }),
    ]).then(([cats, trendingPosts, experiences]) => {
      if (!active) return;
      setCategories(cats);
      setTrending(trendingPosts);
      setRecentExperiences(experiences.slice(0, 3));
      setLoading(false);
    });

    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return (
      <div className="py-16 text-center text-body-sm text-text-secondary">
        Loading community...
      </div>
    );
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="flex flex-col gap-8"
    >
      {/* Hero banner */}
      <motion.div
        variants={itemVariants}
        className="relative overflow-hidden rounded-2xl border border-border-default bg-gradient-to-br from-accent-500/10 via-purple-600/10 to-transparent p-6 sm:p-8"
      >
        <div className="absolute -top-16 -right-16 w-56 h-56 rounded-full bg-accent-500/20 blur-3xl pointer-events-none" />
        <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-heading-3 font-bold text-text-primary">
              Ask. Share. Grow together.
            </h2>
            <p className="mt-2 text-body text-text-secondary max-w-xl">
              Discuss interview topics, ask questions, share your experiences,
              and publish articles with the InterviewIQ community.
            </p>
          </div>
          <div className="flex flex-col gap-2 flex-shrink-0">
            <Link to="/community/discussions/new">
              <Button variant="primary" size="md">
                Start a Discussion
              </Button>
            </Link>
            <Link to="/community/articles/new">
              <Button variant="secondary" size="md">
                Write an Article
              </Button>
            </Link>
          </div>
        </div>
      </motion.div>

      {/* Stats */}
      <motion.div
        variants={itemVariants}
        className="grid grid-cols-2 lg:grid-cols-4 gap-4"
      >
        {stats.map((stat) => (
          <Link
            key={stat.label}
            to={stat.path}
            className="rounded-2xl border border-border-default bg-bg-secondary/60 backdrop-blur-sm p-5 flex items-center gap-4 hover:border-accent-500/40 hover:shadow-glow-indigo transition-all duration-300 group"
          >
            <span className="w-11 h-11 rounded-lg bg-accent-500/10 text-accent-400 flex items-center justify-center flex-shrink-0">
              {stat.icon}
            </span>
            <div>
              <p className="text-heading-4 font-bold text-text-primary">
                {stat.value}
              </p>
              <p className="text-body-sm text-text-secondary">{stat.label}</p>
            </div>
            <ArrowRight className="w-4 h-4 text-text-tertiary ml-auto group-hover:text-accent-400 transition-colors" />
          </Link>
        ))}
      </motion.div>

      {/* Trending */}
      <motion.div variants={itemVariants}>
        <div className="flex items-center gap-2 mb-4">
          <Flame className="w-5 h-5 text-warning" />
          <h2 className="text-heading-4 font-semibold text-text-primary">
            Trending Now
          </h2>
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          {trending.slice(0, 4).map((post) => (
            <DiscussionCard key={post.id} post={post} />
          ))}
        </div>
      </motion.div>

      {/* Categories */}
      <motion.div variants={itemVariants}>
        <div className="flex items-center gap-2 mb-4">
          <Sparkles className="w-5 h-5 text-accent-400" />
          <h2 className="text-heading-4 font-semibold text-text-primary">
            Browse by Topic
          </h2>
        </div>
        <div className="flex flex-wrap gap-2.5">
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              to={`/community/discussions?category=${cat.slug}`}
              className="px-4 py-2 rounded-full border border-border-default bg-hover-bg text-body-sm font-medium text-text-secondary hover:text-text-primary hover:border-accent-500/40 hover:bg-accent-500/10 transition-all duration-300"
            >
              {cat.label}
            </Link>
          ))}
        </div>
      </motion.div>

      {/* Recent experiences */}
      <motion.div variants={itemVariants}>
        <div className="flex items-center gap-2 mb-4">
          <Mic className="w-5 h-5 text-accent-400" />
          <h2 className="text-heading-4 font-semibold text-text-primary">
            Latest Interview Experiences
          </h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {recentExperiences.map((post) => (
            <ExperienceCard key={post.id} post={post} />
          ))}
        </div>
        <div className="mt-4">
          <Link to="/community/interview-experiences">
            <Button
              variant="ghost"
              size="sm"
              icon={<Users className="w-4 h-4" />}
            >
              View all experiences
            </Button>
          </Link>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default CommunityHome;
