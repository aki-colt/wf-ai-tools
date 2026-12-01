import type { AccountInfo } from "./inquiry-account.js";
import type { Result } from "../common.js";

export interface StoreInfo {
  storeName?: string;
  marketplaceName?: string;
  authorizedStatus?: string;
  accountInformation?: Array<AccountInfo>;
}

export interface InquiryStoreRequest {
  pageSize: number;
  pageNumber: number;
}

export interface InquiryStoreResponse {
  result: Result;
  storeInformation?: Array<StoreInfo>;
  totalCount?: number;
  totalPageNumber?: number;
  currentPageNumber?: number;
}
