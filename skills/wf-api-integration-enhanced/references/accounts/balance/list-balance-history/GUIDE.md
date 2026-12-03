# List Balance History integration guide

See [payloads.schema.json](payloads.schema.json) for the request (root) and response (`#/$defs/response`) fields and descriptions.

## Overview

List account balance changes with cursor pagination. Each record shows a credit or debit, the change amount, the resulting balance, and the transaction timestamp. Use it for reconciliation and auditing.

## Official documentation

- [list_balance_history official documentation](https://docs.worldfirst.com/wfdocs/api-sdk/list_balance_history)

## Endpoint

`POST /api/open/v1/balances/listHistory`

## Request headers

| Header | Required | Description |
|--------|----------|-------------|
| `Content-Type` | Yes | `application/json; charset=UTF-8` |
| `Client-Id` | Yes | WF client identifier |
| `Request-Time` | Yes | ISO 8601, e.g. `2024-01-01T12:08:56+08:00` |
| `Signature` | Yes | `algorithm=RSA256, keyVersion=2, signature=<urlEncodedBase64>` |

## Request parameters

### Cursor pagination

- **Initial request**: No transmission `cursor`, API returns `nextCursor`
- **Follow-up request**: Send the last response to `nextCursor` as `cursor`
- **Last Page**: `nextCursor` is `null`, meaning no more data
- **Sort**: Return records in descending order of `transactedAt`

### Request example

```json
{
  "limit": 20,
  "currency": "USD",
  "fromTransactAt": "2024-01-01T00:00:00+08:00",
  "toTransactAt": "2024-03-31T23:59:59+08:00"
}
```

> Examples of follow-up requests with cursor:

```json
{
  "limit": 20,
  "cursor": "eyJwYWdlIjoyMX0=",
  "currency": "USD",
  "fromTransactAt": "2024-01-01T00:00:00+08:00",
  "toTransactAt": "2024-03-31T23:59:59+08:00"
}
```

## Response parameters

| Field | Type | Description |
|-------|------|-------------|
| `nextCursor` | string | Next Cursor. Last Page is `null` |
| `prevCursor` | string | Previous Cursor. First page is `null` |

### BalanceHistoryRecord Object

| Field | Type | Description |
|-------|------|-------------|
| `id` | string | Record unique identifiers |
| `currency` | string | ISO 4217 currency code |
| `changeAmount` | Amount | (positive and negative are accounted for) |
| `balanceAmount` | Amount | Photo of the changed balance |
| `description` | string | Description of changes |
| `transactedAt` | datetime | Transaction Time (ISO 8601) |

### Amount Object

| Field | Type | Description |
|-------|------|-------------|
| `currency` | string | Currency code |
| `value` | integer | Amount value, MINOR CURRENcy unit (e.g. USD 100.00  value = 10000) |

### Response example

```json
{
  "result": {
    "resultStatus": "S",
    "resultCode": "SUCCESS",
    "resultMessage": "success"
  },
  "nextCursor": "eyJwYWdlIjoyMX0=",
  "prevCursor": null,
  "items": [
    {
      "id": "rec_20240315_001",
      "currency": "USD",
      "changeAmount": {
        "currency": "USD",
        "value": 500000
      },
      "balanceAmount": {
        "currency": "USD",
        "value": 1500000
      },
      "description": "Incoming transfer",
      "transactedAt": "2024-03-15T10:30:00+08:00"
    },
    {
      "id": "rec_20240310_002",
      "currency": "USD",
      "changeAmount": {
        "currency": "USD",
        "value": -200000
      },
      "balanceAmount": {
        "currency": "USD",
        "value": 1000000
      },
      "description": "Payout to supplier",
      "transactedAt": "2024-03-10T14:20:00+08:00"
    }
  ]
}
```

## Error codes

| resultCode | resultStatus | Description |
|------------|--------------|------|
| `SUCCESS` | S | Call successfully |
| `PARAM_ILLEGAL` | F | Parameter is illegal, cannot be retryed |
| `INVALID_CURSOR` | F | Cursor invalid or expired, cannot be retryed |
| `ACCOUNT_NOT_EXIST` | F | An account does not exist, cannot be retryed |
| `CONTRACT_CHECK_FAIL` | F | Contract check failed, not retry |
| `AUTHORIZATION_NOT_EXIST` | F | Authorization does not exist. You cannot try again. |
| `UNKNOWN_EXCEPTION` | U | Unknown error, retry |

## Integration

Follow the [common integration guide](../../../common/README.md) to send the HTTPS request with your chosen language's HTTP client.
