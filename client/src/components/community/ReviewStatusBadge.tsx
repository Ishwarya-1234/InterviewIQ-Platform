import {
  FileEdit,
  Clock,
  CheckCircle2,
  XCircle,
  type LucideIcon,
} from "lucide-react";
import type { PostStatus } from "../../types/community";
import { STATUS_LABELS } from "../../types/community";

interface ReviewStatusBadgeProps {
  status: PostStatus;
  size?: "sm" | "md";
}

const statusConfig: Record<PostStatus, { Icon: LucideIcon; classes: string }> =
  {
    draft: {
      Icon: FileEdit,
      classes: "bg-text-tertiary/10 text-text-secondary border-border-default",
    },
    awaiting: {
      Icon: Clock,
      classes: "bg-warning/10 text-warning border-warning/25",
    },
    approved: {
      Icon: CheckCircle2,
      classes: "bg-success/10 text-success border-success/25",
    },
    rejected: {
      Icon: XCircle,
      classes: "bg-error/10 text-error border-error/25",
    },
  };

function ReviewStatusBadge({ status, size = "md" }: ReviewStatusBadgeProps) {
  const { Icon, classes } = statusConfig[status];

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border font-medium ${
        size === "sm" ? "px-2.5 py-0.5 text-caption" : "px-3 py-1 text-body-sm"
      } ${classes}`}
    >
      <Icon
        className={size === "sm" ? "w-3.5 h-3.5" : "w-4 h-4"}
        aria-hidden="true"
      />
      {STATUS_LABELS[status]}
    </span>
  );
}

export default ReviewStatusBadge;
