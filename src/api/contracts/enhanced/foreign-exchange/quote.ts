import type { Amount, Result } from "../common.js";

export interface CreditSupport {
  marginCurrency?: string;
  marginAmount?: Amount;
  creditLineAmount?: Amount;
  creditLineBaseAmount?: Amount;
}

export interface QuoteDetail {
  quoteId?: string;
  currencyPair?: string;
  clientRate?: number;
  effectiveAt?: string;
  expiresAt?: string;
}

export interface RateCondition {
  sellAmount?: Amount;
  buyAmount?: Amount;
}

export interface RateDetail {
  sellAmount?: Amount;
  buyAmount?: Amount;
  clientRate?: number;
  createdAt?: string;
}

export interface RateHistoryDetail {
  clientRate?: number;
  marketRate?: number;
  time?: string;
}

export interface SettlementPeriod {
  startDate?: string;
  endDate?: string;
  mode?: string;
}

export interface CreateQuoteRequest {
  sellAmount: Amount;
  buyAmount: Amount;
  dealType: string;
  creditSupport?: CreditSupport;
  settlementPeriod?: SettlementPeriod;
}

export interface QueryRateHistoryRequest {
  sellCurrency: string;
  buyCurrency: string;
  startTime: string;
  endTime: string;
}

export interface QueryRatesRequest {
  rateConditions: Array<RateCondition>;
  settlementDate?: string;
}

export interface CreateQuoteResponse {
  result: Result;
  quote?: QuoteDetail;
  sellAmount?: Amount;
  buyAmount?: Amount;
  dealType?: string;
  creditSupport?: CreditSupport;
  settlementPeriod?: SettlementPeriod;
}

export interface QueryRateHistoryResponse {
  result: Result;
  sellCurrency?: string;
  buyCurrency?: string;
  currentRate?: RateHistoryDetail;
  historicalRates?: Array<RateHistoryDetail>;
}

export interface QueryRatesResponse {
  result: Result;
  settlementDate?: string;
  rateDetails?: Array<RateDetail>;
}
