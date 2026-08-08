import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import { communityService } from "../../../services/community.service";
import type {
  CategorySlug,
  CommunityPost,
  SortOption,
} from "../../../types/community";
import CategoryBar from "../../../components/community/CategoryBar";
import SearchSortBar from "../../../components/community/SearchSortBar";
import ExperienceCard from "../../../components/community/ExperienceCard";
import Button from "../../../components/ui/Button";

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.05 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" as const },
  },
};

function Experiences() {
  const [posts, setPosts] = useState<CommunityPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState<CategorySlug | undefined>();
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<SortOption>("latest");

  useEffect(() => {
    let active = true;
    setLoading(true);
    communityService
      .getPosts({ type: "experience", category, search, sort })
      .then((data) => {
        if (active) {
          setPosts(data);
          setLoading(false);
        }
      });
    return () => {
      active = false;
    };
  }, [category, search, sort]);

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="flex flex-col gap-6"
    >
      <motion.div
        variants={itemVariants}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div>
          <h2 className="text-heading-3 font-bold text-text-primary">
            Interview Experiences
          </h2>
          <p className="mt-1 text-body-sm text-text-secondary">
            Learn from real interview experiences shared by the community.
          </p>
        </div>
        <Link to="/community/interview-experiences/new">
          <Button icon={<Plus className="w-4 h-4" />} iconPosition="left">
            Share Experience
          </Button>
        </Link>
      </motion.div>

      <motion.div variants={itemVariants}>
        <SearchSortBar
          search={search}
          onSearchChange={setSearch}
          sort={sort}
          onSortChange={setSort}
          placeholder="Search experiences..."
        />
      </motion.div>

      <motion.div variants={itemVariants}>
        <CategoryBar active={category} onSelect={setCategory} />
      </motion.div>

      {loading ? (
        <div className="py-12 text-center text-body-sm text-text-secondary">
          Loading experiences...
        </div>
      ) : posts.length === 0 ? (
        <div className="py-12 text-center text-body-sm text-text-secondary">
          No experiences found. Share your own!
        </div>
      ) : (
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {posts.map((post) => (
            <ExperienceCard key={post.id} post={post} />
          ))}
        </motion.div>
      )}
    </motion.div>
  );
}

export default Experiences;
