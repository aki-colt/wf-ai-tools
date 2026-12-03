# Query Rates integration guide

See [payloads.schema.json](payloads.schema.json) for the request (root) and response (`#/$defs/response`) fields and descriptions.

## Overview

Query live rates for one or more currency pairs, with up to 50 query conditions. Specify a sell or buy amount to get the corresponding rate. You can also specify a settlement date to query the rate for that value date.

## Official documentation

- [query_rates official documentation](https://docs.worldfirst.com/wfdocs/api-sdk/query_rates)

## Endpoint

`POST /api/open/v1/fx/rates/query`

## Request headers

| Header | Required | Description |
|--------|----------|-------------|
| `Content-Type` | Yes | `application/json; charset=UTF-8` |
| `Client-Id` | Yes | WF client identifier |
| `Request-Time` | Yes | ISO 8601, e.g. `2026-04-02T12:08:56+08:00` |
| `Signature` | Yes | `algorithm=RSA256, keyVersion=2, signature=<urlEncodedBase64>` |

## Request parameters

### RateCondition Object

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `sellAmount` | Amount | No | Sell the amount, and buyAmount provide at least one, and only one side contains value |
| `buyAmount` | Amount | No | Buy the amount, and sellAmount provide at least one, and only one side contains value |

### Amount Object

| Field | Type | Description |
|-------|------|-------------|
| `currency` | string | Currency code (three letters code ISO-4217) |
| `value` | integer | Amount value, MINOR CURRENcy unit (e.g. USD 100.00  value = 10000) |

### Request example

```json
{
  "rateConditions": [
    {
      "sellAmount": { "currency": "USD", "value": 10000 },
      "buyAmount": { "currency": "HKD" }
    }
  ]
}
```

## Response parameters

### RateDetail Object

| Field | Type | Description |
|-------|------|-------------|
| `sellAmount` | Amount | Sell amount |
| `buyAmount` | Amount | Buy amount |
| `clientRate` | decimal | Client exthange rate, 8-bit decimal |
| `createdAt` | datetime | Exchange rate creation time (in ISO 8601 format) |

### Response example

```json
{
  "result": {
    "resultCode": "SUCCESS",
    "resultMessage": "success",
    "resultStatus": "S"
  },
  "rateDetails": [
    {
      "sellAmount": { "currency": "USD", "value": 10000 },
      "buyAmount": { "currency": "HKD", "value": 77850 },
      "clientRate": 7.78500000,
      "createdAt": "2026-04-02T12:08:56Z"
    }
  ]
}
```

## Error codes

| resultCode | resultStatus | Description |
|------------|--------------|------|
| `SUCCESS` | S | Query succeeded |
| `UNKNOWN_EXCEPTION` | U | Unknown error, contact technical support |
| `PARAM_ILLEGAL` | F | Parameter is illegal, checking required filed and formatting |
| `USER_NOT_EXIST` | F | The user does not exist or has not completed KYC verification. |
| `AUTHORIZATION_NOT_EXIST` | F | Authorization does not exist |
| `CURRENCY_NOT_SUPPORTED` | F | Not specified |
| `FX_SETTLEMENT_DATE_NOT_SUPPORTED` | F | This currency is not supported by this settlement date |
| `FX_CURRENCY_PAIR_RISK_BREAK` | F | Currency vs. trigger wind control |

## Integration

Follow the [common integration guide](../../../common/README.md) to send the HTTPS request with your chosen language's HTTP client.
