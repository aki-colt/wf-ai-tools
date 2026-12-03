# List RFIs

> Specification source: [Official list_rfis](https://docs.worldfirst.com/wfdocs/api-sdk/list_rfis). Check date: 2026-11-18.
> Read the [module README](../README.md) before generating code. Use the official field names, case, required-field conditions, and error codes for this endpoint.

`POST /api/open/v1/rfis/list`

Returns a paginated list of Requests for Information (RFIs) raised against an account. Results use cursor-based pagination ordered by creation time, and can be filtered by status, type, and creation-time range. Each item is a summary that does not include the questions array; call [Retrieve an RFI](https://docs.worldfirst.com/wfdocs/api-sdk/retrieve_an_rfi.md) to obtain the full question details.

See [payloads.schema.json](payloads.schema.json) for the request (root) and response (`#/$defs/response`) fields and descriptions.

## Response Parameters

#### nextCursor (string)

Cursor token for the next page. Pass it as cursor to fetch the following page. null when there is no next page.

#### prevCursor (string)

Cursor token for the previous page. Pass it as cursor to fetch the preceding page. null when the current page is the first page.

## Error Codes

| resultCode | resultStatus | resultMessage | Troubleshooting |
| --- | --- | --- | --- |
| SUCCESS | S | success | N/A |
| AUTHORIZATION_NOT_EXIST | F | You do not have permission to operate this RFI. Please verify your account-id. | Check the `account-id` header is linked to the calling client. |
| PARAM_ILLEGAL | F | The request parameters are invalid. | Check `limit` is within 1–100 and `fromCreatedAt` / `toCreatedAt` follow ISO 8601 UTC. |
| PROCESS_FAIL | F | A general business failure occurred. | Retry later; if it persists, contact WorldFirst support. |

## Request headers and authentication

Set the headers for the application's authentication mode. RSA requests use `Client-Id`, `Request-Time`, and `Signature`. Verify the signature against the raw response before parsing it. For delegated accounts, send either `account-id` or `access-token` as specified by the endpoint, at most one per request. See the [common authentication guide](../../../common/README.md).

The client sends a single request. The caller validates business parameters against this contract and handles idempotent retries or asynchronous polling. Avoid logging full requests, full responses, card numbers, CVVs, tokens, download URLs, or RFI materials.

## JSON request example

```json
{
  "limit": 20,
  "accountId": "21201203489****3",
  "rfiType": "KYC_ONGOING_CDD_RFI"
}
```

## JSON response example

```json
{
  "result": {
    "resultStatus": "S",
    "resultCode": "SUCCESS",
    "resultMessage": "success"
  },
  "nextCursor": null,
  "prevCursor": null,
  "items": [
    {
      "id": "20260818191210001360300000****1",
      "accountId": "21201203489****3",
      "rfiType": "KYC_ONGOING_CDD_RFI",
      "status": "CLOSED",
      "createdAt": "2026-08-18T12:37:05Z",
      "updatedAt": "2026-08-19T02:53:31Z"
    }
  ]
}
```

## Integration

Follow the [common integration guide](../../../common/README.md) to send the HTTPS request with your chosen language's HTTP client.
