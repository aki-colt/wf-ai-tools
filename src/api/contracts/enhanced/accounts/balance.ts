import type { Amount, Result } from "../common.js";

export interface BalanceHistoryRecord {
  id?: string;
  currency?: string;
  changeAmount?: Amount;
  balanceAmount?: Amount;
  description?: string;
  transactedAt?: string;
}

export interface BalanceItem {
  currency?: string;
  balanceType?: string;
  availableAmount?: Amount;
  frozenAmount?: Amount;
}

export interface ListBalanceHistoryRequest {
  limit?: number;
  cursor?: string;
  currency?: string;
  fromTransactAt?: string;
  toTransactAt?: string;
}

export interface QueryBalanceRequest {
  currencies?: Array<string>;
  balanceTypes?: Array<string>;
  budgetAccountId?: string;
}

export interface ListBalanceHistoryResponse {
  result: Result;
  nextCursor?: string;
  prevCursor?: string;
  items?: Array<BalanceHistoryRecord>;
}

export interface QueryBalanceResponse {
  result: Result;
  balances?: Array<BalanceItem>;
}
