# Update a Card

> Specification source: [Officially update_a_card](https://docs.worldfirst.com/wfdocs/api-sdk/update_a_card). Check date: 2026-11-18.
> Read the [module README](../README.md) before generating code. Use the official field names, case, required-field conditions, and error codes for this endpoint.

`POST /api/open/v1/issuing/cards/update`

Update a card's status, nickname, contact info, transaction limits, or authorization controls. Only pass the fields you want to change.

See [payloads.schema.json](payloads.schema.json) for the request (root) and response (`#/$defs/response`) fields and descriptions.

## Error Codes

| resultCode | resultStatus | resultMessage | Troubleshooting |
| --- | --- | --- | --- |
| SUCCESS | S | Success. | N/A |
| CARD_NOT_FOUND | F | Card {id} not found. | Verify the `id` is correct. |
| CARD_STATUS_INVALID | F | Card status does not allow this update. | The current card status does not permit the requested change. |
| PARAM_ILLEGAL | F | Illegal parameters exist. | Verify request fields against this reference. |
| USER_NO_PERMISSION | F | User does not have permission. | Retry with a user that has permission for this card. |
| AUTHORIZATION_NOT_EXIST | F | The authorization does not exist. | Verify the `account-id` / `access-token` authorization. |
| PROCESS_FAIL | F | A general business failure occurred. Do not retry. | Do not retry. Contact WorldFirst support. |

## Request headers and authentication

Set the headers for the application's authentication mode. RSA requests use `Client-Id`, `Request-Time`, and `Signature`. Verify the signature against the raw response before parsing it. For delegated accounts, send either `account-id` or `access-token` as specified by the endpoint, at most one per request. See the [common authentication guide](../../../common/README.md).

The client sends a single request. The caller validates business parameters against this contract and handles idempotent retries or asynchronous polling. Avoid logging full requests, full responses, card numbers, CVVs, tokens, download URLs, or RFI materials.

## JSON request example

```json
{
  "requestId": "req_card_update_001",
  "id": "2026061819027200120851600100****",
  "status": "FROZEN"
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
  "id": "2026061819027200120851600100****",
  "status": "FROZEN"
}
```

## Integration

Follow the [common integration guide](../../../common/README.md) to send the HTTPS request with your chosen language's HTTP client.
