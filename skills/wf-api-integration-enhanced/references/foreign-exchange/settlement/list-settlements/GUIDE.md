# List Settlements integration guide

See [payloads.schema.json](payloads.schema.json) for the request (root) and response (`#/$defs/response`) fields and descriptions.

## Overview

List FX settlements with cursor pagination. Filter by deal ID, sell currency, buy currency, settlement status, and creation time range. Use this endpoint for reconciliation and bulk status tracking.

## Official documentation

- [list_settlements official documentation](https://docs.worldfirst.com/wfdocs/api-sdk/list_settlements)
- Embrace value (`SettlementStatus`, `SettlementAccountType`) see [Settlement Overview](https://docs.worldfirst.com/wfdocs/api-sdk/settlement_overview)

## Endpoint

`POST /api/open/v1/fx/settlements/list`

## Request headers

| Header | Required | Description |
|--------|----------|-------------|
| `Content-Type` | Yes | `application/json; charset=UTF-8` |
| `Client-Id` | Yes | WF client identifier |
| `Request-Time` | Yes | ISO 8601, e.g. `2026-04-02T04:10:00+08:00` |
| `Signature` | Yes | `algorithm=RSA256, keyVersion=2, signature=<urlEncodedBase64>` |

## Request parameters

### Cursor pagination

- **Initial request**: No transmission `cursor`, API returns `nextCursor`
- **Follow-up request**: Send the last response to `nextCursor` as `cursor`
- **Last Page**: `nextCursor` is `null`, meaning no more data
- **Time frame**: The maximum span between `fromCreatedAt` and `toCreatedAt` is 30 days, and the excess query needs to be reduced in time window batches

### Request example

```json
{
  "limit": 10,
  "status": "PROCESSING",
  "sellCurrency": "USD",
  "fromCreatedAt": "2026-04-01T00:00:00Z",
  "toCreatedAt": "2026-04-30T23:59:59Z"
}
```

> Examples of follow-up requests with cursor:

```json
{
  "limit": 10,
  "cursor": "eyJpZCI6IlNUTDIwMjYwNDAyMDAzIn0=",
  "status": "PROCESSING",
  "sellCurrency": "USD",
  "fromCreatedAt": "2026-04-01T00:00:00Z",
  "toCreatedAt": "2026-04-30T23:59:59Z"
}
```

## Response parameters

### SettlementRecord Object

| Field | Type | Description |
|-------|------|-------------|
| `id` | string | Settlement unique identifier |
| `sellAmount` | Amount | Sell amount |
| `buyAmount` | Amount | Buy amount |
| `quote` | SettlementQuote | Quote Info |
| `dealId` | string | Linked transfer ID, only FORWARD/UNFUNDED_SPOT settlement returns |
| `settlementDate` | string | Expected settlement date (YYYY-MM-DD, FORWARD/UNFUNDED_SPOT settlement only returns |
| `beneficiary` | Beneficiary | beneficial information, return only when clearing target is bank account |
| `reference` | string | Business reference number, transmitted as a bank statement to the collecting authority |
| `memo` | string | Transaction note |
| `feeAmount` | Amount | Feed amount, FORWARD/UNFUNDED_SPOT returns when cash is paid |
| `status` | string | Settlement status(SettlementStatus enumeration): PROCESSING, SUCCESS, FAILED |
| `createdAt` | datetime | Settlement creation time (in ISO 8601 format) |
| `settledAt` | datetime | Settlement completion time, `status` returns when SUCCESS |
| `failedAt` | datetime | Settlement failed time, `status` returns when FAILED |
| `failureCode` | string | Failed result code, `status` returns when FAILED |
| `failureMessage` | string | Description of the cause of failure, `status` returns when FAILED |

### SettlementQuote Object

| Field | Type | Description |
|-------|------|-------------|
| `quoteId` | string | Price used in this settlement ID |
| `currencyPair` | string | Currency pair, in `sell/buy` (e.g. `USD/HKD`) |
| `clientRate` | decimal | Dealed exchange rate, 8-bit decimal |
| `effectiveAt` | datetime | Quote Entry into Force Time (in ISO 8601 format) |
| `expiresAt` | datetime | Quote interpretation time (in ISO 8601 format) |

### Beneficiary Object

| Field | Type | Description |
|-------|------|-------------|
| `beneficiaryId` | string | Payee ID |
| `accountType` | string | beneficial account type ((SettlementAccountType enumeration), currently only supported `BANK_ACCOUNT` |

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
  "items": [
    {
      "id": "STL20260402003",
      "sellAmount": { "currency": "USD", "value": 25000 },
      "buyAmount": { "currency": "JPY", "value": 3731250 },
      "quote": {
        "quoteId": "QT202604021208003",
        "currencyPair": "USD/JPY",
        "clientRate": "149.25000000",
        "effectiveAt": "2026-04-02T04:10:00Z",
        "expiresAt": "2026-04-02T04:11:00Z"
      },
      "dealId": "DEAL20260402002",
      "settlementDate": "2026-04-03",
      "beneficiary": {
        "beneficiaryId": "BEN_TOKEN_001",
        "accountType": "BANK_ACCOUNT"
      },
      "reference": "FX Forward Settlement",
      "memo": "FX Forward Settlement",
      "feeAmount": { "currency": "USD", "value": 25 },
      "status": "PROCESSING",
      "createdAt": "2026-04-02T04:10:10Z"
    }
  ],
  "nextCursor": "eyJpZCI6IlNUTDIwMjYwNDAyMDAzIn0="
}
```

## Error codes

| resultCode | resultStatus | Description | Troubleshooting |
|------------|--------------|------|-----------------|
| `SUCCESS` | S | Query succeeded | — |
| `PARAM_ILLEGAL` | F | Invalid parameters | Check whether `limit` is valid between 1-100 and `fromCreatedAt` / `toCreatedAt` in ISO 8601 format and does not exceed 30 days |
| `INVALID_CURSOR` | F | Cursor invalid or expired | Remove `cursor` Retrieve from page one |
| `USER_NOT_EXIST` | F | User does not exist | Validate API certificates and business accounts |
| `AUTHORIZATION_NOT_EXIST` | F | Delegation does not exist | Ensure that API Key has FX settlement query privileges |
| `UNKNOWN_EXCEPTION` | U | Unknown error, retry | Try again later, if the problem continues to contact technical support |

## Integration

Follow the [common integration guide](../../../common/README.md) to send the HTTPS request with your chosen language's HTTP client.
