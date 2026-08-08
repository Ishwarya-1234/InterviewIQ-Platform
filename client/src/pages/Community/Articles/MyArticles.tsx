import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Plus, Inbox } from "lucide-react";
import { communityService } from "../../../services/community.service";
import type { CommunityPost } from "../../../types/community";
import ArticleCard from "../../../components/community/ArticleCard";
import Button from "../../../components/ui/Button";

function MyArticles() {
  const [posts, setPosts] = useState<CommunityPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);
    communityService.getMyPosts().then((data) => {
      if (active) {
        setPosts(data);
        setLoading(false);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="flex flex-col gap-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-heading-3 font-bold text-text-primary">
            My Articles
          </h2>
          <p className="mt-1 text-body-sm text-text-secondary">
            Track the review status of your articles.
          </p>
        </div>
        <Link to="/community/articles/new">
          <Button icon={<Plus className="w-4 h-4" />} iconPosition="left">
            Write Article
          </Button>
        </Link>
      </div>

      {/* Moderation info banner */}
      <div className="rounded-2xl border border-border-default bg-hover-bg p-5">
        <p className="text-body-sm text-text-secondary leading-relaxed">
          <span className="font-semibold text-text-primary text-body">
            Review process:
          </span>{" "}
          Articles go through moderation before becoming public. Drafts are
          private, "Awaiting Review" articles are not yet visible to others, and
          only approved articles are published. You'll see the status of each
          article below.
        </p>
      </div>

      {loading ? (
        <div className="py-12 text-center text-body-sm text-text-secondary">
          Loading your articles...
        </div>
      ) : posts.length === 0 ? (
        <div className="py-16 text-center flex flex-col items-center gap-4">
          <span className="w-14 h-14 rounded-full bg-hover-bg text-text-tertiary flex items-center justify-center">
            <Inbox className="w-7 h-7" />
          </span>
          <div>
            <p className="text-heading-4 font-semibold text-text-primary">
              No articles yet
            </p>
            <p className="mt-1 text-body-sm text-text-secondary">
              Write your first article to share knowledge with the community.
            </p>
          </div>
          <Link to="/community/articles/new">
            <Button icon={<Plus className="w-4 h-4" />} iconPosition="left">
              Write Article
            </Button>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {posts.map((post) => (
            <ArticleCard key={post.id} post={post} showStatus />
          ))}
        </div>
      )}
    </motion.div>
  );
}

export default MyArticles;
