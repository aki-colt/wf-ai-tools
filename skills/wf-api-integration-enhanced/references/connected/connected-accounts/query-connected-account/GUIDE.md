# Query a Connected Account integration guide

See [payloads.schema.json](payloads.schema.json) for the request (root) and response (`#/$defs/response`) fields and descriptions.

## Overview

Get complete details for a connected account by its WorldFirst ID, including registration status, legal entity and contact information, agreements, and review results.

## Official documentation

- [query_a_connected_account official documentation](https://docs.worldfirst.com/wfdocs/api-sdk/query_a_connected_account)

## Endpoint

`POST /api/open/v1/accounts/query`

## Request headers

| Header | Required | Description |
|--------|----------|-------------|
| `Content-Type` | Yes | `application/json; charset=UTF-8` |
| `Client-Id` | Yes | WF client identifier |
| `Request-Time` | Yes | ISO 8601, e.g. `2026-04-12T10:00:00+08:00` |
| `Signature` | Yes | `algorithm=RSA256, keyVersion=2, signature=<urlEncodedBase64>` |

## Request parameters

### Request example

```json
{
  "id": "2088000000000001"
}
```

## Response parameters

### LegalEntityInfo Object

| Field | Type | Description |
|-------|------|-------------|
| `legalEntityType` | string | Type of legal entity: `INDIVIDUAL` (individual) or `COMPANY` (enterprise/corporate) |
| `company` | Company | Details of the legal entity of the company, return when legalEntityType is COMPANY |
| `businessProfile` | BusinessProfile | Business archives, including major business activities and business addresses |
| `relatedParties` | array[RelatedParty] | List of associated parties (UBO, directors, legal representatives, etc.) |

### Company Object

| Field | Type | Description |
|-------|------|-------------|
| `companyType` | string | Type of company (e.g. CompanyType) |
| `registrationNumber` | string | Company registration number |
| `registrationDate` | string | Date of incorporation (in ISO 8601 format) |
| `registrationCountry` | string | State/area of incorporation (ISO 3166-1 alpha-2 code) |

### BusinessProfile Object

| Field | Type | Description |
|-------|------|-------------|
| `mainBusinessActivity` | string | Description of main operational activities |
| `businessAddress` | string | Business Address |

### RelatedParty Object

| Field | Type | Description |
|-------|------|-------------|
| `relationship` | string | Related Party Relationship Type (Relationshipship list) |
| `name` | string | Related party name |
| `certificateType` | string | Document type (enumerate CertificateType) |
| `certificateNumber` | string | ID number. |

### Contact Object

| Field | Type | Description |
|-------|------|-------------|
| `contactEmail` | string | Contact Mailbox Address |
| `contactPhone` | string | Contact number |

### Agreements Object

| Field | Type | Description |
|-------|------|-------------|
| `agreedToTermsAndConditions` | boolean | Acceptance of Platform service agreements |
| `agreedToDataUsage` | boolean | Consent to data use authorization |

### AuditDetail Object

| Field | Type | Description |
|-------|------|-------------|
| `reasonCode` | string | Denied Reason Code |
| `reasonMessage` | string | Description of the reason for rejection |
| `supplementaryMaterial` | string | Description of additional information required |

### Response example

```json
{
  "result": {
    "resultCode": "SUCCESS",
    "resultMessage": "success",
    "resultStatus": "S"
  },
  "id": "2088000000000001",
  "referenceAccountId": "PARTNER_MERCHANT_001",
  "registrationRegion": "GB",
  "registrationLegalName": "Example Trading Ltd.",
  "contact": {
    "contactEmail": "info@example-trading.com",
    "contactPhone": "+442071234567"
  },
  "agreements": {
    "agreedToTermsAndConditions": true,
    "agreedToDataUsage": true
  },
  "status": "SUCCESS",
  "createdAt": "2026-04-12T10:00:00+08:00",
  "updatedAt": "2026-04-13T15:30:00+08:00"
}
```

## Error codes

| resultCode | resultStatus | Description |
|------------|--------------|------|
| `SUCCESS` | S | Query succeeded |
| `PARAM_ILLEGAL` | F | Parameter is illegal, checking if `id` is a valid account identifier |
| `ACCOUNT_NOT_EXIST` | F | The specified account does not exist, retry after confirming `id` value |
| `ACCESS_DENIED` | F | Access denied, only check account information in your name, check header `account-id` or `access-token` |

## Integration

Follow the [common integration guide](../../../common/README.md) to send the HTTPS request with your chosen language's HTTP client.
