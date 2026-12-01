import type { Result } from "../common.js";

export interface AuthorizeRequest {
  clientId: string;
  redirectUri: string;
  scope: string;
  state: string;
  referenceAccountId: string;
}

export interface RequestTokenRequest {
  grantType: string;
  code?: string;
  refreshToken?: string;
}

export interface RevokeTokenRequest {
  token: string;
}

export interface RequestTokenResponse {
  result: Result;
  accessToken?: string;
  expiresAt?: string;
  refreshToken?: string;
  refreshTokenExpiresAt?: string;
  accountId?: string;
  scope?: string;
}

export interface RevokeTokenResponse {
  result: Result;
}
