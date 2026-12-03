# Create a Report

> Specification source: [Official Create_a_report](https://docs.worldfirst.com/wfdocs/api-sdk/create_a_report). Check date: 2026-11-18.
> Read the [module README](../README.md) before generating code. Use the official field names, case, required-field conditions, and error codes for this endpoint.

`POST /api/open/v1/reports/create`

Create an asynchronous report generation task. The report is not returned immediately; use the returned id to poll Query a Report until the status becomes SUCCESS, then download the file by sending a GET request directly to the returned downloadUrl.

See [payloads.schema.json](payloads.schema.json) for the request (root) and response (`#/$defs/response`) fields and descriptions.

## Error Codes

| resultCode | resultStatus | resultMessage | Troubleshooting |
| --- | --- | --- | --- |
| SUCCESS | S | success | N/A |
| PARAM_ILLEGAL | F | Illegal parameter. Refer to the API documentation to verify the request header and parameters, then retry. | Check `reportType`, `fileFormat`, and the `fromDate`/`toDate` pair (both provided or both omitted, `toDate` ≥ `fromDate`). |
| REPEAT_REQ_INCONSISTENT | F | A request with the same requestId already exists but with different parameters. Use a new requestId or the same parameters. | Reuse the original parameters for the same `requestId`, or generate a new `requestId`. |
| USER_NOT_EXIST | F | The specified user does not exist. Verify the credentials and retry. | Verify your authentication credentials and the `account-id` header. |
| AUTHORIZATION_NOT_EXIST | F | The authorization does not exist. Verify the OAuth token and retry. | Verify the `access-token`; re-authorize if it has expired. |
| PROCESS_FAIL | F | A general business failure occurred. Do not retry. | Do not retry. Contact customer support if the issue persists. |

## Request headers and authentication

Set the headers for the application's authentication mode. RSA requests use `Client-Id`, `Request-Time`, and `Signature`. Verify the signature against the raw response before parsing it. For delegated accounts, send either `account-id` or `access-token` as specified by the endpoint, at most one per request. See the [common authentication guide](../../../common/README.md).

The client sends a single request. The caller validates business parameters against this contract and handles idempotent retries or asynchronous polling. Avoid logging full requests, full responses, card numbers, CVVs, tokens, download URLs, or RFI materials.

## JSON request example

```json
{
  "requestId": "f18d0117-095a-4782-a9f1-eeb16c3b0808",
  "reportType": "ACCOUNT_STATEMENTS_REPORT",
  "fileFormat": "CSV",
  "fromDate": "2026-08-01T00:00:00+08:00",
  "toDate": "2026-08-08T23:59:59+08:00"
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
  "id": "RPT202608080000****",
  "status": "PROCESSING",
  "createdAt": "2026-08-08T12:08:56+08:00"
}
```

## Integration

Follow the [common integration guide](../../../common/README.md) to send the HTTPS request with your chosen language's HTTP client.
