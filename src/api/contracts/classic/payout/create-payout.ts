import type { Result } from "../common.js";

export interface Amount {
  currency: string;
  value?: number | bigint;
}

export interface BankAccountDetail {
  bankAccountNo?: string;
  bankBranchName?: string;
  swiftCode?: string;
  bankRegion?: string;
}

export interface BeneficiaryInfo {
  beneficiaryName?: string;
}

export interface PaymentMethodMetaData {
  bankAccountName?: string;
  bankAccountNo?: string;
  bankName?: string;
  bankBIC?: string;
  bankAccountIBAN?: string;
  routingNumber?: string;
  beneficiaryAddress?: string;
  beneficiaryCountryCode?: string;
  beneficiaryPhone?: string;
  bankBranchCode?: string;
  bankLocalName?: string;
  bankAccountLocalName?: string;
  beneficiaryType?: string;
  bankCountryCode?: string;
}

export interface TransferFromDetail {
  transferFromAmount?: Amount;
}

export interface TransferQuote {
  quoteId?: string;
  quoteCurrencyPair?: string;
  quotePrice?: string;
  quoteStartTime?: string;
  quoteExpiryTime?: string;
}

export interface TransferToDetail {
  transferToAmount?: Amount;
  transferToMethod?: TransferToMethod;
  transferQuote?: TransferQuote;
  purposeCode?: string;
  transferNotifyUrl?: string;
  feeAmount?: Amount;
}

export interface TransferToMethod {
  paymentMethodType?: string;
  paymentMethodMetaData?: string;
  paymentMethodId?: string;
}

export interface WalletAccountDetail {
  walletFullName?: string;
  walletAccountNo?: string;
  walletBrandName?: string;
  walletCountryCode?: string;
}

export interface CreatePayoutRequest {
  transferRequestId: string;
  transferFromDetail: TransferFromDetail;
  transferToDetail: TransferToDetail;
  businessSceneCode?: string;
  transferOrderAddition?: unknown;
}

export interface CreatePayoutResponse {
  result: Result;
  transferRequestId?: string;
  transferId?: string;
  chargeMode?: string;
  transferFromDetail?: TransferFromDetail;
  transferToDetail?: TransferToDetail;
}
