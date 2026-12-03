# Update OTP Config integration guide

See [payloads.schema.json](payloads.schema.json) for the request (root) and response (`#/$defs/response`) fields and descriptions.

## Overview

Enable or disable API delivery of 3DS one-time password (OTP) notifications. The setting applies to all cards under the **account**. The response returns only the result. Call `query_otp_config` to confirm the effective setting.

## Official documentation

- [update_otp_config official documentation](https://docs.worldfirst.com/wfdocs/api-sdk/update_otp_config)
- Embrace value (`OtpApiNotifyPreference`) see this module [README](../README.md)

## Endpoint

`POST /api/open/v1/issuing/cards/updateOtpConfig`

## Request headers

| Header | Required | Description |
|--------|----------|-------------|
| `Content-Type` | Yes | `application/json; charset=UTF-8` |
| `Client-Id` | Yes | WF client identifier |
| `Request-Time` | Yes | ISO 8601, e.g. `2026-08-08T08:00:00+08:00` |
| `Signature` | Yes | `algorithm=RSA256, keyVersion=2, signature=<urlEncodedBase64>` |

## Request parameters

### Request example

```json
{
  "otpApiNotifyPreference": "ON"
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
  }
}
```

## Error codes

| resultCode | resultStatus | Description | Troubleshooting |
|------------|--------------|------|-----------------|
| `SUCCESS` | S | Configuration update successful | Callable `query_otp_config` to confirm effective value |
| `USER_NOT_EXIST` | F | User does not exist | Try again using the correct user information |
| `CONTRACT_CHECK_FAIL` | F | Agreement validation failed | Contact WorldFirst to support contract confirmation status retry |
| `PARAM_ILLEGAL` | F | Invalid parameters | Check whether `otpApiNotifyPreference` is `ON`/ `OFF` |
| `AUTHORIZATION_NOT_EXIST` | F | Authorization does not exist | Confirm `account-id` / `access-token` valid post-testing of the delegation of authority |
| `PROCESS_FAIL` | F | Generic business failure | **Don't try again.**, Contact WorldFirst support |
| `UNKNOWN_EXCEPTION` | U | Unknown error | Try again later. If the problem continues to be connected WorldFirst supports |

## Integration

Follow the [common integration guide](../../../common/README.md) to send the HTTPS request with your chosen language's HTTP client.
