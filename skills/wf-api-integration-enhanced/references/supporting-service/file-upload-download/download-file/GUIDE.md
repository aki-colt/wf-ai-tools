# Download a File integration guide

See [payloads.schema.json](payloads.schema.json) for the request (root) and response (`#/$defs/response`) fields and descriptions.

## Overview

Get a temporary download URL for an uploaded file by file ID. The URL is valid for one hour. Call the endpoint again to get a new URL after it expires.

## Official documentation

- [Download a File official documentation](https://docs.worldfirst.com/wfdocs/api-sdk/download_a_file)

## Endpoint

`POST /api/open/v1/files/download`

## Request headers

| Header | Required | Description |
|--------|----------|-------------|
| `Content-Type` | Yes | `application/json; charset=UTF-8` |
| `Client-Id` | Yes | WF client identifier |
| `Request-Time` | Yes | ISO 8601, e.g. `2026-04-30T10:30:00+08:00` |
| `Signature` | Yes | `algorithm=RSA256, keyVersion=2, signature=<urlEncodedBase64>` |

## Request parameters

### Request example

```json
{
  "id": "20260430_a1b2c3d4****"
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
  },
  "id": "20260430_a1b2c3d4****",
  "fileName": "business_license.pdf",
  "createdAt": "2026-04-30T10:30:00+08:00",
  "downloadUrl": "https://api.worldfirst.com/v1/files/download/20260430_a1b2c3d4****?token=eyJhbGciOi...&expires=3600",
  "downloadUrlExpiresAt": "2026-04-30T11:30:00+08:00"
}
```

## Error codes

| resultCode | resultStatus | resultMessage | Troubleshooting |
|------------|--------------|---------------|-----------------|
| `SUCCESS` | S | success | — |
| `PARAM_ILLEGAL` | F | Invalid file ID. | Provide valid files returned from Upload a File interface ID |
| `FILE_NOT_FOUND` | F | File not found. | The specified file ID does not exist or has been deleted |
| `SYSTEM_ERROR` | F | System error. | Try again using the same arguments |
| `AUTHORIZATION_NOT_EXIST` | F | oauth not exist. | Validate `account-id` belongs to the current platform vendor |

## Integration

Follow the [common integration guide](../../../common/README.md) to send the HTTPS request with your chosen language's HTTP client.
