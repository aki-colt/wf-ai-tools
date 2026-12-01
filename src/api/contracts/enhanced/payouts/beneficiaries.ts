import type { Result, UserName } from "../common.js";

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
  bankAddress?: string;
  bankCity?: string;
  beneficiaryRegion?: string;
  bankAccountLocalName?: string;
  beneficiaryLocalAddress?: string;
  beneficiaryState?: string;
  beneficiaryPostalCode?: string;
  beneficiaryDepositType?: string;
  certificateNo?: string;
  beneficiaryTIN?: string;
  cardClientCode?: string;
  cardClientId?: string;
  beneficiaryAccountNumberType?: string;
  cardHolderBirthDate?: string;
  cardResidential?: string;
}

export interface Beneficiary {
  id?: string;
  status?: string;
  region?: string;
  accountType?: string;
  entityType?: string;
  relationType?: string;
  currency?: string;
  paymentType?: string;
  nickname?: string;
  phone?: string;
  email?: string;
  address?: string;
  city?: string;
  referenceBeneficiaryId?: string;
  serviceCategory?: string;
  bankDetails?: BankDetail;
  walletDetails?: WalletDetail;
  createdAt?: string;
}

export interface BeneficiaryTemplate {
  fields?: Array<TemplateField>;
  walletBrandName?: string;
}

export interface TemplateField {
  fieldName?: string;
  fieldDescription?: string;
  required?: string;
  restrictionType?: string;
  restrictionMsg?: string;
  restrictionRegex?: string;
  restrictionOptions?: Array<TemplateOption>;
}

export interface TemplateOption {
  optionName?: string;
  optionValue?: string;
}

export interface ValidationError {
  field?: string;
  type?: string;
  desc?: string;
  restrictionRegex?: string;
  restrictionOptions?: Array<TemplateOption>;
}

export interface WalletDetail {
  accountHolderName?: UserName;
  walletBrandName?: string;
  accountNumber?: string;
  walletAccountType?: string;
  iban?: string;
}

export interface CreateBeneficiaryRequest {
  accountType: string;
  entityType: string;
  relationType: string;
  region: string;
  currency: string;
  paymentType?: string;
  nickname?: string;
  phone?: string;
  email?: string;
  address?: string;
  city?: string;
  referenceBeneficiaryId?: string;
  serviceCategory?: string;
  bankDetails?: BankDetail;
  walletDetails?: WalletDetail;
}

export interface DeleteBeneficiaryRequest {
  id: string;
}

export interface ListBeneficiariesRequest {
  limit?: number;
  cursor?: string;
  accountType?: string;
  entityType?: string;
  relationType?: string;
  paymentType?: string;
  nickname?: string;
  accountName?: string;
  accountNumber?: string;
  iban?: string;
  certificateNo?: string;
  currencyList?: Array<string>;
}

export interface QueryBeneficiaryRequest {
  id: string;
}

export interface QueryBeneficiaryTemplateRequest {
  region: string;
  currency: string;
  accountType?: string;
  entityType?: string;
  relationType?: string;
  paymentType?: string;
  walletBrandName?: string;
}

export interface UpdateBeneficiaryRequest {
  id: string;
  nickname?: string;
  paymentTypeList?: Array<string>;
  phone?: string;
  email?: string;
  address?: string;
  city?: string;
  bankDetails?: BankDetail;
  walletDetails?: WalletDetail;
}

export interface ValidateBeneficiaryRequest {
  accountType?: string;
  entityType?: string;
  relationType?: string;
  region?: string;
  currency?: string;
  paymentType?: string;
  nickname?: string;
  phone?: string;
  email?: string;
  address?: string;
  city?: string;
  bankDetails?: BankDetail;
  walletDetails?: WalletDetail;
}

export interface BeneficiaryResponse extends Beneficiary {
  result: Result;
}

export interface ListBeneficiariesResponse {
  result: Result;
  items?: Array<Beneficiary>;
  nextCursor?: string;
  prevCursor?: string;
}

export interface QueryBeneficiaryTemplateResponse {
  result: Result;
  templates?: Array<BeneficiaryTemplate>;
}

export interface ValidateBeneficiaryResponse {
  result: Result;
  validationErrors?: Array<ValidationError>;
}
