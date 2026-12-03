# Create a Settlement integration guide

See [payloads.schema.json](payloads.schema.json) for the request (root) and response (`#/$defs/response`) fields and descriptions.

## Overview

Execute an FX settlement. For `SPOT`, supply a valid `quoteId` from the Quote API. For `FORWARD` and `UNFUNDED_SPOT`, supply a `dealId` and specify a sell or buy amount. Use `requestId` as the idempotency key to prevent duplicate settlements.

## Official documentation

- [create_a_settlement official documentation](https://docs.worldfirst.com/wfdocs/api-sdk/create_a_settlement)

## Endpoint

`POST /api/open/v1/fx/settlements/create`

## Request headers

| Header | Required | Description |
|--------|----------|-------------|
| `Content-Type` | Yes | `application/json; charset=UTF-8` |
| `Client-Id` | Yes | WF client identifier |
| `Request-Time` | Yes | ISO 8601, e.g. `2026-04-02T04:09:30+08:00` |
| `Signature` | Yes | `algorithm=RSA256, keyVersion=2, signature=<urlEncodedBase64>` |

## Request parameters

### Beneficiary Object

| Field | Type | Required | Description |
|-------|------|---------|-------------|
| `beneficiaryId` | string | Conditional | beneficial unique identifier, required when `accountType` is BANK_ACCOUNT |
| `accountType` | string | Yes | Payee account type, support `BANK_ACCOUNT` (to be filled when providing beneficial) |

### Example of request (SPOT settlement)

```json
{
  "requestId": "SR20260402001",
  "quoteId": "QT202604021208001"
}
```

### Example of request (FORWARD/UNFUNDED_SPOT settlement)

```json
{
  "requestId": "SR20260402002",
  "dealId": "DEAL20260402001",
  "sellAmount": {
    "currency": "USD",
    "value": 10000
  },
  "settlementDate": "2026-04-04"
}
```

## Response parameters

### SettlementQuote Object

| Field | Type | Description |
|-------|------|-------------|
| `quoteId` | string | Quote Unique Identifier |
| `currencyPair` | string | Currency pair, ISO 4217 format (e.g. USD/HKD) |
| `clientRate` | decimal | Client exthange rate, up to 8-bit decimal |
| `effectiveAt` | datetime | Quote Entry into Force Time (in ISO 8601 format) |
| `expiresAt` | datetime | Quote interpretation time (in ISO 8601 format) |

### Response example

```json
{
  "result": {
    "resultCode": "SUCCESS",
    "resultMessage": "success",
    "resultStatus": "S"
  },
  "id": "STL20260402001",
  "sellAmount": {
    "currency": "USD",
    "value": 10000
  },
  "buyAmount": {
    "currency": "HKD",
    "value": 77850
  },
  "quote": {
    "quoteId": "QT202604021208001",
    "currencyPair": "USD/HKD",
    "clientRate": "7.78500000",
    "effectiveAt": "2026-04-02T04:08:56Z",
    "expiresAt": "2026-04-02T04:09:56Z"
  },
  "status": "SUCCESS",
  "createdAt": "2026-04-02T04:08:58Z",
  "settledAt": "2026-04-02T04:08:58Z"
}
```

## Error codes

| resultCode | resultStatus | Description | Troubleshooting |
|------------|--------------|------|-----------------|
| `SUCCESS` | S | Create successful | — |
| `UNKNOWN_EXCEPTION` | U | Unknown error | Contact WorldFirst Technical support |
| `PROCESS_FAIL` | F | Process Failed | Try again after a short delay, contact support if the problem continues |
| `PARAM_ILLEGAL` | F | Invalid parameters | Check if all required parameters are available and formatted correctly |
| `USER_NOT_EXIST` | F | User does not exist | Validate API certificates and business accounts |
| `AUTHORIZATION_NOT_EXIST` | F | Delegation does not exist | Ensure API Key has FX clearance |
| `FX_SETTLEMENT_DATE_NOT_SUPPORTED` | F | Settlement date not supported | Select the valid settlement date within the range of support |
| `FX_QUOTE_EXPIRED` | F | Quote Expired | Obtain a fresh quote, then retry the settlement request. |
| `FX_SETTLEMENT_INCONSISTENT_WITH_DEAL_ORDER` | F | Settlement details are not consistent with transaction order | Confirmation of sales/purchases and currency consistency with transactions |
| `FX_SETTLEMENT_METHOD_NOT_SUPPORTED` | F | Settlement not supported | Identification of settlement types and parameters |
| `FX_SETTLEMENT_BENEFICIARY_NOT_EXISTED` | F | Beneficiary does not exist | Validate beneficial ID and account type |
| `FX_SETTLEMENT_AMOUNT_EXCEED_DEAL_AMOUNT` | F | Settlement in excess of transaction amount | Reduction in settlement to the balance of the transaction |

## Integration

Follow the [common integration guide](../../../common/README.md) to send the HTTPS request with your chosen language's HTTP client.
