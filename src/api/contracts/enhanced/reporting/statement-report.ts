import type { Amount, Result } from "../common.js";

export interface BeneficiaryInfo {
  name?: string;
  accountNo?: string;
  accountType?: string;
  bankRegion?: string;
  bankName?: string;
  storeName?: string;
  marketplaceName?: string;
  receiveAccount?: string;
}

export interface CombinedTransaction {
  transactionAmount?: Amount;
  transactedAt?: string;
  transactionId?: string;
  transactionType?: string;
  status?: string;
}

export interface ExchangeRate {
  sellCurrency?: string;
  buyCurrency?: string;
  rate?: string;
}

export interface FundFlowDetail {
  payerInfo?: PayerInfo;
  beneficiaryInfo?: BeneficiaryInfo;
  paymentExplanation?: string;
  paymentSubject?: string;
  paymentVoucherNo?: string;
}

export interface GoodsInfo {
  goodsName?: string;
  goodsAmount?: Amount;
}

export interface PayerInfo {
  payerUserId?: string;
  name?: string;
  accountNo?: string;
  accountType?: string;
  bankName?: string;
}

export interface StatementRecord {
  id?: string;
  transactionType?: string;
  status?: string;
  transactionAmount?: Amount;
  originalTransactionAmount?: Amount;
  feeAmount?: Amount;
  netAmount?: Amount;
  balanceAmount?: Amount;
  balanceType?: string;
  feeItemType?: string;
  exchangeRate?: ExchangeRate;
  fundFlowDetail?: FundFlowDetail;
  transactedAt?: string;
}

export interface ListStatementsRequest {
  limit: number;
  cursor?: string;
  fromTransactAt?: string;
  toTransactAt?: string;
  transactionTypes?: Array<string>;
  currencies?: Array<string>;
  balanceTypes?: Array<string>;
  budgetAccountIds?: Array<string>;
  keyword?: string;
}

export interface QueryStatementRequest {
  id: string;
}

export interface ListStatementsResponse {
  result: Result;
  items?: Array<StatementRecord>;
  nextCursor?: string;
  prevCursor?: string;
}

export interface QueryStatementResponse {
  result: Result;
  id?: string;
  transactionId?: string;
  externalTransactionId?: string;
  transactionType?: string;
  status?: string;
  failureCode?: string;
  failureMessage?: string;
  transactionAmount?: Amount;
  originalTransactionAmount?: Amount;
  feeAmount?: Amount;
  netAmount?: Amount;
  discountFeeAmount?: Amount;
  originalFeeAmount?: Amount;
  platformFeeAmount?: Amount;
  receiveAmount?: Amount;
  balanceAmount?: Amount;
  balanceType?: string;
  feeItemType?: string;
  exchangeRate?: ExchangeRate;
  fundFlowDetail?: FundFlowDetail;
  goodsInfo?: GoodsInfo;
  combinedTransactions?: Array<CombinedTransaction>;
  reference?: string;
  description?: string;
  transactedAt?: string;
}
