import type { Result } from "../common.js";

export interface AccountInfo {
  accountNo?: string;
  currencyList?: Array<string>;
  accountType?: string;
  accountStatus?: string;
  bankAccountList?: Array<BankAccount>;
}

export interface Address {
  region?: string;
  state?: string;
  city?: string;
  address1?: string;
  address2?: string;
  zipCode?: string;
}

export interface AlipayCustomer {
  alipayNo?: string;
  companyName?: string;
  region?: string;
}

export interface BankAccount {
  bankAccountNo?: string;
  holderName?: UserName;
  holderAccountType?: string;
  holderAddress?: Address;
  currencyList?: Array<string>;
  bankName?: string;
  routingNumber?: string;
  bankAddress?: Address;
  bankRegion?: string;
  bankBIC?: string;
  bankAccountIBAN?: string;
  bankAccountBSB?: string;
  accountCreationDate?: string;
  bankCode?: string;
  branchCode?: string;
  bankAccountType?: string;
  collectionArea?: string;
  wireRoutingNumber?: string;
  sortCode?: string;
}

export interface Certificate {
  certificateNo?: string;
  certificateType?: string;
}

export interface Customer {
  accountId?: string;
  referenceCustomerId?: string;
  customerCompanyName?: string;
  certificateList?: Array<Certificate>;
  legalEntityType?: string;
  logonId?: string;
  verificationLevel?: string;
}

export interface UserName {
  firstName?: string;
  middleName?: string;
  lastName?: string;
  fullName?: string;
}

export interface InquiryAccountRequest {
  accountType: string;
  referenceCustomerId?: string;
  accountId?: string;
  accessToken?: string;
}

export interface InquiryAccountResponse {
  result: Result;
  responseId?: string;
  accountId?: string;
  accountInfos?: Array<AccountInfo>;
  customer?: Customer;
  alipayCustomer?: AlipayCustomer;
  affiliatedCustomer?: AlipayCustomer;
}
