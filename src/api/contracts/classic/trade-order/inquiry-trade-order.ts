import type { Result } from "../common.js";
import type { TradeOrderResult } from "./submit-trade-order.js";

export interface InquiryTradeOrderRequest {
  requestId: string;
  sceneCode: string;
  quotaAccumulationMethod: string;
  quotaAccumulationId: string;
  tradeType: string;
}

export interface InquiryTradeOrderResponse {
  result: Result;
  requestId?: string;
  batchStatus?: string;
  tradeOrderResults?: Array<TradeOrderResult>;
}
