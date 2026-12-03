# bindBeneficiary integration guide

See [payloads.schema.json](payloads.schema.json) for the request (root) and response (`#/$defs/response`) fields and descriptions.

## Overview

Bind a beneficiary to the current WorldFirst account and get a `beneficiaryToken` to use in future payouts.

## Official documentation

- [bindBeneficiary official documentation](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/bind_beneficiary)

## Endpoint

`POST /amsin/api/v1/business/account/bindBeneficiary`

## Error codes

| Code | Description |
|------|-------------|
| `CARD_TEMPLATE_NOT_EXIST` | The model doesn't exist. |
| `BENEFICIARY_ALREADY_EXISTED` | ♪ Beneficiary exists ♪ |
| `EXCEED_MAX_COUNT_LIMIT` | More than maximum number of beneficials |
| `RISK_REJECT` | Rejected by risk controls |

## Integration

Follow the [common integration guide](../../common/README.md) to send the HTTPS request with your chosen language's HTTP client.
