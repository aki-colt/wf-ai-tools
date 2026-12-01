import type { Result } from "../common.js";
import type { TransferFromDetail, TransferToDetail } from "./create-payout.js";
import type { TransferResult } from "./inquiry-payout.js";

export interface NotifyPayoutRequest {
  transferResult?: TransferResult;
  transferRequestId?: string;
  transferId?: string;
  transferFinishTime?: string;
  chargeMode?: string;
  transferFromDetail?: TransferFromDetail;
  transferToDetail?: TransferToDetail;
}

export interface NotifyPayoutResponse {
  result: Result;
}
