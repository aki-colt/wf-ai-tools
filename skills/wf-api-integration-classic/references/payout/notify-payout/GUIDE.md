# notifyPayout webhook integration guide

See [payloads.schema.json](payloads.schema.json) for the notification payload (root) and acknowledgment (`#/$defs/response`).

## Overview

WorldFirst uses this endpoint to notify the integrator of the transfer result.

Set `transferToDetail.transferNotifyUrl` when calling `createPayout` to specify where WorldFirst sends notifications.

This is an **inbound webhook** from WorldFirst to the integrator. The integrator must follow these steps.
1. Receive the WorldFirst HTTP request and **verify its signature**.
2. Process the business event.
3. Build and **sign** the response, then return it.

Acknowledge each notification. If WorldFirst does not receive the acknowledgment, it resends the notification up to **seven times**.

## Official documentation

- [notifyPayout official documentation](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/notify_payout)

## Inbound request (WF → integrator)

### Request headers

| Header | Description |
|--------|-------------|
| `Client-Id` | WF client identifier |
| `Signature` | `algorithm=RSA256, keyVersion=2, signature=*****`. The integrator must verify it. |
| `Content-Type` | `application/json; charset=UTF-8` |
| `Request-Time` | ISO 8601, e.g. `2019-04-04T12:08:56+08:00` |

### TransferResult

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `resultStatus` | String | **Yes** | `S` – Success. `F` – Failed |
| `resultCode` | String | **Yes** | Result code, e.g. `SUCCESS`, `PROCESS_FAIL` et al. |
| `resultMessage` | String | No | Description of results |

### transferResult.resultCode Values

| Outcome code | resultStatus | Description |
|--------|-------------|------|
| `SUCCESS` | S | Transfer succeeded |
| `PROCESS_FAIL` | F | Business failure. Do not retry. |
| `USER_ACCOUNT_ABNORMAL` | F | User Account status anomaly |
| `AMOUNT_EXCEED_LIMIT` | F | Amount exceeds the limit |
| `RISK_REJECT` | F | Rejected by risk controls |
| `ORDER_NOT_FOUND` | F | Order not found |
| `ORDER_IS_CLOSED` | F | Order closed |
| `ORDER_IS_REVERSED` | F | The order was reversed. |
| `CARD_INFO_NOT_MATCH` | F | Card information does not match |
| `BALANCE_NOT_ENOUGH` | F | Insufficient balance |

### TransferFromDetail

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `transferFromAmount` | Amount | **Yes** | Amount paid to |
| `transferFromMethod` | TransferFromMethod | No | Payment-party transfers |

### TransferToDetail

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `transferToAmount` | Amount | **Yes** | amount |
| `transferToMethod` | TransferToMethod | **Yes** | Beneficial Transfer Method |
| `transferQuote` | TransferQuote | No | Information for FX quite |
| `purposeCode` | String | No | Transfer User Code |
| `transferNotifyUrl` | String | No | Asynchronous notification callback URL |
| `feeAmount` | Amount | No | Fee Amount |

## Outbound response (integrator → WF)

Sign the response before returning it.

## Processing workflow

1. Extract `Signature` and verify the original callback bytes with the WorldFirst public key.
2. If verification fails, return HTTP 400 without a SUCCESS acknowledgment.
3. Parse NotifyPayoutRequest.
4. Deduplicate by transferRequestId. Acknowledge notifications that were already processed.
5. Process the transfer result asynchronously.
6. Build NotifyPayoutResponse with resultCode set to SUCCESS.
7. Sign the original acknowledgment bytes with the merchant private key. Set the `Response-Time` and `Signature` response headers.
8. Return the response.

> After verifying the signature, return SUCCESS promptly and process business logic asynchronously to avoid timeouts and retries.

## WorldFirst retry policy

If WorldFirst receives no valid response, it retries seven times at intervals of 2 minutes, 10 minutes, 10 minutes, 1 hour, 2 hours, 6 hours, and 15 hours.

## Error codes

| Code | resultStatus | Description |
|------|-------------|-------------|
| `SUCCESS` | S | Processed successfully |
| `PROCESS_FAIL` | F | Business failed, WF not retrying |
| `UNKNOWN_EXCEPTION` | U | Unknown error, WF will retry |

## Examples

### Request body example (WF → integrator)

```json
{
  "transferResult": {
    "resultCode": "SUCCESS",
    "resultMessage": "success",
    "resultStatus": "S"
  },
  "transferRequestId": "20103419388723400*****",
  "transferId": "20240101000000000001",
  "transferFinishTime": "2024-01-01T12:00:00+08:00",
  "chargeMode": "INNER_DEDUCT",
  "transferFromDetail": {
    "transferFromAmount": {
      "currency": "USD",
      "value": 10000
    }
  },
  "transferToDetail": {
    "transferToAmount": {
      "currency": "USD",
      "value": 9900
    },
    "transferToMethod": {
      "paymentMethodType": "BANK_ACCOUNT_DETAIL"
    },
    "feeAmount": {
      "currency": "USD",
      "value": 100
    }
  }
}
```

### Response body example (integrator → WF)

```json
{
  "result": {
    "resultCode": "SUCCESS",
    "resultMessage": "success.",
    "resultStatus": "S"
  }
}
```

## Integration

Receive webhook requests at the registered callback path with the target language's HTTP server. Follow [common integration guide](../../common/README.md) to verify the raw request and sign the acknowledgment. Apply this guide's idempotency rule and use the adjacent [JSON Schema](payloads.schema.json) for payloads.
