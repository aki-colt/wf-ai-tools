# Create a Deal integration guide

See [payloads.schema.json](payloads.schema.json) for the request (root) and response (`#/$defs/response`) fields and descriptions.

## Overview

Execute an FX deal with a valid quote from the Quote API. The quote determines the deal type (`SPOT`, `UNFUNDED_SPOT`, or `FORWARD`). Spot deals settle automatically. Unfunded spot and forward deals require explicit settlement using the Settlement API. Forward deals also require margin management.

## Official documentation

- [create_a_deal official documentation](https://docs.worldfirst.com/wfdocs/api-sdk/create_a_deal)

## Endpoint

`POST /api/open/v1/fx/deals/create`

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
  "requestId": "REQ20260402001",
  "quoteId": "QT202604021208001"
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
  "status": "PROCESSING",
  "createdAt": "2026-04-02T04:09:35Z"
}
```

## Error codes

| resultCode | resultStatus | Description | Troubleshooting |
|------------|--------------|------|-----------------|
| `SUCCESS` | S | Create successful | — |
| `UNKNOWN_EXCEPTION` | U | Unknown error | Carry `requestId` Contact technical support |
| `PROCESS_FAIL` | F | Process Failed | Retry request, if the problem continues, confirm whether the quite is still valid |
| `PARAM_ILLEGAL` | F | Invalid parameters | Check `requestId` and `quoteId` for validity and correct formatting |
| `USER_NOT_EXIST` | F | User does not exist | Validate API certificates and business accounts |
| `AUTHORIZATION_NOT_EXIST` | F | Delegation does not exist | Ensure that API Key has FX transactional privileges |
| `FX_QUOTE_EXPIRED` | F | Quote Expired | Retry after fetching new Quote API |
| `FX_FORWARD_LEI_CHECK_FAILED` | F | Check failed for forward LEI | Ensured that it was registered (LEI) |
| `FX_DEAL_INITIAL_MARGIN_FREEZE_FAILED` | F | The initial bond freeze failed. | Check that the account has sufficient funds for the margin hold, then retry. |

## Integration

Follow the [common integration guide](../../../common/README.md) to send the HTTPS request with your chosen language's HTTP client.
