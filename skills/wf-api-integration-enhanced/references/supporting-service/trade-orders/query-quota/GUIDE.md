# Query Available Settlement Quota integration guide

See [payloads.schema.json](payloads.schema.json) for the request (root) and response (`#/$defs/response`) fields and descriptions.

## Overview

Query the remaining CNY settlement quota for the specified currency and accumulation method. The response breaks down available amounts by accumulation identifier and currency. Use it to check whether there is sufficient quota before a payout.

## Official documentation

- [query_available_settlement_quota official documentation](https://docs.worldfirst.com/wfdocs/api-sdk/query_available_settlement_quota)

## Endpoint

`POST /api/open/v1/tradeOrders/queryQuota`

## Request headers

| Header | Required | Description |
|--------|----------|-------------|
| `Content-Type` | Yes | `application/json; charset=UTF-8` |
| `Client-Id` | Yes | WF client identifier |
| `Request-Time` | Yes | ISO 8601, e.g. `2026-05-08T14:30:00+08:00` |
| `Signature` | Yes | `algorithm=RSA256, keyVersion=2, signature=<urlEncodedBase64>` |

## Request parameters

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `currency` | string | Yes | Query currency, ISO 4217 letters code (e.g. `USD`, `EUR`) |
| `tradeCategory` | string | Conditional | Category filter: `GOODS` or `SERVICE`, only when checking beneficiary level |

### Request example

```json
{
  "currency": "USD",
  "quotaAccumulationMethod": "BENEFICIARY_ID",
  "quotaAccumulationId": "RA_****",
  "tradeCategory": "GOODS"
}
```

## Response parameters

### AvailableQuotaEntry Object

| Field | Type | Description |
|-------|------|-------------|
| `quotaAccumulationId` | string | Cumulative identification of the line entry |
| `availableQuota` | Amount | Total amount available in requested currency |
| `availableQuotaByCurrency` | array | Breakdown of available amounts broken down by currency |

### QuotaByCurrency Object

| Field | Type | Description |
|-------|------|-------------|
| `value` | integer | Amount of amount, MINOR CURRENcy unit (if USD score) |
| `currency` | string | Currency code, ISO 4217, 3-letter code |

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
  "createdAt": "2026-05-08T14:30:00+08:00",
  "availableQuotas": [
    {
      "quotaAccumulationId": "RA_****",
      "availableQuota": { "value": 100000, "currency": "USD" },
      "availableQuotaByCurrency": [
        { "value": 100000, "currency": "USD" }
      ]
    }
  ]
}
```

## Error codes

| resultCode | resultStatus | Description |
|------------|--------------|------|
| `SUCCESS` | S | Query succeeded |
| `PARAM_ILLEGAL` | F | Arguments are illegal (e.g. bug in curency format, quotaAccumulationId is empty), cannot be retryed |
| `ACCOUNT_NOT_EXIST` | F | An account does not exist, cannot be retryed |
| `CONTRACT_CHECK_FAIL` | F | Contract check failed, not retry |
| `PROCESS_FAIL` | F | Business processing failed, cannot be retested |
| `INVOKE_ICIF_FAIL` | F | Internal service call failed, retryable |
| `UNKNOWN_EXCEPTION` | U | Unknown error, retry |

## Integration

Follow the [common integration guide](../../../common/README.md) to send the HTTPS request with your chosen language's HTTP client.
