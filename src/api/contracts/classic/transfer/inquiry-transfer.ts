import type { Result } from "../common.js";
import type { TransferFromDetail, TransferToDetail } from "./create-transfer.js";

export interface InquiryTransferRequest {
  transferRequestId: string;
}

export interface InquiryTransferResponse {
  result: Result;
  transferRequestId?: string;
  transferId?: string;
  businessSceneCode?: string;
  transferResult?: Result;
  transferFinishTime?: string;
  transferFromDetail?: TransferFromDetail;
  transferToDetail?: TransferToDetail;
}
