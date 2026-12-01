import type { Result } from "../common.js";

export interface Amount {
  currency: string;
  value?: number | bigint;
}

export interface PaymentMethod {
  paymentMethodType?: string;
  paymentMethodId?: string;
  accountId?: string;
}

export interface Quote {
  quoteId?: string;
  quoteCurrencyPair?: string;
  quotePrice?: string;
  quoteStartTime?: string;
  quoteExpiryTime?: string;
  guaranteed?: boolean;
}

export interface TransferFromDetail {
  transferFromMethod?: PaymentMethod;
  transferFromAmount?: Amount;
  actualTransferFromAmount?: Amount;
  feeAmount?: Amount;
}

export interface TransferToDetail {
  transferToMethod?: PaymentMethod;
  transferToAmount?: Amount;
  actualTransferToAmount?: Amount;
  feeAmount?: Amount;
  transferQuote?: Quote;
  needMigrateMaterial?: boolean;
  transferNotifyUrl?: string;
  transferRemark?: string;
  transferMemo?: string;
  extendInfo?: string;
  purposeCode?: string;
}

export interface CreateTransferRequest {
  transferRequestId: string;
  businessSceneCode?: string;
  transferFromDetail: TransferFromDetail;
  transferToDetail: TransferToDetail;
}

export interface CreateTransferResponse {
  result: Result;
  transferRequestId?: string;
  transferId?: string;
  businessSceneCode?: string;
  transferFromDetail?: TransferFromDetail;
  transferToDetail?: TransferToDetail;
}
