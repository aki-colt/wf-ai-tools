# Create a Budget integration guide

See [payloads.schema.json](payloads.schema.json) for the request (root) and response (`#/$defs/response`) fields and descriptions.

## Overview

Create a budget account to allocate and hold funds for card spending. A merchant account can hold **at most three budgets**. Exceeding the limit returns `BUDGET_ACCOUNT_NUMBER_OVER_LIMIT`. Created budgets **cannot be closed**. The initial `status` is `ACTIVE`. Use the returned `id` to query, fund, or withdraw from the budget.

## Official documentation

- [create_a_budget official documentation](https://docs.worldfirst.com/wfdocs/api-sdk/create_a_budget)
- Embrace value (`BudgetStatus`, `BalanceType`) see this module [README](../README.md)

## Endpoint

`POST /api/open/v1/issuing/budgets/create`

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
  "requestId": "req_budget_20260808****",
  "name": "Marketing Cards Q3"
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
  "id": "BUDGET_20260401100101****",
  "name": "Marketing Cards Q3",
  "status": "ACTIVE",
  "createdAt": "2026-08-08T12:46:26Z"
}
```

## Error codes

| resultCode | resultStatus | Description | Troubleshooting |
|------------|--------------|------|-----------------|
| `SUCCESS` | S | Create successful | Budget account created and available |
| `BUDGET_ACCOUNT_NUMBER_OVER_LIMIT` | F | Budget accounts were overstretched | Up to 3 budget accounts for individual accounts, reassigned to `list_budgets` to reconcile and reuse existing accounts |
| `USER_NOT_EXIST` | F | User does not exist | Try again using the correct user information |
| `AUTHORIZATION_NOT_EXIST` | F | Authorization does not exist | Confirm `account-id` / `access-token` validity of authorization relationship before retry |
| `CONTRACT_CHECK_FAIL` | F | Agreement validation failed | Contact WorldFirst to support contract confirmation status retry |
| `REPEAT_REQ_INCONSISTENT` | F | The same `requestId` parameter is inconsistent | This `requestId` has been occupied by requests from different parameters, maintaining complete alignment of parameters or changing to a new `requestId` |
| `PARAM_ILLEGAL` | F | Invalid parameters | Check `name` length (#50) if the paragraph is in conformity with this norm |
| `PROCESS_FAIL` | F | Generic business failure | **Don't try again.**, Contact WorldFirst support |
| `UNKNOWN_EXCEPTION` | U | Unknown error | Use the same `requestId` to try again later. If the problem continues to be connected WorldFirst supports |

## Integration

Follow the [common integration guide](../../../common/README.md) to send the HTTPS request with your chosen language's HTTP client.
