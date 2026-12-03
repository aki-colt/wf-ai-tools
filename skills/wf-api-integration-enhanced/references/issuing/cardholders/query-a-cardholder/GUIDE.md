# Query a Cardholder integration guide

See [payloads.schema.json](payloads.schema.json) for the request (root) and response (`#/$defs/response`) fields and descriptions.

## Overview

Get a cardholder's details and review status by ID. Poll this endpoint after creation to check the KYC result. `ACTIVE` permits card issuance, and `FAILED` indicates the review was unsuccessful or the applicant was rejected.

## Official documentation

- [query_a_cardholder official documentation](https://docs.worldfirst.com/wfdocs/api-sdk/query_a_cardholder)
- Embrace value (`CardholderType`, `CardholderStatus`) see [Cardholders Overview](https://docs.worldfirst.com/wfdocs/api-sdk/cardholders_overview)

## Endpoint

`POST /api/open/v1/issuing/cardholders/query`

## Request headers

| Header | Required | Description |
|--------|----------|-------------|
| `Content-Type` | Yes | `application/json; charset=UTF-8` |
| `Client-Id` | Yes | WF client identifier |
| `Request-Time` | Yes | ISO 8601, e.g. `2024-01-15T08:00:00+08:00` |
| `Signature` | Yes | `algorithm=RSA256, keyVersion=2, signature=<urlEncodedBase64>` |

## Request parameters

### Request example

```json
{
  "id": "ch_abc123xyz"
}
```

## Response parameters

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
```

## Error codes

| resultCode | resultStatus | Description | Troubleshooting |
|------------|--------------|------|-----------------|
| `SUCCESS` | S | Query succeeded | — |
| `PARAM_ILLEGAL` | F | Invalid parameters | Confirmed `id` already loaded and formatted correctly |
| `CARDHOLDER_NOT_EXIST` | F | Caldholdr does not exist | ID Mistake or the cardholdr has been deleted, can be confirmed by List Cardholds |
| `AUTHORIZATION_NOT_EXIST` | F | Authorization does not exist | Confirm `account-id` / `access-token` validity of authorization relationship before retry |
| `USER_NOT_EXIST` | F | User does not exist | Try again using the correct user information |
| `UNKNOWN_EXCEPTION` | F | Unknown error | Try again later. If the problem continues to be connected WorldFirst supports |

## Integration

Follow the [common integration guide](../../../common/README.md) to send the HTTPS request with your chosen language's HTTP client.
