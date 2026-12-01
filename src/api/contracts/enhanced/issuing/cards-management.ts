import type { Address, Result } from "../common.js";

export interface CardAuthorizationControl {
  cardActiveAt?: string;
  cardCancelAt?: string;
  allowedMerchantCategories?: Array<string>;
  blockedMerchantCategories?: Array<string>;
  allowedAuthTimes?: number;
  allowedCurrencies?: Array<string>;
}

export interface CardSummary {
  id?: string;
  status?: string;
  createdAt?: string;
  cardholderId?: string;
  mediaType?: string;
  cardBrand?: string;
  cardNumber?: string;
  last4Digits?: string;
  cardNickName?: string;
  metadata?: Record<string, unknown>;
}

export interface CardTransactionLimit {
  interval?: string;
  rangeAmount?: number | bigint;
  usedAmount?: number | bigint;
  remainAmount?: number | bigint;
}

export interface CardTransactionLimitInput {
  interval?: string;
  rangeAmount?: number | bigint;
}

export interface CardTransactionLimits {
  currency?: string;
  limits?: Array<CardTransactionLimit>;
}

export interface CardTransactionLimitsInput {
  currency?: string;
  limits?: Array<CardTransactionLimitInput>;
}

export interface CreateCardRequest {
  requestId: string;
  cardBrand: string;
  cardholderId?: string;
  mediaType?: string;
  budgetId?: string;
  cardNickName?: string;
  note?: string;
  purpose?: string;
  email: string;
  mobilePhone: string;
  billingAddress: Address;
  transactionLimits?: Array<CardTransactionLimitsInput>;
  authorizationControl?: CardAuthorizationControl;
  metadata?: Record<string, unknown>;
  enableSyncActivation?: boolean;
  threeDsFrictionless?: boolean;
}

export interface ListCardsRequest {
  limit?: number;
  cursor?: string;
  status?: string;
  last4Digits?: string;
  cardNickName?: string;
  budgetId?: string;
}

export interface QueryCardRequest {
  id: string;
}

export interface QueryCardSensitiveInfoRequest {
  id: string;
}

export interface UpdateCardRequest {
  requestId: string;
  id: string;
  status?: string;
  cardNickName?: string;
  note?: string;
  purpose?: string;
  email?: string;
  mobilePhone?: string;
  billingAddress?: Address;
  transactionLimits?: Array<CardTransactionLimitsInput>;
  authorizationControl?: CardAuthorizationControl;
  metadata?: Record<string, unknown>;
}

export interface CreateCardResponse {
  result: Result;
  id?: string;
  status?: string;
  cardholderId?: string;
  mediaType?: string;
  createdAt?: string;
  cardBrand?: string;
  budgetId?: string;
  cardNumber?: string;
  expiryDate?: string;
  last4Digits?: string;
  cardNickName?: string;
  note?: string;
  purpose?: string;
  email?: string;
  mobilePhone?: string;
  billingAddress?: Address;
  transactionLimits?: Array<CardTransactionLimits>;
  authorizationControl?: CardAuthorizationControl;
  metadata?: Record<string, unknown>;
}

export interface ListCardsResponse {
  result: Result;
  items?: Array<CardSummary>;
  nextCursor?: string;
  prevCursor?: string;
}

export interface QueryCardResponse {
  result: Result;
  id?: string;
  status?: string;
  cardholderId?: string;
  mediaType?: string;
  createdAt?: string;
  cardBrand?: string;
  budgetId?: string;
  cardNumber?: string;
  expiryDate?: string;
  last4Digits?: string;
  cardNickName?: string;
  note?: string;
  purpose?: string;
  email?: string;
  mobilePhone?: string;
  billingAddress?: Address;
  transactionLimits?: Array<CardTransactionLimits>;
  authorizationControl?: CardAuthorizationControl;
  metadata?: Record<string, unknown>;
}

export interface QueryCardSensitiveInfoResponse {
  result: Result;
  id?: string;
  accountId?: string;
  cardNumber?: string;
  cvv?: string;
  expiryDate?: string;
}

export interface UpdateCardResponse {
  result: Result;
  id?: string;
  status?: string;
}
