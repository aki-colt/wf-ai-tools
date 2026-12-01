import type { Amount, Result } from "../common.js";

export interface Beneficiary {
  beneficiaryId?: string;
  accountType?: string;
}

export interface SettlementQuote {
  quoteId?: string;
  currencyPair?: string;
  clientRate?: number;
  effectiveAt?: string;
  expiresAt?: string;
}

export interface SettlementRecord {
  id?: string;
  sellAmount?: Amount;
  buyAmount?: Amount;
  quote?: SettlementQuote;
  dealId?: string;
  settlementDate?: string;
  beneficiary?: Beneficiary;
  reference?: string;
  memo?: string;
  feeAmount?: Amount;
  status?: string;
  createdAt?: string;
  settledAt?: string;
  failedAt?: string;
  failureCode?: string;
  failureMessage?: string;
}

export interface CreateSettlementRequest {
  requestId: string;
  dealId?: string;
  quoteId?: string;
  sellAmount?: Amount;
  buyAmount?: Amount;
  settlementDate?: string;
  beneficiary?: Beneficiary;
  reference?: string;
  memo?: string;
}

export interface ListSettlementsRequest {
  limit?: number;
  cursor?: string;
  dealId?: string;
  sellCurrency?: string;
  buyCurrency?: string;
  status?: string;
  fromCreatedAt?: string;
  toCreatedAt?: string;
}

export interface QuerySettlementRequest {
  id: string;
}

export interface CreateSettlementResponse {
  result: Result;
  id?: string;
  sellAmount?: Amount;
  buyAmount?: Amount;
  quote?: SettlementQuote;
  dealId?: string;
  settlementDate?: string;
  beneficiary?: Beneficiary;
  reference?: string;
  memo?: string;
  feeAmount?: Amount;
  status?: string;
  createdAt?: string;
  settledAt?: string;
  failedAt?: string;
  failureCode?: string;
  failureMessage?: string;
}

export interface ListSettlementsResponse {
  result: Result;
  items?: Array<SettlementRecord>;
  nextCursor?: string;
  prevCursor?: string;
}

export interface QuerySettlementResponse {
  result: Result;
  id?: string;
  sellAmount?: Amount;
  buyAmount?: Amount;
  quote?: SettlementQuote;
  dealId?: string;
  settlementDate?: string;
  beneficiary?: Beneficiary;
  reference?: string;
  memo?: string;
  feeAmount?: Amount;
  status?: string;
  createdAt?: string;
  settledAt?: string;
  failedAt?: string;
  failureCode?: string;
  failureMessage?: string;
}
