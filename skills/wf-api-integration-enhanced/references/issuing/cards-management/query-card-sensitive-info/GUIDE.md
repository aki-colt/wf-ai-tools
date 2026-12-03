# Query Card Sensitive Info

> Specification source: [Official query_card_sensive_info](https://docs.worldfirst.com/wfdocs/api-sdk/query_card_sensitive_info). Check date: 2026-11-18.
> Read the [module README](../README.md) before generating code. Use the official field names, case, required-field conditions, and error codes for this endpoint.

`POST /api/open/v1/issuing/cards/querySensitiveInfo`

Retrieve a card's sensitive information (full card number, CVV, expiry date). Handle the response in a PCI-compliant manner.

See [payloads.schema.json](payloads.schema.json) for the request (root) and response (`#/$defs/response`) fields and descriptions.

## Error Codes

| resultCode | resultStatus | resultMessage | Troubleshooting |
| --- | --- | --- | --- |
| SUCCESS | S | Success. | N/A |
| PARAM_ILLEGAL | F | Illegal parameters exist. | Verify request fields against this reference. |
| PARTNER_INFO_NOT_EXIST | F | Business partner info does not exist. | Contact WorldFirst support to verify partner onboarding. |
| PARTNER_STATUS_INVALID | F | Business partner status is invalid. | Contact WorldFirst support to confirm partner status. |
| AUTHORIZATION_NOT_EXIST | F | The authorization does not exist. | Verify the `account-id` / `access-token` authorization. |
| ASSET_NOT_EXIT | F | Asset does not exist. | Verify the `id` is correct. |
| RISK_REJECT | F | Request rejected due to risk concerns. | Contact WorldFirst support to review the risk decision. |
| ASSET_CARD_DECRYPT_ERROR | F | Card number decryption error. | Retry later; contact WorldFirst support if it persists. |
| USER_NOT_EXIST | F | The user does not exist. | Retry with correct user information. |
| USER_NO_PERMISSION | F | User does not have permission. | Retry with a user that has permission for this card. |
| CARD_NOT_FOUND | F | Card not found. | Verify the `id` is correct. |
| CARD_STATUS_INVALID | F | Card status is invalid. | Sensitive info is only available for eligible card statuses. |
| PROCESS_FAIL | F | A general business failure occurred. Do not retry. | Do not retry. Contact WorldFirst support. |
| UNKNOWN_EXCEPTION | U | An unknown exception occurred. | Server error. Retry later; contact WorldFirst support if it persists. |

## Request headers and authentication

Set the headers for the application's authentication mode. RSA requests use `Client-Id`, `Request-Time`, and `Signature`. Verify the signature against the raw response before parsing it. For delegated accounts, send either `account-id` or `access-token` as specified by the endpoint, at most one per request. See the [common authentication guide](../../../common/README.md).

The client sends a single request. The caller validates business parameters against this contract and handles idempotent retries or asynchronous polling. Avoid logging full requests, full responses, card numbers, CVVs, tokens, download URLs, or RFI materials.

## JSON request example

```json
{
  "id": "2026062229027200120603300003203"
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
  "id": "2026062229027200120603300003203",
  "accountId": "2120120018****",
  "cardNumber": "5262********9419",
  "cvv": "***",
  "expiryDate": "06/31"
}
```

## Integration

Follow the [common integration guide](../../../common/README.md) to send the HTTPS request with your chosen language's HTTP client.
