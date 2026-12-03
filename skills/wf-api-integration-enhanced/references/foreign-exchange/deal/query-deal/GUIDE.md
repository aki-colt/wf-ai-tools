# Query a Deal integration guide

See [payloads.schema.json](payloads.schema.json) for the request (root) and response (`#/$defs/response`) fields and descriptions.

## Overview

Get the complete details of a deal by ID. Some fields depend on the deal type and status. Use them to track the deal, check settlement, or retrieve forward-deal margin details.

## Official documentation

- [query_a_deal official documentation](https://docs.worldfirst.com/wfdocs/api-sdk/query_a_deal)

## Endpoint

`POST /api/open/v1/fx/deals/query`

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
  "id": "DEAL20260402001"
}
```

## Response parameters

### DealQuote Object

| Field | Type | Description |
|-------|------|-------------|
| `quoteId` | string | Quote Unique Identifier |
| `currencyPair` | string | Currency pair, in BASE/QUOTE (e.g. GBP/EUR) |
| `clientRate` | decimal | Client exthange rate, 8-bit decimal |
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
  "id": "DEAL20260402001",
  "dealType": "UNFUNDED_SPOT",
  "quote": {
    "quoteId": "QT202604021208001",
    "currencyPair": "GBP/EUR",
    "clientRate": "1.16200000",
    "effectiveAt": "2026-04-02T04:09:30Z",
    "expiresAt": "2026-04-02T04:10:30Z"
  },
  "sellAmount": {
    "currency": "GBP",
    "value": 5000
  },
  "buyAmount": {
    "currency": "EUR",
    "value": 5810
  },
  "settlementPeriod": {
    "endDate": "2026-04-04"
  },
  "status": "SUCCESS",
  "createdAt": "2026-04-02T04:09:35Z",
  "settledAt": "2026-04-02T06:09:35Z"
}
```

## Error codes

| resultCode | resultStatus | Description | Troubleshooting |
|------------|--------------|------|-----------------|
| `SUCCESS` | S | Query succeeded | — |
| `UNKNOWN_EXCEPTION` | U | Unknown error | Carrying transactions ID Contact technical support |
| `PARAM_ILLEGAL` | F | Invalid parameters | Check `id` fields for validity and correct formatting |
| `USER_NOT_EXIST` | F | User does not exist | Validate API certificates and business accounts |
| `AUTHORIZATION_NOT_EXIST` | F | Delegation does not exist | Ensure that API Key has FX transactional privileges |
| `FUND_ORDER_NOT_EXIST` | F | The transaction does not exist. | Verify that transaction ID is correct and belongs to the current account |

## Integration

Follow the [common integration guide](../../../common/README.md) to send the HTTPS request with your chosen language's HTTP client.
