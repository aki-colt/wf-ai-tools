import type { Amount, Result } from "../common.js";
import type { CreditSupport, SettlementPeriod } from "./quote.js";

export interface DealQuote {
  quoteId?: string;
  currencyPair?: string;
  clientRate?: number;
  effectiveAt?: string;
  expiresAt?: string;
}

export interface DealRecord {
  id?: string;
  dealType?: string;
  quote?: DealQuote;
  sellAmount?: Amount;
  buyAmount?: Amount;
  creditSupport?: CreditSupport;
  settlementPeriod?: SettlementPeriod;
  unSettleBuyAmount?: Amount;
  unSettleSellAmount?: Amount;
  cancelFeeAmount?: Amount;
  status?: string;
  createdAt?: string;
  settledAt?: string;
  cancelledAt?: string;
  failedAt?: string;
  failureCode?: string;
  failureMessage?: string;
}

export interface MarginChargeRecord {
  id?: string;
  dealId?: string;
  scene?: string;
  action?: string;
  status?: string;
  cancelReason?: string;
  amount?: Amount;
  dueAt?: string;
  closeOutAt?: string;
  succeededAt?: string;
  failedAt?: string;
  cancelledAt?: string;
  closedOutAt?: string;
  createdAt?: string;
}

export interface CancelDealRequest {
  id: string;
}

export interface CreateDealRequest {
  requestId: string;
  quoteId: string;
}

export interface ListDealsRequest {
  limit?: number;
  cursor?: string;
  sellCurrency?: string;
  buyCurrency?: string;
  status?: string;
  fromCreatedAt?: string;
  toCreatedAt?: string;
}

export interface ListMarginChargeRecordsRequest {
  limit?: number;
  cursor?: string;
  dealId?: string;
  scene?: string;
  status?: string;
  fromCreatedAt?: string;
  toCreatedAt?: string;
}

export interface QueryDealRequest {
  id: string;
}

export interface CancelDealResponse {
  result: Result;
  id?: string;
  dealType?: string;
  quote?: DealQuote;
  sellAmount?: Amount;
  buyAmount?: Amount;
  creditSupport?: CreditSupport;
  settlementPeriod?: SettlementPeriod;
  unSettleBuyAmount?: Amount;
  unSettleSellAmount?: Amount;
  cancelFeeAmount?: Amount;
  status?: string;
  createdAt?: string;
  settledAt?: string;
  cancelledAt?: string;
  failedAt?: string;
  failureCode?: string;
  failureMessage?: string;
}

export interface CreateDealResponse {
  result: Result;
  id?: string;
  dealType?: string;
  quote?: DealQuote;
  sellAmount?: Amount;
  buyAmount?: Amount;
  creditSupport?: CreditSupport;
  settlementPeriod?: SettlementPeriod;
  unSettleBuyAmount?: Amount;
  unSettleSellAmount?: Amount;
  cancelFeeAmount?: Amount;
  status?: string;
  createdAt?: string;
  settledAt?: string;
  cancelledAt?: string;
  failedAt?: string;
  failureCode?: string;
  failureMessage?: string;
}

export interface ListDealsResponse {
  result: Result;
  items?: Array<DealRecord>;
  nextCursor?: string;
  prevCursor?: string;
}

export interface ListMarginChargeRecordsResponse {
  result: Result;
  items?: Array<MarginChargeRecord>;
  nextCursor?: string;
  prevCursor?: string;
}

export interface QueryDealResponse {
  result: Result;
  id?: string;
  dealType?: string;
  quote?: DealQuote;
  sellAmount?: Amount;
  buyAmount?: Amount;
  creditSupport?: CreditSupport;
  settlementPeriod?: SettlementPeriod;
  unSettleBuyAmount?: Amount;
  unSettleSellAmount?: Amount;
  cancelFeeAmount?: Amount;
  status?: string;
  createdAt?: string;
  settledAt?: string;
  cancelledAt?: string;
  failedAt?: string;
  failureCode?: string;
  failureMessage?: string;
}
