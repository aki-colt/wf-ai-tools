import type { Result } from "../common.js";
import type { Amount } from "../payout/create-payout.js";

export interface BalanceChangeLog {
  balanceChangeTime?: string;
  accountNo?: string;
  balanceType?: string;
  accountingBizNo?: string;
  transactionAmount?: Amount;
  accountBalance?: Amount;
  transactionType?: string;
  transactionId?: string;
  extTransactionId?: string;
  beneficiaryName?: string;
  beneficiaryAccountNo?: string;
  remarks?: string;
}

export interface NotifyBalanceChangeRequest {
  notifySequence: number;
  balanceChangeLogs: Array<BalanceChangeLog>;
}

export interface NotifyBalanceChangeResponse {
  result: Result;
}
