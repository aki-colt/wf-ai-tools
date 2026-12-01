import type { Amount, Result } from "../common.js";

export interface BudgetRecord {
  id?: string;
  name?: string;
  status?: string;
  createdAt?: string;
}

export interface DailyBalanceRecord {
  budgetId?: string;
  date?: string;
  endOfDayBalance?: Amount;
  dailyFundInAmount?: Amount;
  dailyFundOutAmount?: Amount;
}

export interface CreateBudgetRequest {
  requestId: string;
  name?: string;
}

export interface DepositToBudgetRequest {
  requestId: string;
  id: string;
  balanceType: string;
  amount: Amount;
}

export interface ListBudgetsRequest {
}

export interface ListDailyBalancesRequest {
  startDate: string;
  endDate: string;
  budgetId?: string;
  currencies?: Array<string>;
  cursor?: string;
  limit?: number;
}

export interface QueryBudgetRequest {
  id: string;
}

export interface WithdrawFromBudgetRequest {
  requestId: string;
  id: string;
  amount: Amount;
}

export interface CreateBudgetResponse {
  result: Result;
  id?: string;
  name?: string;
  status?: string;
  createdAt?: string;
}

export interface DepositToBudgetResponse {
  result: Result;
  id?: string;
  balanceType?: string;
  amount?: Amount;
  status?: string;
}

export interface ListBudgetsResponse {
  result: Result;
  items?: Array<BudgetRecord>;
}

export interface ListDailyBalancesResponse {
  result: Result;
  dailyBalances?: Array<DailyBalanceRecord>;
  nextCursor?: string;
  prevCursor?: string;
}

export interface QueryBudgetResponse {
  result: Result;
  id?: string;
  name?: string;
  status?: string;
  createdAt?: string;
  balanceAmounts?: Array<Amount>;
}

export interface WithdrawFromBudgetResponse {
  result: Result;
  id?: string;
  amount?: Amount;
  status?: string;
}
