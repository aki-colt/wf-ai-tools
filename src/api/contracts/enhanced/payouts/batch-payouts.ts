import type { Address, Amount, Result, UserName } from "../common.js";

export interface BatchPayoutAdditionalInfo {
  needMigrateMaterial?: boolean;
}

export interface BatchPayoutBankDetail {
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
  certificateNo?: string;
  bankCity?: string;
  bankState?: string;
  bankPostalCode?: string;
}

export interface BatchPayoutBeneficiary {
  accountType?: string;
  entityType?: string;
  relationType?: string;
  classificationCode?: string;
  region?: string;
  phone?: string;
  email?: string;
  city?: string;
  address?: string;
  referenceBeneficiaryId?: string;
  bankDetails?: BatchPayoutBankDetail;
  walletDetails?: BatchPayoutWalletDetail;
  beneficiaryId?: string;
}

export interface BatchPayoutCalculationSummary {
  lastCalculatedAt?: string;
  currencyPairs?: Array<BatchPayoutCurrencyPair>;
}

export interface BatchPayoutCurrencyPair {
  currencyPair?: string;
  clientRate?: number;
  sourceAmount?: Amount;
  payoutAmount?: Amount;
  feeRate?: string;
  feeAmount?: Amount;
  feeItemList?: Array<BatchPayoutFeeItem>;
  originalFeeRate?: string;
  originalFeeAmount?: Amount;
  promotionList?: Array<BatchPayoutPromotion>;
}

export interface BatchPayoutFeeItem {
  feeItemType?: string;
  feeItemAmount?: Amount;
}

export interface BatchPayoutItem {
  itemId?: string;
  status?: string;
  failureCode?: string;
  failureMessage?: string;
  businessSceneCode?: string;
  purposeCode?: string;
  sourceAmount?: Amount;
  payoutAmount?: Amount;
  transferQuote?: BatchPayoutQuote;
  payer?: BatchPayoutPayer;
  beneficiary?: BatchPayoutBeneficiary;
  feeAmount?: Amount;
  feeItemList?: Array<BatchPayoutFeeItem>;
  originalFeeRate?: string;
  feeRate?: string;
  originalFeeAmount?: Amount;
  discountFeeAmount?: Amount;
  returnedAmount?: Amount;
  returnedAt?: string;
  promotionList?: Array<BatchPayoutPromotion>;
  fvtPreference?: string;
  oboPreference?: string;
  paymentType?: string;
  paymentNetwork?: string;
  reference?: string;
  transferMemo?: string;
  additionalInfo?: BatchPayoutAdditionalInfo;
  requestId?: string;
  quotaConsumptionPreference?: BatchPayoutQuotaPreference;
}

export interface BatchPayoutItemInput {
  requestId?: string;
  businessSceneCode?: string;
  purposeCode?: string;
  sourceAmount?: Amount;
  payoutAmount?: Amount;
  beneficiary?: BatchPayoutBeneficiary;
  payer?: BatchPayoutPayer;
  quotaConsumptionPreference?: BatchPayoutQuotaPreference;
  reference?: string;
  transferMemo?: string;
  additionalInfo?: BatchPayoutAdditionalInfo;
}

export interface BatchPayoutPayer {
  balanceType?: string;
  accountNumber?: string;
  region?: string;
  phone?: string;
  email?: string;
  name?: UserName;
  address?: Address;
}

export interface BatchPayoutPromotion {
  promotionName?: string;
  promotionType?: string;
  activeTime?: string;
  expiredTime?: string;
}

export interface BatchPayoutQuotaPreference {
  party?: string;
  tradeOrderType?: string;
}

export interface BatchPayoutQuote {
  quoteId?: string;
  currencyPair?: string;
  clientRate?: number;
  effectiveAt?: string;
  expiresAt?: string;
}

export interface BatchPayoutWalletDetail {
  accountHolderName?: UserName;
  walletBrandName?: string;
  accountNumber?: string;
  iban?: string;
  walletAccountType?: string;
  certificateNo?: string;
}

export interface AddItemsToBatchPayoutRequest {
  id: string;
  items: Array<BatchPayoutItemInput>;
}

export interface CalculateBatchPayoutRequest {
  id: string;
}

export interface CancelBatchPayoutRequest {
  id: string;
  memo?: string;
}

export interface CreateBatchPayoutRequest {
  requestId: string;
  batchName?: string;
  businessSceneCode?: string;
  fvtPreference?: string;
  oboPreference?: string;
  paymentType?: string;
  paymentNetwork?: string;
  transferMemo?: string;
}

export interface DeleteBatchPayoutRequest {
  id: string;
}

export interface ListBatchPayoutItemsRequest {
  id: string;
  limit?: number;
  cursor?: string;
  status?: string;
}

export interface QueryBatchPayoutRequest {
  id: string;
}

export interface RemoveItemsFromBatchPayoutRequest {
  id: string;
  itemIds: Array<string>;
}

export interface SubmitBatchPayoutRequest {
  id: string;
}

export interface AddItemsToBatchPayoutResponse {
  result: Result;
  id?: string;
  status?: string;
  createdAt?: string;
  updatedAt?: string;
  requestId?: string;
  batchName?: string;
  transferMemo?: string;
  businessSceneCode?: string;
  paymentNetwork?: string;
  paymentType?: string;
  fvtPreference?: string;
  oboPreference?: string;
  totalItemCount?: number;
  validItemCount?: number;
  calculationSummary?: BatchPayoutCalculationSummary;
  items?: Array<BatchPayoutItem>;
}

export interface CalculateBatchPayoutResponse {
  result: Result;
  id?: string;
  status?: string;
  createdAt?: string;
  updatedAt?: string;
  requestId?: string;
  batchName?: string;
  transferMemo?: string;
  businessSceneCode?: string;
  paymentNetwork?: string;
  paymentType?: string;
  fvtPreference?: string;
  oboPreference?: string;
  totalItemCount?: number;
  validItemCount?: number;
  calculationSummary?: BatchPayoutCalculationSummary;
}

export interface CancelBatchPayoutResponse {
  result: Result;
  id?: string;
  status?: string;
  createdAt?: string;
  updatedAt?: string;
  requestId?: string;
  batchName?: string;
  paymentType?: string;
  cancelledAt?: string;
  memo?: string;
  totalItemCount?: number;
  validItemCount?: number;
  calculationSummary?: BatchPayoutCalculationSummary;
}

export interface CreateBatchPayoutResponse {
  result: Result;
  id?: string;
  status?: string;
  requestId?: string;
  batchName?: string;
  businessSceneCode?: string;
  fvtPreference?: string;
  oboPreference?: string;
  paymentNetwork?: string;
  paymentType?: string;
  transferMemo?: string;
  totalItemCount?: number;
  validItemCount?: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface DeleteBatchPayoutResponse {
  result: Result;
}

export interface ListBatchPayoutItemsResponse {
  result: Result;
  items?: Array<BatchPayoutItem>;
  nextCursor?: string;
  prevCursor?: string;
}

export interface QueryBatchPayoutResponse {
  result: Result;
  id?: string;
  status?: string;
  createdAt?: string;
  updatedAt?: string;
  submittedAt?: string;
  completedAt?: string;
  cancelledAt?: string;
  requestId?: string;
  batchName?: string;
  transferMemo?: string;
  businessSceneCode?: string;
  paymentNetwork?: string;
  paymentType?: string;
  fvtPreference?: string;
  oboPreference?: string;
  totalItemCount?: number;
  validItemCount?: number;
  calculationSummary?: BatchPayoutCalculationSummary;
  rejectionReason?: string;
}

export interface RemoveItemsFromBatchPayoutResponse {
  result: Result;
  id?: string;
  status?: string;
  createdAt?: string;
  updatedAt?: string;
  requestId?: string;
  batchName?: string;
  transferMemo?: string;
  businessSceneCode?: string;
  paymentNetwork?: string;
  paymentType?: string;
  fvtPreference?: string;
  oboPreference?: string;
  totalItemCount?: number;
  validItemCount?: number;
  calculationSummary?: BatchPayoutCalculationSummary;
}

export interface SubmitBatchPayoutResponse {
  result: Result;
  id?: string;
  status?: string;
  createdAt?: string;
  updatedAt?: string;
  submittedAt?: string;
  requestId?: string;
  batchName?: string;
  transferMemo?: string;
  businessSceneCode?: string;
  paymentNetwork?: string;
  paymentType?: string;
  fvtPreference?: string;
  oboPreference?: string;
  totalItemCount?: number;
  validItemCount?: number;
  calculationSummary?: BatchPayoutCalculationSummary;
}
