# Query a Deposit integration guide

See [payloads.schema.json](payloads.schema.json) for the request (root) and response (`#/$defs/response`) fields and descriptions.

## Overview

Get the complete details of a deposit by ID, including source and credited amounts, fees, exchange rates, and the payer's payment method.

## Official documentation

- [query_a_deposit official documentation](https://docs.worldfirst.com/wfdocs/api-sdk/query_a_deposit)

## Endpoint

`POST /api/open/v1/deposits/query`

## Request headers

| Header | Required | Description |
|--------|----------|-------------|
| `Content-Type` | Yes | `application/json; charset=UTF-8` |
| `Client-Id` | Yes | WF client identifier |
| `Request-Time` | Yes | ISO 8601, e.g. `2026-05-22T10:15:30+08:00` |
| `Signature` | Yes | `algorithm=RSA256, keyVersion=2, signature=<urlEncodedBase64>` |

## Request parameters

### Request example

```json
{
  "id": "dep_2026051901HJK7N"
}
```

## Response parameters

### Quote Object

| Field | Type | Description |
|-------|------|-------------|
| `currencyPair` | string | Exchange ratte pair, separated by two ISO 4217 letters (e.g. EUR/USD) |
| `clientRate` | string | Exchange rate applied to this deposit |

### InitiatingPaymentMethod Object

| Field | Type | Description |
|-------|------|-------------|
| `paymentAccountType` | string | Payer Account Type: BANK_ACCOUNT or DIGITAL_WALLET |
| `bankDetails` | BankDetail | Bank account details, return when paymentAccountType is BANK_ACCOUNT |
| `walletDetails` | WalletDetail | Number Wallet Details, returns when paymentAccountType is DIGITAL_WALLET |

### BankDetail Object

| Field | Type | Description |
|-------|------|-------------|
| `accountHolderName` | UserName | Name of account holder |
| `accountNumber` | string | Bank account number (disallergic) |
| `bankBIC` | string | SWIFT/BIC Code |
| `bankName` | string | Bank name |

### WalletDetail Object

| Field | Type | Description |
|-------|------|-------------|
| `accountHolderName` | UserName | Name of account holder |
| `walletBrandName` | string | Digital Wallet Brand ((WalletBrandName enumerates) |
| `accountNumber` | string | Wallet account number (disallergic) |

### UserName Object

| Field | Type | Description |
|-------|------|-------------|
| `firstName` | string | Name (given name) |
| `middleName` | string | Intermediate name |
| `lastName` | string | (family name) |
| `fullName` | string | Full Name |

### ReceiveMethod Object

| Field | Type | Description |
|-------|------|-------------|
| `type` | string | Recital account type: VA (Global Account) or RA (Receiving Account) |
| `accountNumber` | string | Collection account number (disallergic) |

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
      "accountHolderName": { "fullName": "Wei Zhang", "firstName": "Wei", "lastName": "Zhang" },
      "accountNumber": "6225********1234",
      "bankBIC": "BKCHCNBJ"
    }
  },
  "receiveMethod": {
    "type": "VA",
    "accountNumber": "8400********5678"
  },
  "reference": "Invoice INV-2026-001",
  "createdAt": "2026-05-22T10:15:30+08:00",
  "succeededAt": "2026-05-22T14:20:00+08:00"
}
```

## Error codes

| resultCode | resultStatus | Description |
|------------|--------------|------|
| `SUCCESS` | S | Query succeeded |
| `DEPOSIT_NOT_FOUND` | F | Deposits do not exist or do not have access rights, cannot be re-tested |
| `INVALID_PARAMETER` | F | Parameter is illegal, cannot be retryed |

## Integration

Follow the [common integration guide](../../../common/README.md) to send the HTTPS request with your chosen language's HTTP client.
