# Submit Trade Orders integration guide

See [payloads.schema.json](payloads.schema.json) for the request (root) and response (`#/$defs/response`) fields and descriptions.

## Overview

Submit a batch of B2B trade orders to match incoming funds, or upload B2C trade orders directly to accumulate CNY cross-border settlement quota. Each order is validated independently.

> **Important.** Only approved merchants can use this endpoint. Contact WorldFirst for approval and a solution suited to your business.
## Official documentation

- [submit_trade_orders official documentation](https://docs.worldfirst.com/wfdocs/api-sdk/submit_trade_orders)

## Endpoint

`POST /api/open/v1/tradeOrders/submit`

## Request headers

| Header | Required | Description |
|--------|----------|-------------|
| `Content-Type` | Yes | `application/json; charset=UTF-8` |
| `Client-Id` | Yes | WF client identifier |
| `Request-Time` | Yes | ISO 8601, e.g. `2026-04-29T10:05:00+08:00` |
| `Signature` | Yes | `algorithm=RSA256, keyVersion=2, signature=<urlEncodedBase64>` |

## Request parameters

| Field | Type  | Required | Description |
|-------|-------|----------|-------------|
| `quotaAccumulationId` | string | Yes | Accumulated identification with quotaAccumulationMethod |
| `platform` | string | Yes | Trade sources platform (e.g. `AE`) |

### TradeOrder Object

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `referenceOrderNo` | string | Yes | Business allocates the order number for linking results in query response |
| `orderedAt` | datetime | Yes | order next time (in ISO 8601 extension format) |
| `paidAt` | datetime | Yes | Payment completion time (in ISO 8601 extension format) |
| `orderDirection` | string | Yes | Financial direction: `CREDIT` (received) or `DEBIT` (refund) |
| `tradeCategory` | string | Yes | Category of trade: `GOODS` (trade in goods) or `SERVICE` (trade in services) |
| `transAmount` | Amount | Yes | Collections from actual transactions |
| `tradeAmount` | Amount | Yes | Declaration of settlement amount, which may differ from transAmount due to afe or discount |
| `merchant` | Merchant | Yes | Business Information |
| `seller` | Seller | Yes | Seller (beneficial) information |
| `buyer` | Buyer | Yes | Buyer (payer) information |
| `goods` | array | Yes | List of goods, up to 200, at least 1 |
| `shipping` | Shipping | Conditional | Details of the logistics shipment, required at tradeCategory `GOODS` |
| `subPlatform` | string | No | Sub-platform source identification |
| `officialBizNo` | string | No | Official operations reference number (e.g. insurance policy number) |
| `logisticsMode` | string | Conditional | Logistics mode tradeCategory must be filled in if it is `GOODS` Support value: `DROPSHIPPING` (supplier direct), `REGULAR_MODE` (standard logistics) |
| `usedForExchange` | boolean | Yes | Whether or not to be used for exchange (CNY settlement amount accumulated), set to `true` for the amount accumulated |

### Merchant Object

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `merchantId` | string | Yes | Business ID assigned to the third-party platform (non WorldFirst account ID) |
| `merchantMCC` | string | Yes | Business class code (e.g. `5734`) |
| `merchantName` | string | Yes | Business Presentation Name |
| `store` | Store | Yes | Business store information |

### Store Object

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `storeShopUrl` | string | Yes | Shop URL, maximum length 256 characters |
| `referenceStoreId` | string | No | External shop ID, maximum length 64 characters |
| `storeName` | string | No | Shop name, maximum length 128 characters |
| `storeMCC` | string | No | Stores class codes |
| `storeDisplayName` | string | No | Show name of shop on platform, maximum length 128 characters |
| `storeAddress` | Address | No | Shop address |

### Seller Object

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `accountId` | string | Yes | WorldFirst Account ID |
| `referenceAccountId` | string | No | External account identification in third-party systems |
| `customerType` | string | No | Type of incorporated company: `PERSONAL` or `ENTERPRISE` |
| `customerCompanyName` | string | No | Name of registered legal entity (when ENTERPRISE) |
| `customerName` | UserNameInfo | No | Name of registered individual legal person (when PERSONAL) |
| `customerEmail` | string | No | Contact Mailbox Address |
| `nationality` | string | No | Seller nationality, ISO 3166, two letters code |

### UserNameInfo Object

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `firstName` | string | Yes | Name or first name |
| `lastName` | string | Yes | Surname or last name |
| `middleName` | string | No | Middle name |
| `nickName` | string | No | Nickname |
| `companyName` | string | No | Company name |
| `fullName` | string | No | Full Name |

### Buyer Object

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `referenceBuyerId` | string | Yes | External buyers in third-party platforms ID |
| `buyerEmail` | string | No | Mailbox Address for Buyer |
| `buyerPhone` | string | No | Buyer's phone number. |
| `buyerRegion` | string | No | Buyer country/area, ISO 3166, two letters code |
| `buyerName` | UserNameInfo | No | Name of buyer |

### Goods Object

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `goodsName` | string | Yes      | Trade names (e.g. `"Electronics"`) |
| `referenceGoodsId` | string | No       | External commodities ID |
| `goodsCnName` | string | Yes      | Trade Chinese name |
| `goodsQuantity` | integer | Yes      | Number of orders, minimum 1 |
| `storeUrl` | string | Yes      | Commodities or stores URL |
| `goodsCategory` | string | No       | Commodity group (e.g. `ELECTRONICS`) |
| `departureCity` | string | No       | Start City (OTAscape) |
| `arrivalCity` | string | No       | Arrival to the city (scenario OTA) |
| `pnrNo` | string | No       | Air ticket PNR No. OTA scene |

### Shipping Object

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `wayBillInfos` | array | No | List of manifest details, up to 50 |

### WayBillInfo Object

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `logisticsCompanyName` | string | No | Name of logistics company, maximum length 128 characters |
| `shippingOrderReferenceNo` | string | No | Outbound Logistics Tracking Number, Maximum 64 Characters |
| `shippingAddress` | Address | No | Logistics distribution physical address |

### Amount Object

| Field | Type | Description |
|-------|------|-------------|
| `currency` | string | Currency code (ISO-4217) |
| `value` | integer | Amount value, MINOR CURRENcy unit (e.g. USD 100.00  value = 10000) |

### Request example

```json
{
  "batchRequestId": "req_20260429001",
  "sceneCode": "PAY_INTO_CHINA",
  "quotaAccumulationMethod": "USER_ID",
  "quotaAccumulationId": "2208****",
  "platform": "AE",
  "tradeOrders": [
    {
      "referenceOrderNo": "ORD_20260429001",
      "orderedAt": "2026-04-29T09:00:00+08:00",
      "paidAt": "2026-04-29T09:30:00+08:00",
      "transAmount": { "currency": "USD", "value": 10000 },
      "tradeAmount": { "currency": "USD", "value": 9500 },
      "tradeCategory": "GOODS",
      "orderDirection": "CREDIT",
      "merchant": {
        "merchantName": "Test Merchant",
        "merchantMCC": "5734",
        "store": { "storeShopUrl": "https://store.example.com" }
      },
      "seller": { "accountId": "ACC_****" },
      "buyer": { "referenceBuyerId": "BUYER_****" },
      "goods": [
        {
          "referenceGoodsId": "GOODS_****",
          "goodsName": "Electronics",
          "goodsCnName": "Electronic products",
          "goodsQuantity": 10,
          "storeUrl": "https://store.example.com/goods/1"
        }
      ],
      "shipping": {
        "wayBillInfos": [
          {
            "logisticsCompanyName": "DHL",
            "shippingAddress": { "region": "US", "city": "New York" }
          }
        ]
      }
    }
  ]
}
```

## Response parameters

### TradeOrderResult Object

| Field | Type | Description |
|-------|------|-------------|
| `referenceOrderNo` | string | Business assignment of the Order echo |
| `orderStatus` | string | Single order handles status (OrderStatus enumerates) |
| `statusMessage` | string | order status description |
| `failureCode` | string | Order level error code, orderStatus returns when REJECTED |
| `failureMessage` | string | Order level error description, orderStatus returns when REJECTED |
| `tradeAmount` | Amount | Restatement of settlement amounts declared |
| `transAmount` | Amount | Restatement of actual transaction amounts |
| `orderDirection` | string | Redirection of funds |

### Response example

```json
{
  "result": {
    "resultCode": "SUCCESS",
    "resultMessage": "success",
    "resultStatus": "S"
  },
  "id": "unique_****",
  "batchRequestId": "req_20260429001",
  "status": "ACCEPTED",
  "createdAt": "2026-04-29T10:05:00+08:00",
  "tradeOrders": [
    {
      "referenceOrderNo": "ORD_20260429001",
      "orderStatus": "ACCEPTED",
      "statusMessage": "Accepted, pending process.",
      "tradeAmount": { "currency": "USD", "value": 9500 },
      "transAmount": { "currency": "USD", "value": 10000 },
      "orderDirection": "CREDIT"
    }
  ]
}
```

## Error codes

| resultCode | resultStatus | Description |
|------------|--------------|------|
| `SUCCESS` | S | Submission successful |
| `PARAM_ILLEGAL` | F | missing or invalid, required field |
| `ACCOUNT_NOT_EXIST` | F | An account does not exist, cannot be retryed |
| `CONTRACT_CHECK_FAIL` | F | Contract check failed, not retry |
| `PROCESS_FAIL` | F | Business processing failed, cannot be retested |
| `UNKNOWN_EXCEPTION` | F | Unknown error, use the same batchRequestId retry |

## Integration

Follow the [common integration guide](../../../common/README.md) to send the HTTPS request with your chosen language's HTTP client.
