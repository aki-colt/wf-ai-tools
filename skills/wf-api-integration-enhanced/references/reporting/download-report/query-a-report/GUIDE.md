# Query a Report

> Specification source: [Official query_a_report](https://docs.worldfirst.com/wfdocs/api-sdk/query_a_report). Check date: 2026-11-18.
> Read the [module README](../README.md) before generating code. Use the official field names, case, required-field conditions, and error codes for this endpoint.

`POST /api/open/v1/reports/query`

Retrieve the status and details of a single report task by its ID. Poll this endpoint after Create a Report until report.status becomes SUCCESS, then download the file by sending a GET request directly to report.downloadUrl before it expires.

See [payloads.schema.json](payloads.schema.json) for the request (root) and response (`#/$defs/response`) fields and descriptions.

## Error Codes

| resultCode | resultStatus | resultMessage | Troubleshooting |
| --- | --- | --- | --- |
| SUCCESS | S | success | N/A |
| PARAM_ILLEGAL | F | Illegal parameter. Refer to the API documentation to verify the request header and parameters, then retry. | Ensure `id` is present and correctly formatted. |
| ORDER_NOT_EXIST | F | The specified order does not exist. Verify the id and retry. | Confirm the `id` was returned by Create a Report and belongs to the current account. |
| USER_NOT_EXIST | F | The specified user does not exist. Verify the credentials and retry. | Verify your authentication credentials and the `account-id` header. |
| AUTHORIZATION_NOT_EXIST | F | The authorization does not exist. Verify the OAuth token and retry. | Verify the `access-token`; re-authorize if it has expired. |
| PROCESS_FAIL | F | A general business failure occurred. Do not retry. | Do not retry. Contact customer support if the issue persists. |

## Request headers and authentication

Set the headers for the application's authentication mode. RSA requests use `Client-Id`, `Request-Time`, and `Signature`. Verify the signature against the raw response before parsing it. For delegated accounts, send either `account-id` or `access-token` as specified by the endpoint, at most one per request. See the [common authentication guide](../../../common/README.md).

The client sends a single request. The caller validates business parameters against this contract and handles idempotent retries or asynchronous polling. Avoid logging full requests, full responses, card numbers, CVVs, tokens, download URLs, or RFI materials.

## JSON request example

```json
{
  "id": "RPT202608080000****"
}
```

## JSON response example

```json
{
  "result": {
    "resultCode": "SUCCESS",
    "resultMessage": "success",
    "resultStatus": "S"
  },
  "report": {
    "id": "RPT202608080000****",
    "status": "SUCCESS",
    "reportType": "ACCOUNT_STATEMENTS_REPORT",
    "fileFormat": "CSV",
    "fileName": "STATEMENTS_2026-08-01_2026-08-08",
    "fromDate": "2026-08-01",
    "toDate": "2026-08-08",
    "downloadUrl": "https://example.com/files/****1234.csv",
    "downloadUrlExpiresAt": "2026-08-09T12:08:56+08:00",
    "createdAt": "2026-08-08T12:08:56+08:00"
  }
}
```

## Integration

Follow the [common integration guide](../../../common/README.md) to send the HTTPS request with your chosen language's HTTP client.
