import type { Amount, Result, UserName } from "../common.js";

export interface BankDetail {
  accountHolderName?: UserName;
  accountNumber?: string;
  bankBIC?: string;
  bankName?: string;
}

export interface DepositRecord {
  id?: string;
  accountId?: string;
  type?: string;
  status?: string;
  sourceAmount?: Amount;
  amount?: Amount;
  refundedAmount?: Amount;
  feeAmount?: Amount;
  quote?: Quote;
  initiatingPaymentMethod?: InitiatingPaymentMethod;
  receiveMethod?: ReceiveMethod;
  reference?: string;
  createdAt?: string;
  succeededAt?: string;
  refundedAllAt?: string;
}

export interface InitiatingPaymentMethod {
  paymentAccountType?: string;
  bankDetails?: BankDetail;
  walletDetails?: WalletDetail;
}

export interface Quote {
  currencyPair?: string;
  clientRate?: string;
}

export interface ReceiveMethod {
  type?: string;
  accountNumber?: string;
}

export interface WalletDetail {
  accountHolderName?: UserName;
  walletBrandName?: string;
  accountNumber?: string;
}

export interface ListDepositsRequest {
  limit: number;
  cursor?: string;
  status?: string;
  type?: string;
  currency?: string;
  fromCreatedAt?: string;
  toCreatedAt?: string;
}

export interface QueryDepositRequest {
  id: string;
}

export interface ListDepositsResponse {
  result: Result;
  items?: Array<DepositRecord>;
  nextCursor?: string;
  prevCursor?: string;
}

export interface QueryDepositResponse {
  result: Result;
  id?: string;
  accountId?: string;
  type?: string;
  status?: string;
  sourceAmount?: Amount;
  amount?: Amount;
  refundedAmount?: Amount;
  feeAmount?: Amount;
  quote?: Quote;
  initiatingPaymentMethod?: InitiatingPaymentMethod;
  receiveMethod?: ReceiveMethod;
  reference?: string;
  createdAt?: string;
  succeededAt?: string;
  refundedAllAt?: string;
}
