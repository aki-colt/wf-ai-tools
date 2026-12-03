# List Cardholders integration guide

See [payloads.schema.json](payloads.schema.json) for the request (root) and response (`#/$defs/response`) fields and descriptions.

## Overview

List cardholders for the current account with cursor pagination. Filter by status to reconcile cardholder records or find pending or approved cardholders in bulk.

## Official documentation

- [list_cardholders official documentation](https://docs.worldfirst.com/wfdocs/api-sdk/list_cardholders)
- Embrace value (`CardholderType`, `CardholderStatus`) see [Cardholders Overview](https://docs.worldfirst.com/wfdocs/api-sdk/cardholders_overview)

## Endpoint

`POST /api/open/v1/issuing/cardholders/list`

## Request headers

| Header | Required | Description |
|--------|----------|-------------|
| `Content-Type` | Yes | `application/json; charset=UTF-8` |
| `Client-Id` | Yes | WF client identifier |
| `Request-Time` | Yes | ISO 8601, e.g. `2024-01-15T08:00:00+08:00` |
| `Signature` | Yes | `algorithm=RSA256, keyVersion=2, signature=<urlEncodedBase64>` |

## Request parameters

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `limit` | integer | Yes | Number of records per page, range of values 1-50. Default when not transmitted 20 |

### Cursor pagination

- **Initial request**: No transmission `cursor`, API returns `nextCursor`
- **Follow-up request**: Send the last response to `nextCursor` as `cursor`
- **Last Page**: Responding **Do Not Return** `nextCursor`, using its missing mark as the end of the result set
- **totalCount**: Returns only when search conditions allow, **Not at all.** for page break control

### Request example

```json
{
  "status": "ACTIVE",
  "limit": 20
}
```

> Examples of follow-up requests with cursor:

```json
{
  "status": "ACTIVE",
  "limit": 20,
  "cursor": "eyJsYXN0SWQiOiJjaF9hYmMxMjN4eXoifQ=="
}
```

## Response parameters

### CardholderRecord Object

The field corresponds to the query_a_cardholder response.

| Field | Type | Description |
|-------|------|-------------|
| `id` | string | Caldholdr unique identifier, max. 64 characters |
| `type` | string | Cardholdr Type (CardholderType Embrace) |
| `status` | string | Caldholder Current Status (CardholderStatus Enumeration) |
| `personInfo` | PersonInfo | Cardholdr Personal Information |
| `nationality` | string | Cardholdr Nationality, ISO 3166-1 alpha-3 Tri-letter country code |
| `createdAt` | datetime | Cardholdr creation time (in ISO 8601 format) |

### PersonInfo Object

| Field | Type | Description |
|-------|------|-------------|
| `userName` | UserName | Cardholdr name, see Data Times |
| `dateOfBirth` | string | Date of birth, format `yyyy-MM-dd` |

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
      "id": "ch_abc123xyz",
      "type": "EMPLOYEE",
      "status": "ACTIVE",
      "personInfo": {
        "userName": {
          "firstName": "San",
          "lastName": "Zhang",
          "fullName": "San Zhang"
        },
        "dateOfBirth": "1990-06-15"
      },
      "nationality": "CHN",
      "createdAt": "2024-01-15T08:00:00Z"
    }
  ],
  "nextCursor": "eyJsYXN0SWQiOiJjaF9hYmMxMjN4eXoifQ==",
  "totalCount": 42
}
```

## Error codes

| resultCode | resultStatus | Description | Troubleshooting |
|------------|--------------|------|-----------------|
| `SUCCESS` | S | Query succeeded | — |
| `PARAM_ILLEGAL` | F | Invalid parameters | Confirm value `limit` between 1-50 and `status` supported |
| `AUTHORIZATION_NOT_EXIST` | F | Authorization does not exist | Confirm `account-id` / `access-token` validity of authorization relationship before retry |
| `USER_NOT_EXIST` | F | User does not exist | Try again using the correct user information |
| `UNKNOWN_EXCEPTION` | F | Unknown error | Try again later. If the problem continues to be connected WorldFirst supports |

## Integration

Follow the [common integration guide](../../../common/README.md) to send the HTTPS request with your chosen language's HTTP client.
