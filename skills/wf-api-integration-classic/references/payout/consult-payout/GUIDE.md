# consultPayout integration guide

See [payloads.schema.json](payloads.schema.json) for the request (root) and response (`#/$defs/response`) fields and descriptions.

## Overview

Before calling `createPayout` for a cross-currency payout, get an FX quote ID with this endpoint. Pass the returned `quoteId` in `transferToDetail.transferQuote.quoteId` when calling `createPayout`.

## Official documentation

- [consultPayout official documentation](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/consult_payout)

## Endpoint

`POST /amsin/api/v1/business/fund/consultPayout`

## Request headers

| Header | Required | Description |
|--------|----------|-------------|
| `Client-Id` | Yes | WF client identifier |
| `Signature` | Yes | `algorithm=RSA256, keyVersion=2, signature=<base64>` |
| `Content-Type` | Yes | `application/json; charset=UTF-8` |
| `Request-Time` | Yes | ISO 8601, e.g. `2019-04-04T12:08:56+08:00` |
| `Connected-AccountId` | Conditional | Required while the platform's client operates a business account |

## Request parameters

### Endpoint constraints

- Specify exactly one of `transferFromAmount.value` and `transferToAmount.value`.

## Cross-currency payout workflow

1. **Call consultPayout** Get in quoteId
2. **Extract from response quoteId** ： `response.transferToDetail.transferQuote.quoteId`
3. **Call createPayout** Time-in `transferToDetail.transferQuote.quoteId = quoteId`
4. **If returns PROCESSING**, call inquiryPayout poll final status

## Error codes

### Non-retryable (resultStatus=F)

`PARAM_ILLEGAL`, `PROCESS_FAIL`, `INVALID_API`, `INVALID_CLIENT`, `INVALID_SIGNATURE`, `METHOD_NOT_SUPPORTED`, `UN_SUPPORT_BUSINESS`, `USER_NO_PERMISSION`, `CURRENCY_NOT_SUPPORT`, `USER_NOT_EXIST`, `USER_ACCOUNT_ABNORMAL`, `USER_STATUS_ABNORMAL`, `CONTRACT_NOT_EXIST`, `CONTRACT_CHECK_FAIL`, `CARD_INFO_NOT_MATCH`

### Retryable (resultStatus = U) - up to 7 times, exponential backoff

`UNKNOWN_EXCEPTION`, `REQUEST_TRAFFIC_EXCEED_LIMIT`, `FEE_EXCEPTION`

## Integration

Follow the [common integration guide](../../common/README.md) to send the HTTPS request with your chosen language's HTTP client.
