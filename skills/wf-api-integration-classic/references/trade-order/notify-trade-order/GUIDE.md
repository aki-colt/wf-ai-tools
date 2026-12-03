# notifyTradeOrder webhook integration guide

See [payloads.schema.json](payloads.schema.json) for the notification payload (root) and acknowledgment (`#/$defs/response`).

## Overview

WorldFirst sends a POST to the integrator's `notifyUrl` when processing completes. **Only applies to `PAY_INTO_CHINA`.**

This is an **inbound webhook** from WorldFirst to the integrator. The integrator must follow these steps.
1. Receive the WorldFirst HTTP request and **verify its signature**.
2. Process the business event.
3. Build and **sign** the response, then return it.

## Official documentation

- [notifyTradeOrder official documentation](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/notify_trade_order)

## Inbound request (WF → integrator)

### Request headers

| Header | Description |
|--------|-------------|
| `Client-Id` | WF client identifier |
| `Signature` | WF signature, integrator needs value the signature |
| `Content-Type` | `application/json; charset=UTF-8` |
| `Request-Time` | ISO 8601 |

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

## Outbound response (integrator → WF)

Back Before **Must signature**.

## Processing workflow

1. Extract `Signature`, use WorldFirst public key to verify original callback request
2. Signature conversion failed returns HTTP 400, not SUCCESS
3. Parsing NotifyTradeOrderRequest
4. Do as requestId **Idempotency check**, processed and returned directly SUCCESS
5. **Asynchronous processing** tradeOrderResults Business logic
6. Build NotifyTradeOrderResponse with resultCode set to SUCCESS.
7. Use vendor prevate key for original answer byte signature, write to the header of `Response-Time` and `Signature`
8. Return Response

> Signature returns SUCCESS asynchronous processing as soon as the authentication is complete, avoids the timeout triggering retry.

## WorldFirst retry policy

WF Try again seven times, when no response has been received: 2 min ~ 10 min ~ 10 m ~ 1h ~ 2h ~ 6h ~ 15h.

## Integration

Receive webhook requests at the registered callback path with the target language's HTTP server. Follow [common integration guide](../../common/README.md) to verify the raw request and sign the acknowledgment. Apply this guide's idempotency rule and use the adjacent [JSON Schema](payloads.schema.json) for payloads.
