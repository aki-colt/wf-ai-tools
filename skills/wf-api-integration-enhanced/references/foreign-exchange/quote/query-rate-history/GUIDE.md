# Query Rate History integration guide

See [payloads.schema.json](payloads.schema.json) for the request (root) and response (`#/$defs/response`) fields and descriptions.

## Overview

Get hourly historical rates for a currency pair in the requested time range. If the range includes the present time, the latest rate snapshot is also returned.

## Official documentation

- [query_rate_history official documentation](https://docs.worldfirst.com/wfdocs/api-sdk/query_rate_history)

## Endpoint

`POST /api/open/v1/fx/rates/queryHistory`

## Request headers

| Header | Required | Description |
|--------|----------|-------------|
| `Content-Type` | Yes | `application/json; charset=UTF-8` |
| `Client-Id` | Yes | WF client identifier |
| `Request-Time` | Yes | ISO 8601, e.g. `2026-04-02T10:00:00+08:00` |
| `Signature` | Yes | `algorithm=RSA256, keyVersion=2, signature=<urlEncodedBase64>` |

## Request parameters

### Request example

```json
{
  "sellCurrency": "USD",
  "buyCurrency": "HKD",
  "startTime": "2026-04-01T00:00:00Z",
  "endTime": "2026-04-02T00:00:00Z"
}
```

## Response parameters

### RateHistoryDetail Object

| Field | Type | Description |
|-------|------|-------------|
| `clientRate` | decimal | Client exthange rate, 8-bit decimal |
| `marketRate` | decimal | Market reference exthange rate, 8-digit decimal, only return when exchange rate service provision market is available |
| `time` | datetime | Exchange rate snapshot time stamp (in ISO 8601 format) |

### Response example

```json
{
  "result": {
    "resultCode": "SUCCESS",
    "resultMessage": "success",
    "resultStatus": "S"
  },
  "sellCurrency": "USD",
  "buyCurrency": "HKD",
  "currentRate": {
    "clientRate": 7.78500000,
    "marketRate": 7.78000000,
    "time": "2026-04-02T10:00:00Z"
  },
  "historicalRates": [
    {
      "clientRate": 7.78300000,
      "marketRate": 7.77800000,
      "time": "2026-04-01T00:00:00Z"
    },
    {
      "clientRate": 7.78450000,
      "marketRate": 7.77950000,
      "time": "2026-04-01T01:00:00Z"
    }
  ]
}
```

## Error codes

| resultCode | resultStatus | Description |
|------------|--------------|------|
| `SUCCESS` | S | Query succeeded |
| `UNKNOWN_EXCEPTION` | U | Unknown error, contact technical support |
| `PARAM_ILLEGAL` | F | Parameter is illegal, check required field and time frame |
| `USER_NOT_EXIST` | F | The user does not exist or has not completed KYC verification. |
| `AUTHORIZATION_NOT_EXIST` | F | Authorization does not exist |
| `CURRENCY_NOT_SUPPORTED` | F | Not specified |

## Integration

Follow the [common integration guide](../../../common/README.md) to send the HTTPS request with your chosen language's HTTP client.
