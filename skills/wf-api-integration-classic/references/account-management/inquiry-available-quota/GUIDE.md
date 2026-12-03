# inquiryAvailableQuota Guidance for the use of interfaces

See [payloads.schema.json](payloads.schema.json) for the request (root) and response (`#/$defs/response`) fields and descriptions.

## Overview

Use `inquiryAvailableQuota` to query the FX conversion quota available for declaration. It supports four quota accumulation methods.

## Official documentation

- [inquiryAvailableQuota official documentation](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/inquiry_available_quota)

## Interface Path

```
POST /amsin/api/v1/business/account/inquiryAvailableQuota
```

## Request parameters

| Fields                    | Type   | Required     | Description                                                                            |
| ----------------------- | ------ | -------- | ------------------------------------------------------------------------------- |
| tradeType               | String | Required | Type of trade: `GOODS` (goods)/`SERVICE` (services). `BENEFICIARY`                |

## Integration

Follow the [common integration guide](../../common/README.md) to send the HTTPS request with your chosen language's HTTP client.

## Four cumulative descriptions

### 1. USER_ID (cumulative by user ID)

For: Ask the amount of the FX conversion for the specified user

```json
{
  "quotaAccumulationMethod": "USER_ID",
  "quotaAccumulationId": "User ID",
  "currency": "USD"
}
```

### 2. RECEIVING_ACCOUNT (cumulative by recalling account)

Applicable to: querying the amount of sink for the specified collection account (RA)

```json
{
  "quotaAccumulationMethod": "RECEIVING_ACCOUNT",
  "quotaAccumulationId": "RA",
  "currency": "USD"
}
```

### 3. VIRTUAL_ACCOUNT (cumulative by virtual account)

The FX conversion level for: querying the designation of a virtual account (VA)

```json
{
  "quotaAccumulationMethod": "VIRTUAL_ACCOUNT",
  "quotaAccumulationId": "VA.",
  "currency": "USD"
}
```

### 4. BENEFICIARY (cumulative by beneficial)

For: Query specify the amount of FX conversion to beneficracy, **Must be passed in tradeType**

```json
{
  "quotaAccumulationMethod": "BENEFICIARY",
  "quotaAccumulationId": "External platform user ID",
  "currency": "USD",
  "tradeType": "GOODS"
}
```

## Error processing

### Parameter Validation Error

- `PARAM_ILLEGAL`: Required parameter is empty or not formatted correctly
- When `quotaAccumulationMethod=BENEFICIARY` must be passed into `tradeType`

### Response Status

- `S`: Success, return to declared amount
- `F`: Failed, processed according to resultCode
- `U`: Unknown/ retry status, recommended 7 times, 5/10/20/40/80/ 160/320 minutes intervals

## Implementation notes

1. **Retry Policy**: Suggested implementation of exponential backoff mechanism when encountering `U` status
