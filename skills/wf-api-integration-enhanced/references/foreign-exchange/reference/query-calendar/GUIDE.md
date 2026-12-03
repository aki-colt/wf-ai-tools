# Query Trading Calendar integration guide

See [payloads.schema.json](payloads.schema.json) for the request (root) and response (`#/$defs/response`) fields and descriptions.

## Overview

Get the calendar for a currency pair and deal type over a date range. The requested calendar type determines whether the response lists valid trade or settlement dates.

## Official documentation

- [query_trading_calendar official documentation](https://docs.worldfirst.com/wfdocs/api-sdk/query_trading_calendar)

## Endpoint

`POST /api/open/v1/fx/references/queryCalendar`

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
  "dealType": "FORWARD",
  "startDate": "2026-04-02",
  "endDate": "2026-04-30",
  "buyCurrency": "USD",
  "sellCurrency": "HKD"
}
```

## Response parameters

### Response example

```json
{
  "result": {
    "resultCode": "SUCCESS",
    "resultMessage": "success",
    "resultStatus": "S"
  },
  "availableDates": [
    "2026-04-03", "2026-04-06", "2026-04-07", "2026-04-08", "2026-04-09",
    "2026-04-10", "2026-04-13", "2026-04-14", "2026-04-15", "2026-04-16"
  ]
}
```

## Error codes

| resultCode | resultStatus | Description | Troubleshooting |
|------------|--------------|------|-----------------|
| `SUCCESS` | S | Query succeeded | — |
| `PARAM_ILLEGAL` | F | Invalid parameters | Verify that all required parameters are provided and properly formatted, `startDate` / `endDate` is YYYY-MM-DD and the currency code is valid ISO 4217 |
| `USER_NOT_EXIST` | F | User does not exist | Validation vendor account completed KYC |
| `AUTHORIZATION_NOT_EXIST` | F | Delegation does not exist | Check`Client-Id` Head and authorized relationship |
| `FX_DEAL_DATE_RANGE_NOT_SUPPORTED` | F | Date Range Not supported | Adjust date range to the transaction window allowed for this transaction type |
| `UNKNOWN_EXCEPTION` | U | Unknown error | Contact WorldFirst Technical support |

## Integration

Follow the [common integration guide](../../../common/README.md) to send the HTTPS request with your chosen language's HTTP client.
