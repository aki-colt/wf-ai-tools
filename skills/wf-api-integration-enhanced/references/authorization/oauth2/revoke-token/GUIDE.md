# Revoke a Token integration guide

See [payloads.schema.json](payloads.schema.json) for the request (root) and response (`#/$defs/response`) fields and descriptions.

## Overview

Revoke an issued access token. It becomes invalid immediately. Use this endpoint when a user disconnects an account or access is no longer needed.

## Official documentation

- [revoke_a_token official documentation](https://docs.worldfirst.com/wfdocs/api-sdk/revoke_a_token)

## Endpoint

`POST /api/open/v1/oauth/revoke`

## Request headers

| Header | Required | Description |
|--------|----------|-------------|
| `Content-Type` | Yes | `application/json; charset=UTF-8` |
| `Client-Id` | Yes | WF client identifier |
| `Request-Time` | Yes | ISO 8601, e.g. `2026-06-24T07:13:29+08:00` |
| `Signature` | Yes | `algorithm=RSA256, keyVersion=2, signature=<urlEncodedBase64>` |

## Request parameters

### Request example

```json
{
  "token": "SG_WDFTW3HK_xxxx****"
}
```

## Response parameters

### Response example

```json
{
  "result": {
    "resultCode": "SUCCESS",
    "resultStatus": "S",
    "resultMessage": "success"
  }
}
```

## Error codes

| resultCode | resultStatus | Description |
|------------|--------------|------|
| `SUCCESS` | S | Undo successful |
| `PARAM_ILLEGAL` | F | Missing required parameter or parameter formatting invalid |
| `PROCESS_FAIL` | F | General business failure, not retry |
| `AUTHORIZATION_NOT_EXIST` | F | Authorization does not exist (designs have been revoked or never issued) |

## Integration

Follow the [common integration guide](../../../common/README.md) to send the HTTPS request with your chosen language's HTTP client.

## Implementation notes

- Undoing the command **Expire immediately.**, using all follow-up API calls will fail
- Applying to settings such as unmounting or security event response when users voluntarily disconnect account connections
- Revoking a nonexistent token returns `AUTHORIZATION_NOT_EXIST`. Treat revocation as idempotent.
- The associated refresher will also expire after the access token is revoked
- It is recommended to clean up locally stored token information after the revocation, and avoid misusing revoked tokens
- Unreversible operation, re-launching the authorization process if re-visited
