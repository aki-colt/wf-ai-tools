# Create a Cardholder integration guide

See [payloads.schema.json](payloads.schema.json) for the request (root) and response (`#/$defs/response`) fields and descriptions.

## Overview

Register a cardholder and submit identity documents for KYC review. The initial status is always `PENDING`. Poll the query endpoint for the result and issue a card only after the status reaches `ACTIVE`.

## Official documentation

- [create_a_cardholder official documentation](https://docs.worldfirst.com/wfdocs/api-sdk/create_a_cardholder)
- Embrace value (`CardholderType`, `CardholderStatus`) see [Cardholders Overview](https://docs.worldfirst.com/wfdocs/api-sdk/cardholders_overview)

## Endpoint

`POST /api/open/v1/issuing/cardholders/create`

## Request headers

| Header | Required | Description |
|--------|----------|-------------|
| `Content-Type` | Yes | `application/json; charset=UTF-8` |
| `Client-Id` | Yes | WF client identifier |
| `Request-Time` | Yes | ISO 8601, e.g. `2024-01-15T08:00:00+08:00` |
| `Signature` | Yes | `algorithm=RSA256, keyVersion=2, signature=<urlEncodedBase64>` |

## Request parameters

### PersonInfo Object

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `userName` | UserName | Yes | Cardholdr name, see Data Times |
| `dateOfBirth` | string | Yes | Date of birth, format `yyyy-MM-dd` |

### Identification Object

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `fileList` | array[IdentificationFile] | Yes | List of uploaded supporting documents. `EMPLOYEE` and `SHAREHOLDER` must contain identification documents, relationship proof is optional but recommended. WorldFirst identifies files in list order with the rules of operations |

### IdentificationFile Object

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `fileKey` | string | Yes | File returned from file upload interface key. The supporting material files need to be uploaded before the returned key is entered here |
| `fileName` | string | Yes | Original filename (including extension), e.g. `passport_front.jpg` |

### Request example

```json
{
  "requestId": "req_20240115_001",
  "type": "EMPLOYEE",
  "personInfo": {
    "userName": {
      "firstName": "San",
      "lastName": "Zhang"
    },
    "dateOfBirth": "1990-06-15"
  },
  "nationality": "CHN",
  "identification": {
    "fileList": [
      { "fileKey": "file_key_001", "fileName": "passport_front.jpg" },
      { "fileKey": "file_key_002", "fileName": "relationship_proof.jpg" }
    ]
  }
}
```

## Response parameters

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
  "status": "PENDING",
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
| `SUCCESS` | S | Create successful | Cardholdr created and submitted for review |
| `PARAM_ILLEGAL` | F | Invalid parameters | Check whether `type`, `nationality` (ISO 3166-1 alpha-3) and `personInfo.dateOfBirth` (`yyyy-MM-dd`) comply with this norm |
| `DUPLICATE_CARDHOLDER` | F | Caldholdr message repeats | Caldholdr of the same identity already exists, using List Cardholds to query existing records, and do not repeat creation |
| `CONTRACT_CHECK_FAIL` | F | Agreement validation failed | Contact WorldFirst to support contract confirmation status retry |
| `AUTHORIZATION_NOT_EXIST` | F | Authorization does not exist | Confirm `account-id` / `access-token` validity of authorization relationship before retry |
| `USER_NOT_EXIST` | F | User does not exist | Try again using the correct user information |
| `RISK_REJECT` | F | Request denied by the wind. | Do not try again, carry `requestId` Contact WorldFirst support |
| `UNKNOWN_EXCEPTION` | F | Unknown error | Use the same `requestId` to try again later. If the problem continues to be connected WorldFirst supports |

## Integration

Follow the [common integration guide](../../../common/README.md) to send the HTTPS request with your chosen language's HTTP client.
