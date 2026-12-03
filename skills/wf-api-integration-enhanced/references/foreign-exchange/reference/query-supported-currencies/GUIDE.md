# Query Supported Currencies integration guide

See [payloads.schema.json](payloads.schema.json) for the request (root) and response (`#/$defs/response`) fields and descriptions.

## Overview

List the currency pairs supported for FX deals. Filter by deal type to verify a currency pair before creating a quote.

## Official documentation

- [query_supported_currencies official documentation](https://docs.worldfirst.com/wfdocs/api-sdk/query_supported_currencies)

## Endpoint

`POST /api/open/v1/fx/references/queryCurrencies`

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
  "dealType": "FORWARD"
}
```

## Response parameters

### CurrencyPair Object

| Field | Type | Description |
|-------|------|-------------|
| `sellCurrency` | string | Sell currency, ISO 4217, three letters code |
| `buyCurrency` | string | Buy currency, ISO 4217, three letters code |

### Response example

```json
{
  "result": {
    "resultCode": "SUCCESS",
    "resultMessage": "success",
    "resultStatus": "S"
  },
  "currencyPairs": [
    { "sellCurrency": "USD", "buyCurrency": "HKD" },
    { "sellCurrency": "USD", "buyCurrency": "JPY" },
    { "sellCurrency": "GBP", "buyCurrency": "EUR" }
  ]
}
```

## Error codes

| resultCode | resultStatus | Description | Troubleshooting |
|------------|--------------|------|-----------------|
| `SUCCESS` | S | Query succeeded | — |
| `PARAM_ILLEGAL` | F | Invalid parameters | Check whether `dealType` is one of SPOT/UNFUNDED_SPOT/FORWARD |
| `USER_NOT_EXIST` | F | User does not exist | Validate API certificates and business accounts |
| `AUTHORIZATION_NOT_EXIST` | F | Delegation does not exist | Ensure that API Key has FX reference data access |
| `UNKNOWN_EXCEPTION` | U | Unknown error, retry | Try again later, if the problem continues to contact technical support |

## Integration

Follow the [common integration guide](../../../common/README.md) to send the HTTPS request with your chosen language's HTTP client.
