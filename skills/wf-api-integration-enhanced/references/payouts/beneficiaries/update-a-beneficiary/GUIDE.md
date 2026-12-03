# Update a Beneficiary integration guide

See [payloads.schema.json](payloads.schema.json) for the request (root) and response (`#/$defs/response`) fields and descriptions.

## Overview

Update an `ACTIVE` beneficiary. Send only the fields you want to change. Omitted fields keep their current values.

## Official documentation

- [update_a_beneficiary official documentation](https://docs.worldfirst.com/wfdocs/api-sdk/update_a_beneficiary)

## Endpoint

`POST /api/open/v1/beneficiaries/update`

## Request parameters

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `paymentTypeList` | array[string] | No | Sets the list of supported pay methods: `LOCAL`, `CROSS` |
| `walletDetails` | WalletDetail | No | Updated Wallet account details (to be sent only if wallet information has to be modified) |

### Request example

```json
{
  "id": "20260401123123124",
  "paymentTypeList": ["LOCAL"],
  "bankDetails": {
    "accountNumber": "50001121",
    "routingNumber": "021000021",
    "bankName": "JPMorgan Chase Bank, NA"
  }
}
```

## Response parameters

Returns the full updated version of the Benedict object.

| Field | Type | Description |
|-------|------|-------------|
| `walletDetails` | WalletDetail | Walk account details (returned when `accountType` `DIGITAL_WALLET`) |

### Response example

```json
{
  "result": {
    "resultCode": "SUCCESS",
    "resultMessage": "success",
    "resultStatus": "S"
  },
  "id": "20260401123123124",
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
| `INVALID_PARAMETER` | F | parameter invalid | Check request parameter format and valid value |
| `BENEFICIARY_NOT_FOUND` | F | Beneficiary does not exist | Confirm `id` is correct, and the list benefiaciries can be found correctly ID |
| `BENEFICIARY_STATUS_INVALID` | F | Payee status is not ACTIVE, cannot be updated | Only `ACTIVE` status can be updated, first checking to confirm current status |
| `INVALID_BANK_CODE` | F | Bank code not registered | Confirm bank route number or BIC valid and supported |

## Integration

Follow the [common integration guide](../../../common/README.md) to send the HTTPS request with your chosen language's HTTP client.
