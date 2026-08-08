import { motion } from "framer-motion";
import type { CategorySlug } from "../../types/community";
import { COMMUNITY_CATEGORIES } from "../../services/community.service";

interface CategoryBarProps {
  active: CategorySlug | undefined;
  onSelect: (slug: CategorySlug | undefined) => void;
}

function CategoryBar({ active, onSelect }: CategoryBarProps) {
  return (
    <div className="flex flex-wrap gap-2">
      <button
        type="button"
        onClick={() => onSelect(undefined)}
        className={`px-3.5 py-1.5 rounded-full border text-body-sm font-medium transition-all duration-300 cursor-pointer ${
          active === undefined
            ? "bg-accent-500/15 text-accent-300 border-accent-500/40"
            : "border-border-default bg-hover-bg text-text-secondary hover:text-text-primary hover:border-accent-500/40"
        }`}
      >
        All
      </button>
      {COMMUNITY_CATEGORIES.map((cat) => (
        <motion.button
          key={cat.slug}
          type="button"
          whileHover={{ y: -1 }}
          onClick={() => onSelect(cat.slug)}
          className={`px-3.5 py-1.5 rounded-full border text-body-sm font-medium transition-all duration-300 cursor-pointer ${
            active === cat.slug
              ? "bg-accent-500/15 text-accent-300 border-accent-500/40"
              : "border-border-default bg-hover-bg text-text-secondary hover:text-text-primary hover:border-accent-500/40"
          }`}
        >
          {cat.label}
        </motion.button>
      ))}
    </div>
  );
}

export default CategoryBar;
