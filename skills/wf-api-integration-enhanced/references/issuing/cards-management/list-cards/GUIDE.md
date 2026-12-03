# List Cards

> Specification source: [Official list_cards](https://docs.worldfirst.com/wfdocs/api-sdk/list_cards). Check date: 2026-11-18.
> Read the [module README](../README.md) before generating code. Use the official field names, case, required-field conditions, and error codes for this endpoint.

`POST /api/open/v1/issuing/cards/list`

List cards under the current account with optional filters and cursor-based pagination. Each item is a Card summary view.

See [payloads.schema.json](payloads.schema.json) for the request (root) and response (`#/$defs/response`) fields and descriptions.

## Response Parameters

#### nextCursor (string)

Cursor for the next page. null indicates the last page.

#### prevCursor (string)

Cursor for the previous page. null indicates the first page.

## Error Codes

| resultCode | resultStatus | resultMessage | Troubleshooting |
| --- | --- | --- | --- |
| SUCCESS | S | Success. | N/A |
| PARAM_ILLEGAL | F | Illegal parameters exist. | Verify request fields against this reference. |
| USER_NO_PERMISSION | F | User does not have permission. | Retry with a user that has permission. |
| INVALID_CLIENT | F | The client is invalid. | Verify your client credentials. |
| USER_NOT_EXIST | F | The user does not exist. | Retry with correct user information. |
| ASSET_NOT_EXIT | F | Asset does not exist. | Verify the query filters. |
| PROCESS_FAIL | F | A general business failure occurred. Do not retry. | Do not retry. Contact WorldFirst support. |

## Request headers and authentication

Set the headers for the application's authentication mode. RSA requests use `Client-Id`, `Request-Time`, and `Signature`. Verify the signature against the raw response before parsing it. For delegated accounts, send either `account-id` or `access-token` as specified by the endpoint, at most one per request. See the [common authentication guide](../../../common/README.md).

The client sends a single request. The caller validates business parameters against this contract and handles idempotent retries or asynchronous polling. Avoid logging full requests, full responses, card numbers, CVVs, tokens, download URLs, or RFI materials.

## JSON request example

```json
{
  "limit": 3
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
      "id": "2026062529027200120855200003801",
      "status": "ACTIVE",
      "createdAt": "2026-06-25T15:08:06Z",
      "cardholderId": "2025062529027200120854400001454",
      "mediaType": "VIRTUAL",
      "cardBrand": "MASTERCARD",
      "cardNumber": "****5427",
      "last4Digits": "5427",
      "cardNickName": "Example Card"
    },
    {
      "id": "2026062529027200120855200003802",
      "status": "ACTIVE",
      "createdAt": "2026-06-25T15:09:12Z",
      "cardholderId": "2025062529027200120854400001454",
      "mediaType": "VIRTUAL",
      "cardBrand": "MASTERCARD",
      "cardNumber": "****7340",
      "last4Digits": "7340",
      "cardNickName": "Example Card"
    }
  ],
  "nextCursor": "eyJpZCI6****"
}
```

## Integration

Follow the [common integration guide](../../../common/README.md) to send the HTTPS request with your chosen language's HTTP client.
