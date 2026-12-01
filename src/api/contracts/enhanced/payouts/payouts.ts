import type { Address, Amount, Result, UserName } from "../common.js";

export interface AdditionalInfo {
  needMigrateMaterial?: boolean;
}

export interface BankDetail {
  accountHolderName?: UserName;
  accountNumber?: string;
  iban?: string;
  bankBIC?: string;
  routingNumber?: string;
  bankName?: string;
  bankLocalName?: string;
  branchBankName?: string;
  bankBranchCode?: string;
  bankAccountLocalName?: string;
  bankAddress?: string;
  beneficiaryDepositType?: string;
  cardClientCode?: string;
  cardClientId?: string;
  beneficiaryTIN?: string;
  beneficiaryAccountNumberType?: string;
}

export interface Beneficiary {
  beneficiaryId?: string;
  referenceBeneficiaryId?: string;
  accountType?: string;
  entityType?: string;
  relationType?: string;
  region?: string;
  phone?: string;
  email?: string;
  city?: string;
  address?: string;
  bankDetails?: BankDetail;
  walletDetails?: WalletDetail;
}

export interface FeeItem {
  feeItemType?: string;
  feeAmount?: Amount;
}

export interface Payer {
  balanceType?: string;
  accountNumber?: string;
  region?: string;
  phone?: string;
  email?: string;
  name?: UserName;
  address?: Address;
}

export interface Payout {
  id?: string;
  status?: string;
  failureCode?: string;
  failureMessage?: string;
  paymentType?: string;
  paymentNetwork?: string;
  payer?: Payer;
  beneficiary?: Beneficiary;
  sourceAmount?: Amount;
  payoutAmount?: Amount;
  transferQuote?: Quote;
  feeAmount?: Amount;
  feeItemList?: Array<FeeItem>;
  originalFeeRate?: string;
  feeRate?: string;
  originalFeeAmount?: Amount;
  discountFeeAmount?: Amount;
  availableQuota?: Amount;
  promotionList?: Array<Promotion>;
  businessSceneCode?: string;
  purposeCode?: string;
  fvtPreference?: string;
  oboPreference?: string;
  reference?: string;
  transferMemo?: string;
  additionalInfo?: AdditionalInfo;
  returnedAmount?: Amount;
  returnedAt?: string;
}

export interface Promotion {
  promotionName?: string;
  promotionType?: string;
  activeTime?: string;
  expiredTime?: string;
}

export interface Quote {
  quoteId?: string;
  currencyPair?: string;
  clientRate?: string;
  effectiveAt?: string;
  expiresAt?: string;
}

export interface WalletDetail {
  accountHolderName?: UserName;
  walletBrandName?: string;
  walletAccountType?: string;
  accountNumber?: string;
  iban?: string;
}

export interface ConsultPayoutRequest {
  paymentType?: string;
  paymentNetwork?: string;
  beneficiary: Beneficiary;
  payer?: Payer;
  sourceAmount?: Amount;
  payoutAmount?: Amount;
  businessSceneCode?: string;
  purposeCode: string;
  fvtPreference?: string;
  oboPreference?: string;
  reference?: string;
  transferMemo?: string;
}

export interface CreatePayoutRequest {
  requestId: string;
  paymentType?: string;
  paymentNetwork?: string;
  beneficiary: Beneficiary;
  payer?: Payer;
  sourceAmount?: Amount;
  payoutAmount?: Amount;
  transferQuote?: Quote;
  businessSceneCode?: string;
  purposeCode: string;
  fvtPreference?: string;
  oboPreference?: string;
  reference?: string;
  transferMemo?: string;
  additionalInfo?: AdditionalInfo;
}

export interface QueryPayoutRequest {
  id: string;
}

export interface PayoutResponse extends Payout {
  result: Result;
}
