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

Include both `sourceAmount` and `payoutAmount` with their respective `currency` fields. Set `sourceAmount.value` to fix the amount debited, or `payoutAmount.value` to fix the amount received. Omit the other `value`.

For a bank-account payout, include `beneficiary.bankDetails` for the selected route.

For a same-currency payout, omit `transferQuote`. For a cross-currency payout, omit it to use the live rate or pass the unexpired `transferQuote.quoteId` from [Consult a Payout](../consult-a-payout/GUIDE.md) to lock the rate.

### Cross-currency request with a locked rate

```json
{
  "requestId": "CTS123456",
  "businessSceneCode": "THIRD_PARTY_PAYOUT",
  "beneficiary": {
    "accountType": "BANK_ACCOUNT",
    "entityType": "COMPANY",
    "region": "HK",
    "relationType": "THIRD_PARTY",
    "bankDetails": {
      "bankBIC": "HSBCHKHHHKH",
      "accountNumber": "0000000000",
      "accountHolderName": { "fullName": "Example Trading Ltd" }
    }
  },
  "sourceAmount": { "currency": "HKD" },
  "payoutAmount": { "currency": "USD", "value": 10000 },
  "transferQuote": { "quoteId": "12345678910xxx" },
  "purposeCode": "GDS",
  "reference": "pay to xxx"
}
```

## Response parameters

With `result.resultStatus = S` and `result.resultCode = SUCCESS`, the API accepted the request. Use the top-level `status` to track the payout. For `PROCESSING`, retain the returned payout `id` for [Query a Payout](../query-a-payout/GUIDE.md) and correlate it with verified webhook events.

### Response example

```json
{
  "result": {
    "resultCode": "SUCCESS",
    "resultMessage": "success",
    "resultStatus": "S"
  },
  "id": "20260401xxxxx",
  "status": "PROCESSING",
  "businessSceneCode": "THIRD_PARTY_PAYOUT",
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
| `PARAM_ILLEGAL` | F | Invalid parameters | Correct the parameters before retrying. |
| `PROCESS_FAIL` | F | Business operation failed | Contact WorldFirst support with your `requestId`. |
| `UNKNOWN_EXCEPTION` | U | Outcome unknown | Query if you have the payout ID. If retrying creation, use the same `requestId` and payload. |
| `REPEAT_REQ_INCONSISTENT` | F | Repeated request has different parameters | Reconcile the original request. Use a new `requestId` for a separate payout. |
| `BALANCE_NOT_ENOUGH` | F | Insufficient balance | Ensure the account has sufficient funds |
| `AMOUNT_EXCEED_LIMIT` | F | Amount exceeds the limit | Reduce the payout amount |
| `CURRENCY_NOT_SUPPORTED` | F | Unsupported currency | Check the source and payout currencies. |

## Integration

Follow the [common integration guide](../../../common/README.md) to send the HTTPS request with your chosen language's HTTP client.
