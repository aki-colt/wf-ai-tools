# inquiryBalance integration guide

See [payloads.schema.json](payloads.schema.json) for the request (root) and response (`#/$defs/response`) fields and descriptions.

## Overview

Get the WorldFirst account balance. Filter by currency and balance type.

## Official documentation

- [inquiryBalance official documentation](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/inquiry_balance)

## Endpoint

`POST /amsin/api/v1/business/account/inquiryBalance`

## Request headers

| Header | Required | Description |
|--------|----------|-------------|
| `Client-Id` | Yes | WF client identifier |
| `Signature` | Yes | `algorithm=RSA256, keyVersion=2, signature=<urlEncodedBase64>` |
| `Content-Type` | Yes | `application/json; charset=UTF-8` |
| `Request-Time` | Yes | ISO 8601 |
| `Connected-AccountId` | Conditional | Required while the platform's client operates a business account |

## Response parameters

### AccountBalance Object

| Field | Type | Description |
|-------|------|-------------|
| `accountNo` | String | Account number |
| `currency` | String | Currency |
| `balanceType` | String | Balance type |
| `totalBalance` | Object | `{"currency": "USD", "value": 999450809995}` — value is mine crisis unit |
| `availableBalance` | Object | Ibid. |
| `frozenBalance` | Object | Ibid. |

## Error codes

### Non-retryable (resultStatus=F)

`PARAM_ILLEGAL`, `INVALID_SIGNATURE`, `USER_NOT_EXIST`, `ACCOUNT_NOT_EXIST`, `CURRENCY_NOT_SUPPORT`, `CONTRACT_CHECK_FAIL`

### Retryable (resultStatus=U)

`UNKNOWN_EXCEPTION`, `REQUEST_TRAFFIC_EXCEED_LIMIT`

## Integration

Follow the [common integration guide](../../common/README.md) to send the HTTPS request with your chosen language's HTTP client.
