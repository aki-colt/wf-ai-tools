# Query a Budget integration guide

See [payloads.schema.json](payloads.schema.json) for the request (root) and response (`#/$defs/response`) fields and descriptions.

## Overview

Query a budget account by ID for its details and **multi-currency balances**. `balanceAmounts` contains at most one entry per currency. When `status` is `FAILED`, the balance list is empty. Use this endpoint to check available funds before or after a deposit or withdrawal.

## Official documentation

- [query_a_budget official documentation](https://docs.worldfirst.com/wfdocs/api-sdk/query_a_budget)
- Embrace value (`BudgetStatus`) see this module [README](../README.md)

## Endpoint

`POST /api/open/v1/issuing/budgets/query`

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
  "id": "BUDGET_20260401100101****"
}
```

## Response parameters

### Amount Object

| Field | Type | Description |
|-------|------|-------------|
| `currency` | string | ISO 4217 Three-letter currency code. Offshore yuan use `CNH` |
| `value` | long | Integer amount in **minor currency units** (e.g. 100.50 USD `10050`. 200 JPY `200`) |

### Response example

```json
{
  "result": {
    "resultCode": "SUCCESS",
    "resultMessage": "success",
    "resultStatus": "S"
  },
  "id": "BUDGET_20260808100101****",
  "name": "Marketing Cards Q3",
  "status": "ACTIVE",
  "createdAt": "2026-08-08T10:56:52Z",
  "balanceAmounts": [
    { "currency": "USD", "value": 100 }
  ]
}
```

## Error codes

| resultCode | resultStatus | Description | Troubleshooting |
|------------|--------------|------|-----------------|
| `SUCCESS` | S | Query succeeded | - |
| `BUDGET_NOT_FOUND` | F | Budget account does not exist | Check`id` for correctness, get valid ID with `list_budgets` |
| `USER_NOT_EXIST` | F | User does not exist | Try again using the correct user information |
| `AUTHORIZATION_NOT_EXIST` | F | Authorization does not exist | Confirm `account-id` / `access-token` validity of authorization relationship before retry |
| `CONTRACT_CHECK_FAIL` | F | Agreement validation failed | Contact WorldFirst to support contract confirmation status retry |
| `PARAM_ILLEGAL` | F | Invalid parameters | Check whether `id` meets this norm |
| `PROCESS_FAIL` | F | Generic business failure | **Don't try again.**, Contact WorldFirst support |
| `UNKNOWN_EXCEPTION` | U | Unknown error | Try again later. If the problem continues to be connected WorldFirst supports |

## Integration

Follow the [common integration guide](../../../common/README.md) to send the HTTPS request with your chosen language's HTTP client.
