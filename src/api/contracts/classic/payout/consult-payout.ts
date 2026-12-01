import type { Result } from "../common.js";
import type { Amount, TransferFromDetail, TransferToDetail } from "./create-payout.js";

export interface ConsultPayoutRequest {
  transferFromDetail: TransferFromDetail;
  transferToDetail: TransferToDetail;
  businessSceneCode?: string;
}

export interface ConsultPayoutResponse {
  result: Result;
  chargeMode?: string;
  transferFromDetail?: TransferFromDetail;
  transferToDetail?: TransferToDetail;
  availableQuota?: Amount;
}
