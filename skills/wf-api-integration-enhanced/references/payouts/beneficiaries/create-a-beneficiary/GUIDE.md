# Create a Beneficiary integration guide

See [payloads.schema.json](payloads.schema.json) for the request (root) and response (`#/$defs/response`) fields and descriptions.

## Overview

Register a new payout beneficiary with a bank account or digital wallet. Use the returned unique `beneficiaryId` in future payouts.

## Official documentation

- [create_a_beneficiary official documentation](https://docs.worldfirst.com/wfdocs/api-sdk/create_a_beneficiary)

## Endpoint

`POST /api/open/v1/beneficiaries/create`

## Request headers

| Header | Required | Description |
|--------|----------|-------------|
| `Content-Type` | Yes | `application/json; charset=UTF-8` |
| `Client-Id` | Yes | WF client identifier |
| `Request-Time` | Yes | ISO 8601 |
| `Signature` | Yes | `algorithm=RSA256, keyVersion=2, signature=<urlEncodedBase64>` |

## Request parameters

### BankDetail Main fields

| Field | Type | Description |
|-------|------|-------------|
| `accountHolderName` | UserName | Legal name of account holder |
| `accountNumber` | string | Bank account number |
| `iban` | string | IBAN |
| `bankBIC` | string | SWIFT/BIC Code |
| `routingNumber` | string | Local clearance route. |
| `bankName` | string | Bank name |
| `beneficiaryRegion` | string | beneficial country/area code |
| `beneficiaryDepositType` | string | Type of deposit: `CC` (required), `CP` (fixed-term) |

### WalletDetail Fields

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `accountHolderName` | UserName | Yes | wallet account name of the holder |
| `walletBrandName` | string | Yes | Wallet brand (OVO, GOPAY, ALIPAY et al.) |
| `accountNumber` | string | No | Wallet account or associated cell phone number/mail box |
| `walletAccountType` | string | No | Walk account type WORLDFIRST, ALIPAY) |
| `iban` | string | No | Association IBAN |

### Request example

```json
{
  "region": "US",
  "currency": "USD",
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

## Response parameters

### Response example

```json
{
  "result": {
    "resultCode": "SUCCESS",
    "resultMessage": "success.",
    "resultStatus": "S"
  },
  "id": "202604011001010101",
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

| resultCode | resultStatus | Description |
|------------|--------------|------|
| `SUCCESS` | S | Success |
| `PARAM_ILLEGAL` | F | Invalid parameters |
| `CONTRACT_CHECK_FAIL` | F | Agreement validation failed |
| `RISK_REJECT` | F | Rejected by risk controls |
| `BENEFICIARY_ALREADY_EXISTED` | F | ♪ Beneficiary exists ♪ |
| `USER_NO_PERMISSION` | F | No Permissions |

## Integration

Follow the [common integration guide](../../../common/README.md) to send the HTTPS request with your chosen language's HTTP client.
