# inquiryTradeOrder integration guide

See [payloads.schema.json](payloads.schema.json) for the request (root) and response (`#/$defs/response`) fields and descriptions.

## Overview

Query the result of a `submitTradeOrder` upload. **Only applies to `PAY_INTO_CHINA`.**

## Official documentation

- [inquiryTradeOrder official documentation](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/inquiry_trade_order)

## Endpoint

`POST /amsin/api/v1/business/account/inquiryTradeOrder`

## Response parameters

### TradeOrderResult

| Field | Type | Description |
|-------|------|-------------|
| `referenceOrderNo` | String | Transaction order number |
| `orderStatus` | String | `REJECT`/`AVAILABLE`/`ACCEPT`/`PARTIAL_DECLARED` |
| `orderType` | String | `LOAN`/`REFUND` |
| `statusMessage` | String | Details |
| `transAmount` | Amount | Transaction amount |
| `tradeAmount` | Amount | Amount of trade |
| `remainAmount` | Amount | Amount available for FX conversion |

## Polling strategy

```
1. Use the same requestId call inquiryTradeOrder
2. batchStatus = PROCESSING  Waiting for a retry
3. batchStatus = FINISHED  Process tradeOrderResults
```

Recommendation poll interval: 5/10/20 min.

## Error codes

### API Level (result.resultCode)

| Code | Handling |
|------|----------|
| `UNKNOWN_EXCEPTION` | Retry (7x, 5/10/20/40/80/160/320 min) |
| `PARAM_ILLEGAL` | Modify parameter, replace requestId |
| `ORDER_NOT_EXIST` | Confirm requestId Matches submitted orders |
| `USER_NOT_EXIST` / `ACCOUNT_NOT_EXIST` | Check quotaAccumulationId |
| `INVALID_CLIENT` / `CONTRACT_CHECK_FAIL` | Check configuration, do not try again blindly |

### Order Level (tradeOrderResult.errorCode)

| Code | Handling |
|------|----------|
| `PARAM_ILLEGAL` | Checks the order data at the time of submission |
| `TRADE_ORDER_SUBMITTED` | The order has been submitted, stop retrying |
| `RISK_REJECT` | Contact WF Support |
| `PROCESS_FAIL` | Contact WF Support, do not try again |

## Integration

Follow the [common integration guide](../../common/README.md) to send the HTTPS request with your chosen language's HTTP client.
