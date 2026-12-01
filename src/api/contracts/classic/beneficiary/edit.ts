import type { Result } from "../common.js";

export interface EditBeneficiaryRequest {
  beneficiaryToken: string;
  beneficiaryNick: string;
}

export interface EditBeneficiaryResponse {
  result: Result;
  beneficiaryToken?: string;
}
