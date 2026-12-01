import type { Address, Result, UserName } from "../common.js";

export interface Agreements {
  agreedToTermsAndConditions?: boolean;
  agreedToDataUsage?: boolean;
  agreedTo2C2PAnd2C2BPlusTermsAndConditions?: boolean;
  accessType?: string;
  accessScope?: string;
}

export interface Attachment {
  attachmentType?: string;
  attachmentKey?: string;
  attachmentName?: string;
}

export interface AuditDetail {
  reasonCode?: string;
  reasonMessage?: string;
  supplementaryMaterial?: string;
}

export interface BusinessProfile {
  businessAddress?: Address;
  businessName?: string;
  englishBusinessName?: string;
  industryType?: string;
  merchantCategoryCode?: string;
  brand?: string;
  logo?: string;
  operatingRegions?: Array<string>;
  goodsOrServices?: Array<string>;
  websites?: Array<string>;
  stores?: Array<Store>;
  fundsSources?: Array<string>;
  fundsDestinations?: Array<string>;
  usEcBusinessType?: string;
  webSiteReady?: boolean;
  ecBusinessWebsites?: Array<EcBusinessWebsite>;
}

export interface Certificate {
  certificateType?: string;
  certificateNo?: string;
  files?: Array<string>;
  holderName?: string;
  effectivePeriodType?: string;
  effectiveDate?: string;
  expiresDate?: string;
  certificateAuthority?: string;
}

export interface Company {
  companyType?: string;
  registrationDate?: string;
  legalName?: string;
  registrationType?: string;
  registrationNo?: string;
  registrationAddress?: Address;
  englishRegistrationAddress?: Address;
  certificates?: Array<Certificate>;
  attachments?: Array<Attachment>;
  taxNo?: string;
  vatNo?: string;
  enterpriseType?: string;
  stockCode?: string;
  stockMarket?: string;
  staffNumber?: number;
  wealthSources?: Array<string>;
  additionalInfo?: string;
}

export interface ConnectedAccountRecord {
  id?: string;
  referenceAccountId?: string;
  registrationLegalName?: string;
  registrationRegion?: string;
  status?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface Contact {
  contactEmail?: string;
  contactPhone?: string;
}

export interface EcBusinessWebsite {
  url?: string;
}

export interface Individual {
  legalName?: string;
  userName?: UserName;
  userEnglishName?: UserName;
  gender?: string;
  certificates?: Array<Certificate>;
  attachments?: Array<Attachment>;
  taxNo?: string;
  vatNo?: string;
  nationality?: string;
  birthDate?: string;
  birthPlace?: Address;
  residentAddress?: Address;
  englishResidentAddress?: Address;
  contactAddress?: Address;
  department?: string;
  position?: string;
  wealthSources?: Array<string>;
  additionalInfo?: string;
}

export interface LegalEntityInfo {
  legalEntityType?: string;
  company?: Company;
  individual?: Individual;
  businessProfile?: BusinessProfile;
  relatedParties?: Array<RelatedParty>;
}

export interface RelatedParty {
  relationship?: string;
  legalEntityType?: string;
  individual?: Individual;
  company?: Company;
  shareHoldingRatio?: string;
  fundsSources?: Array<string>;
  fundsDestinations?: Array<string>;
  additionalInfo?: string;
}

export interface Store {
  storeName?: string;
  storeAddress?: Address;
}

export interface CreateConnectedAccountRequest {
  referenceAccountId?: string;
  registrationRegion?: string;
  registrationLegalName?: string;
  contact?: Contact;
  legalEntityInfo?: LegalEntityInfo;
  agreements?: Agreements;
}

export interface ListConnectedAccountsRequest {
  limit: number;
  cursor?: string;
  status?: string;
  fromCreatedAt?: string;
  toCreatedAt?: string;
}

export interface QueryConnectedAccountRequest {
  id: string;
}

export interface CreateConnectedAccountResponse {
  result: Result;
  status?: string;
  id?: string;
  referenceAccountId?: string;
  createdAt?: string;
}

export interface ListConnectedAccountsResponse {
  result: Result;
  items?: Array<ConnectedAccountRecord>;
  nextCursor?: string;
  prevCursor?: string;
}

export interface QueryConnectedAccountResponse {
  result: Result;
  id?: string;
  referenceAccountId?: string;
  status?: string;
  registrationRegion?: string;
  registrationLegalName?: string;
  legalEntityInfo?: LegalEntityInfo;
  contact?: Contact;
  agreements?: Agreements;
  reasonCode?: string;
  auditDetails?: Array<AuditDetail>;
  createdAt?: string;
  updatedAt?: string;
}
