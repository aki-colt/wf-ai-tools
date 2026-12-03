# List Reports

> Specification source: [Official list_reports](https://docs.worldfirst.com/wfdocs/api-sdk/list_reports). Check date: 2026-11-18.
> Read the [module README](../README.md) before generating code. Use the official field names, case, required-field conditions, and error codes for this endpoint.

`POST /api/open/v1/reports/list`

Retrieve a paginated list of report tasks created by the current account, ordered by creation time (most recent first). Use the cursor fields to page through results. Download links are not included in list responses; call Query a Report to obtain a fresh downloadUrl for a specific report.

See [payloads.schema.json](payloads.schema.json) for the request (root) and response (`#/$defs/response`) fields and descriptions.

## Error Codes

| resultCode | resultStatus | resultMessage | Troubleshooting |
| --- | --- | --- | --- |
| SUCCESS | S | success | N/A |
| PARAM_ILLEGAL | F | Illegal parameter. Refer to the API documentation to verify the request header and parameters, then retry. | Ensure `limit` is within 1–100 and `cursor` is a value returned by a previous response. |
| USER_NOT_EXIST | F | The specified user does not exist. Verify the credentials and retry. | Verify your authentication credentials and the `account-id` header. |
| AUTHORIZATION_NOT_EXIST | F | The authorization does not exist. Verify the OAuth token and retry. | Verify the `access-token`; re-authorize if it has expired. |
| PROCESS_FAIL | F | A general business failure occurred. Do not retry. | Do not retry. Contact customer support if the issue persists. |

## Request headers and authentication

Set the headers for the application's authentication mode. RSA requests use `Client-Id`, `Request-Time`, and `Signature`. Verify the signature against the raw response before parsing it. For delegated accounts, send either `account-id` or `access-token` as specified by the endpoint, at most one per request. See the [common authentication guide](../../../common/README.md).

The client sends a single request. The caller validates business parameters against this contract and handles idempotent retries or asynchronous polling. Avoid logging full requests, full responses, card numbers, CVVs, tokens, download URLs, or RFI materials.

## JSON request example

```json
{
  "limit": 10,
  "fromCreatedAt": "2026-08-01T00:00:00+08:00",
  "toCreatedAt": "2026-08-08T23:59:59+08:00"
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
  "items": [
    {
      "id": "RPT202608080000****",
      "status": "SUCCESS",
      "reportType": "ACCOUNT_STATEMENTS_REPORT",
      "fileFormat": "CSV",
      "fileName": "STATEMENTS_2026-08-01_2026-08-08",
      "fromDate": "2026-08-01",
      "toDate": "2026-08-08",
      "createdAt": "2026-08-08T12:08:56+08:00"
    }
  ],
  "nextCursor": "eyJpZCI6IjQ1NiJ9"
}
```

## Integration

Follow the [common integration guide](../../../common/README.md) to send the HTTPS request with your chosen language's HTTP client.
