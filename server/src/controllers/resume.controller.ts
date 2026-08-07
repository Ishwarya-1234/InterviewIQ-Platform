import type { Response, NextFunction } from "express";
import multer from "multer";
import path from "node:path";
import { resumeService } from "../services/resume.service";
import { logger } from "../config/logger";
import type { AuthenticatedRequest } from "../middlewares/auth";

// ─── Logger ────────────────────────────────────────────────
const log = logger.child("ResumeController");

// ─── Multer Configuration ─────────────────────────────────
const UPLOADS_DIR = path.resolve(__dirname, "../../uploads");
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 MB
const ALLOWED_MIME_TYPES = [
  "application/pdf",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    cb(null, UPLOADS_DIR);
  },
  filename: (_req, file, cb) => {
    // Generate a unique filename: timestamp-random-originalname
    const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    const ext = path.extname(file.originalname);
    cb(null, `${uniqueSuffix}${ext}`);
  },
});

const fileFilter = (
  _req: Express.Request,
  file: Express.Multer.File,
  cb: multer.FileFilterCallback,
) => {
  if (ALLOWED_MIME_TYPES.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(
      new Error(
        `Invalid file type: "${file.mimetype}". Only PDF and DOCX files are allowed.`,
      ),
    );
  }
};

export const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: MAX_FILE_SIZE,
  },
});

// ─── Upload Handler ───────────────────────────────────────
/**
 * POST /resume/upload
 *
 * Handles resume file upload. Expects a single file field named "resume".
 * Returns metadata about the uploaded file and parsed resume data.
 */
export async function uploadResume(
  req: AuthenticatedRequest,
  res: Response,
  _next: NextFunction,
): Promise<void> {
  try {
    if (!req.file) {
      res.status(400).json({
        success: false,
        message: "No file uploaded. Please select a resume file.",
      });
      return;
    }

    const { filename, originalname, size } = req.file;

    log.info(
      `Resume uploaded by user ${req.user?.id}: ${originalname} (${(size / 1024).toFixed(2)} KB)`,
    );

    // Process upload: extract text and parse resume data in single step
    const result = await resumeService.processUpload(
      filename,
      originalname,
      size,
    );

    res.status(200).json({
      success: true,
      message: "Resume uploaded and parsed successfully",
      data: result,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Upload failed";
    log.error(`Upload error: ${message}`);

    res.status(500).json({
      success: false,
      message: "Failed to upload resume",
    });
  }
}
