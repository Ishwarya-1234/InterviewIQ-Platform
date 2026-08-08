import { Link } from "react-router-dom";
import type { CommunityAuthor } from "../../types/community";

interface AuthorRowProps {
  author: CommunityAuthor;
  timestamp?: string;
  subtitle?: string;
}

function AuthorRow({ author, timestamp, subtitle }: AuthorRowProps) {
  const initials = author.name
    .split(" ")
    .map((part) => part.charAt(0))
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="flex items-center gap-2.5 min-w-0">
      <Link
        to={`/u/${author.id}`}
        className="flex-shrink-0"
        aria-label={`View ${author.name}'s profile`}
      >
        {author.avatar ? (
          <img
            src={author.avatar}
            alt={author.name}
            className="w-8 h-8 rounded-full object-cover border border-border-default"
          />
        ) : (
          <span className="w-8 h-8 rounded-full bg-gradient-to-br from-accent-500 to-purple-600 flex items-center justify-center text-white text-caption font-bold">
            {initials}
          </span>
        )}
      </Link>
      <div className="min-w-0">
        <Link
          to={`/u/${author.id}`}
          className="block text-body-sm font-medium text-text-primary hover:text-accent-300 truncate transition-colors"
        >
          {author.name}
        </Link>
        {(subtitle || timestamp) && (
          <p className="text-caption text-text-tertiary truncate">
            {subtitle}
            {subtitle && timestamp ? " · " : ""}
            {timestamp}
          </p>
        )}
      </div>
    </div>
  );
}

export default AuthorRow;
