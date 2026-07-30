import { Router } from "express";
import { upload, uploadResume } from "../controllers/resume.controller";
import { authenticate } from "../middlewares/auth";

const router = Router();

/**
 * POST /resume/upload
 * Upload a resume file.
 *
 * Protected — requires a valid JWT token.
 * Accepts a single file under the field name "resume".
 * Only PDF and DOCX files up to 5 MB are allowed.
 */
router.post("/upload", authenticate, upload.single("resume"), uploadResume);

export default router;
