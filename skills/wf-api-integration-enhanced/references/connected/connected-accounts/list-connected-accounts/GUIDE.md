# List Connected Accounts integration guide

See [payloads.schema.json](payloads.schema.json) for the request (root) and response (`#/$defs/response`) fields and descriptions.

## Overview

List connected accounts with cursor pagination. Filter by status and creation time range. Use the list for bulk queries and reconciliation.

## Official documentation

- [list_connected_accounts official documentation](https://docs.worldfirst.com/wfdocs/api-sdk/list_connected_accounts)

## Endpoint

`POST /api/open/v1/accounts/list`

## Request headers

| Header | Required | Description |
|--------|----------|-------------|
| `Content-Type` | Yes | `application/json; charset=UTF-8` |
| `Client-Id` | Yes | WF client identifier |
| `Request-Time` | Yes | ISO 8601, e.g. `2026-04-12T10:00:00+08:00` |
| `Signature` | Yes | `algorithm=RSA256, keyVersion=2, signature=<urlEncodedBase64>` |

## Request parameters

### Cursor pagination

- **Initial request**: No transmission `cursor`, API returns `nextCursor`
- **Follow-up request**: Send the last response to `nextCursor` as `cursor`
- **Last Page**: `nextCursor` is `null`, meaning no more data
- **Sort**: Return records in descending order of `createdAt`

### Request example

```json
{
  "limit": 10,
  "status": "SUCCESS",
  "fromCreatedAt": "2026-04-01T00:00:00+08:00",
  "toCreatedAt": "2026-04-30T23:59:59+08:00"
}
```

> Examples of follow-up requests with cursor:

```json
{
  "limit": 10,
  "cursor": "eyJpZCI6IjIwMjYwNDEw****",
  "status": "SUCCESS",
  "fromCreatedAt": "2026-04-01T00:00:00+08:00",
  "toCreatedAt": "2026-04-30T23:59:59+08:00"
}
```

## Response parameters

### ConnectedAccountRecord Object

| Field | Type | Description |
|-------|------|-------------|
| `id` | string | WorldFirst The only commercial identifier assigned |
| `referenceAccountId` | string | Business identifier on the side of integrator |
| `registrationLegalName` | string | Name of registered legal entity |
| `registrationRegion` | string | Registered country/area (ISO 3166-1 alpha-2 code) |
| `status` | string | Account Register status ((AccountStatus enumeration) |
| `createdAt` | datetime | Account creation time (in ISO 8601 format) |
| `updatedAt` | datetime | Account last update (in ISO 8601 format) |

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
      "id": "2088000000000001",
      "referenceAccountId": "PARTNER_MERCHANT_001",
      "registrationLegalName": "Example Trading Ltd.",
      "registrationRegion": "GB",
      "status": "SUCCESS",
      "createdAt": "2026-04-12T10:00:00+08:00",
      "updatedAt": "2026-04-13T15:30:00+08:00"
    },
    {
      "id": "2088000000000002",
      "referenceAccountId": "PARTNER_MERCHANT_002",
      "registrationLegalName": "Global Commerce Pte Ltd",
      "registrationRegion": "SG",
      "status": "PROCESSING",
      "createdAt": "2026-04-10T08:30:00+08:00",
      "updatedAt": "2026-04-10T08:30:00+08:00"
    }
  ],
  "nextCursor": "eyJpZCI6IjIwMjYwNDEw****"
}
```

## Error codes

| resultCode | resultStatus | Description |
|------------|--------------|------|
| `SUCCESS` | S | Query succeeded |
| `PARAM_ILLEGAL` | F | Parameter is illegal, checking if `limit` is within 1-20, authenticating `cursor` format (if available) |

## Integration

Follow the [common integration guide](../../../common/README.md) to send the HTTPS request with your chosen language's HTTP client.
