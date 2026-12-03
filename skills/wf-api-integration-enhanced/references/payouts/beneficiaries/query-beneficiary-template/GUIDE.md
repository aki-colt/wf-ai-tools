# Query a Beneficiary Template integration guide

See [payloads.schema.json](payloads.schema.json) for the request (root) and response (`#/$defs/response`) fields and descriptions.

## Overview

Get the beneficiary field template for the specified region, currency, and account type. Use it to determine which fields are required and how to validate them when creating a beneficiary.

## Official documentation

- [query_beneficiary_template official documentation](https://docs.worldfirst.com/wfdocs/api-sdk/query_beneficiary_template)

## Endpoint

`POST /api/open/v1/beneficiaries/queryTemplate`

## Request parameters

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `accountType` | string | No | Account type, required when querying digital wallet template: `BANK_ACCOUNT`, `DIGITAL_WALLET` |
| `entityType` | string | No | Type of entity, provided at or omitted at the same time as `accountType` and `relationType`: `COMPANY`, `PERSONAL` |
| `relationType` | string | No | Relationship type, provided or omitted at the same time as `accountType` and `entityType`: `SAME_NAME`, `THIRD_PARTY`, `RELATED_MERCHANT` |

### Request example

```json
{
  "region": "US",
  "currency": "USD",
  "paymentType": "LOCAL"
}
```

## Response parameters

### BeneficiaryTemplate Fields

| Field | Type | Description |
|-------|------|-------------|
| `fields` | array[TemplateField] | Field list, up to 20 fields per template |
| `walletBrandName` | string | Wallet brand name, `accountType` returns when `DIGITAL_WALLET`, see [WalletBrandName](https://docs.worldfirst.com/wfdocs/api-sdk/beneficiaries_overview) |

### TemplateField Fields

| Field | Type | Description |
|-------|------|-------------|
| `fieldName` | string | Field Name |
| `fieldDescription` | string | Field description |
| `required` | string | Whether to required: `Y` = required, `N` = selected |
| `restrictionType` | string | Limit type: `PATTERN_RESTRICTION` (Regular), `OPTIONS_RESTRICTION` (Import) |
| `restrictionMsg` | string | Restrict Hint Information |
| `restrictionRegex` | string | Regular Expression (returned when `restrictionType` is `PATTERN_RESTRICTION`) |
| `restrictionOptions` | array[TemplateOption] | Option Seting List (returned when `restrictionType` is `OPTIONS_RESTRICTION`) |

### TemplateOption Fields

| Field | Type | Description |
|-------|------|-------------|
| `optionName` | string | Option Name |
| `optionValue` | string | Options value |

### Response example

```json
{
  "result": {
    "resultCode": "SUCCESS",
    "resultMessage": "success",
    "resultStatus": "S"
  },
  "templates": [
    {
      "fields": [
        {
          "fieldName": "bankAccountName",
          "fieldDescription": "Beneficiary account name",
          "required": "Y",
          "restrictionType": "PATTERN_RESTRICTION",
          "restrictionMsg": "Only English letters, numbers, and special characters are supported. Max 70 characters.",
          "restrictionRegex": "^[A-Za-z0-9/() .,-?:'+&@]{0,70}$"
        },
        {
          "fieldName": "accountType",
          "fieldDescription": "Account Type",
          "required": "Y",
          "restrictionType": "OPTIONS_RESTRICTION",
          "restrictionMsg": "Please fill out this required field",
          "restrictionOptions": [
            { "optionName": "BANK_ACCOUNT", "optionValue": "BANK_ACCOUNT" },
            { "optionName": "DIGITAL_WALLET", "optionValue": "DIGITAL_WALLET" }
          ]
        }
      ]
    }
  ]
}
```

## Error codes

| resultCode | resultStatus | Description | Troubleshooting |
|------------|--------------|------|----------|
| `SUCCESS` | S | Success | — |
| `PARAM_ILLEGAL` | F | Invalid parameters | Confirmed `region` as ISO 3166 two codes, `currency` as ISO 4217 codes. Confirmed as `accountType` as `DIGITAL_WALLET` and provided `walletBrandName` when searching for wallet templates |
| `UN_SUPPORT_BUSINESS` | F | Not supported | Retry after confirming parameter values in support range |
| `USER_NOT_EXIST` | F | User does not exist | Retry using a valid user voucher |

## Integration

Follow the [common integration guide](../../../common/README.md) to send the HTTPS request with your chosen language's HTTP client.
