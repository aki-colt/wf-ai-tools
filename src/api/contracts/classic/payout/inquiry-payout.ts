import type { Result } from "../common.js";
import type { TransferFromDetail, TransferToDetail } from "./create-payout.js";

export interface InquiryPayoutRequest {
  transferId?: string;
  transferRequestId?: string;
}

export interface InquiryPayoutResponse {
  result: Result;
  transferResult?: TransferResult;
  transferRequestId?: string;
  transferId?: string;
  transferFinishTime?: string;
  chargeMode?: string;
  transferFromDetail?: TransferFromDetail;
  transferToDetail?: TransferToDetail;
}

export interface TransferResult {
  resultStatus?: string;
  resultCode?: string;
  resultMessage?: string;
}
