import type { UserName } from "./inquiry-account.js";
import type { Result } from "../common.js";

export interface Address {
  region?: string;
  state?: string;
  city?: string;
  address1?: string;
  address2?: string;
  zipCode?: string;
}

export interface SubUserInfo {
  userId?: string;
  userName?: UserName;
  logonId?: string;
  userNickName?: UserName;
  userAddress?: Address;
  userEmail?: string;
  userMobile?: string;
}

export interface InquirySubuserRequest {
  pageSize: number;
  pageNumber: number;
}

export interface InquirySubuserResponse {
  result: Result;
  primaryUserInformation?: SubUserInfo;
  userInformations?: Array<SubUserInfo>;
  totalCount?: number;
  totalPageNumber?: number;
  currentPageNumber?: number;
}
