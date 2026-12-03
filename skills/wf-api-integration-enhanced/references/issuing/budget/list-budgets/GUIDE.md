# List Budgets integration guide

See [payloads.schema.json](payloads.schema.json) for the request (root) and response (`#/$defs/response`) fields and descriptions.

## Overview

List all budget accounts for the current account, including status and creation time. The endpoint takes **no request parameters and uses no pagination**. It returns up to three records or an empty list. For balances, use `query_a_budget` because `items` does not include balance fields.

## Official documentation

- [list_budgets official documentation](https://docs.worldfirst.com/wfdocs/api-sdk/list_budgets)
- Embrace value (`BudgetStatus`) see this module [README](../README.md)

## Endpoint

`POST /api/open/v1/issuing/budgets/list`

## Request headers

| Header | Required | Description |
|--------|----------|-------------|
| `Content-Type` | Yes | `application/json; charset=UTF-8` |
| `Client-Id` | Yes | WF client identifier |
| `Request-Time` | Yes | ISO 8601, e.g. `2026-08-08T08:00:00+08:00` |
| `Signature` | Yes | `algorithm=RSA256, keyVersion=2, signature=<urlEncodedBase64>` |

## Request parameters

None. Request for `{}` .

### Request example

```json
{}
```

## Response parameters

### BudgetRecord Object

| Field | Type | Description |
|-------|------|-------------|
| `id` | string | Budget account unique identifier, max. 64 characters |
| `name` | string | Name of budget account |
| `status` | string | Budget account current status: `ACTIVE` (activated available, not final status), `FAILED` (create failed, final status) |
| `createdAt` | datetime | Budget account creation time, ISO 8601 extension format |

### Response example

```json
{
  "result": {
    "resultCode": "SUCCESS",
    "resultMessage": "success",
    "resultStatus": "S"
  },
  "items": [
    {
      "id": "BUDGET_20260401100101****",
      "name": "budget_name_test",
      "status": "ACTIVE",
      "createdAt": "2026-07-21T12:46:26Z"
    }
  ]
}
```

## Error codes

| resultCode | resultStatus | Description | Troubleshooting |
|------------|--------------|------|-----------------|
| `SUCCESS` | S | Query succeeded | - |
| `USER_NOT_EXIST` | F | User does not exist | Try again using the correct user information |
| `AUTHORIZATION_NOT_EXIST` | F | Authorization does not exist | Confirm `account-id` / `access-token` validity of authorization relationship before retry |
| `CONTRACT_CHECK_FAIL` | F | Agreement validation failed | Contact WorldFirst to support contract confirmation status retry |
| `PROCESS_FAIL` | F | Generic business failure | **Don't try again.**, Contact WorldFirst support |
| `UNKNOWN_EXCEPTION` | U | Unknown error | Try again later. If the problem continues to be connected WorldFirst supports |

## Integration

Follow the [common integration guide](../../../common/README.md) to send the HTTPS request with your chosen language's HTTP client.
