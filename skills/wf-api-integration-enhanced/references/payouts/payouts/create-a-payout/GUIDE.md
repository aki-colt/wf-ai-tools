# Create a Payout integration guide

See [payloads.schema.json](payloads.schema.json) for the request (root) and response (`#/$defs/response`) fields and descriptions.

## Overview

Create a payout to the beneficiary's bank account or e-wallet. Supports same-currency and cross-currency payouts.

## Official documentation

- [create_a_payout official documentation](https://docs.worldfirst.com/wfdocs/api-sdk/create_a_payout)

## Endpoint

`POST /api/open/v1/payouts/create`

## Request headers

| Header | Required | Description |
|--------|----------|-------------|
| `Content-Type` | Yes | `application/json; charset=UTF-8` |
| `Client-Id` | Yes | WF client identifier |
| `Request-Time` | Yes | ISO 8601, e.g. `2024-01-01T12:08:56+08:00` |
| `Signature` | Yes | `algorithm=RSA256, keyVersion=2, signature=<urlEncodedBase64>` |

## Request parameters

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `sourceAmount` | Amount | No | Source-currency amount debited from the payer. Specify exactly one of this value and `payoutAmount.value` |
| `payoutAmount` | Amount | No | Target-currency amount received by the beneficiary. Specify exactly one of this value and `sourceAmount.value` |

### Request example

```json
{
  "requestId": "CTS123456",
  "businessSceneCode": "THIRD_PARTY_PAYOUT",
  "paymentType": "LOCAL",
  "paymentNetwork": "ACH",
  "beneficiary": {
    "region": "HK",
    "beneficiaryId": "xxxxxxxxxx"
  },
  "sourceAmount": { "currency": "HKD" },
  "payoutAmount": { "currency": "USD", "value": 10000 },
  "purposeCode": "GDS",
  "reference": "pay to xxx"
}
```

## Response parameters

### Response example

```json
{
  "result": {
    "resultCode": "PROCESSING",
    "resultMessage": "request is processing.",
    "resultStatus": "S"
  },
  "id": "20260401xxxxx",
  "status": "PROCESSING",
  "businessSceneCode": "THIRD_PARTY_PAYOUT",
  "paymentType": "LOCAL",
  "paymentNetwork": "ACH",
  "payoutAmount": { "currency": "USD", "value": 10000 },
  "feeAmount": { "currency": "USD", "value": 100 },
  "purposeCode": "GDS",
  "reference": "pay to xxx"
}
```

## Error codes

| resultCode | resultStatus | Description | Troubleshooting |
|------------|--------------|------|----------|
| `SUCCESS` | S | Success | — |
| `PROCESSING` | S | Processing | Query_a_payout poll final status |
| `PARAM_ILLEGAL` | F | Invalid parameters | Check requestId, purposeCode etc. |
| `PROCESS_FAIL` | F | Business operation failed | Non-retry, check failureCode |
| `UNKNOWN_EXCEPTION` | U | Unknown error | Retryable, use the same requestId |
| `REPEAT_REQ_INCONSISTENT` | F | Repeated request has different parameters | Use a new requestId |
| `BALANCE_NOT_ENOUGH` | F | Insufficient balance | Ensure the account has sufficient funds |
| `AMOUNT_EXCEED_LIMIT` | F | Amount exceeds the limit | Reduce the payout amount |
| `BENEFICIARY_NOT_EXIST` | F | Beneficiary does not exist | Check beneficiaryId |
| `CURRENCY_NOT_SUPPORT` | F | Unsupported currency | Check sourceAmount and payoutAmount currencies |

## Integration

Follow the [common integration guide](../../../common/README.md) to send the HTTPS request with your chosen language's HTTP client.
