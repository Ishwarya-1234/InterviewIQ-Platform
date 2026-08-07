import type { ApiResponse } from "../types/common";
import { getStoredToken } from "./api";

// ─── Types ─────────────────────────────────────────────────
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

export interface UploadedFileInfo {
  filename: string;
  originalName: string;
  size: number;
  uploadedAt: string;
  parsed: ParsedResume;
}

// ─── Constants ─────────────────────────────────────────────
const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3001/api/v1";

// ─── Upload Resume ─────────────────────────────────────────
/**
 * Upload a resume file to the server.
 *
 * Uses XMLHttpRequest to support upload progress tracking.
 * The file must be a PDF or DOCX under 5 MB.
 *
 * @param file - The File object to upload.
 * @param onProgress - Optional callback receiving progress percentage (0-100).
 * @returns A promise resolving to the API response with file metadata and parsed data.
 */
export function uploadResume(
  file: File,
  onProgress?: (progress: number) => void,
): Promise<ApiResponse<UploadedFileInfo>> {
  return new Promise((resolve) => {
    const formData = new FormData();
    formData.append("resume", file);

    const xhr = new XMLHttpRequest();

    // Track upload progress
    xhr.upload.addEventListener("progress", (event) => {
      if (event.lengthComputable && onProgress) {
        const percent = Math.round((event.loaded / event.total) * 100);
        onProgress(percent);
      }
    });

    // Handle completion
    xhr.addEventListener("load", () => {
      try {
        const response: ApiResponse<UploadedFileInfo> = JSON.parse(
          xhr.responseText,
        );
        resolve(response);
      } catch {
        resolve({
          success: false,
          error: "Failed to parse server response",
        });
      }
    });

    // Handle network error
    xhr.addEventListener("error", () => {
      resolve({
        success: false,
        error: "Network error. Please check your connection and try again.",
      });
    });

    // Open and send
    xhr.open("POST", `${BASE_URL}/resume/upload`);

    // Set auth header
    const token = getStoredToken();
    if (token) {
      xhr.setRequestHeader("Authorization", `Bearer ${token}`);
    }

    xhr.send(formData);
  });
}
