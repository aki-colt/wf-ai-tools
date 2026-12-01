import type { Result } from "../common.js";
import type { Amount } from "../payout/create-payout.js";

export interface PayerBankAccount {
  payerBankAccountNo?: string;
  payerBankName?: string;
}

export interface VostroBeneficiaryAccount {
  beneficiaryBankAccountNo?: string;
}

export interface NotifyVostroRequest {
  fundingId: string;
  balanceResult: Result;
  payerBankAccount: PayerBankAccount;
  beneficiaryAccount: VostroBeneficiaryAccount;
  balanceChangeAmount: Amount;
  balanceChangeTime?: string;
  remitInfo?: string;
}

export interface NotifyVostroResponse {
  result: Result;
}
