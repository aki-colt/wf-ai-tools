# Create a Quote integration guide

See [payloads.schema.json](payloads.schema.json) for the request (root) and response (`#/$defs/response`) fields and descriptions.

## Overview

Create a binding FX quote to lock a rate for a later deal. The response includes the quote ID, rate, and expiration time. Supports `SPOT`, `UNFUNDED_SPOT`, and `FORWARD`.

## Official documentation

- [create_a_quote official documentation](https://docs.worldfirst.com/wfdocs/api-sdk/create_a_quote)

## Endpoint

`POST /api/open/v1/fx/quotes/create`

## Request headers

| Header | Required | Description |
|--------|----------|-------------|
| `Content-Type` | Yes | `application/json; charset=UTF-8` |
| `Client-Id` | Yes | WF client identifier |
| `Request-Time` | Yes | ISO 8601, e.g. `2026-04-02T04:08:56+08:00` |
| `Signature` | Yes | `algorithm=RSA256, keyVersion=2, signature=<urlEncodedBase64>` |

## Request parameters

### Amount Object

| Field | Type | Description |
|-------|------|-------------|
| `currency` | string | Currency code (three letters code ISO-4217) |
| `value` | integer | Amount value, MINOR CURRENcy unit (e.g. USD 100.00  value = 10000) |

### CreditSupport Object

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `marginCurrency` | string | Yes | Guarantee gold currency (ISO 4217 standard, fixed 3 characters) |
| `marginAmount` | Amount | Yes | Amount of guarantee |
| `creditLineAmount` | Amount | Yes | Credit Line |
| `creditLineBaseAmount` | Amount | Yes | Baseline amount of credit line |

### SettlementPeriod Object

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `startDate` | string | No | Settlement start date (YYYY-MM-DD format, UTC), UNFUNDED_SPOT prohibits the use of ... FORWARD and required when the mode is WINDOWED |
| `endDate` | string | Yes | Settlement end date (YYYY-MM-DD format, UTC), UNFUNDED_SPOT and FORWARD required |
| `mode` | string | No | Settlement date type: FIXED (fixed), FLEXIBLE (flexible), WINDOWED (windows) |

### Request example

#### SPOT Transactions

```json
{
  "sellAmount": { "currency": "USD", "value": 10000 },
  "buyAmount": { "currency": "HKD" },
  "dealType": "SPOT"
}
```

#### UNFUNDED_SPOT Transactions

```json
{
  "sellAmount": { "currency": "USD", "value": 10000 },
  "buyAmount": { "currency": "HKD" },
  "dealType": "UNFUNDED_SPOT",
  "settlementPeriod": {
    "endDate": "2026-04-05",
    "mode": "FIXED"
  }
}
```

#### FORWARD Transactions

```json
{
  "sellAmount": { "currency": "USD", "value": 10000 },
  "buyAmount": { "currency": "HKD" },
  "dealType": "FORWARD",
  "creditSupport": {
    "marginCurrency": "USD",
    "marginAmount": { "currency": "USD", "value": 1000 },
    "creditLineAmount": { "currency": "USD", "value": 50000 },
    "creditLineBaseAmount": { "currency": "USD", "value": 100000 }
  },
  "settlementPeriod": {
    "startDate": "2026-05-01",
    "endDate": "2026-05-31",
    "mode": "WINDOWED"
  }
}
```

## Response parameters

### QuoteDetail Object

| Field | Type | Description |
|-------|------|-------------|
| `quoteId` | string | Quote unique identifier, use this ID for subsequent transaction creation |
| `currencyPair` | string | Currency pair, formatted as BASE/QUOTE (e.g. USD/HKD), fixed 7 characters |
| `clientRate` | decimal | Quoted exchange rate with 8 decimal places |
| `effectiveAt` | datetime | Quote Entry into Force Time (in ISO 8601 format) |
| `expiresAt` | datetime | Quote interpretation time (in ISO 8601 format) must be accepted before this time |

### Response example

```json
{
  "result": {
    "resultCode": "SUCCESS",
    "resultMessage": "success",
    "resultStatus": "S"
  },
  "quote": {
    "quoteId": "QT20260402120****",
    "currencyPair": "USD/HKD",
    "clientRate": 7.78500000,
    "effectiveAt": "2026-04-02T04:08:56Z",
    "expiresAt": "2026-04-02T04:09:56Z"
  },
  "sellAmount": { "currency": "USD", "value": 10000 },
  "buyAmount": { "currency": "HKD", "value": 77850 },
  "dealType": "SPOT"
}
```

## Error codes

| resultCode | resultStatus | Description |
|------------|--------------|------|
| `SUCCESS` | S | Create successful |
| `UNKNOWN_EXCEPTION` | U | Unknown error, contact technical support |
| `PARAM_ILLEGAL` | F | Parameter is illegal, check required field and type of transaction |
| `USER_NOT_EXIST` | F | The user does not exist or has not completed KYC verification. |
| `AUTHORIZATION_NOT_EXIST` | F | Authorization does not exist |
| `CURRENCY_NOT_SUPPORTED` | F | Not specified |
| `FX_FORWARD_LEI_CHECK_FAILED` | F | Failed to check forward transaction LEI |
| `FX_DEAL_QUOTA_NOT_ENOUGH` | F | Insufficient amount of transactions |
| `FX_CURRENCY_PAIR_RISK_BREAK` | F | Currency vs. trigger wind control |

## Integration

Follow the [common integration guide](../../../common/README.md) to send the HTTPS request with your chosen language's HTTP client.
