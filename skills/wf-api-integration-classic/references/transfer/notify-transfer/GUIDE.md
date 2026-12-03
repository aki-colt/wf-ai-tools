# notifyTransfer webhook integration guide

See [payloads.schema.json](payloads.schema.json) for the notification payload (root) and acknowledgment (`#/$defs/response`).

## Overview

WorldFirst calls this endpoint when a transfer completes and notifies the integrator of the result.

Set `transferToDetail.transferNotifyUrl` when calling `createTransfer` to specify where WorldFirst sends the notification.

This is an **inbound webhook** from WorldFirst to the integrator. The integrator must follow these steps.
1. Receive the WorldFirst HTTP request and **verify its signature**.
2. Process the business event.
3. Build and **sign** the response, then return it.

Acknowledge each notification. If WorldFirst does not receive the acknowledgment, it resends the notification up to **seven times**.

## Official documentation

- [notifyTransfer official documentation](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/notify_transfer)

## Inbound request (WF → integrator)

### Request headers

| Header | Description |
|--------|-------------|
| `Client-Id` | WF client identifier |
| `Signature` | `algorithm=RSA256, keyVersion=2, signature=*****` The integrator must verify the signature |
| `Content-Type` | `application/json; charset=UTF-8` |
| `Request-Time` | ISO 8601, e.g. `2019-04-04T12:08:56+08:00` |

### Request parameters

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `transferFinishTime` | String | No | Transfer completion date, ISO 8601 format |
| `transferFromDetail` | TransferFromDetail | No | Details of the transfer by the payer |
| `transferToDetail` | TransferToDetail | No | Transfer details for beneficiary |

### TransferFromDetail

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `transferFromAmount` | Amount | No | Amount paid to |

### TransferToDetail

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `purposeCode` | String | No | Transfer destination code (GDS/TXS/ACM/GST/COM) |
| `transferToAmount` | Amount | No | amount |
| `feeAmount` | Amount | No | ♪ Fee ♪ |
| `transferToMethod` | PaymentMethod | No | beneficial |
| `transferQuote` | Quote | No | Transfer |

### TransferOrderAddition

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `referenceOrderId` | String | No | Link to the definition of integrator order ID |

### Amount

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `currency` | String | **Yes** | ISO-4217 Currency code |
| `value` | Long | **Yes** | It's a little bit of a crisis, but it's a little bit of an integer thing. |

### Result

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `resultCode` | String | **Yes** | Outcome code |
| `resultStatus` | String | **Yes** | `S`/`F`/`U` |
| `resultMessage` | String | No | Description of results |

## Outbound response (integrator → WF)

Back Before **Must signature**.

## Processing workflow

1. Extract `Signature`, use WorldFirst public key to verify original callback request
2. Signature conversion failed returns HTTP 400, not SUCCESS
3. Parsing NotifyTransferRequest
4. Do as transferRequestId **Idempotency check**, processed and returned directly SUCCESS
5. Based on transferResult determination of the result of the transfer:
   - `transferResult.resultStatus=S` and `transferResult.resultCode=SUCCESS`  Transfer succeeded
   - `transferResult.resultStatus=F` Transfer failed
6. **Asynchronous processing** Business logic for transfer results
7. Build NotifyTransferResponse with resultCode set to SUCCESS.
8. Use vendor prevate key for original answer byte signature, write to the header of `Response-Time` and `Signature`
9. Return Response

> Signature returns SUCCESS asynchronous processing as soon as the authentication is complete, avoids the timeout triggering retry.

## WorldFirst retry policy

WF Try again seven times, when no response has been received: 2 min ~ 10 min ~ 10 m ~ 1h ~ 2h ~ 6h ~ 15h.

## Error codes

### result.resultCode (Respond to result code)

| Code | resultStatus | Description |
|------|-------------|-------------|
| `SUCCESS` | S | Processed successfully |
| `PROCESS_FAIL` | F | Business failed, WF not retrying |
| `UNKNOWN_EXCEPTION` | U | Unknown error, WF will retry |

### transferResult.resultCode (Transfer Operations Result Code)

| Code | resultStatus | Description | Proposals for action |
|------|-------------|-------------|----------|
| `SUCCESS` | S | Transfer succeeded | — |
| `PROCESS_FAIL` | F | Business operation failed | Contact WorldFirst technical support |
| `UNKNOWN_EXCEPTION` | U | Unknown error | Try again |
| `USER_NOT_EXIST` | F | User does not exist | Try again using the correct user information |
| `USER_ACCOUNT_ABNORMAL` | F | Account status anomaly | Try again using other user information |
| `AMOUNT_EXCEED_LIMIT` | F | Amount exceeds the limit | Retry after confirming the correct amount |
| `RISK_REJECT` | F | Rejected by risk controls | Ask the user to resolve the risk control issue. |
| `ORDER_IS_CLOSED` | F | Order closed | Try one more time. |
| `ORDER_IS_REVERSED` | F | The order was reversed | Retry with a different order |
| `BALANCE_NOT_ENOUGH` | F | Insufficient balance | Retry after confirming sufficient balance |

## Examples

### Request body example (WF → integrator)

```json
{
  "transferResult": {
    "resultCode": "SUCCESS",
    "resultMessage": "success.",
    "resultStatus": "S"
  },
  "transferRequestId": "*****",
  "transferId": "*****",
  "transferFinishTime": "2022-05-11T06:27:25Z",
  "transferFromDetail": {
    "transferFromAmount": {
      "currency": "USD",
      "value": 1000
    }
  },
  "transferToDetail": {
    "purposeCode": "GDS",
    "transferToAmount": {
      "currency": "EUR",
      "value": 938
    },
    "feeAmount": {
      "currency": "USD",
      "value": 10
    },
    "transferToMethod": {
      "customerId": "*****",
      "paymentMethodType": "BALANCE"
    },
    "transferQuote": {
      "quoteId": "*****"
    }
  },
  "transferOrderAddition": {
    "referenceOrderId": "*****"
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
