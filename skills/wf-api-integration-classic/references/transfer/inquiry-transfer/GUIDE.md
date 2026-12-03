# inquiryTransfer integration guide

See [payloads.schema.json](payloads.schema.json) for the request (root) and response (`#/$defs/response`) fields and descriptions.

## Overview

Query the transfer result.

Polling rules

- Set a timeout so polling can stop when no definitive transfer result is available.
- If no notification arrives within two hours of calling `createTransfer` and `inquiryTransfer` returns `UNKNOWN` in `transferResult.resultCode`, contact WorldFirst technical support.

## Official documentation

- [inquiryTransfer official documentation](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/inquiry_transfer)

## Endpoint

`POST /amsin/api/v1/business/fund/inquiryTransfer`

## Authentication

RSA256 Signature-- see [Signature and enhance the signature](../../common/README.md).

## Request headers

| Header | Required | Description |
|--------|----------|-------------|
| `Client-Id` | Yes | WF client identifier |
| `Signature` | Yes | `algorithm=RSA256, keyVersion=2, signature=<base64>` |
| `Content-Type` | Yes | `application/json; charset=UTF-8` |
| `Request-Time` | Yes | ISO 8601, e.g. `2019-04-04T12:08:56+08:00` |

## Double-layer result code description

The response contains two result codes:

- `result.resultStatus`: API Call result
- `transferResult.resultStatus`: Transfer results

### result.resultStatus Values

| Status | Description |
|--------|------|
| `S` | API Request successful |
| `F` | API Request failed |
| `U` | The result is unknown and needs to be retryed. Policy: up to 7 times, 5/10/20/40/80/160/320 minutes intervals |

### transferResult.resultCode Business Outcome Code

| Code | Status | Description | Proposals for action |
|------|--------|------|----------|
| `SUCCESS` | S | Transfer succeeded | — |
| `PROCESSING` | S | Processing | Call the interface later to query the final result |
| `PROCESS_FAIL` | F | Business operation failed | Contact WorldFirst technical support |
| `UNKNOWN_EXCEPTION` | U | Unknown error | Try again |
| `USER_NOT_EXIST` | F | User does not exist | Try again using the correct user information |
| `USER_ACCOUNT_ABNORMAL` | F | Account status anomaly | Try again using other user information |
| `AMOUNT_EXCEED_LIMIT` | F | Amount exceeds the limit | Retry after confirming the correct amount |
| `RISK_REJECT` | F | Rejected by risk controls | Ask the user to resolve the risk control issue. |
| `ORDER_IS_CLOSED` | F | Order closed | Try one more time. |
| `ORDER_IS_REVERSED` | F | The order was reversed | Retry with a different order |
| `BALANCE_NOT_ENOUGH` | F | Insufficient balance | Retry after confirming sufficient balance |
| `ORDER_NOT_FOUND` | U | Order not found | Try again using the correct order information |

## Error codes

### Non-retryable (resultStatus=F)

| Code | Handling |
|------|----------|
| `PARAM_ILLEGAL` | Check request parameters |
| `PROCESS_FAIL` | Business failure, no retry |
| `INVALID_SIGNATURE` | # Signature invalid # |
| `INVALID_API` | Confirm call is correct API |
| `INVALID_CLIENT` | Client ID does not exist or invalid |
| `METHOD_NOT_SUPPORTED` | Confirm HTTP by POST |

### retry (resultStatus = U) — maximum 7 times, exponential backoff: 5/10/20/40/80/ 160/320 minutes

| Code | Handling |
|------|----------|
| `UNKNOWN_EXCEPTION` | Try again |
| `REQUEST_TRAFFIC_EXCEED_LIMIT` | Try again |

## Integration

Follow the [common integration guide](../../common/README.md) to send the HTTPS request with your chosen language's HTTP client.

## Implementation details

1. **Parameter Validation**: transferRequestId is not empty and 64 characters
2. **Call**: Send HTTPS requests that have been signed in the HTTP client in the selected language
3. **Result processing**: `S`  returns. `F` / `U`  Processed by wrong list of pages
