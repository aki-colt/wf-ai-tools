import type { Result } from "../common.js";

export interface Address {
  region?: string;
  state?: string;
  city?: string;
  address1?: string;
  address2?: string;
  zipCode?: string;
}

export interface Beneficiary {
  beneficiaryToken?: string;
  beneficiaryNick?: string;
  beneficiaryType?: string;
  status?: string;
  referenceBeneficiaryId?: string;
}

export interface BeneficiaryAlipayAccount {
  alipayAccountName?: string;
  alipayAccountId?: string;
}

export interface BeneficiaryBankAccount {
  bankAccountName?: string;
  bankAccountNo?: string;
  bankName?: string;
  bankBIC?: string;
  bankAccountIBAN?: string;
  routingNumber?: string;
  beneficiaryAddress?: string;
  beneficiaryCountryCode?: string;
  bankCountryCode?: string;
  beneficiaryPhone?: string;
  bankBranchCode?: string;
  bankLocalName?: string;
  bankAccountLocalName?: string;
}

export interface ThirdPartyIdentity {
  certificateNo?: string;
  address?: Address;
  phoneNumber?: string;
  email?: string;
}

export interface BindBeneficiaryRequest {
  bindBeneficiaryRequestId: string;
  accessToken?: string;
  beneficiaryType: string;
  beneficiaryBankAccount?: unknown;
  beneficiaryAlipayAccount?: unknown;
  thirdPartyIdentity?: unknown;
  countryCode?: string;
  currency?: string;
  beneficiaryNick?: string;
  templateCategory?: string;
  referenceBeneficiaryId?: string;
}

export interface BindBeneficiaryResponse {
  result: Result;
  beneficiary?: Beneficiary;
}
