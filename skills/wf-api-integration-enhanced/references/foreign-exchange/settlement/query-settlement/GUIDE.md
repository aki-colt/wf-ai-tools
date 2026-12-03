# Query a Settlement integration guide

See [payloads.schema.json](payloads.schema.json) for the request (root) and response (`#/$defs/response`) fields and descriptions.

## Overview

Get the complete details of a settlement by ID, including amounts, quote details, status, and timestamps. Use it to check the current status or retrieve the full details after creation.

## Official documentation

- [query_a_settlement official documentation](https://docs.worldfirst.com/wfdocs/api-sdk/query_a_settlement)

## Endpoint

`POST /api/open/v1/fx/settlements/query`

## Request headers

| Header | Required | Description |
|--------|----------|-------------|
| `Content-Type` | Yes | `application/json; charset=UTF-8` |
| `Client-Id` | Yes | WF client identifier |
| `Request-Time` | Yes | ISO 8601, e.g. `2026-04-02T04:09:30+08:00` |
| `Signature` | Yes | `algorithm=RSA256, keyVersion=2, signature=<urlEncodedBase64>` |

## Request parameters

### Request example

```json
{
  "id": "STL20260402001"
}
```

## Response parameters

### SettlementQuote Object

| Field | Type | Description |
|-------|------|-------------|
| `quoteId` | string | Quote Unique Identifier |
| `currencyPair` | string | Currency pair, ISO 4217 format (e.g. USD/HKD) |
| `clientRate` | decimal | Client exthange rate, up to 8-bit decimal |
| `effectiveAt` | datetime | Quote Entry into Force Time (in ISO 8601 format) |
| `expiresAt` | datetime | Quote interpretation time (in ISO 8601 format) |

### Response example

```json
{
  "result": {
    "resultCode": "SUCCESS",
    "resultMessage": "success",
    "resultStatus": "S"
  },
  "id": "STL20260402001",
  "sellAmount": {
    "currency": "USD",
    "value": 10000
  },
  "buyAmount": {
    "currency": "HKD",
    "value": 77850
  },
  "quote": {
    "quoteId": "QT202604021208001",
    "currencyPair": "USD/HKD",
    "clientRate": "7.78500000",
    "effectiveAt": "2026-04-02T04:08:56Z",
    "expiresAt": "2026-04-02T04:09:56Z"
  },
  "status": "SUCCESS",
  "createdAt": "2026-04-02T04:08:58Z",
  "settledAt": "2026-04-02T04:08:58Z"
}
```

## Error codes

| resultCode | resultStatus | Description | Troubleshooting |
|------------|--------------|------|-----------------|
| `SUCCESS` | S | Query succeeded | — |
| `UNKNOWN_EXCEPTION` | U | Unknown error | Contact WorldFirst Technical support |
| `PARAM_ILLEGAL` | F | Invalid parameters | Verify whether the settlement ID is provided and in the correct format |
| `USER_NOT_EXIST` | F | User does not exist | Validate API certificates and business accounts |
| `AUTHORIZATION_NOT_EXIST` | F | Delegation does not exist | Ensure API Key has FX clearance |
| `FUND_ORDER_NOT_EXIST` | F | Settlement does not exist | Verify that settlement ID is correct and belongs to the current account |

## Integration

Follow the [common integration guide](../../../common/README.md) to send the HTTPS request with your chosen language's HTTP client.
