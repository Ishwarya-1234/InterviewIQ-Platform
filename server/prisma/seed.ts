import { getPrismaClient } from "../src/config/database";
import { logger } from "../src/config/logger";

/**
 * Seed script for the InterviewIQ community feature.
 *
 * Upserts the 10 community categories used by the frontend.
 * This is idempotent — safe to run multiple times.
 *
 * Categories are mapped to the DB PostType enum:
 *   - "experiences" -> EXPERIENCE
 *   - "general"     -> DISCUSSION (fallback catch-all)
 *   - default       -> DISCUSSION
 * (The category is shared across post types; posts carry their own type.)
 */

interface CategorySeed {
  name: string;
  slug: string;
  description: string;
  icon?: string;
}

const CATEGORIES: CategorySeed[] = [
  {
    name: "DSA",
    slug: "dsa",
    description: "Data structures & algorithms",
    icon: "code",
  },
  {
    name: "Technical Interviews",
    slug: "technical",
    description: "Coding, problem-solving, and technical rounds",
    icon: "terminal",
  },
  {
    name: "Behavioral Interviews",
    slug: "behavioral",
    description: "STAR method, soft skills, and past behavior",
    icon: "users",
  },
  {
    name: "HR Interviews",
    slug: "hr",
    description: "HR rounds, compensation, and culture fit",
    icon: "briefcase",
  },
  {
    name: "System Design",
    slug: "system-design",
    description: "Architecture, scalability, and design trade-offs",
    icon: "layout",
  },
  {
    name: "Resume/CV",
    slug: "resume",
    description: "Resume reviews, ATS, and formatting",
    icon: "file-text",
  },
  {
    name: "Company Specific",
    slug: "company",
    description: "Interview prep for specific companies",
    icon: "building",
  },
  {
    name: "Career Advice",
    slug: "career",
    description: "Growth, offers, and career strategy",
    icon: "trending-up",
  },
  {
    name: "Interview Experiences",
    slug: "experiences",
    description: "Real interview experiences shared by members",
    icon: "mic",
  },
  {
    name: "General Prep",
    slug: "general",
    description: "Anything else about interview preparation",
    icon: "sparkles",
  },
];

async function main(): Promise<void> {
  const prisma = getPrismaClient();

  for (const cat of CATEGORIES) {
    await prisma.communityCategory.upsert({
      where: { slug: cat.slug },
      update: {
        name: cat.name,
        description: cat.description,
        icon: cat.icon,
      },
      create: {
        name: cat.name,
        slug: cat.slug,
        type: "DISCUSSION",
        description: cat.description,
        icon: cat.icon,
      },
    });
    logger.info(`Upserted category: ${cat.slug}`);
  }

  logger.info(`✅ Seeded ${CATEGORIES.length} community categories.`);
}

main()
  .catch((error) => {
    const message = error instanceof Error ? error.message : String(error);
    logger.error(`Seed failed: ${message}`);
    process.exit(1);
  })
  .finally(async () => {
    const { disconnectDatabase } = await import("../src/config/database");
    await disconnectDatabase();
  });
