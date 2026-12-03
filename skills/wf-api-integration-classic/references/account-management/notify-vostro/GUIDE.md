# notifyVostro integration guide

See [payloads.schema.json](payloads.schema.json) for the notification payload (root) and acknowledgment (`#/$defs/response`).

## Overview

WorldFirst sends this notification when funds are added to the integrator's WorldFirst account.

**This is an inbound webhook from WorldFirst.** Implement an HTTP endpoint to receive and acknowledge it.

## Official documentation

- [notifyVostro official documentation](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/notify_vostro)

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

### PayerBankAccount Object

| Field | Type | Description |
|-------|------|-------------|
| `payerBankAccountNo` | String | Payer bank account number |
| `payerBankName` | String | Payer Bank Name |

### BeneficiaryBankAccount Object

| Field | Type | Description |
|-------|------|-------------|
| `beneficiaryBankAccountNo` | String | Account VA |

### Amount Object

| Field | Type | Description |
|-------|------|-------------|
| `currency` | String | ISO-4217 Currency code |
| `value` | Long | Integer atmount |

### Result Object (balanceResult)

| Field | Type | Description |
|-------|------|-------------|
| `resultCode` | String | Outcome code |
| `resultStatus` | String | S/F/U |
| `resultMessage` | String | Description of results |

## balanceResult.resultCode

| Outcome code | Value | Result code information | Proposals for action |
|--------|-----|-----------|---------|
| SUCCESS | S | Success | It's a good advance. |
| REFUND | S | Refund Success | Refund Success |

## result.resultCode (response)

| Outcome code | Value | Result code information | Proposals for action |
|--------|-----|-----------|---------|
| SUCCESS | S | Success | Confirmation of receipt of notification |
| UNKNOWN_EXCEPTION | U | API failed due to an unknown reason | WorldFirst will try again |

## Retry policy

If integrat does not send a response message to WorldFirst, WorldFirst will retransmit the request notification:

- Total number of retries: 7
- The interval between two repeated requests: 2 minutes, 10 minutes, 10 minutes, 1 hour, 2 hours, 6 hours, 15 hours

## Processing workflow

1. Extract `Signature`, use WorldFirst public key to verify original callback request
2. Signature conversion failed returns HTTP 400, not SUCCESS
3. Parsing NotifyVostroRequest
4. Do as fundingId **Idempotency check**, processed and returned directly SUCCESS
5. Processing **Advance successful/refund successful** business logic according to balanceResult
6. Build NotifyVostroResponse with resultCode set to SUCCESS.
7. Use vendor prevate key for original answer byte signature, write to the header of `Response-Time` and `Signature`
8. Return Response

> Signature returns SUCCESS asynchronous processing as soon as the authentication is complete, avoids the timeout triggering retry.

## Integration

Receive webhook requests at the registered callback path with the target language's HTTP server. Follow [common integration guide](../../common/README.md) to verify the raw request and sign the acknowledgment. Apply this guide's idempotency rule and use the adjacent [JSON Schema](payloads.schema.json) for payloads.
