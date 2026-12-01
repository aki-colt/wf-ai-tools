import type { Result } from "../common.js";
import type { Amount } from "../payout/create-payout.js";
import type { ForeignExchangeQuote, FundMoveDetail, OperatorInfo } from "./inquiry-statement-list.js";

export interface RelatedStatement {
  transactionId?: string;
  accountingBizNo?: string;
  transactionType?: string;
}

export interface InquiryStatementDetailRequest {
  accountingBizNo?: string;
}

export interface InquiryStatementDetailResponse {
  result: Result;
  responseId?: string;
  transactionId?: string;
  extTransactionId?: string;
  transactionStatus?: string;
  transactionTime?: string;
  transactionType?: string;
  transactionAmount?: Amount;
  originalTransactionAmount?: Amount;
  feeAmount?: Amount;
  feeItemType?: string;
  netAmount?: Amount;
  receiveAmount?: Amount;
  accountBalance?: Amount;
  fundMoveDetail?: FundMoveDetail;
  foreignExchangeQuote?: ForeignExchangeQuote;
  refundForeignExchangeQuote?: ForeignExchangeQuote;
  balanceType?: string;
  accountingBizNo?: string;
  failReason?: Result;
  combinedTransactionList?: Array<RelatedStatement>;
  operatorInfo?: OperatorInfo;
  goodsName?: string;
  goodsAmount?: Amount;
  originalFeeAmount?: Amount;
  discountFeeAmount?: Amount;
}
