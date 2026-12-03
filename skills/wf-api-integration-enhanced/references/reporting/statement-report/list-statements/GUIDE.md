# List Statements integration guide

See [payloads.schema.json](payloads.schema.json) for the request (root) and response (`#/$defs/response`) fields and descriptions.

## Overview

List statements with cursor pagination. Filter by transaction type, currency, balance type, and transaction time range. Use this endpoint for reconciliation and auditing.

## Official documentation

- [list_statements official documentation](https://docs.worldfirst.com/wfdocs/api-sdk/list_statements)

## Endpoint

`POST /api/open/v1/statements/list`

## Request headers

| Header | Required | Description |
|--------|----------|-------------|
| `Content-Type` | Yes | `application/json; charset=UTF-8` |
| `Client-Id` | Yes | WF client identifier |
| `Request-Time` | Yes | ISO 8601, e.g. `2026-04-23T10:15:30+08:00` |
| `Signature` | Yes | `algorithm=RSA256, keyVersion=2, signature=<urlEncodedBase64>` |

## Request parameters

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `limit` | integer | Yes | Number of records per page, range of values 1-100, default 20 |
| `fromTransactAt` | datetime | No | Start of transaction time range (in ISO 8601 format, including), must be used in conjunction with `toTransactAt`, with a maximum time span of 100 days |
| `toTransactAt` | datetime | No | End of transaction time frame (in ISO 8601 format, not included), must be used in conjunction with `fromTransactAt` |

### Cursor pagination

- **Initial request**: No transmission `cursor`, API returns `nextCursor`
- **Follow-up request**: Send the last response to `nextCursor` as `cursor`
- **Last Page**: `nextCursor` is `null`, meaning no more data
- **Sort**: Return records in descending order of `transactedAt`

### Request example

```json
{
  "limit": 20,
  "fromTransactAt": "2026-04-01T00:00:00+08:00",
  "toTransactAt": "2026-04-23T23:59:59+08:00",
  "transactionTypes": ["TRANSFER", "COLLECTION"],
  "currencies": ["USD", "GBP"],
  "balanceTypes": ["NORMAL_BALANCE"]
}
```

> Examples of follow-up requests with cursor:

```json
{
  "limit": 20,
  "cursor": "eyJpZCI6IlNUTTIwMjYwNDE4****",
  "fromTransactAt": "2026-04-01T00:00:00+08:00",
  "toTransactAt": "2026-04-23T23:59:59+08:00",
  "transactionTypes": ["TRANSFER", "COLLECTION"],
  "currencies": ["USD", "GBP"],
  "balanceTypes": ["NORMAL_BALANCE"]
}
```

## Response parameters

| Field | Type | Description |
|-------|------|-------------|
| `prevCursor` | string | Previous Cursor, first page is `null` |

### StatementRecord Object

| Field | Type | Description |
|-------|------|-------------|
| `id` | string | State unique identification |
| `transactionType` | string | Transaction type (enumerate TransactionType) |
| `status` | string | State status (StatementStatus enumeration) |
| `transactionAmount` | Amount | Transaction amount, positive number recorded and negative number accounted for |
| `originalTransactionAmount` | Amount | Fee before deducting original transaction amount |
| `feeAmount` | Amount | WorldFirst Collected feed |
| `netAmount` | Amount | Fee net amount after deduction |
| `balanceAmount` | Amount | Post-trading account balances |
| `balanceType` | string | Balance type (enumeration BalanceType) |
| `feeItemType` | string | Feed item type, return only when `transactionType` is `CHARGE` |
| `exchangeRate` | ExchangeRate | Exchange rate information, returned only on currency conversion |
| `fundFlowDetail` | FundFlowDetail | Details of financial flows |
| `transactedAt` | datetime | Transaction Time (in ISO 8601 format) |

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
| `payerInfo` | PayerInfo | Payer information |
| `beneficiaryInfo` | BeneficiaryInfo | Beneficiary information |

### PayerInfo Object

| Field | Type | Description |
|-------|------|-------------|
| `name` | string | Payer name (disallergic) |

### BeneficiaryInfo Object

| Field | Type | Description |
|-------|------|-------------|
| `name` | string | beneficial name (disallergic) |

### Response example

```json
{
  "result": {
    "resultStatus": "S",
    "resultCode": "SUCCESS",
    "resultMessage": "success"
  },
  "items": [
    {
      "id": "STM202604230000****",
      "transactionType": "COLLECTION",
      "status": "SUCCESS",
      "transactionAmount": { "value": 1500000, "currency": "USD" },
      "originalTransactionAmount": { "value": 1500000, "currency": "USD" },
      "balanceAmount": { "value": 5230050, "currency": "USD" },
      "balanceType": "NORMAL_BALANCE",
      "fundFlowDetail": {
        "payerInfo": { "name": "Acme Corp ****" },
        "beneficiaryInfo": { "name": "Global Trade Inc." }
      },
      "transactedAt": "2026-04-20T14:30:00+08:00"
    }
  ],
  "nextCursor": "eyJpZCI6IlNUTTIwMjYwNDE4****",
  "prevCursor": null
}
```

## Error codes

| resultCode | resultStatus | Description | Troubleshooting |
|------------|--------------|------|-----------------|
| `SUCCESS` | S | Query succeeded | — |
| `PARAM_ILLEGAL` | F | Invalid parameters | Check `limit` range (1–100), authenticate date format and time span (~100 days) |
| `PROCESS_FAIL` | F | Business processing failed, cannot be retested | Verify whether the vendor has the corresponding authority |
| `USER_NOT_EXIST` | F | User does not exist | Verify whether the merchant account is valid and activated |
| `SYSTEM_ERROR` | F | System error, not retry | Try again later. |
| `SERVICE_NOT_ALLOWED` | F | Service not allowed | Contact WorldFirst Support |
| `CURRENCY_NOT_SUPPORT` | F | Unsupported currency | Remove not supported currency from `currencies` |
| `CONTRACT_CHECK_FAIL` | F | Agreement validation failed | Verify whether the vendor contract contains status query rights |
| `ACCESS_TOKEN_EXPIRED` | F | Accessing the token expired | Retry after refreshing OAuth 's access token |
| `AUTHORIZATION_NOT_EXIST` | F | Delegation does not exist | Verify whether the `account-id` belongs to the current platform vendor |

## Integration

Follow the [common integration guide](../../../common/README.md) to send the HTTPS request with your chosen language's HTTP client.
