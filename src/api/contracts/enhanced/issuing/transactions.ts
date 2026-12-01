import type { Amount, Result } from "../common.js";

export interface CardTransaction {
  id?: string;
  createdAt?: string;
  status?: string;
  transactedAt?: string;
  updatedAt?: string;
  maskedCardNo?: string;
  cardNickName?: string;
  cardId?: string;
  merchantName?: string;
  merchantCategoryCode?: string;
  merchantRegion?: string;
  authCode?: string;
  tradeRegion?: string;
  tradeAmount?: Amount;
  inAmount?: Amount;
  outAmount?: Amount;
  exchangeRate?: string;
  billType?: string;
  payerAccountNo?: string;
  payerBalanceType?: string;
  payerBudgetId?: string;
  failureCode?: string;
  failureMessage?: string;
}

export interface ListCardTransactionsRequest {
  limit: number;
  fromCreatedAt: string;
  toCreatedAt: string;
  cursor?: string;
  statuses?: Array<string>;
  cardNo?: string;
  merchantName?: string;
  id?: string;
  cardNickName?: string;
  budgetAccountIds?: Array<string>;
  cardId?: string;
}

export interface ListCardTransactionsResponse {
  result: Result;
  items?: Array<CardTransaction>;
  nextCursor?: string;
  prevCursor?: string;
}
