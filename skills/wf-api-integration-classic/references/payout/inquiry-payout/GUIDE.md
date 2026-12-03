# inquiryPayout integration guide

See [payloads.schema.json](payloads.schema.json) for the request (root) and response (`#/$defs/response`) fields and descriptions.

## Overview

Query the payout status. If `createPayout` returns `PROCESSING`, poll this endpoint for the final result.

## Official documentation

- [inquiryPayout official documentation](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/inquiry_payout)

## Endpoint

`POST /amsin/api/v1/business/fund/inquiryPayout`

## Response parameters

### Differentiation between the two levels of results

- `result.resultStatus=S`  This query API successfully called, continues to view `transferResult`
- `transferResult.resultCode=SUCCESS` ♪ The hairsheets were finally successful ♪
- `transferResult.resultCode=PROCESSING` ~ Payout is still in process, continue poll
- `transferResult.resultStatus=F` ~ Payout failed

### TransferResult Object

| Field | Type | Description |
|-------|------|-------------|
| `resultStatus` | String | `S` — Success or processing. `F` — Failure. `U` — Retryable |
| `resultCode` | String | `SUCCESS` / `PROCESSING` / Failed code |
| `resultMessage` | String | Description of results |

## Polling strategy

Up to 7 times, exponential backoff: 5/10/20/40/80/160/320 minutes.

## Integration

Follow the [common integration guide](../../common/README.md) to send the HTTPS request with your chosen language's HTTP client.
