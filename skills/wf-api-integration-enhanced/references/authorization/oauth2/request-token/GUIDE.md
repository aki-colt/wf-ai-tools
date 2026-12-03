# Request a Token integration guide

See [payloads.schema.json](payloads.schema.json) for the request (root) and response (`#/$defs/response`) fields and descriptions.

## Overview

Exchange an authorization code or refresh token for an access token. Obtain the authorization code through [Authorize](../authorize/GUIDE.md), then exchange it here. A refresh token can obtain a new access token before the current one expires.

## Official documentation

- [request_a_token official documentation](https://docs.worldfirst.com/wfdocs/api-sdk/request_a_token)

## Endpoint

`POST /api/open/v1/oauth/token`

## Request headers

| Header | Required | Description |
|--------|----------|-------------|
| `Content-Type` | Yes | `application/json; charset=UTF-8` |
| `Client-Id` | Yes | WF client identifier |
| `Request-Time` | Yes | ISO 8601, e.g. `2026-06-24T07:13:29+08:00` |
| `Signature` | Yes | `algorithm=RSA256, keyVersion=2, signature=<urlEncodedBase64>` |

## Request parameters

### Example of request (use authorization code)

```json
{
  "grantType": "AUTHORIZATION_CODE",
  "code": "SG_WDFTW3HK_zzzz****"
}
```

### Request Example (Use a refresher token)

```json
{
  "grantType": "REFRESH_TOKEN",
  "refreshToken": "SG_WDFTW3HK_yyyy****"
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
  },
  "accessToken": "SG_WDFTW3HK_xxxx****",
  "expiresAt": "2026-06-24T07:13:29Z",
  "refreshToken": "SG_WDFTW3HK_yyyy****",
  "refreshTokenExpiresAt": "2026-07-24T07:13:29Z",
  "accountId": "acct_50045123",
  "scope": "payouts:write accounts:read"
}
```

## Error codes

| resultCode | resultStatus | Description |
|------------|--------------|------|
| `SUCCESS` | S | Decoration granted successfully |
| `PARAM_ILLEGAL` | F | Missing required parameter or parameter formatting invalid |
| `PROCESS_FAIL` | F | General business failure, not retry |
| `AUTH_CODE_NOT_EXIST` | F | The authorization code does not exist. |
| `AUTH_CODE_EXPIRED` | F | The authorization code has expired. |

## Integration

Follow the [common integration guide](../../../common/README.md) to send the HTTPS request with your chosen language's HTTP client.

## Implementation notes

- `grantType` When it is `AUTHORIZATION_CODE`, it must be provided `code`
- `grantType` When it is `REFRESH_TOKEN`, it must be provided `refreshToken`
- Permission code value period 10 minutes, only once
- Refresh tokens to be reused in value period
- `expiresAt` and `refreshTokenExpiresAt` both in ISO 8601 format
- It is recommended that the access tokens be refreshed in advance (e.g. 5 minutes in advance), and that the API call be avoided because the tokens have expired.
- Decoration should be stored safely (encrypted) to avoid disclosure
