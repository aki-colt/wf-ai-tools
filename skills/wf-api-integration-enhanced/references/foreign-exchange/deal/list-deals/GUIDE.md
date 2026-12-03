# List Deals integration guide

See [payloads.schema.json](payloads.schema.json) for the request (root) and response (`#/$defs/response`) fields and descriptions.

## Overview

List FX deals with cursor pagination. Filter by sell currency, buy currency, deal status, and creation time range. Use it to reconcile deals and track statuses in bulk.

## Official documentation

- [list_deals official documentation](https://docs.worldfirst.com/wfdocs/api-sdk/list_deals)
- Embrace value (`DealType`, `DealStatus`, `DealMode`) see [Deal Overview](https://docs.worldfirst.com/wfdocs/api-sdk/deal_overview)

## Endpoint

`POST /api/open/v1/fx/deals/list`

## Request headers

| Header | Required | Description |
|--------|----------|-------------|
| `Content-Type` | Yes | `application/json; charset=UTF-8` |
| `Client-Id` | Yes | WF client identifier |
| `Request-Time` | Yes | ISO 8601, e.g. `2026-04-02T04:09:30+08:00` |
| `Signature` | Yes | `algorithm=RSA256, keyVersion=2, signature=<urlEncodedBase64>` |

## Request parameters

### Cursor pagination

- **Initial request**: No transmission `cursor`, API returns `nextCursor`
- **Follow-up request**: Send the last response to `nextCursor` as `cursor`
- **Last Page**: `nextCursor` is `null`, meaning no more data
- **Time frame**: The maximum span between `fromCreatedAt` and `toCreatedAt` is 31 days, and the excess query needs to be reduced in time window batches

### Request example

```json
{
  "limit": 20,
  "sellCurrency": "USD",
  "buyCurrency": "HKD",
  "status": "SUCCESS"
}
```

> Examples of follow-up requests with cursor:

```json
{
  "limit": 20,
  "cursor": "eyJsYXN0X2lkIjoiREVBTDAyMCJ9",
  "sellCurrency": "USD",
  "buyCurrency": "HKD",
  "status": "SUCCESS"
}
```

## Response parameters

### DealRecord Object

| Field | Type | Description |
|-------|------|-------------|
| `id` | string | Unique Identifier for Transactions |
| `dealType` | string | Transaction type (enumerate DealType) |
| `quote` | DealQuote | Quote information for this transaction |
| `sellAmount` | Amount | Sell amount |
| `buyAmount` | Amount | Buy amount |
| `creditSupport` | CreditSupport | Guarantee and credit information, return only `dealType` when FORWARD |
| `settlementPeriod` | SettlementPeriod | Settlement cycle information returns when `dealType` is UNFUNDED_SPOT or FORWARD |
| `unSettleBuyAmount` | Amount | Unsettled purchase amount, `dealType` returns when UNFUNDED_SPOT/FORWARD and `status` PROCESSING/CANCELLED |
| `unSettleSellAmount` | Amount | Unsettled sales amount, condition as above |
| `cancelFeeAmount` | Amount | Cancel fee amount, return when `status` CANCELLED |
| `status` | string | Current transaction status (DealStatus enumeration) |
| `createdAt` | datetime | Transaction creation time (in ISO 8601 format) |
| `settledAt` | datetime | Transaction settlement time, `status` returns when SUCCESS |
| `cancelledAt` | datetime | Transactions cancelled, `status` returns when CANCELLED |
| `failedAt` | datetime | Transaction failed time, `status` returns when FAILED |
| `failureCode` | string | Failed result code, `status` returns when FAILED |
| `failureMessage` | string | Description of the cause of failure, `status` returns when FAILED |

### DealQuote Object

| Field | Type | Description |
|-------|------|-------------|
| `quoteId` | string | Quote ID used to create this deal. |
| `currencyPair` | string | Currency pair, in `sell/buy` (e.g. `USD/HKD`) |
| `clientRate` | decimal | Dealed exchange rate, 8-bit decimal |
| `effectiveAt` | datetime | Quote Entry into Force Time (in ISO 8601 format) |
| `expiresAt` | datetime | Quote interpretation time (in ISO 8601 format) |

### CreditSupport Object

| Field | Type | Description |
|-------|------|-------------|
| `marginCurrency` | string | Guaranteed gold currency (ISO 4217) |
| `marginAmount` | Amount | Guarantee amount frozen in this transaction |
| `creditLineAmount` | Amount | Credit level occupied by this transaction |
| `creditLineBaseAmount` | Amount | Credit line base amount for this transaction |

### SettlementPeriod Object

| Field | Type | Description |
|-------|------|-------------|
| `startDate` | string | Settlement start date (`YYYY-MM-DD`], `FORWARD` and `mode` returns when `WINDOWED` |
| `endDate` | string | Settlement end date (`YYYY-MM-DD`) |
| `mode` | string | Settlement date mode (DealMode list): `FIXED`, `FLEXIBLE`, `WINDOWED` |

### Amount Object

| Field | Type | Description |
|-------|------|-------------|
| `currency` | string | Currency code (ISO-4217) |
| `value` | integer | Amount value, MINOR CURRENcy unit (e.g. USD 100.00  value = 10000) |

### Response example

```json
{
  "result": {
    "resultCode": "SUCCESS",
    "resultMessage": "success",
    "resultStatus": "S"
  },
  "nextCursor": "eyJsYXN0X2lkIjoiREVBTDAyMCJ9",
  "items": [
    {
      "id": "DEAL20260402001",
      "dealType": "UNFUNDED_SPOT",
      "quote": {
        "quoteId": "QT202604021208001",
        "currencyPair": "USD/HKD",
        "clientRate": "7.78500000",
        "effectiveAt": "2026-04-02T04:08:56Z",
        "expiresAt": "2026-04-02T04:09:56Z"
      },
      "sellAmount": { "currency": "USD", "value": 10000 },
      "buyAmount": { "currency": "HKD", "value": 77850 },
      "status": "SUCCESS",
      "createdAt": "2026-04-02T04:09:35Z",
      "settledAt": "2026-04-02T06:09:35Z"
    }
  ]
}
```

## Error codes

| resultCode | resultStatus | Description | Troubleshooting |
|------------|--------------|------|-----------------|
| `SUCCESS` | S | Query succeeded | — |
| `PARAM_ILLEGAL` | F | Invalid parameters | Check whether `limit` is valid between 1-100 and `fromCreatedAt` / `toCreatedAt` in ISO 8601 format and does not exceed 31 days |
| `USER_NOT_EXIST` | F | The user does not exist or has not completed KYC verification. | Finish KYC Verify and search for transactions |
| `AUTHORIZATION_NOT_EXIST` | F | Authorization does not exist | Confirm `account-id` The reference to the request is to the sub-business that you authorized under your client. |
| `UNKNOWN_EXCEPTION` | U | Unknown error, retry | Try again later, if the problem continues to contact technical support |

## Integration

Follow the [common integration guide](../../../common/README.md) to send the HTTPS request with your chosen language's HTTP client.
