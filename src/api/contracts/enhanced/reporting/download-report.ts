import type { Result } from "../common.js";

export interface DownloadReport {
  id?: string;
  status?: string;
  failureCode?: string;
  failureMessage?: string;
  reportType?: string;
  fileFormat?: string;
  fileName?: string;
  fromDate?: string;
  toDate?: string;
  downloadUrl?: string;
  downloadUrlExpiresAt?: string;
  createdAt?: string;
}

export interface DownloadReportSummary {
  id?: string;
  status?: string;
  failureCode?: string;
  failureMessage?: string;
  reportType?: string;
  fileFormat?: string;
  fileName?: string;
  fromDate?: string;
  toDate?: string;
  createdAt?: string;
}

export interface CreateReportRequest {
  requestId: string;
  reportType: string;
  fileFormat: string;
  language?: string;
  fromDate?: string;
  toDate?: string;
  currencies?: Array<string>;
  transactionTypes?: Array<string>;
  balanceTypes?: Array<string>;
  budgetAccountIds?: Array<string>;
  needEsign?: boolean;
  pdfFields?: Array<string>;
  fileName?: string;
}

export interface ListReportsRequest {
  limit?: number;
  cursor?: string;
  fromCreatedAt?: string;
  toCreatedAt?: string;
}

export interface QueryReportRequest {
  id: string;
}

export interface CreateReportResponse {
  result: Result;
  id?: string;
  status?: string;
  createdAt?: string;
}

export interface ListReportsResponse {
  result: Result;
  items?: Array<DownloadReportSummary>;
  nextCursor?: string;
  prevCursor?: string;
}

export interface QueryReportResponse {
  result: Result;
  report?: DownloadReport;
}
