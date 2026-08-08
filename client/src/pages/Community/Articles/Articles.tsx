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
import ArticleCard from "../../../components/community/ArticleCard";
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

function Articles() {
  const [posts, setPosts] = useState<CommunityPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState<CategorySlug | undefined>();
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<SortOption>("latest");

  useEffect(() => {
    let active = true;
    setLoading(true);
    communityService
      .getPosts({ type: "article", category, search, sort })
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
        <div className="flex flex-col gap-1">
          <h2 className="text-heading-3 font-bold text-text-primary">
            Articles
          </h2>
          <p className="text-body-sm text-text-secondary">
            In-depth guides written by the community.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Link to="/community/articles/my">
            <Button variant="secondary" size="md">
              My Articles
            </Button>
          </Link>
          <Link to="/community/articles/new">
            <Button icon={<Plus className="w-4 h-4" />} iconPosition="left">
              Write Article
            </Button>
          </Link>
        </div>
      </motion.div>

      <motion.div variants={itemVariants}>
        <SearchSortBar
          search={search}
          onSearchChange={setSearch}
          sort={sort}
          onSortChange={setSort}
          placeholder="Search articles..."
        />
      </motion.div>

      <motion.div variants={itemVariants}>
        <CategoryBar active={category} onSelect={setCategory} />
      </motion.div>

      {loading ? (
        <div className="py-12 text-center text-body-sm text-text-secondary">
          Loading articles...
        </div>
      ) : posts.length === 0 ? (
        <div className="py-12 text-center text-body-sm text-text-secondary">
          No articles found. Try a different search or category.
        </div>
      ) : (
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {posts.map((post) => (
            <ArticleCard key={post.id} post={post} />
          ))}
        </motion.div>
      )}
    </motion.div>
  );
}

export default Articles;
