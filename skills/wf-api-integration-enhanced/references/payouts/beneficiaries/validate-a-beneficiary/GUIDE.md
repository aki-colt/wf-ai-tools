# Validate a Beneficiary integration guide

See [payloads.schema.json](payloads.schema.json) for the request (root) and response (`#/$defs/response`) fields and descriptions.

## Overview

Validate beneficiary data without creating a record. Use this endpoint before `create_a_beneficiary` to check formats and constraints and identify field-level errors.

## Official documentation

- [validate_a_beneficiary official documentation](https://docs.worldfirst.com/wfdocs/api-sdk/validate_a_beneficiary)

## Endpoint

`POST /api/open/v1/beneficiaries/validate`

## Request parameters

Same arguments as the request for create_a_beneficiary.

### Request example

```json
{
  "region": "US",
  "currency": "USD",
  "accountType": "BANK_ACCOUNT",
  "entityType": "PERSONAL",
  "relationType": "THIRD_PARTY",
  "bankDetails": {
    "beneficiaryRegion": "US",
    "accountNumber": "50001121",
    "routingNumber": "021000021"
  }
}
```

## Response parameters

#### validationErrors Subparameter

| Field | Type | Description |
|-------|------|-------------|
| `field` | string | Validate failed field path (point separated, e.g. `bankDetails.sortCode`). Up to 256 characters |
| `type` | string | Error type: `FIELD_OPTION_NOT_MATCH` (value not in allowed option), `FIELD_PATTERN_NOT_MATCH` (value not matching) |
| `desc` | string | Pure text error description. Up to 512 characters |
| `restrictionRegex` | string | Regular expression to match (returned when `type` is `FIELD_PATTERN_NOT_MATCH`) |
| `restrictionOptions` | array | List of permitted options (returned when `type` is `FIELD_OPTION_NOT_MATCH`) |

#### restrictionOptions Subparameter

| Field | Type | Description |
|-------|------|-------------|
| `optionName` | string | Options display name |
| `optionValue` | string | Option submission value |

### Response example

```json
{
  "result": {
    "resultCode": "SUCCESS",
    "resultMessage": "success",
    "resultStatus": "S"
  },
  "validationErrors": []
}
```

### Example of a validation failure response

```json
{
  "result": {
    "resultCode": "PARAM_ILLEGAL",
    "resultMessage": "Illegal parameters exist.",
    "resultStatus": "F"
  },
  "validationErrors": [
    {
      "field": "bankDetails.sortCode",
      "type": "FIELD_PATTERN_NOT_MATCH",
      "desc": "sortCode format is invalid",
      "restrictionRegex": "^[0-9]{6}$"
    }
  ]
}
```

## Error codes

| resultCode | resultStatus | Description | Troubleshooting |
|------------|--------------|------|------------|
| `SUCCESS` | S | Success | — |
| `PARAM_ILLEGAL` | F | Invalid Parameter | View field level error details in `validationErrors`, fix and try again |
| `PROCESS_FAIL` | F | Business processing failure | Non-retry, contact WorldFirst technical support |
| `UN_SUPPORT_BUSINESS` | F | Not supported | Retry after confirming parameter values in support range |
| `USER_NO_PERMISSION` | F | User permissions | Retry using the authorized user account |
| `INVALID_CLIENT` | F | Client invalid | Confirm Clit ID exists and is valid |
| `USER_NOT_EXIST` | F | User does not exist | Retry using a valid user voucher |

## Integration

Follow the [common integration guide](../../../common/README.md) to send the HTTPS request with your chosen language's HTTP client.
