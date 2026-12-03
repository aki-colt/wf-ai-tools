# List Deposits integration guide

See [payloads.schema.json](payloads.schema.json) for the request (root) and response (`#/$defs/response`) fields and descriptions.

## Overview

List deposits with cursor pagination. Filter by status, type, currency, and creation time range. Use this endpoint for reconciliation and auditing.

## Official documentation

- [list_deposits official documentation](https://docs.worldfirst.com/wfdocs/api-sdk/list_deposits)

## Endpoint

`POST /api/open/v1/deposits/list`

## Request headers

| Header | Required | Description |
|--------|----------|-------------|
| `Content-Type` | Yes | `application/json; charset=UTF-8` |
| `Client-Id` | Yes | WF client identifier |
| `Request-Time` | Yes | ISO 8601, e.g. `2026-05-22T10:15:30+08:00` |
| `Signature` | Yes | `algorithm=RSA256, keyVersion=2, signature=<urlEncodedBase64>` |

## Request parameters

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `limit` | integer | Yes | Number of records per page, range of values 1-100 |

### Cursor pagination

- **Initial request**: No transmission `cursor`, API returns `nextCursor`
- **Follow-up request**: Send the last response to `nextCursor` as `cursor`
- **Last Page**: `nextCursor` is `null`, meaning no more data
- **Cursor value period**: 7 days, after expiry, to start again from page 1
- **Sort**: Return records in descending order of `createdAt`

### Request example

```json
{
  "limit": 20,
  "status": "SUCCESS",
  "fromCreatedAt": "2026-05-01T00:00:00+08:00",
  "toCreatedAt": "2026-05-22T23:59:59+08:00",
  "currency": "USD"
}
```

> Examples of follow-up requests with cursor:

```json
{
  "limit": 20,
  "cursor": "eyJjcmVhdGVkQXQiOiIyMDI2LTA1LTIyVDA5OjAwOjAwIn0=",
  "status": "SUCCESS",
  "fromCreatedAt": "2026-05-01T00:00:00+08:00",
  "toCreatedAt": "2026-05-22T23:59:59+08:00",
  "currency": "USD"
}
```

## Response parameters

### DepositRecord Object

| Field | Type | Description |
|-------|------|-------------|
| `id` | string | Unique identification of deposits |
| `accountId` | string | WorldFirst Account of the payee ID |
| `type` | string | Type of deposit operation (lists DepositType) |
| `status` | string | Deposit life cycle status (DepositStatus enumeration) |
| `sourceAmount` | Amount | Original amount sent by Payer |
| `amount` | Amount | Actual amount recorded, return when status is SUCCESS/PARTIAL_REFUNDED/REFUNDED |
| `refundedAmount` | Amount | Refund amount accumulated, returns when status is PARTIAL_REFUNDED/REFUNDED |
| `feeAmount` | Amount | Feed amount, returns when status is SUCCESS/PARTIAL_REFUNDED/REFUNDED |
| `quote` | Quote | Trans-currency details, return only after trans-currency conversion has been completed |
| `initiatingPaymentMethod` | InitiatingPaymentMethod | Payer Payment method details, return when payer information is recognized |
| `receiveMethod` | ReceiveMethod | beneficial |
| `reference` | string | Payer Transfer Remarks, return when Payer provides comments |
| `createdAt` | datetime | Deposit records created (in ISO 8601 format) |
| `succeededAt` | datetime | Fund entry time, return when status is SUCCESS/PARTIAL_REFUNDED |
| `refundedAllAt` | datetime | Full refund time, returns when status is REFUNDED |

### Amount Object

| Field | Type | Description |
|-------|------|-------------|
| `currency` | string | Currency code (ISO-4217) |
| `value` | integer | Amount value, MINOR CURRENcy unit (e.g. USD 100.00  value = 10000) |

### Response example

```json
{
  "result": {
    "resultCode": "SUCCESS",
    "resultStatus": "S",
    "resultMessage": "Query succeeded."
  },
  "items": [
    {
      "id": "dep_2026051901HJK7N",
      "accountId": "acct_50045123",
      "type": "THIRD_PARTY",
      "status": "SUCCESS",
      "sourceAmount": { "value": 98000, "currency": "USD" },
      "amount": { "value": 96000, "currency": "USD" },
      "feeAmount": { "value": 2000, "currency": "USD" },
      "initiatingPaymentMethod": {
        "paymentAccountType": "BANK_ACCOUNT",
        "bankDetails": {
          "accountHolderName": { "fullName": "Wei Zhang", "firstName": "Wei", "lastName": "Zhang" }
        }
      },
      "receiveMethod": {
        "type": "VA",
        "accountNumber": "8400********5678"
      },
      "createdAt": "2026-05-22T10:15:30+08:00",
      "succeededAt": "2026-05-22T14:20:00+08:00"
    }
  ],
  "nextCursor": "eyJjcmVhdGVkQXQiOiIyMDI2LTA1LTIyVDA5OjAwOjAwIn0="
}
```

## Error codes

| resultCode | resultStatus | Description |
|------------|--------------|------|
| `SUCCESS` | S | Query succeeded |
| `INVALID_PARAMETER` | F | Parameter is illegal, cannot be retryed |
| `INVALID_CURSOR` | F | Cursor invalid or expired, cannot be retryed |

## Integration

Follow the [common integration guide](../../../common/README.md) to send the HTTPS request with your chosen language's HTTP client.
