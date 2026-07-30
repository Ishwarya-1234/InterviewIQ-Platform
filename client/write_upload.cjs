const fs = require("fs");

const content = `import { useState, useRef, type DragEvent, type ChangeEvent } from "react";
import { Upload, FileText, X, CheckCircle, AlertCircle, Loader2 } from "lucide-react";
import { uploadResume } from "../../services/resume.service";
import type { UploadedFileInfo } from "../../services/resume.service";

const MAX_FILE_SIZE = 5 * 1024 * 1024;
const ALLOWED_TYPES: string[] = [
  "application/pdf",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];
const ALLOWED_EXTENSIONS: string[] = [".pdf", ".docx"];

type UploadState = "idle" | "selected" | "uploading" | "success" | "error";

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return \`$\{bytes} B\`;
  if (bytes < 1024 * 1024) return \`$\{(bytes / 1024).toFixed(1)} KB\`;
  return \`$\{(bytes / (1024 * 1024)).toFixed(2)} MB\`;
}

function validateFile(file: File): string | null {
  if (!ALLOWED_TYPES.includes(file.type)) {
    return \`Invalid file type. Only $\{ALLOWED_EXTENSIONS.join(" and ")} files are accepted.\`;
  }
  if (!ALLOWED_EXTENSIONS.some((ext) => file.name.toLowerCase().endsWith(ext))) {
    return \`Invalid file extension. Only $\{ALLOWED_EXTENSIONS.join(" and ")} files are accepted.\`;
  }
  if (file.size > MAX_FILE_SIZE) {
    return \`File size exceeds the 5 MB limit. Selected file is $\{formatFileSize(file.size)}.\`;
  }
  if (file.size === 0) {
    return "The selected file is empty. Please choose a valid resume.";
  }
  return null;
}

function ResumeUpload() {
  const [uploadState, setUploadState] = useState<UploadState>("idle");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadedFile, setUploadedFile] = useState<UploadedFileInfo | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const reset = () => {
    setUploadState("idle");
    setSelectedFile(null);
    setUploadProgress(0);
    setUploadedFile(null);
    setErrorMessage(null);
    setIsDragOver(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleFileSelect = (file: File) => {
    const error = validateFile(file);
    if (error) {
      setErrorMessage(error);
      setUploadState("error");
      setSelectedFile(null);
      return;
    }
    setSelectedFile(file);
    setErrorMessage(null);
    setUploadState("selected");
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFileSelect(file);
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) handleFileSelect(file);
  };

  const handleUpload = async () => {
    if (!selectedFile) return;
    setUploadState("uploading");
    setUploadProgress(0);
    setErrorMessage(null);
    const response = await uploadResume(selectedFile, (progress) => {
      setUploadProgress(progress);
    });
    if (response.success && response.data) {
      setUploadedFile(response.data);
      setUploadState("success");
    } else {
      setErrorMessage(response.error || "Upload failed. Please try again.");
      setUploadState("error");
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-white">Resume Analyzer</h1>
        <p className="mt-1 text-slate-400">Upload your resume to get AI-powered analysis and improvement suggestions.</p>
      </div>

      <div className="rounded-xl border border-slate-700 bg-slate-900/50 p-6">
        {uploadState === "idle" && (
          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className={"relative border-2 border-dashed rounded-xl p-8 sm:p-12 transition-all duration-200 cursor-pointer " + (isDragOver ? "border-indigo-400 bg-indigo-500/10" : "border-slate-600 bg-slate-800/50 hover:border-slate-500 hover:bg-slate-800/80")}
          >
            <input ref={fileInputRef} type="file" accept=".pdf,.docx" onChange={handleInputChange} className="hidden" aria-label="Choose resume file" />
            <div className="flex flex-col items-center text-center">
              <div className="w-14 h-14 rounded-full bg-indigo-600/10 flex items-center justify-center mb-4">
                <Upload className="w-7 h-7 text-indigo-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-1">Upload your resume</h3>
              <p className="text-sm text-slate-400 mb-4">Drag & drop your file here, or click to browse</p>
              <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium transition">
                <FileText className="w-4 h-4" /> Choose File
              </span>
              <p className="mt-3 text-xs text-slate-500">Supports PDF and DOCX &#183; Max 5 MB</p>
            </div>
        )}

        {uploadState === "selected" && (
          <div className="space-y-4">
            <div className="flex items-center gap-4 p-4 rounded-xl bg-slate-800/50 border border-slate-700">
              <div className="w-10 h-10 rounded-lg bg-indigo-600/10 flex items-center justify-center flex-shrink-0">
                <FileText className="w-5 h-5 text-indigo-400" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-white truncate">{selectedFile?.name}</p>
                <p className="text-xs text-slate-400">{selectedFile && formatFileSize(selectedFile.size)}</p>
              </div>
              <button type="button" onClick={reset} className="p-1.5 rounded-lg text-slate-500 hover:text-slate-300 hover:bg-slate-700 transition cursor-pointer" aria-label="Remove selected file">
                <X className="w-4 h-4" />
              </button>
            </div>
            <button type="button" onClick={handleUpload} className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium transition cursor-pointer">
              <Upload className="w-4 h-4" /> Upload Resume
            </button>
          </div>
        )}

        {uploadState === "uploading" && (
          <div className="space-y-4">
            <div className="flex items-center gap-4 p-4 rounded-xl bg-slate-800/50 border border-slate-700">
              <div className="w-10 h-10 rounded-lg bg-indigo-600/10 flex items-center justify-center flex-shrink-0">
                <Loader2 className="w-5 h-5 text-indigo-400 animate-spin" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-white truncate">{selectedFile?.name}</p>
                <p className="text-xs text-slate-400">Uploading... {uploadProgress}%</p>
              </div>
            <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
              <div className="h-full bg-indigo-500 rounded-full transition-all duration-300" style={{ width: \`$\{uploadProgress}%\` }} />
            </div>
        )}

        {uploadState === "success" && (
          <div className="space-y-4">
            <div className="flex flex-col items-center text-center p-6 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
              <div className="w-14 h-14 rounded-full bg-emerald-500/10 flex items-center justify-center mb-3">
                <CheckCircle className="w-7 h-7 text-emerald-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-1">Resume uploaded successfully</h3>
              {uploadedFile && (
                <div className="mt-3 space-y-1 text-sm text-slate-400">
                  <p><span className="text-slate-500">File:</span> {uploadedFile.originalName}</p>
                  <p><span className="text-slate-500">Size:</span> {formatFileSize(uploadedFile.size)}</p>
                  <p><span className="text-slate-500">Uploaded:</span> {new Date(uploadedFile.uploadedAt).toLocaleString()}</p>
                </div>
              )}
            </div>
            <button type="button" onClick={reset} className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-slate-700 hover:bg-slate-600 text-white text-sm font-medium transition cursor-pointer">
              <Upload className="w-4 h-4" /> Upload another resume
            </button>
          </div>
        )}

        {uploadState === "error" && (
          <div className="space-y-4">
            <div className="flex flex-col items-center text-center p-6 rounded-xl bg-rose-500/10 border border-rose-500/20">
              <div className="w-14 h-14 rounded-full bg-rose-500/10 flex items-center justify-center mb-3">
                <AlertCircle className="w-7 h-7 text-rose-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-1">Upload failed</h3>
              <p className="text-sm text-rose-400">{errorMessage}</p>
            </div>
            <button type="button" onClick={reset} className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-slate-700 hover:bg-slate-600 text-white text-sm font-medium transition cursor-pointer">
              Try again
            </button>
          </div>
        )}
      </div>
  );
}

export default ResumeUpload;
`;

const dest =
  "c:/Users/ishwa/OneDrive/Attachments/Documents/Pictures/Desktop/INTERVIEW IQ/client/src/components/resume/ResumeUpload.tsx";
fs.writeFileSync(dest, content, "utf8");
console.log("File written successfully to", dest);
