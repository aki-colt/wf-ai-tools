# Deposit to a Budget integration guide

See [payloads.schema.json](payloads.schema.json) for the request (root) and response (`#/$defs/response`) fields and descriptions.

## Overview

Move funds from the source balance to a budget account. The budget must be `ACTIVE`. Otherwise the API returns `BUDGET_ACCOUNT_STATUS_INACTIVE`. Insufficient source funds return `BALANCE_NOT_ENOUGH`.

> **Financial write.** `requestId` is required and unique within `partnerId`. Reuse it on retries to avoid duplicate debits. If the result is unknown (`U`), retry later with the original `requestId` and identical business parameters up to three times after the initial request. If still unknown, keep the result marked unknown and contact WorldFirst technical support.

## Official documentation

- [deposit_to_a_budget official documentation](https://docs.worldfirst.com/wfdocs/api-sdk/deposit_to_a_budget)
- Embrace value (`BalanceType`, `BudgetStatus`) see this module [README](../README.md)

## Endpoint

`POST /api/open/v1/issuing/budgets/deposit`

## Request headers

| Header | Required | Description |
|--------|----------|-------------|
| `Content-Type` | Yes | `application/json; charset=UTF-8` |
| `Client-Id` | Yes | WF client identifier |
| `Request-Time` | Yes | ISO 8601, e.g. `2026-08-08T08:00:00+08:00` |
| `Signature` | Yes | `algorithm=RSA256, keyVersion=2, signature=<urlEncodedBase64>` |

## Request parameters

### Amount Object

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `currency` | string | Yes | ISO 4217 Three-letter currency code. Offshore yuan use `CNH` |
| `value` | long | Yes | Integer amount in **minor currency units**, greater than 0 (e.g. 10.02 USD `1002`) |

### Request example

```json
{
  "requestId": "req_deposit_20260808****",
  "id": "BUDGET_20260401100101****",
  "balanceType": "NORMAL_BALANCE",
  "amount": {
    "currency": "USD",
    "value": 1002
  }
}
```

## Response parameters

### Response example

```json
{
  "result": {
    "resultCode": "SUCCESS",
    "resultMessage": "Success.",
    "resultStatus": "S"
  },
  "id": "BUDGET_20260401100101****",
  "balanceType": "NORMAL_BALANCE",
  "amount": {
    "currency": "USD",
    "value": 1002
  },
  "status": "SUCCESS"
}
```

## Error codes

| resultCode | resultStatus | Description | Troubleshooting |
|------------|--------------|------|-----------------|
| `SUCCESS` | S | Successful processing of payments | Reconciled `status` with budget account balances |
| `BUDGET_NOT_FOUND` | F | Budget account does not exist | Check whether the `id` is correct |
| `BUDGET_ACCOUNT_STATUS_INACTIVE` | F | Budget account ACTIVE status | Only `ACTIVE` Budget accounts are available, using `query_a_budget` confirmation status |
| `BALANCE_NOT_ENOUGH` | F | Insufficient balance | Retry once sufficient funds have been identified for the source balance account |
| `USER_NOT_EXIST` | F | User does not exist | Try again using the correct user information |
| `AUTHORIZATION_NOT_EXIST` | F | Authorization does not exist | Confirm `account-id` / `access-token` validity of authorization relationship before retry |
| `CONTRACT_CHECK_FAIL` | F | Agreement validation failed | Contact WorldFirst to support contract confirmation status retry |
| `REPEAT_REQ_INCONSISTENT` | F | The same `requestId` parameter is inconsistent | Keep parameters identical, or change to new `requestId` |
| `PARAM_ILLEGAL` | F | Invalid parameters | Check `balanceType` Values with `amount.value` (>0, mini crisis units) |
| `PROCESS_FAIL` | F | Generic business failure | **Don't try again.**, Contact WorldFirst support |
| `UNKNOWN_EXCEPTION` | U | Unknown error | Retry later with the original `requestId` and identical parameters, up to 3 retries. If the outcome is still unknown, contact WorldFirst technical support with `requestId` and the timestamp. Keep the original idempotency key. |

## Integration

Follow the [common integration guide](../../../common/README.md) to send the HTTPS request with your chosen language's HTTP client.
