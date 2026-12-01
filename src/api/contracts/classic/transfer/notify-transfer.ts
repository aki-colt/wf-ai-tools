import type { Result } from "../common.js";
import type { TransferFromDetail, TransferToDetail } from "./create-transfer.js";

export interface TransferOrderAddition {
  referenceOrderId?: string;
}

export interface NotifyTransferRequest {
  transferResult?: Result;
  transferRequestId?: string;
  transferId?: string;
  transferFinishTime?: string;
  transferFromDetail?: TransferFromDetail;
  transferToDetail?: TransferToDetail;
  transferOrderAddition?: TransferOrderAddition;
}

export interface NotifyTransferResponse {
  result: Result;
}
