import type { Beneficiary } from "./bind.js";
import type { Result } from "../common.js";

export interface InquiryBeneficiaryListRequest {
  pageSize: number;
  pageNumber: number;
  accessToken?: string;
  beneficiaryToken?: string;
  beneficiaryNick?: string;
  referenceBeneficiaryId?: string;
  bankAccountNo?: string;
  bankAccountIBAN?: string;
  currencyList?: Array<string>;
  accountName?: string;
  assetType?: string;
  relationFilter?: Array<string>;
}

export interface InquiryBeneficiaryListResponse {
  result: Result;
  responseId?: string;
  beneficiaries?: Array<Beneficiary>;
  totalCount?: number;
  totalPageNumber?: number;
  currentPageNumber?: number;
}
