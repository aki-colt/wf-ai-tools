# List Global Accounts integration guide

See [payloads.schema.json](payloads.schema.json) for the request (root) and response (`#/$defs/response`) fields and descriptions.

## Overview

List global accounts with cursor pagination. Filter by bank region, status, receiving capability, and creation time range.

## Official documentation

- [list_global_accounts official documentation](https://docs.worldfirst.com/wfdocs/api-sdk/list_global_accounts)

## Endpoint

`POST /api/open/v1/globalAccounts/list`

## Request headers

| Header | Required | Description |
|--------|----------|-------------|
| `Content-Type` | Yes | `application/json; charset=UTF-8` |
| `Client-Id` | Yes | WF client identifier |
| `Request-Time` | Yes | ISO 8601, e.g. `2024-01-01T12:08:56+08:00` |
| `Signature` | Yes | `algorithm=RSA256, keyVersion=2, signature=<urlEncodedBase64>` |

## Request parameters

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `limit` | integer | Yes | Number of records per page, range 1-20 |

### supportedFeatures Filter object

Reuse `RequiredFeature` object structure, filtered to open collection capacity.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `currency` | string | Yes | Currency code (ISO-4217) |
| `paymentType` | string | No | Payment method: `LOCAL` (local liquidation) or `CROSS` (cross-border remittance) |

### Cursor pagination

- **Initial request**: No transmission `cursor`, API returns `nextCursor`
- **Follow-up request**: Send the last response to `nextCursor` as `cursor`
- **Last Page**: `nextCursor` is `null`, meaning no more data

### Request example

```json
{
  "bankRegion": "US",
  "status": "ACTIVE",
  "supportedFeatures": [{ "currency": "USD" }],
  "cursor": "",
  "limit": 20
}
```

## Response parameters

| Field | Type | Description |
|-------|------|-------------|
| `nextCursor` | string | Next Cursor, Last Page is `null` |
| `prevCursor` | string | Previous Cursor, first page is `null` |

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
      "id": "2026032519121000470000009473",
      "accountName": "Sandbox Business",
      "nickName": "USD in US for Subsidiary Company ABC",
      "accountType": "CHECKING",
      "status": "ACTIVE",
      "accountNumber": "8484346726",
      "iban": "IVAJPNIUM201000002",
      "swiftCode": "CMFGUS33",
      "institution": {
        "branchCode": "",
        "bankName": "Example Bank Ltd",
        "bankRegion": "US"
      },
      "requiredFeatures": [
        { "currency": "USD", "paymentType": "LOCAL" }
      ],
      "supportedFeatures": [
        {
          "type": "RECEIVING",
          "currency": "USD",
          "paymentNetwork": "ACH",
          "routingCodes": [{ "type": "ACH", "value": "026073150" }],
          "paymentType": "LOCAL"
        }
      ],
      "createdAt": "2026-03-30T12:08:56+08:00"
    }
  ],
  "nextCursor": "",
  "prevCursor": ""
}
```

> The complete field structure for each element in the items is consistent with the query_a_global_account response, as detailed in [create_a_global_account GUIDE](../create-a-global-account/GUIDE.md).

## Error codes

| resultCode | resultStatus | Description | Troubleshooting |
|------------|--------------|------|----------|
| `SUCCESS` | S | Success | — |
| `PARAM_ILLEGAL` | F | Invalid parameters | Check if filter conditions are valid, whether `limit` is between 1-20 |
| `PERMISSION_DENIED` | F | No Permissions | Verify whether there is authority to execute this operation |

## Integration

Follow the [common integration guide](../../../common/README.md) to send the HTTPS request with your chosen language's HTTP client.
