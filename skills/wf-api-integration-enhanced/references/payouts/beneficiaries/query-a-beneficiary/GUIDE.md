# Query a Beneficiary integration guide

See [payloads.schema.json](payloads.schema.json) for the request (root) and response (`#/$defs/response`) fields and descriptions.

## Overview

Get complete beneficiary details by ID, including status, account information, and bank or wallet details.

## Official documentation

- [query_a_beneficiary official documentation](https://docs.worldfirst.com/wfdocs/api-sdk/query_a_beneficiary)

## Endpoint

`POST /api/open/v1/beneficiaries/query`

## Request parameters

### Request example

```json
{
  "id": "20260412123235345"
}
```

## Response parameters

Returns the complete Benedict object (same response structure as the new_a_beneficiary).

### Response example

```json
{
  "result": {
    "resultCode": "SUCCESS",
    "resultMessage": "success.",
    "resultStatus": "S"
  },
  "id": "20260412123235345",
  "status": "ACTIVE",
  "createdAt": "2026-03-30T12:08:56+08:00",
  "currency": "USD",
  "region": "US",
  "nickname": "Supplier A",
  "paymentType": "LOCAL",
  "accountType": "BANK_ACCOUNT",
  "entityType": "PERSONAL",
  "relationType": "THIRD_PARTY",
  "bankDetails": {
    "beneficiaryRegion": "US",
    "accountNumber": "50001121",
    "routingNumber": "021000021",
    "bankName": "JPMorgan Chase Bank, NA"
  }
}
```

## Error codes

| resultCode | resultStatus | Description | Troubleshooting |
|------------|--------------|------|----------|
| `SUCCESS` | S | Success | — |
| `PARAM_ILLEGAL` | F | Invalid parameters | Confirm `id` parameter is not empty and does not exceed 64 characters |
| `BENEFICIARY_NOT_FOUND` | F | Beneficiary does not exist | Confirm `id` is correct, and the list benefiaciries can be found correctly ID |
| `PROCESS_FAIL` | F | Business processing failed, please don't try again | Contact WorldFirst Technical support |
| `UN_SUPPORT_BUSINESS` | F | Not supported | Retry after confirming parameter values in support range |
| `USER_NO_PERMISSION` | F | No Permissions | Retry using the authorized account |
| `INVALID_CLIENT` | F | Client invalid | Confirm Clit ID exists and is valid |
| `USER_NOT_EXIST` | F | User does not exist | Retry using a valid user voucher |

## Integration

Follow the [common integration guide](../../../common/README.md) to send the HTTPS request with your chosen language's HTTP client.
