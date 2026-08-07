import fs from "node:fs/promises";
import path from "node:path";
import mammoth from "mammoth";
import { logger } from "../config/logger";

// ─── Logger ────────────────────────────────────────────────
const log = logger.child("ParserService");

// ─── Constants ─────────────────────────────────────────────
const UPLOADS_DIR = path.resolve(__dirname, "../../uploads");

// ─── Types ─────────────────────────────────────────────────
export interface ParsedResume {
  name: string;
  email: string;
  phone: string;
  skills: string[];
  education: EducationEntry[];
  experience: ExperienceEntry[];
  projects: ProjectEntry[];
  certifications: string[];
}

export interface EducationEntry {
  degree: string;
  institution: string;
  year?: string;
}

export interface ExperienceEntry {
  title: string;
  company: string;
  duration?: string;
  description?: string;
}

export interface ProjectEntry {
  name: string;
  description?: string;
  technologies?: string[];
}

// ─── ParserService ─────────────────────────────────────────
export class ParserService {
  /**
   * Extract text from a PDF file using pdf-parse (v2 class-based API).
   */
  private async extractPDFText(filePath: string): Promise<string> {
    const buffer = await fs.readFile(filePath);
    // pdf-parse v2 uses a class-based API with PDFParse
    const { PDFParse } = await import("pdf-parse");
    const doc = new PDFParse({ data: buffer });
    const result = await doc.getText();
    return result.text;
  }

  /**
   * Extract text from a DOCX file.
   */
  private async extractDOCXText(filePath: string): Promise<string> {
    const buffer = await fs.readFile(filePath);
    const result = await mammoth.extractRawText({ buffer });
    return result.value;
  }

  /**
   * Extract text from a resume file based on its extension.
   *
   * @param filename - The filename saved on disk (inside uploads/).
   * @returns The extracted plain text.
   */
  async extractText(filename: string): Promise<string> {
    const filePath = path.join(UPLOADS_DIR, filename);
    const ext = path.extname(filename).toLowerCase();

    let text: string;
    if (ext === ".pdf") {
      text = await this.extractPDFText(filePath);
    } else if (ext === ".docx") {
      text = await this.extractDOCXText(filePath);
    } else {
      throw new Error(
        `Unsupported file extension: "${ext}". Only PDF and DOCX are supported.`,
      );
    }

    log.debug(`Extracted ${text.length} characters from ${filename}`);
    return text;
  }

  /**
   * Parse extracted resume text and return structured information.
   *
   * Uses regex-based extraction for common resume patterns.
   *
   * @param text - The raw text content of the resume.
   * @returns A structured ParsedResume object.
   */
  parse(text: string): ParsedResume {
    const name = this.extractName(text);
    const email = this.extractEmail(text);
    const phone = this.extractPhone(text);
    const skills = this.extractSkills(text);
    const education = this.extractEducation(text);
    const experience = this.extractExperience(text);
    const projects = this.extractProjects(text);
    const certifications = this.extractCertifications(text);

    return {
      name,
      email,
      phone,
      skills,
      education,
      experience,
      projects,
      certifications,
    };
  }

  // ─── Field Extractors ───────────────────────────────────

  /**
   * Extract candidate name.
   * Heuristic: looks at the first non-empty line that is not a header/section title.
   */
  private extractName(text: string): string {
    const lines = text
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean);
    const skipWords = new Set([
      "resume",
      "cv",
      "curriculum",
      "vitae",
      "contact",
      "email",
      "phone",
      "address",
      "objective",
      "summary",
      "profile",
      "education",
      "experience",
      "skills",
      "projects",
      "certifications",
      "work",
      "employment",
      "references",
      "languages",
      "interests",
      "page",
      "updated",
    ]);

    for (const line of lines) {
      const lower = line.toLowerCase();
      if (line.length < 3 || line.length > 60) continue;
      if (skipWords.has(lower)) continue;
      if (
        lower.includes("@") ||
        lower.includes("http") ||
        lower.includes("www")
      )
        continue;
      if (/^[\d\s\-–—.()+]+$/.test(line)) continue;
      if (/^[A-Z\s]{4,}$/.test(line) && !/^[A-Z][a-z]/.test(line)) continue;

      const words = line.split(/\s+/);
      if (words.length >= 2 && words.length <= 5) {
        if (
          /^[A-Z][a-z]/.test(words[0]) &&
          /^[A-Z][a-z]/.test(words[words.length - 1])
        ) {
          return line;
        }
      }
    }
    return "";
  }

  /**
   * Extract email address.
   */
  private extractEmail(text: string): string {
    const match = text.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
    return match ? match[0].toLowerCase() : "";
  }

  /**
   * Extract phone number.
   */
  private extractPhone(text: string): string {
    const patterns = [
      /(\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/,
      /\+\d{1,3}\s?\d{6,12}/,
      /\d{10,12}/,
    ];

    for (const pattern of patterns) {
      const match = text.match(pattern);
      if (match) return match[0].trim();
    }
    return "";
  }

  /**
   * Extract skills.
   */
  private extractSkills(text: string): string[] {
    const skillsSet = new Set<string>();

    const skillsSection = this.findSection(text, [
      /skills?\s*[:\n]/i,
      /technical\s*skills?\s*[:\n]/i,
      /core\s*competencies?\s*[:\n]/i,
      /technologies?\s*[:\n]/i,
      /programming\s*languages?\s*[:\n]/i,
      /tools?\s*(and|&)\s*technologies?\s*[:\n]/i,
    ]);

    if (skillsSection) {
      const items = skillsSection
        .split(/[,•|\n–—]+/)
        .map((s) => s.trim())
        .filter(Boolean);
      for (const item of items) {
        const clean = item.replace(/^[•\-\d.]+/, "").trim();
        if (clean.length > 1 && clean.length < 50) {
          skillsSet.add(clean);
        }
      }
    }

    const commonSkills = [
      "javascript",
      "typescript",
      "python",
      "java",
      "c++",
      "c#",
      "ruby",
      "go",
      "rust",
      "react",
      "angular",
      "vue",
      "node",
      "express",
      "django",
      "flask",
      "spring",
      "sql",
      "mysql",
      "postgresql",
      "mongodb",
      "redis",
      "oracle",
      "aws",
      "azure",
      "gcp",
      "docker",
      "kubernetes",
      "terraform",
      "git",
      "github",
      "gitlab",
      "ci/cd",
      "jenkins",
      "linux",
      "html",
      "css",
      "sass",
      "tailwind",
      "bootstrap",
      "rest",
      "graphql",
      "api",
      "microservices",
      "agile",
      "scrum",
      "jira",
    ];

    const lowerText = text.toLowerCase();
    for (const skill of commonSkills) {
      if (lowerText.includes(skill)) {
        skillsSet.add(skill.charAt(0).toUpperCase() + skill.slice(1));
      }
    }

    return Array.from(skillsSet).sort();
  }

  /**
   * Extract education entries.
   */
  private extractEducation(text: string): EducationEntry[] {
    const entries: EducationEntry[] = [];
    const section = this.findSection(text, [
      /education\s*[:\n]/i,
      /academic\s*background\s*[:\n]/i,
      /academic\s*qualifications?\s*[:\n]/i,
      /educational\s*qualifications?\s*[:\n]/i,
    ]);

    if (!section) return entries;

    const lines = section
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean);
    let current: Partial<EducationEntry> = {};
    const degreeKeywords = [
      "bachelor",
      "master",
      "phd",
      "doctorate",
      "b.sc",
      "m.sc",
      "b.a",
      "m.a",
      "b.tech",
      "m.tech",
      "b.e",
      "m.e",
      "b.b.a",
      "m.b.a",
      "b.com",
      "m.com",
      "bca",
      "mca",
      "bcs",
      "mcs",
      "diploma",
      "associate",
      "high school",
      "secondary",
      "senior secondary",
      "ssc",
      "hsc",
      "cbse",
      "icse",
    ];

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      const lower = line.toLowerCase();
      const hasDegree = degreeKeywords.some((kw) => lower.includes(kw));

      if (hasDegree) {
        if (current.degree) {
          entries.push({
            degree: current.degree,
            institution: current.institution || "",
            year: current.year,
          });
        }
        current = { degree: line };
      } else if (current.degree) {
        const yearMatch =
          line.match(/(\d{4})\s*[-–—to]+\s*(\d{4}|\d{2}|present)/i) ||
          line.match(/(\d{4})/);
        if (yearMatch) {
          current.year = yearMatch[0];
        } else if (line.length > 3 && !current.institution) {
          current.institution = line;
        }
      }
    }

    if (current.degree) {
      entries.push({
        degree: current.degree,
        institution: current.institution || "",
        year: current.year,
      });
    }

    return entries;
  }

  /**
   * Extract work experience entries.
   */
  private extractExperience(text: string): ExperienceEntry[] {
    const entries: ExperienceEntry[] = [];
    const section = this.findSection(text, [
      /experience\s*[:\n]/i,
      /work\s*experience\s*[:\n]/i,
      /professional\s*experience\s*[:\n]/i,
      /employment\s*history\s*[:\n]/i,
      /work\s*history\s*[:\n]/i,
    ]);

    if (!section) return entries;

    const lines = section
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean);
    let current: Partial<ExperienceEntry> = {};
    const titleIndicators = [
      "engineer",
      "developer",
      "manager",
      "analyst",
      "consultant",
      "intern",
      "lead",
      "architect",
      "designer",
      "specialist",
      "coordinator",
      "administrator",
      "director",
      "associate",
    ];

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      const lower = line.toLowerCase();
      const isTitle =
        titleIndicators.some((ti) => lower.includes(ti)) ||
        /^[A-Z][a-z]+\s+(at|@|-|–|—)\s+/.test(line);

      if (isTitle && current.title) {
        if (current.title || current.company) {
          entries.push({
            title: current.title || "",
            company: current.company || "",
            duration: current.duration,
            description: current.description,
          });
        }
        current = { title: line };
        const atMatch = line.match(/\s+(at|@|–|—|-)\s+(.+)/i);
        if (atMatch) {
          current.title = line.replace(atMatch[0], "").trim();
          current.company = atMatch[2].trim();
        }
      } else if (current.title) {
        const companyKeywords = [
          "inc",
          "llc",
          "ltd",
          "limited",
          "corp",
          "corporation",
          "technologies",
          "tech",
          "solutions",
        ];
        const isCompany =
          companyKeywords.some((ck) => lower.includes(ck)) ||
          /^[A-Z][a-z]+(\s+[A-Z][a-z]+){1,3}$/.test(line);

        if (isCompany && !current.company) {
          current.company = line;
        } else {
          const durationMatch =
            line.match(
              /(\w+\s+\d{4})\s*[-–—to]+\s*(\w+\s+\d{4}|present|current)/i,
            ) || line.match(/(\d{4})\s*[-–—]+\s*(\d{4}|present)/i);
          if (durationMatch) {
            current.duration = durationMatch[0];
          } else if (line.length > 10) {
            current.description = (current.description || "") + line + "\n";
          }
        }
      }
    }

    if (current.title || current.company) {
      entries.push({
        title: current.title || "",
        company: current.company || "",
        duration: current.duration,
        description: current.description?.trim(),
      });
    }

    return entries;
  }

  /**
   * Extract project entries.
   */
  private extractProjects(text: string): ProjectEntry[] {
    const entries: ProjectEntry[] = [];
    const section = this.findSection(text, [
      /projects?\s*[:\n]/i,
      /projects?\s*(undertaken|done|completed)\s*[:\n]/i,
      /academic\s*projects?\s*[:\n]/i,
      /personal\s*projects?\s*[:\n]/i,
      /key\s*projects?\s*[:\n]/i,
    ]);

    if (!section) return entries;

    const lines = section
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean);
    let current: Partial<ProjectEntry> = {};

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      const isProjectName =
        /^[•\-*]\s*[A-Z]/.test(line) ||
        (/^[A-Z][a-z]/.test(line) && line.length < 60 && !line.endsWith("."));

      if (isProjectName) {
        if (current.name) {
          entries.push({
            name: current.name,
            description: current.description?.trim(),
            technologies: current.technologies,
          });
        }
        const clean = line.replace(/^[•\-*\d.]+/, "").trim();
        current = { name: clean };
      } else if (current.name) {
        const techKeywords = [
          "using",
          "with",
          "technologies",
          "tools",
          "stack",
          "built with",
          "developed using",
        ];
        const hasTechIndicators = techKeywords.some((tk) =>
          line.toLowerCase().includes(tk),
        );

        if (hasTechIndicators) {
          const techMatch = line.match(
            /(?:using|with|technologies|tools|stack)\s*[:\-]?\s*(.+)/i,
          );
          if (techMatch) {
            const techs = techMatch[1]
              .split(/[,;]\s*/)
              .map((t) => t.trim())
              .filter(Boolean);
            current.technologies = [...(current.technologies || []), ...techs];
          }
        } else {
          current.description = (current.description || "") + line + "\n";
        }
      }
    }

    if (current.name) {
      entries.push({
        name: current.name,
        description: current.description?.trim(),
        technologies: current.technologies,
      });
    }

    return entries;
  }

  /**
   * Extract certifications.
   */
  private extractCertifications(text: string): string[] {
    const entries: string[] = [];
    const section = this.findSection(text, [
      /certifications?\s*[:\n]/i,
      /certificates?\s*[:\n]/i,
      /certification[s]?\s*[:\n]/i,
      /professional\s*certifications?\s*[:\n]/i,
      /licenses?\s*(and|&)\s*certifications?\s*[:\n]/i,
    ]);

    if (!section) return entries;

    const lines = section
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean);

    for (const line of lines) {
      const clean = line.replace(/^[•\-*\d.\s]+/, "").trim();
      if (clean.length > 3 && clean.length < 150) {
        entries.push(clean);
      }
    }

    return entries;
  }

  // ─── Helper ─────────────────────────────────────────────

  /**
   * Find a section in the resume text by matching one of the given header patterns.
   * Returns the text content of that section (following lines until the next section).
   */
  private findSection(text: string, headerPatterns: RegExp[]): string {
    const lines = text.split("\n");

    let startIndex = -1;
    const sectionHeaderRegex = /^[A-Z\s/&]{3,}|^\d+\.\s*[A-Z]/;

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim();
      for (const pattern of headerPatterns) {
        if (
          pattern.test(line) ||
          pattern.test(line.replace(/[•\-*]/g, "").trim())
        ) {
          startIndex = i + 1;
          break;
        }
      }
      if (startIndex !== -1) break;
    }

    if (startIndex === -1) return "";

    const sectionLines: string[] = [];
    for (let i = startIndex; i < lines.length; i++) {
      const line = lines[i].trim();
      if (!line) continue;
      if (
        sectionHeaderRegex.test(line) &&
        line.length > 3 &&
        line.length < 60
      ) {
        if (line.length < 60) break;
      }
      sectionLines.push(line);
    }

    return sectionLines.join("\n");
  }
}

// ─── Singleton ─────────────────────────────────────────────
export const parserService = new ParserService();
