import type { Result } from "../common.js";
import type { Amount } from "../payout/create-payout.js";

export interface ForeignExchangeQuote {
  quotePrice?: string;
  transferFromCurrency?: string;
  transferToCurrency?: string;
}

export interface FundMoveDetail {
  payerName?: string;
  payerAccountNo?: string;
  payerAccountType?: string;
  payerBankName?: string;
  payerUserId?: string;
  beneficiaryName?: string;
  beneficiaryAccountNo?: string;
  beneficiaryAccountType?: string;
  beneficiaryBankCountry?: string;
  beneficiaryBankName?: string;
  beneficiaryStoreName?: string;
  beneficiaryMarketplaceName?: string;
  receiveAccount?: string;
  remarks?: string;
  description?: string;
  paymentExplanation?: string;
  paymentSubject?: string;
  paymentVoucherNo?: string;
}

export interface OperatorInfo {
  operatorName?: string;
  operatorEmail?: string;
}

export interface StatementRecord {
  transactionId?: string;
  transactionTime?: string;
  transactionType?: string;
  transactionStatus?: string;
  balanceType?: string;
  accountBalance?: Amount;
  feeAmount?: Amount;
  netAmount?: Amount;
  originalTransactionAmount?: Amount;
  receiveAmount?: Amount;
  transactionAmount?: Amount;
  extTransactionId?: string;
  accountingBizNo?: string;
  foreignExchangeQuote?: ForeignExchangeQuote;
  refundForeignExchangeQuote?: ForeignExchangeQuote;
  fundMoveDetail?: FundMoveDetail;
  operatorInfo?: OperatorInfo;
  goodsName?: string;
  goodsAmount?: Amount;
  platformFeeAmount?: Amount;
  originalFeeAmount?: Amount;
  discountFeeAmount?: Amount;
}

export interface InquiryStatementRequest {
  startTime: string;
  endTime: string;
  pageSize?: 10;
  pageNumber?: number;
  transactionTypeList?: Array<string>;
  currencyList?: Array<string>;
  balanceTypes?: Array<string>;
  budgetAccountIds?: Array<string>;
  fuzzyName?: string;
}

export interface InquiryStatementResponse {
  result: Result;
  responseId?: string;
  feeItemType?: string;
  statementList?: Array<StatementRecord>;
  totalCount?: number;
  totalPageNumber?: number;
  currentPageNumber?: number;
}
