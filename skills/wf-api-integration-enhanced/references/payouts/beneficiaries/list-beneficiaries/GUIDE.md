# List Beneficiaries integration guide

See [payloads.schema.json](payloads.schema.json) for the request (root) and response (`#/$defs/response`) fields and descriptions.

## Overview

List beneficiaries with cursor pagination and filters. Pages can be traversed in either direction.

## Official documentation

- [list_beneficiaries official documentation](https://docs.worldfirst.com/wfdocs/api-sdk/list_beneficiaries)

## Endpoint

`POST /api/open/v1/beneficiaries/list`

## Request parameters

### Request example

```json
{
  "limit": 10,
  "accountType": "BANK_ACCOUNT",
  "entityType": "PERSONAL",
  "relationType": "THIRD_PARTY"
}
```

## Response parameters

| Field | Type | Description |
|-------|------|-------------|
| `nextCursor` | string | Next Cursor, Last Page is `null` |
| `prevCursor` | string | Previous Cursor, first page `null` |

### Response example

```json
{
  "result": {
    "resultCode": "SUCCESS",
    "resultMessage": "success",
    "resultStatus": "S"
  },
  "items": [
    {
      "id": "20260401123123123",
      "status": "ACTIVE",
      "createdAt": "2026-03-30T12:08:56+08:00",
      "nickname": "Supplier A",
      "currency": "USD",
      "region": "US",
      "paymentType": "LOCAL",
      "accountType": "BANK_ACCOUNT",
      "entityType": "PERSONAL",
      "relationType": "THIRD_PARTY",
      "bankDetails": {
        "beneficiaryRegion": "US",
        "accountNumber": "123243253511",
        "routingNumber": "021000021",
        "bankName": "JPMorgan Chase Bank, NA"
      }
    }
  ],
  "prevCursor": null,
  "nextCursor": "eyJpZCI6fafafsf12313"
}
```

## Error codes

| resultCode | resultStatus | Description | Troubleshooting |
|------------|--------------|------|----------|
| `SUCCESS` | S | Success | — |
| `PARAM_ILLEGAL` | F | Invalid parameters | Check filter parameter formatting (`currencyList` needs ISO 4217, `accountNumber` and `iban` rules) |
| `PROCESS_FAIL` | F | Business processing failed, please don't try again | Contact WorldFirst Support |
| `BENEFICIARY_NOT_FOUND` | F | Beneficiary does not exist | Relaxing search conditions |
| `UN_SUPPORT_BUSINESS` | F | Not supported | Retry after confirming parameter values in support range |
| `USER_NO_PERMISSION` | F | No Permissions | Retry using the authorized account |
| `INVALID_CLIENT` | F | Client invalid | Confirm Clit ID exists and is valid |
| `USER_NOT_EXIST` | F | User does not exist | Retry using a valid user voucher |

## Integration

Follow the [common integration guide](../../../common/README.md) to send the HTTPS request with your chosen language's HTTP client.
