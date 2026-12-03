# createTransfer integration guide

See [payloads.schema.json](payloads.schema.json) for the request (root) and response (`#/$defs/response`) fields and descriptions.

## Overview

Transfer funds between WorldFirst accounts. The funds are credited to another WorldFirst account.

Transfers are asynchronous. This endpoint returns the API call result. WorldFirst sends the transfer result through `notifyTransfer`, and the integrator can also query it with `inquiryTransfer`.

## Official documentation

- [createTransfer official documentation](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/create_transfer)

## Endpoint

`POST /amsin/api/v1/business/fund/createTransfer`

## Authentication

RSA256 Signature-- see [Signature and enhance the signature](../../common/README.md).

## Request headers

| Header | Required | Description |
|--------|----------|-------------|
| `Client-Id` | Yes | WF client identifier |
| `Signature` | Yes | `algorithm=RSA256, keyVersion=2, signature=<base64>` |
| `Content-Type` | Yes | `application/json; charset=UTF-8` |
| `Request-Time` | Yes | ISO 8601, e.g. `2019-04-04T12:08:56+08:00` |

## Request parameters

### TransferFromDetail Object

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `transferFromAmount` | Amount | **Yes** | The amount to be paid, must be specified `currency` |

### TransferToDetail Object

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `transferToAmount` | Amount | **Yes** | Payee amount, must be specified `currency` |

### Amount Object

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `currency` | String | **Yes** | ISO-4217 Currency code, e.g. `USD` |
| `value` | **Long** | Conditional | Integer number of minutes crisis units. 2-digit decimal currency x 100, 0-digit decimal currency x 1 |

## PROCESSING status process

When `result.resultStatus=S` and `result.resultCode=PROCESSING`, the transfer is still being processed.
Caller **Yes.** Use inquiryTransfer poll final status.

## Error codes

### Non-retryable (resultStatus=F)

| Code | Handling |
|------|----------|
| `PARAM_ILLEGAL` | Check request parameters |
| `PROCESS_FAIL` | Business failure, no retry |
| `INVALID_SIGNATURE` | # Signature invalid # |
| `UN_SUPPORT_BUSINESS` | Not supported business type |
| `BALANCE_NOT_ENOUGH` | Insufficient balance |
| `REPEAT_REQ_INCONSISTENT` | Idempotency conflict |
| `QUOTE_EXPIRED` | Quote Expires |

### retry (resultStatus = U) — maximum 7 times, exponential backoff: 5/10/20/40/80/ 160/320 minutes

| Code | Handling |
|------|----------|
| `UNKNOWN_EXCEPTION` | Try again |
| `REQUEST_TRAFFIC_EXCEED_LIMIT` | Try again |

## Integration

Follow the [common integration guide](../../common/README.md) to send the HTTPS request with your chosen language's HTTP client.

## Implementation details

1. **Parameter Validation**: transferRequestId is not empty and 64 characters. transferFromAmount.currency is not empty. transferToAmount.currency is not empty. value is at least one.
2. **Call**: Send HTTPS requests that have been signed in the HTTP client in the selected language
3. **Result processing**: `S`  returns. `F` / `U`  Processed by wrong list of pages
