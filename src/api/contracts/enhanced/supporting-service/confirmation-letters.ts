import type { Result } from "../common.js";

export interface AccountVerificationLetterParams {
  globalAccountId?: string;
}

export interface CreateConfirmationLetterRequest {
  requestId: string;
  confirmationLetterType: string;
  statementDetailLetterParams?: StatementDetailLetterParams;
  accountVerificationLetterParams?: AccountVerificationLetterParams;
}

export interface QueryConfirmationLetterRequest {
  id: string;
}

export interface StatementDetailLetterParams {
  statementId?: string;
  electronicallySigned?: boolean;
  language?: string;
}

export interface CreateConfirmationLetterResponse {
  result: Result;
  id?: string;
  status?: string;
  createdAt?: string;
}

export interface QueryConfirmationLetterResponse {
  result: Result;
  id?: string;
  status?: string;
  downloadUrl?: string;
  downloadUrlExpiresAt?: string;
  failureCode?: string;
  failureMessage?: string;
  createdAt?: string;
}
