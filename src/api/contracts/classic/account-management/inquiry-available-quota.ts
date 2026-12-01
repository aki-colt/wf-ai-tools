import type { Result } from "../common.js";
import type { Amount } from "../payout/create-payout.js";

export interface InquiryAvailableQuotaRequest {
  quotaAccumulationMethod: string;
  quotaAccumulationId: string;
  currency: string;
  tradeType?: string;
}

export interface InquiryAvailableQuotaResponse {
  result: Result;
  quotaAccumulationMethod?: string;
  quotaAccumulationId?: string;
  availableQuota?: Amount;
  tradeType?: string;
}
