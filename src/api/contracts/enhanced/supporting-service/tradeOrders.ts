import type { Address, Amount, Result } from "../common.js";

export interface AvailableQuotaEntry {
  quotaAccumulationId?: string;
  availableQuota?: Amount;
  availableQuotaByCurrency?: Array<QuotaByCurrency>;
}

export interface Buyer {
  referenceBuyerId?: string;
  buyerEmail?: string;
  buyerPhone?: string;
  buyerRegion?: string;
  buyerName?: UserNameInfo;
}

export interface Goods {
  goodsName?: string;
  referenceGoodsId?: string;
  goodsCnName?: string;
  goodsQuantity?: number;
  storeUrl?: string;
  goodsCategory?: string;
  departureCity?: string;
  arrivalCity?: string;
  pnrNo?: string;
}

export interface Merchant {
  merchantId?: string;
  merchantMCC?: string;
  merchantName?: string;
  store?: Store;
}

export interface QuotaByCurrency {
  value?: number | bigint;
  currency?: string;
}

export interface Seller {
  accountId?: string;
  referenceAccountId?: string;
  customerType?: string;
  customerCompanyName?: string;
  customerName?: UserNameInfo;
  customerEmail?: string;
  nationality?: string;
}

export interface Shipping {
  wayBillInfos?: Array<WayBillInfo>;
}

export interface Store {
  storeShopUrl?: string;
  referenceStoreId?: string;
  storeName?: string;
  storeMCC?: string;
  storeDisplayName?: string;
  storeAddress?: Address;
}

export interface TradeOrderResult {
  referenceOrderNo?: string;
  orderStatus?: string;
  statusMessage?: string;
  failureCode?: string;
  failureMessage?: string;
  tradeAmount?: Amount;
  transAmount?: Amount;
  remainingAmount?: Amount;
  orderDirection?: string;
}

export interface UserNameInfo {
  firstName?: string;
  lastName?: string;
  middleName?: string;
  nickName?: string;
  companyName?: string;
  fullName?: string;
}

export interface WayBillInfo {
  logisticsCompanyName?: string;
  shippingOrderReferenceNo?: string;
  shippingAddress?: Address;
}

export interface QueryQuotaRequest {
  currency: string;
  quotaAccumulationId: string;
  quotaAccumulationMethod?: string;
  tradeCategory?: string;
}

export interface QueryTradeOrdersRequest {
  id: string;
}

export interface SubmitTradeOrdersRequest {
  batchRequestId: string;
  sceneCode: string;
  subSceneCode?: string;
  quotaAccumulationMethod: string;
  quotaAccumulationId: string;
  platform: string;
  tradeOrders: Array<TradeOrder>;
}

export interface QueryQuotaResponse {
  result: Result;
  availableQuotas?: Array<AvailableQuotaEntry>;
  createdAt?: string;
}

export interface QueryTradeOrdersResponse {
  result: Result;
  id?: string;
  batchRequestId?: string;
  status?: string;
  tradeOrders?: Array<TradeOrderResult>;
  createdAt?: string;
  completedAt?: string;
}

export interface SubmitTradeOrdersResponse {
  result: Result;
  id?: string;
  batchRequestId?: string;
  status?: string;
  tradeOrders?: Array<TradeOrderResult>;
  createdAt?: string;
}

export interface TradeOrder {
  referenceOrderNo?: string;
  orderedAt?: string;
  paidAt?: string;
  orderDirection?: string;
  tradeCategory?: string;
  transAmount?: Amount;
  tradeAmount?: Amount;
  merchant?: Merchant;
  seller?: Seller;
  buyer?: Buyer;
  goods?: Array<Goods>;
  shipping?: Shipping;
  subPlatform?: string;
  officialBizNo?: string;
  logisticsMode?: string;
  usedForExchange?: boolean;
}
