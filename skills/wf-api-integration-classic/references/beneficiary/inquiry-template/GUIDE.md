# inquiryBeneficiaryTemplate integration guide

See [payloads.schema.json](payloads.schema.json) for the request (root) and response (`#/$defs/response`) fields and descriptions.

## Overview

Get the card template for the specified country, currency, and account type to identify the fields required to bind a beneficiary.

## Official documentation

- [inquiryTemplate official documentation](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_solution/inquiry_beneficiary_template)

## Endpoint

`POST /amsin/api/v1/business/account/inquiryBeneficiaryTemplate`

## Request parameters

### beneficiaryType Value

| Value | Description |
|-------|-------------|
| `THIRD_PARTY_PERSONAL_BANK_ACCOUNT` | Third-party individual bank account |
| `THIRD_PARTY_COMPANY_BANK_ACCOUNT` | Third-party business bank account |
| `PERSONAL_BANK_ACCOUNT` | Personal bank account (same name) |
| `COMPANY_BANK_ACCOUNT` | Business bank account (same name) |

## Integration

Follow the [common integration guide](../../common/README.md) to send the HTTPS request with your chosen language's HTTP client.
