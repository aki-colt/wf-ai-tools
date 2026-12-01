import type { Address, Certificate } from "../account-management/inquiry-account.js";
import type { Result } from "../common.js";
import type { Amount } from "../payout/create-payout.js";

export interface AttachmentInfo {
  fileName?: string;
  fileKey?: string;
}

export interface BizContractInfo {
  buyerEnName?: string;
  tradeCountry?: string;
  deliverCountry?: string;
  contractList?: Array<AttachmentInfo>;
  otherAttachmentList?: Array<AttachmentInfo>;
  attachmentDesc?: string;
}

export interface Buyer {
  referenceBuyerId?: string;
  buyerName?: BuyerName;
  buyerEmail?: string;
  buyerCountry?: string;
  buyerPhoneNo?: string;
}

export interface BuyerName {
  firstName?: string;
  middleName?: string;
  lastName?: string;
  fullName?: string;
}

export interface Customer {
  customerId?: string;
  referenceCustomerId?: string;
  customerCompanyName?: string;
  certificateList?: Array<Certificate>;
  certificateNo?: string;
  certificateType?: string;
}

export interface DeclarationInfo {
  declarationOrderReferenceNo?: string;
  supervisionMethod?: string;
  customsDeclarationAttachmentList?: Array<AttachmentInfo>;
}

export interface Goods {
  goodsName?: string;
  goodsQuantity?: string;
  goodsCategory?: string;
  goodsUnit?: string;
  goodsCnName?: string;
  storeUrl?: string;
}

export interface LogisticsCompany {
  providerKey?: string;
  providerValue?: string;
}

export interface Merchant {
  store?: Store;
  merchantId?: string;
}

export interface Shipping {
  isShipped?: string;
  isDeclared?: string;
  isNewBuyer?: string;
  wayBillInfos?: Array<WayBillInfo>;
  shippingAddress?: Address;
  shippingMethod?: string;
  shippingProofAttachmentList?: Array<AttachmentInfo>;
  logisticsCompany?: LogisticsCompany;
  declarationInfos?: Array<DeclarationInfo>;
  expectedShippingDate?: string;
  inquiryChatRecordAttachmentList?: Array<AttachmentInfo>;
  logisticsChatRecordAttachmentList?: Array<AttachmentInfo>;
}

export interface Store {
  storeShopUrl?: string;
}

export interface TradeOrder {
  referenceOrderNo?: string;
  paymentTime?: string;
  transAmount?: Amount;
  tradeAmount?: Amount;
  tradeType?: string;
  goods?: Array<Goods>;
  shipping?: Shipping;
  market?: string;
  revenueShare?: string;
  orderTime?: string;
  orderType?: string;
  merchant?: Merchant;
  seller?: Customer;
  buyer?: Buyer;
  tradeTerms?: string;
  isUsedForExchange?: string;
  bizContractInfo?: BizContractInfo;
  logisticsMode?: string;
}

export interface TradeOrderResult {
  referenceOrderNo?: string;
  orderStatus?: string;
  orderType?: string;
  statusMessage?: string;
  transAmount?: Amount;
  tradeAmount?: Amount;
  remainAmount?: Amount;
  errorCode?: string;
}

export interface WayBillInfo {
  shippingOrderReferenceNo?: string;
}

export interface SubmitTradeOrderRequest {
  requestId: string;
  sceneCode: string;
  quotaAccumulationMethod: string;
  quotaAccumulationId: string;
  tradeOrders: Array<TradeOrder>;
  notifyUrl?: string;
  platform?: string;
  extendInfo?: string;
}

export interface SubmitTradeOrderResponse {
  result: Result;
  requestId?: string;
  tradeOrderResult?: Array<TradeOrderResult>;
  acceptOrderId?: string;
}
