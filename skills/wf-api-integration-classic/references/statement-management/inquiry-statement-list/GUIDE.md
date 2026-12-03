# inquiryStatementList integration guide

See [payloads.schema.json](payloads.schema.json) for the request (root) and response (`#/$defs/response`) fields and descriptions.

## Overview

List WorldFirst account transactions with pagination.

## Official documentation

- [inquiryStatementList official documentation](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/inquiry_statement_list)

## Endpoint

`POST /amsin/api/v1/business/account/inquiryStatementList`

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
| `startTime` | DateTime | ISO 8601. fuzzyName is empty, time span ~ 100 days |
| `endTime` | DateTime | ISO 8601 |
| `pageSize` | Integer | **Fixed value 10** |
| `pageNumber` | Integer | 1-50 |

### Organisation field

| Field | Type | Description |
|-------|------|-------------|
| `transactionTypeList` | List\<String\> | `TRANSFER`, `COLLECTION` et al. |
| `currencyList` | List\<String\> | ISO-4217 |
| `balanceTypes` | List\<String\> | `NORMAL_BALANCE` Wait. |
| `fuzzyName` | String | Fuzzy keywords, 100 days after setting |

## Response parameters

### StatementRecord Main fields

| Field | Type | Description |
|-------|------|-------------|
| `transactionId` | String | Transactions ID |
| `transactionTime` | String | ISO 8601 |
| `transactionType` | String | TRANSFER, CHARGE, COLLECTION et al. |
| `transactionStatus` | String | SUCCESS, PROCESSING, FAIL, REFUNDED |
| `transactionAmount` | Amount | (positive = income, negative = expenditure) |
| `foreignExchangeQuote` | Object | Exchange rate message |
| `fundMoveDetail` | Object | Details on the flow of funds (payer / benefisary information) |

## Error codes

### Non-retryable (resultStatus=F)

`PARAM_ILLEGAL`, `PROCESS_FAIL`, `INVALID_SIGNATURE`, `USER_NOT_EXIST`, `CURRENCY_NOT_SUPPORT`

### Retryable (resultStatus=U)

`UNKNOWN_EXCEPTION`, `REQUEST_TRAFFIC_EXCEED_LIMIT`

## Integration

Follow the [common integration guide](../../common/README.md) to send the HTTPS request with your chosen language's HTTP client.

## Implementation details

1. **Parameter Validation**: startTime, endTime required. pageNumber Scope 1-50. fuzzyName is time range check for hours  100 days
2. **pageSize Fixed**: Always overwrite to 10
3. **Build Request**: Only non-empty fields are included
4. **Result processing**: Press `result.resultStatus` to separate `S`, `F` and `U`. Business error code can be found in this page error list
