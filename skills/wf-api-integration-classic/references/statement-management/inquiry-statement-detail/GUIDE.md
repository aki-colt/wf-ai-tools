# inquiryStatementDetail integration guide

See [payloads.schema.json](payloads.schema.json) for the request (root) and response (`#/$defs/response`) fields and descriptions.

## Overview

Get the details of a statement entry. Call `inquiryStatementList` to obtain `accountingBizNo`, then pass it to this endpoint.

## Official documentation

- [inquiryStatementDetail official documentation](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/inquiry_statement_detail)

## Endpoint

`POST /amsin/api/v1/business/account/inquiryStatementDetail`

## Request headers

| Header | Required | Description |
|--------|----------|-------------|
| `Client-Id` | Yes | WF client identifier |
| `Signature` | Yes | `algorithm=RSA256, keyVersion=2, signature=<base64>` |
| `Content-Type` | Yes | `application/json; charset=UTF-8` |
| `Request-Time` | Yes | ISO 8601 |

## Request parameters

### Required fields

| Field | Type | Description |
|-------|------|-------------|
| `accountingBizNo` | String | State Current Only ID, by inquiryStatementList |

## Response parameters

### RelatedStatement Fields

| Field | Type | Description |
|-------|------|-------------|
| `transactionId` | String | Associated transaction ID |
| `accountingBizNo` | String | Associated bill stream ID |
| `transactionType` | String | Linked translation type |

## Error codes

### Non-retryable (resultStatus=F)

`PARAM_ILLEGAL`, `PROCESS_FAIL`, `INVALID_SIGNATURE`, `USER_NOT_EXIST`, `CURRENCY_NOT_SUPPORT`, `CONTRACT_CHECK_FAIL`, `AUTHORIZATION_NOT_EXIST`, `ACCESS_TOKEN_EXPIRED`

### Retryable (resultStatus=U)

`UNKNOWN_EXCEPTION`, `REQUEST_TRAFFIC_EXCEED_LIMIT`

### failReason.resultCode

`CURRENCY_NOT_SUPPORT`, `CARD_INFO_NOT_MATCH`, `ORDER_IS_REVERSED`, `ORDER_IS_CLOSED`, `AMOUNT_EXCEED_LIMIT`, `RISK_REJECT`, `BALANCE_NOT_ENOUGH`

## Integration

Follow the [common integration guide](../../common/README.md) to send the HTTPS request with your chosen language's HTTP client.

## Implementation details

1. **Parameter Validation**: `accountingBizNo` required, not empty
2. **Build Request**: Only `accountingBizNo` fields are included
3. **Result processing**: Press `result.resultStatus` to separate `S`, `F` and `U`. Business error code can be found in this page error list
