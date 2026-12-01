import type { Result } from "../common.js";

export interface AccountBalance {
  accountId?: string;
  accountAlias?: string;
  currency?: string;
  balance?: string;
  availableBalance?: string;
  balanceType?: string;
  budgetAccountId?: string;
}

export interface InquiryBalanceRequest {
  currencyList?: Array<string>;
  balanceTypes?: Array<string>;
  budgetAccountId?: string;
}

export interface InquiryBalanceResponse {
  result: Result;
  responseId?: string;
  accountBalances?: Array<AccountBalance>;
}
