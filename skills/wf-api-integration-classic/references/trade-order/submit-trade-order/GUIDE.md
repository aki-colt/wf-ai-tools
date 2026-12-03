# submitTradeOrder integration guide

See [payloads.schema.json](payloads.schema.json) for the request (root) and response (`#/$defs/response`) fields and descriptions.

## Overview

Upload trade orders to WorldFirst. Supported scenarios are `PAY_INTO_CHINA` for B2C FX conversion and `CREATE_B2B_ORDERS` for B2B order matching.

## Official documentation

- [submitTradeOrder official documentation](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/submit_trade_order)

## Endpoint

`POST /amsin/api/v1/business/account/submitTradeOrder`

## Request headers

| Header | Required | Description |
|--------|----------|-------------|
| `Client-Id` | Yes | WF client identifier |
| `Signature` | Yes | `algorithm=RSA256, keyVersion=2, signature=<base64>` |
| `Content-Type` | Yes | `application/json; charset=UTF-8` |
| `Request-Time` | Yes | ISO 8601, e.g. `2019-04-04T12:08:56+08:00` |
| `Connected-AccountId` | No | WorldFirst account unique identification |

## Request parameters

### Root Level

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `platform` | String | B2C required | sceneCode = fill out at `PAY_INTO_CHINA` |

### TradeOrder Object

Full nested fields see [field-reference.md](../field-reference.md).

**Two scenes in a common field** ： referenceOrderNo ,  paymentTime ,  transAmount ,  tradeAmount ,  tradeType , goods（ tradeType = GOODS ），shipping（ tradeType = GOODS ）

**PAY_INTO_CHINA Extra required** ： orderTime ,  orderType , merchant, seller, buyer

**CREATE_B2B_ORDERS Extra required** ： tradeTerms ,  isUsedForExchange ,  bizContractInfo ,  logisticsMode （ tradeType = GOODS ）

## Error codes

### retry (resultStatus = U) - up to 7 times, interval: 5/10/20/40/80/ 160/320 min

| Code | Handling |
|------|----------|
| `UNKNOWN_EXCEPTION` | Use original requestId to retry directly |

### Non-retryable (resultStatus=F)

| Code | Handling |
|------|----------|
| `PARAM_ILLEGAL` | Change parameter to replace requestId retry |
| `REPEAT_REQ_INCONSISTENT` | Replace requestId Retry |
| `PROCESS_FAIL` / `INVALID_CLIENT` | Artificial intervention. Don't try again blindly. |

## Integration

Follow the [common integration guide](../../common/README.md) to send the HTTPS request with your chosen language's HTTP client.
