import type { Result } from "../common.js";
import type { TradeOrderResult } from "./submit-trade-order.js";

export interface NotifyTradeOrderRequest {
  requestId?: string;
  tradeOrderResults?: Array<TradeOrderResult>;
}

export interface NotifyTradeOrderResponse {
  result: Result;
}
