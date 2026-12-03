# Query Balance integration guide

See [payloads.schema.json](payloads.schema.json) for the request (root) and response (`#/$defs/response`) fields and descriptions.

## Overview

Query current merchant balances by currency. Filter by currency and balance type, including `NORMAL_BALANCE`, `SAME_NAME_TOP_UP_BALANCE`, and `BUDGET_BALANCE`.

## Official documentation

- [query_balance official documentation](https://docs.worldfirst.com/wfdocs/api-sdk/query_balance)

## Endpoint

`POST /api/open/v1/balances/query`

## Request headers

| Header | Required | Description |
|--------|----------|-------------|
| `Content-Type` | Yes | `application/json; charset=UTF-8` |
| `Client-Id` | Yes | WF client identifier |
| `Request-Time` | Yes | ISO 8601, e.g. `2024-01-01T12:08:56+08:00` |
| `Signature` | Yes | `algorithm=RSA256, keyVersion=2, signature=<urlEncodedBase64>` |

## Request parameters

### Description of balance type

| Value | Description |
|----|------|
| `NORMAL_BALANCE` | Normal Balance (Default) |
| `SAME_NAME_TOP_UP_BALANCE` | Fill balance of the same name |
| `BUDGET_BALANCE` | Budget balance (to be supplemented budgetAccountId) |

### Request example

```json
{
  "currencies": ["USD", "CNY"],
  "balanceTypes": ["NORMAL_BALANCE", "BUDGET_BALANCE"],
  "budgetAccountId": "budget_account_001"
}
```

## Response parameters

### BalanceItem Object

| Field | Type | Description |
|-------|------|-------------|
| `currency` | string | ISO 4217 currency code |
| `balanceType` | string | Balance type (`NORMAL_BALANCE` / `SAME_NAME_TOP_UP_BALANCE` / `BUDGET_BALANCE`) |
| `availableAmount` | Amount | Available balance |
| `frozenAmount` | Amount | Freezing of balance |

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
  "balances": [
    {
      "currency": "USD",
      "balanceType": "NORMAL_BALANCE",
      "availableAmount": {
        "currency": "USD",
        "value": 1000000
      },
      "frozenAmount": {
        "currency": "USD",
        "value": 50000
      }
    },
    {
      "currency": "CNY",
      "balanceType": "NORMAL_BALANCE",
      "availableAmount": {
        "currency": "CNY",
        "value": 5000000
      },
      "frozenAmount": {
        "currency": "CNY",
        "value": 0
      }
    }
  ]
}
```

## Error codes

| resultCode | resultStatus | Description |
|------------|--------------|------|
| `SUCCESS` | S | Call successfully |
| `PARAM_ILLEGAL` | F | Parameter is illegal, cannot be retryed |
| `ACCOUNT_NOT_EXIST` | F | An account does not exist, cannot be retryed |
| `CONTRACT_CHECK_FAIL` | F | Contract check failed, not retry |
| `AUTHORIZATION_NOT_EXIST` | F | Authorization does not exist. You cannot try again. |
| `USER_NOT_EXIST` | F | The user does not exist, cannot be retryed |
| `UNKNOWN_EXCEPTION` | U | Unknown error, retry |

## Integration

Follow the [common integration guide](../../../common/README.md) to send the HTTPS request with your chosen language's HTTP client.
