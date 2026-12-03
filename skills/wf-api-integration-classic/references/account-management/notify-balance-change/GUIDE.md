# notifyBalanceChange integration guide

See [payloads.schema.json](payloads.schema.json) for the notification payload (root) and acknowledgment (`#/$defs/response`).

## Overview

WorldFirst calls this endpoint to notify the integrator of all ledger changes when a transaction affects the integrator's WorldFirst balance account.

**This is an inbound webhook from WorldFirst.** Implement an HTTP endpoint to receive and acknowledge it.

## Official documentation

- [notifyBalanceChange official documentation](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/notify_balance_change)

## Endpoint

`POST {callback URL from integrator}`

## Request headers

| Header | Required | Description |
|--------|----------|-------------|
| `Client-Id` | Yes | WF client identifier |
| `Signature` | Yes | `algorithm=RSA256, keyVersion=2, signature=<urlEncodedBase64>` |
| `Content-Type` | Yes | `application/json; charset=UTF-8` |
| `Request-Time` | Yes | ISO 8601 |

## Request Parameter (WF to integrator)

### BalanceChangeLog Object

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `balanceChangeTime` | String | Yes | Time of change in account balance, ISO 8601 format |
| `accountNo` | String | Yes | Only account defined by WorldFirst ID, max 32 characters |
| `balanceType` | String | No | Balance type, take value as explained below, default `NORMAL_BALANCE` |
| `accountingBizNo` | String | Yes | WorldFirst Status |
| `transactionAmount` | Amount | Yes | (positive and negative are accounted for) |
| `accountBalance` | Amount | Yes | Real-time account balances after transfer |
| `transactionType` | String | Yes | Transaction type, take value as explained below |
| `transactionId` | String | Conditional | WorldFirst defined transactions only ID with a maximum 64 characters. Required when transactionType is TRANSFER/TRANSFER_REFUND/WITHDRAWAL/WITHDRAWAL_REFUND |
| `extTransactionId` | String | No | The only transaction ID defined by integrator, with a maximum 256 characters |
| `beneficiaryName` | String | No | beneficial name (disallergic), max. 128 |
| `beneficiaryAccountNo` | String | No | beneficial WorldFirst account (disallergic), max. 64 characters |
| `remarks` | String | No | Transfer attachment, max. 512 characters |

### balanceType Values

| Value | Description |
|----|------|
| `NORMAL_BALANCE` | Normal Balance Type (i.e. Electric Balance Type), Default value |
| `SAME_NAME_TOP_UP_BALANCE` | Type of punctuated balance |
| `BUDGET_BALANCE` | Type of budget account balance |

### transactionType Values

| Value | Description |
|----|------|
| `TRANSFER` | Transfers |
| `TRANSFER_REFUND` | Transfer |
| `WITHDRAWAL` | Withdrawal |
| `WITHDRAWAL_REFUND` | Refund |
| `COLLECTION` | Collections |
| `COLLECTION_REFUND` | Collections |
| `CONVERSION` | Exchange |
| `CONVERSION_DEAL` | Exchange |
| `CHARGE` | Deduction of fees |
| `CHARGE_REFUND` | Refund of a fee or charge |
| `DEDUCTION` | Deductions |
| `FUND_COLLECTION` | Collection of funds |

### Amount Object

| Field | Type | Description |
|-------|------|-------------|
| `currency` | String | ISO-4217 Currency code |
| `value` | Long | Integer atmount |

## Response parameter (integator returns to WF)

### Result Object

| Field | Type | Description |
|-------|------|-------------|
| `resultCode` | String | Outcome code |
| `resultStatus` | String | S/F/U |
| `resultMessage` | String | Description of results |

## result.resultCode (response)

| Outcome code | Value | Result code information | Proposals for action |
|--------|-----|-----------|---------|
| SUCCESS | S | Success | Confirmation of receipt of notification |
| UNKNOWN_EXCEPTION | U | API failed due to unknown reasons | WorldFirst will try again |
| SYSTEM_ERROR | F | System error | Do not try again. Contact WorldFirst technical support. |

## Retry policy

If integrat does not send a response message to WorldFirst, WorldFirst will retransmit the request notification:

- Total number of retries: 7
- The interval between two repeated requests: 2 minutes, 10 minutes, 10 minutes, 1 hour, 2 hours, 6 hours, 15 hours

## Processing workflow

1. Extract `Signature`, use WorldFirst public key to verify original callback request
2. Signature conversion failed returns HTTP 400, not SUCCESS
3. Parsing NotifyBalanceChangeRequest
4. Do as notifySequence **Idempotency check**, processed and returned directly SUCCESS
5. Past balanceChangeLogs **Article-by-article treatment** Balance changes
6. Build NotifyBalanceChangeResponse with resultCode set to SUCCESS.
7. Use vendor prevate key for original answer byte signature, write to the header of `Response-Time` and `Signature`
8. Return Response

> Signature returns SUCCESS asynchronous processing as soon as the authentication is complete, avoids the timeout triggering retry.

## Integration

Receive webhook requests at the registered callback path with the target language's HTTP server. Follow [common integration guide](../../common/README.md) to verify the raw request and sign the acknowledgment. Apply this guide's idempotency rule and use the adjacent [JSON Schema](payloads.schema.json) for payloads.
