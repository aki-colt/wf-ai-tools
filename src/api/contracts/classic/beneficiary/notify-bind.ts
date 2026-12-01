import type { Result } from "../common.js";

export interface NotifyBeneficiary {
  beneficiaryToken?: string;
  bindBeneficiaryRequestId?: string;
  beneficiaryBankAccount?: unknown;
  countryCode?: string;
  currency?: string;
  beneficiaryType?: string;
  beneficiaryNick?: string;
  status?: string;
  referenceBeneficiaryId?: string;
}

export interface NotifyBindBeneficiaryRequest {
  bindBeneficiaryRequestId?: string;
  result: Result;
  beneficiary?: NotifyBeneficiary;
}

export interface NotifyBindBeneficiaryResponse {
  result: Result;
}
