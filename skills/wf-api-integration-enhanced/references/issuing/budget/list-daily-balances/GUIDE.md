# List Daily Balances integration guide

See [payloads.schema.json](payloads.schema.json) for the request (root) and response (`#/$defs/response`) fields and descriptions.

## Overview

Get **end-of-day balances** and **daily inflow and outflow totals** for budget accounts over a date range, using cursor pagination. Filter by one budget and currency. The range between `startDate` and `endDate` must be at most 31 days. A longer range returns `PARAM_ILLEGAL`.

> The response list is `dailyBalances`. The presence of `nextCursor` determines whether another page exists.

## Official documentation

- [list_daily_balances official documentation](https://docs.worldfirst.com/wfdocs/api-sdk/list_daily_balances)

## Endpoint

`POST /api/open/v1/issuing/budgets/listDailyBalance`

## Request headers

| Header | Required | Description |
|--------|----------|-------------|
| `Content-Type` | Yes | `application/json; charset=UTF-8` |
| `Client-Id` | Yes | WF client identifier |
| `Request-Time` | Yes | ISO 8601, e.g. `2026-08-08T08:00:00+08:00` |
| `Signature` | Yes | `algorithm=RSA256, keyVersion=2, signature=<urlEncodedBase64>` |

## Request parameters

### Request example

```json
{
  "startDate": "2026-06-01",
  "endDate": "2026-06-07",
  "budgetId": "BUDGET_20260401100101****",
  "currencies": ["USD", "EUR"],
  "cursor": "1",
  "limit": 20
}
```

## Response parameters

| Field | Type | Description |
|-------|------|-------------|
| `nextCursor` | string | Next Cursor. Not returned to last page |
| `prevCursor` | string | Previous Cursor. Not returned to current as first page |

### DailyBalanceRecord Object

| Field | Type | Description |
|-------|------|-------------|
| `budgetId` | string | Budget account unique identifier, max. 64 characters |
| `date` | string | Balance date, format `yyyy-MM-dd` |
| `endOfDayBalance` | Amount | Total end-of-day balance |
| `dailyFundInAmount` | Amount | Total inflow at date |
| `dailyFundOutAmount` | Amount | Total fund outflows at the date |

### Response example

```json
{
  "result": {
    "resultCode": "SUCCESS",
    "resultMessage": "success",
    "resultStatus": "S"
  },
  "dailyBalances": [
    {
      "budgetId": "BUDGET_20260401100101****",
      "date": "2026-06-01",
      "endOfDayBalance": { "currency": "USD", "value": 88000000 },
      "dailyFundInAmount": { "currency": "USD", "value": 0 },
      "dailyFundOutAmount": { "currency": "USD", "value": 0 }
    }
  ],
  "nextCursor": "eyJxxxx",
  "prevCursor": "edSxxx"
}
```

## Error codes

| resultCode | resultStatus | Description | Troubleshooting |
|------------|--------------|------|-----------------|
| `SUCCESS` | S | Query succeeded | - |
| `PARAM_ILLEGAL` | F | Invalid parameters | Reconciliation of date format and inter-zone span (31 days), currency code (three letters, item 10) |
| `USER_NO_PERMISSION` | F | User permissions | Retry with users with access to target budget accounts |
| `SYSTEM_ERROR` | F | System error | The contract marks this result `resultStatus=F` and recommends trying again later. Keep query criteria unchanged on a retry. This endpoint is read-only and has no idempotency risk. |

> This interface error list does not contain `UNKNOWN_EXCEPTION` / `PROCESS_FAIL`, unlike other Budgets interfaces. The server may still return the generic error code, press the `resultStatus` branch for robust processing.

## Integration

Follow the [common integration guide](../../../common/README.md) to send the HTTPS request with your chosen language's HTTP client.
