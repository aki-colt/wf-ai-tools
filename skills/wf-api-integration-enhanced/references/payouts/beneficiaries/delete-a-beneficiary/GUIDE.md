# Delete a Beneficiary integration guide

See [payloads.schema.json](payloads.schema.json) for the request (root) and response (`#/$defs/response`) fields and descriptions.

## Overview

Permanently delete a beneficiary. Its ID becomes unusable for payouts.

## Official documentation

- [delete_a_beneficiary official documentation](https://docs.worldfirst.com/wfdocs/api-sdk/delete_a_beneficiary)

## Endpoint

`POST /api/open/v1/beneficiaries/delete`

## Integration

Follow the [common integration guide](../../../common/README.md) to send the HTTPS request with your chosen language's HTTP client.
