# consultTransfer integration guide

See [payloads.schema.json](payloads.schema.json) for the request (root) and response (`#/$defs/response`) fields and descriptions.

## Overview

Before calling `createTransfer`, use this endpoint to obtain transfer details such as the cross-currency exchange rate and fees.

The endpoint is synchronous and returns the consultation result directly.

## Official documentation

- [consultTransfer official documentation](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/consult_transfer)

## Endpoint

`POST /amsin/api/v1/business/fund/consultTransfer`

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
| `value` | **Long** | Conditional | Integer number of minutes crisis units. 2-digit decimals x 100, 0-digit decimals x 1 |

## Response parameters

### Response TransferFromDetailObject

| Field | Type | Description |
|-------|------|-------------|
| `transferFromMethod` | PaymentMethod | Transfer Payer |
| `transferFromAmount` | Amount | Amount to be paid by the payer (before computing the feed) |
| `actualTransferFromAmount` | Amount | Actual amount transferred (after calculation of feed) |
| `feeAmount` | Amount | Payer paid transfer |

### Response TransferToDetailObject

| Field | Type | Description |
|-------|------|-------------|
| `transferToMethod` | PaymentMethod | beneficial |
| `transferToAmount` | Amount | Transfers received (before costing) |
| `actualTransferToAmount` | Amount | Actual amount received (after calculation of feed) |
| `feeAmount` | Amount | Transfer |
| `transferQuote` | Quote | Transfer Exchange rate information |

## Error codes

### Non-retryable (resultStatus=F)

| Code | Handling |
|------|----------|
| `PARAM_ILLEGAL` | Check request parameters |
| `PROCESS_FAIL` | Business failure, no retry |
| `INVALID_API` | Confirm call is correct API |
| `INVALID_CLIENT` | Client ID does not exist or invalid |
| `INVALID_SIGNATURE` | # Signature invalid # |
| `METHOD_NOT_SUPPORTED` | Confirm HTTP by POST |
| `UN_SUPPORT_BUSINESS` | Not supported business type |
| `USER_NO_PERMISSION` | User permissions |
| `CURRENCY_NOT_SUPPORT` | Unsupported currency |
| `USER_NOT_EXIST` | User does not exist |
| `USER_ACCOUNT_ABNORMAL` | User Account status anomaly |
| `USER_STATUS_ABNORMAL` | User status anomaly |
| `CONTRACT_CHECK_FAIL` | Agreement validation failed |

### retry (resultStatus = U) — maximum 7 times, exponential backoff: 5/10/20/40/80/ 160/320 minutes

| Code | Handling |
|------|----------|
| `UNKNOWN_EXCEPTION` | Try again |
| `REQUEST_TRAFFIC_EXCEED_LIMIT` | Try again |

## Integration

Follow the [common integration guide](../../common/README.md) to send the HTTPS request with your chosen language's HTTP client.

## Implementation details

1. **Parameter Validation**: transferFromAmount.currency is not empty. transferToAmount.currency is not empty. value at least one.
2. **Call**: Send HTTPS requests that have been signed in the HTTP client in the selected language
3. **Result processing**: `S`  returns. `F` / `U`  Processed by wrong list of pages
