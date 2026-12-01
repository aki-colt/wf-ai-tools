import type { Result } from "../common.js";

export interface GlobalAccount {
  id?: string;
  accountName?: string;
  nickName?: string;
  accountType?: string;
  status?: string;
  closeReason?: string;
  failureReason?: string;
  accountNumber?: string;
  iban?: string;
  swiftCode?: string;
  institution?: Institution;
  requiredFeatures?: Array<RequiredFeature>;
  supportedFeatures?: Array<SupportedFeature>;
  createdAt?: string;
}

export interface Institution {
  bankAddress?: string;
  branchCode?: string;
  bankName?: string;
  bankRegion?: string;
}

export interface RequiredFeature {
  currency?: string;
  paymentType?: string;
}

export interface RoutingCode {
  type?: string;
  value?: string;
}

export interface SupportedFeature {
  type?: string;
  currency?: string;
  paymentNetwork?: string;
  routingCodes?: Array<RoutingCode>;
  paymentType?: string;
}

export interface CloseGlobalAccountRequest {
  id: string;
}

export interface CreateGlobalAccountRequest {
  requestId: string;
  bankRegion: string;
  requiredFeatures: Array<RequiredFeature>;
  nickName?: string;
}

export interface ListGlobalAccountsRequest {
  bankRegion?: string;
  nickName?: string;
  status?: string;
  supportedFeatures?: Array<RequiredFeature>;
  fromCreatedAt?: string;
  toCreatedAt?: string;
  limit: number;
  cursor?: string;
}

export interface QueryGlobalAccountRequest {
  id: string;
}

export interface UpdateGlobalAccountRequest {
  id: string;
  nickName: string;
}

export interface GlobalAccountResponse extends GlobalAccount {
  result: Result;
}

export interface ListGlobalAccountsResponse {
  result: Result;
  items?: Array<GlobalAccount>;
  nextCursor?: string;
  prevCursor?: string;
}
