import path from "node:path";
import fs from "node:fs/promises";
import { logger } from "../config/logger";
import { parserService } from "./parser.service";
import type { ParsedResume } from "./parser.service";

// ─── Logger ────────────────────────────────────────────────
const log = logger.child("ResumeService");

// ─── Constants ────────────────────────────────────────────
const UPLOADS_DIR = path.resolve(__dirname, "../../uploads");
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 MB
const ALLOWED_MIME_TYPES = [
  "application/pdf",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];

// ─── Types ─────────────────────────────────────────────────
export interface UploadedFileInfo {
  filename: string;
  originalName: string;
  size: number;
  uploadedAt: string;
}

export interface UploadWithParsedData extends UploadedFileInfo {
  parsed: ParsedResume;
}

// ─── ResumeService ─────────────────────────────────────────
export class ResumeService {
  /**
   * Ensure the uploads directory exists.
   * Called once on module load.
   */
  async ensureUploadsDir(): Promise<void> {
    try {
      await fs.mkdir(UPLOADS_DIR, { recursive: true });
      log.debug(`Uploads directory ensured at ${UPLOADS_DIR}`);
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      log.error(`Failed to create uploads directory: ${message}`);
      throw error;
    }
  }

  /**
   * Validate the uploaded file's MIME type and size.
   */
  validateFile(mimeType: string, fileSize: number): void {
    if (!ALLOWED_MIME_TYPES.includes(mimeType)) {
      throw new Error(
        `Invalid file type: "${mimeType}". Only PDF and DOCX files are allowed.`,
      );
    }

    if (fileSize > MAX_FILE_SIZE) {
      throw new Error(
        `File size exceeds the 5 MB limit. Uploaded file is ${(fileSize / (1024 * 1024)).toFixed(2)} MB.`,
      );
    }
  }

  /**
   * Get basic file info metadata.
   */
  getFileInfo(
    filename: string,
    originalName: string,
    size: number,
  ): UploadedFileInfo {
    return {
      filename,
      originalName,
      size,
      uploadedAt: new Date().toISOString(),
    };
  }

  /**
   * Process an uploaded resume: extract text and parse it.
   * Combines upload metadata with parsed data in a single step.
   */
  async processUpload(
    filename: string,
    originalName: string,
    size: number,
  ): Promise<UploadWithParsedData> {
    const fileInfo = this.getFileInfo(filename, originalName, size);

    log.info(`Processing resume: ${originalName}`);

    try {
      const text = await parserService.extractText(filename);
      const parsed = parserService.parse(text);

      log.info(`Successfully parsed resume: ${originalName}`);

      return {
        ...fileInfo,
        parsed,
      };
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      log.error(`Failed to parse resume ${originalName}: ${message}`);

      // Return file info with empty parsed data on parse failure
      return {
        ...fileInfo,
        parsed: {
          name: "",
          email: "",
          phone: "",
          skills: [],
          education: [],
          experience: [],
          projects: [],
          certifications: [],
        },
      };
    }
  }
}

// ─── Singleton ─────────────────────────────────────────────
export const resumeService = new ResumeService();
