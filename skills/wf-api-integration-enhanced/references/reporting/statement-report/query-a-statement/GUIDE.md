# Query a Statement integration guide

See [payloads.schema.json](payloads.schema.json) for the request (root) and response (`#/$defs/response`) fields and descriptions.

## Overview

Get the complete details of a statement by ID, including the transaction amount, fee, exchange rate, fund flow, goods information, and related transactions.

## Official documentation

- [query_a_statement official documentation](https://docs.worldfirst.com/wfdocs/api-sdk/query_a_statement)

## Endpoint

`POST /api/open/v1/statements/query`

## Request headers

| Header | Required | Description |
|--------|----------|-------------|
| `Content-Type` | Yes | `application/json; charset=UTF-8` |
| `Client-Id` | Yes | WF client identifier |
| `Request-Time` | Yes | ISO 8601, e.g. `2026-04-18T10:15:30+08:00` |
| `Signature` | Yes | `algorithm=RSA256, keyVersion=2, signature=<urlEncodedBase64>` |

## Request parameters

### Request example

```json
{
  "id": "STM202604180000****"
}
```

## Response parameters

### Amount Object

| Field | Type | Description |
|-------|------|-------------|
| `currency` | string | Currency code (ISO-4217) |
| `value` | integer | Amount value, MINOR CURRENcy unit (e.g. USD 100.00  value = 10000) |

### ExchangeRate Object

| Field | Type | Description |
|-------|------|-------------|
| `sellCurrency` | string | Sell the currency. |
| `buyCurrency` | string | Buying Currency |
| `rate` | string | Exchange rate value |

### FundFlowDetail Object

| Field | Type | Description |
|-------|------|-------------|
| `payerInfo` | PayerInfo | Payer information       |
| `beneficiaryInfo` | BeneficiaryInfo | Beneficiary information       |
| `paymentExplanation` | string | Additional comments provided by payer  |
| `paymentSubject` | string | Subject of payment        |
| `paymentVoucherNo` | string | Payment certificate number       |

### PayerInfo Object

| Field | Type | Description |
|-------|------|-------------|
| `payerUserId` | string | Unique ID for the payer's WorldFirst. |
| `name` | string | Payer name (disallergic) |
| `accountNo` | string | Payer account (disallergic) |
| `accountType` | string | Payer Account Type |
| `bankName` | string | Payer Bank Name |

### BeneficiaryInfo Object

| Field | Type | Description |
|-------|------|-------------|
| `name` | string | beneficial name (disallergic) |
| `accountNo` | string | beneficial account (disallergic) |
| `accountType` | string | beneficial account type |
| `bankRegion` | string | Beneficiary Account Area |
| `bankName` | string | Bank name |
| `storeName` | string | Bineficial store name |
| `marketplaceName` | string | Name of the integrated platform registration |
| `receiveAccount` | string | Account RA or VA |

### GoodsInfo Object

| Field | Type | Description |
|-------|------|-------------|
| `goodsName` | string | Declaration of trade names      |
| `goodsAmount` | Amount | Declared amount of merchandise      |

### CombinedTransaction Object

| Field               | Type | Description |
|---------------------|------|-------------|
| `transactionAmount` | Amount | Linked transfer amount      |
| `transactedAt`      | datetime | Linked translation time      |
| `transactionId`     | string | Associated transaction only ID   |
| `transactionType`   | string | Linked translation type      |
| `status`            | string | Linked transfer status      |

### Response example

```json
{
  "result": {
    "resultStatus": "S",
    "resultCode": "SUCCESS",
    "resultMessage": "success"
  },
  "id": "STM202604180000****",
  "transactionId": "TXN202604180000****",
  "externalTransactionId": "EXT-ORD-2026-****",
  "transactionType": "TRANSFER",
  "status": "SUCCESS",
  "transactionAmount": { "value": -250000, "currency": "GBP" },
  "originalTransactionAmount": { "value": 260000, "currency": "GBP" },
  "feeAmount": { "value": 10000, "currency": "GBP" },
  "netAmount": { "value": 250000, "currency": "GBP" },
  "discountFeeAmount": { "value": 500, "currency": "GBP" },
  "originalFeeAmount": { "value": 10500, "currency": "GBP" },
  "receiveAmount": { "value": 2125000, "currency": "CNY" },
  "balanceAmount": { "value": 1820030, "currency": "GBP" },
  "balanceType": "NORMAL_BALANCE",
  "exchangeRate": { "sellCurrency": "GBP", "buyCurrency": "CNY", "rate": "8.5000" },
  "fundFlowDetail": {
    "payerInfo": {
      "payerUserId": "****",
      "name": "Acme Corp ****",
      "accountNo": "****5678",
      "accountType": "BANK_ACCOUNT",
      "bankName": "Barclays Bank"
    },
    "beneficiaryInfo": {
      "name": "Global Trade Inc.",
      "accountNo": "****1234",
      "accountType": "BANK_ACCOUNT",
      "bankRegion": "CN",
      "bankName": "Bank of China",
      "storeName": "**** Store",
      "marketplaceName": "**** Marketplace",
      "receiveAccount": "****5678"
    },
    "paymentExplanation": "Goods payment",
    "paymentSubject": "Goods Payment",
    "paymentVoucherNo": "VCH-2026-****"
  },
  "combinedTransactions": [
    {
      "transactionAmount": { "value": -10000, "currency": "GBP" },
      "transactedAt": "2026-04-18T09:15:01+08:00",
      "transactionId": "TXN202604180001****",
      "transactionType": "CHARGE",
      "status": "SUCCESS"
    }
  ],
  "reference": "Payment for PO-****",
  "description": "Cross-border trade payment",
  "transactedAt": "2026-04-18T09:15:00+08:00"
}
```

## Error codes

| resultCode | resultStatus | Description | Troubleshooting |
|------------|--------------|------|-----------------|
| `SUCCESS` | S | Query succeeded | — |
| `PARAM_ILLEGAL` | F | Invalid parameters | Validation `id` is valid status ID for List Statements returns |
| `PROCESS_FAIL` | F | Business processing failed, cannot be retested | Verify whether the vendor has the corresponding authority |
| `USER_NOT_EXIST` | F | User does not exist | Verify whether the merchant account is valid and activated |
| `SYSTEM_ERROR` | F | System error, not retry | Try again later. |
| `SERVICE_NOT_ALLOWED` | F | Service not allowed | Contact WorldFirst Support |
| `CURRENCY_NOT_SUPPORT` | F | Unsupported currency | Check whether the currency of the transaction is supported |
| `CONTRACT_CHECK_FAIL` | F | Agreement validation failed | Verify whether the vendor contract contains status query rights |
| `ACCESS_TOKEN_EXPIRED` | F | Accessing the token expired | Retry after refreshing OAuth 's access token |
| `AUTHORIZATION_NOT_EXIST` | F | Delegation does not exist | Verify whether the `account-id` belongs to the current platform vendor |

## Integration

Follow the [common integration guide](../../../common/README.md) to send the HTTPS request with your chosen language's HTTP client.
