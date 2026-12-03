# Create a Global Account integration guide

See [payloads.schema.json](payloads.schema.json) for the request (root) and response (`#/$defs/response`) fields and descriptions.

## Overview

Open a global account. Specify the bank region and receiving capabilities, including currency and payment method. The new account can receive funds through local clearing and cross-border transfers.

## Official documentation

- [create_a_global_account official documentation](https://docs.worldfirst.com/wfdocs/api-sdk/create_a_global_account)

## Endpoint

`POST /api/open/v1/globalAccounts/create`

## Request headers

| Header | Required | Description |
|--------|----------|-------------|
| `Content-Type` | Yes | `application/json; charset=UTF-8` |
| `Client-Id` | Yes | WF client identifier |
| `Request-Time` | Yes | ISO 8601, e.g. `2024-01-01T12:08:56+08:00` |
| `Signature` | Yes | `algorithm=RSA256, keyVersion=2, signature=<urlEncodedBase64>` |

## Request parameters

### RequiredFeature Object

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `currency` | string | Yes | Currency code (ISO-4217), e.g. `USD`, `EUR` |
| `paymentType` | string | Yes | Payment method: `LOCAL` (local liquidation) or `CROSS` (cross-border remittance) |

### Request example

```json
{
  "requestId": "f18d0117-095a-4782-a8f1-eeb16c3be3b4",
  "bankRegion": "US",
  "nickName": "USD in US for Subsidiary Company ABC",
  "requiredFeatures": [
    { "currency": "USD", "paymentType": "LOCAL" },
    { "currency": "USD", "paymentType": "CROSS" }
  ]
}
```

## Response parameters

### Institution Object

| Field | Type | Description |
|-------|------|-------------|
| `bankAddress` | string | Bank address |
| `branchCode` | string | Branch code |
| `bankName` | string | Bank name |
| `bankRegion` | string | Region in which the bank is located (ISO 3166) |

### SupportedFeature Object

| Field | Type | Description |
|-------|------|-------------|
| `type` | string | Capacity type, e.g. `RECEIVING` |
| `currency` | string | Currency code |
| `paymentNetwork` | string | Pay network, e.g. `ACH`, `SWIFT`, `SEPA` |
| `routingCodes` | array[RoutingCode] | Route Code List |
| `paymentType` | string | Payment method: `LOCAL` or `CROSS` |

### RoutingCode Object

| Field | Type | Description |
|-------|------|-------------|
| `type` | string | Route code type, e.g. `ACH`, `SWIFT`, `SORT_CODE` |
| `value` | string | Route Code Value |

### Response example

```json
{
  "result": {
    "resultCode": "SUCCESS",
    "resultMessage": "success",
    "resultStatus": "S"
  },
  "id": "2026032519121000470000009473",
  "accountName": "Sandbox Business",
  "nickName": "USD in US for Subsidiary Company ABC",
  "accountType": "CHECKING",
  "status": "ACTIVE",
  "accountNumber": "8484346726",
  "iban": "GB82XXXX0000012345678900",
  "swiftCode": "CMFGUS33",
  "institution": {
    "bankAddress": "",
    "branchCode": "",
    "bankName": "Example Bank Ltd",
    "bankRegion": "US"
  },
  "requiredFeatures": [
    { "currency": "USD", "paymentType": "LOCAL" },
    { "currency": "USD", "paymentType": "CROSS" }
  ],
  "supportedFeatures": [
    {
      "type": "RECEIVING",
      "currency": "USD",
      "paymentNetwork": "ACH",
      "routingCodes": [{ "type": "ACH", "value": "026073150" }],
      "paymentType": "LOCAL"
    },
    {
      "type": "RECEIVING",
      "currency": "USD",
      "paymentNetwork": "SWIFT",
      "routingCodes": [{ "type": "SWIFT", "value": "CMFGUS33" }],
      "paymentType": "CROSS"
    }
  ],
  "createdAt": "2026-03-30T12:08:56+08:00"
}
```

## Error codes

| resultCode | resultStatus | Description | Troubleshooting |
|------------|--------------|------|----------|
| `SUCCESS` | S | Success | — |
| `INVALID_ARGUMENT` | F | Invalid parameters | Check whether `bankRegion` is in ISO 3166 format, `requiredFeatures` is empty, `paymentType` is supported |
| `ACCOUNT_STATUS_INVALID` | F | Account status not supported | Only ACTIVE or PROCESSING accounts may be modified |
| `REGION_NOT_SUPPORTED` | F | Not supported | Check if `bankRegion` is supported ISO 3166 two codes |
| `ACCOUNT_VERIFICATION_REQUIRED` | F | Account verification is required | Complete account validation before opening global accounts |
| `REPEAT_REQUEST` | F | requestId Used | Use only `requestId` (e.g. UUID) for each request |
| `PARAM_ILLEGAL` | F | Invalid parameters | Check `bankRegion` format, `requiredFeatures` at least one element |
| `ACCOUNT_AUTHORIZATION_REQUIRED` | F | Account not authorized | Contact support team gives access |
| `PERMISSION_DENIED` | F | No Permissions | Verify whether there is authority to execute this operation |

## Integration

Follow the [common integration guide](../../../common/README.md) to send the HTTPS request with your chosen language's HTTP client.
