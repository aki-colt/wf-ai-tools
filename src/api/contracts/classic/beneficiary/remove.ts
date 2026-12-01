import type { Result } from "../common.js";

export interface RemoveBeneficiaryRequest {
  removeBeneficiaryRequestId: string;
  accessToken?: string;
  beneficiaryToken: string;
}

export interface RemoveBeneficiaryResponse {
  result: Result;
  beneficiaryToken?: string;
}
