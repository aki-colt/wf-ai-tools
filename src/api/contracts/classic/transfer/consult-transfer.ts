import type { Result } from "../common.js";
import type { TransferFromDetail, TransferToDetail } from "./create-transfer.js";

export interface ConsultTransferRequest {
  transferFromDetail: TransferFromDetail;
  transferToDetail: TransferToDetail;
}

export interface ConsultTransferResponse {
  result: Result;
  transferFromDetail?: TransferFromDetail;
  transferToDetail?: TransferToDetail;
}
