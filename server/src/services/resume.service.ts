import path from "node:path";
import fs from "node:fs/promises";
import { logger } from "../config/logger";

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
   *
   * @param mimeType - The MIME type of the uploaded file.
   * @param fileSize - The size of the uploaded file in bytes.
   * @throws {Error} If validation fails.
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
   * Save the uploaded file info and return metadata.
   *
   * @param filename - The name of the file saved on disk.
   * @param originalName - The original name of the uploaded file.
   * @param size - The file size in bytes.
   * @returns Metadata about the uploaded file.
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
}

// ─── Singleton ─────────────────────────────────────────────
export const resumeService = new ResumeService();
