# Create a Batch Payout

> Specification source: [Officialcreate_a_batch_payout](https://docs.worldfirst.com/wfdocs/api-sdk/create_a_batch_payout). Check date: 2026-11-18.
> Read the [module README](../README.md) before generating code. Use the official field names, case, required-field conditions, and error codes for this endpoint.

`POST /api/open/v1/batchPayouts/create`

Create an empty batch payout container. The batch is created in INIT status with no items — use [Add Items to a Batch Payout](https://docs.worldfirst.com/wfdocs/api-sdk/add_items_to_a_batch_payout.md) to populate it, then call calculate for an indicative total amount, fee and FX preview (for reference only, not the final settlement amount) and submit to dispatch. Retry with the same requestId and the same request payload to obtain the same batch idempotently. Reusing the requestId with changed key fields returns REPEAT_REQ_INCONSISTENT.

See [payloads.schema.json](payloads.schema.json) for the request (root) and response (`#/$defs/response`) fields and descriptions.

## Error Codes

| resultCode | resultStatus | resultMessage | Troubleshooting |
| --- | --- | --- | --- |
| SUCCESS | S | Success | N/A |
| PARAM_ILLEGAL | F | Illegal parameters exist. | Verify required fields, string length limits, and enum values. |
| AUTHORIZATION_NOT_EXIST | F | The authorization does not exist. | Confirm the OAuth authorization is still active for the target account. |
| USER_NOT_EXIST | F | The user does not exist. | Verify the user identified by the request, then retry with correct user information. |
| USER_STATUS_ABNORMAL | F | The status of the user is abnormal. | Contact WorldFirst technical support to check the user status. |
| USER_NO_PERMISSION | F | User does not have permission. | Confirm the user has permission to manage batch payouts, or retry with a user that has the required permissions. |
| CONTRACT_NOT_EXIST | F | The contract does not exist. | Ensure the required payout contract is in place, then retry. |
| REPEAT_REQ_INCONSISTENT | F | Repeated requests are inconsistent. | Reuse the original payload for the same `requestId`, or assign a new `requestId`. |
| PROCESS_FAIL | F | A general business failure occurred. Do not retry. | Do not retry. Contact WorldFirst technical support with your `requestId`. |

## Request headers and authentication

Set the headers for the application's authentication mode. RSA requests use `Client-Id`, `Request-Time`, and `Signature`. Verify the signature against the raw response before parsing it. For delegated accounts, send either `account-id` or `access-token` as specified by the endpoint, at most one per request. See the [common authentication guide](../../../common/README.md).

The client sends a single request. The caller validates business parameters against this contract and handles idempotent retries or asynchronous polling. Avoid logging full requests, full responses, card numbers, CVVs, tokens, download URLs, or RFI materials.

## JSON request example

```json
{
  "requestId": "req_batch_20260808_0001",
  "batchName": "Payroll 2026-08",
  "transferMemo": "August payroll run"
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
  "id": "bp_20260808****",
  "status": "INIT",
  "requestId": "req_batch_20260808_0001",
  "batchName": "Payroll 2026-08",
  "transferMemo": "August payroll run",
  "totalItemCount": 0,
  "validItemCount": 0,
  "createdAt": "2026-08-08T10:00:00+08:00",
  "updatedAt": "2026-08-08T10:00:00+08:00"
}
```

## Integration

Follow the [common integration guide](../../../common/README.md) to send the HTTPS request with your chosen language's HTTP client.
