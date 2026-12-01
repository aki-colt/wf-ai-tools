import type { Result } from "../common.js";

export interface DownloadFileRequest {
  id: string;
}

export interface UploadFileRequest {
  fileContent: string;
  fileName: string;
}

export interface DownloadFileResponse {
  result: Result;
  id?: string;
  fileName?: string;
  createdAt?: string;
  downloadUrl?: string;
  downloadUrlExpiresAt?: string;
}

export interface UploadFileResponse {
  result: Result;
  id?: string;
  fileName?: string;
  createdAt?: string;
}
