# Cancel a Batch Payout

> Specification source: [Official cancell_a_batch_payout](https://docs.worldfirst.com/wfdocs/api-sdk/cancel_a_batch_payout). Check date: 2026-11-18.
> Read the [module README](../README.md) before generating code. Use the official field names, case, required-field conditions, and error codes for this endpoint.

`POST /api/open/v1/batchPayouts/cancel`

Cancels a batch payout that is under drafting or awaiting approval. Only batches in INIT or PENDING_APPROVAL status can be cancelled through this endpoint; once execution has begun, cancellation is no longer possible.

See [payloads.schema.json](payloads.schema.json) for the request (root) and response (`#/$defs/response`) fields and descriptions.

## Error Codes

| resultCode | resultStatus | resultMessage | Troubleshooting |
| --- | --- | --- | --- |
| SUCCESS | S | Success | N/A |
| PARAM_ILLEGAL | F | Illegal parameters exist. | Verify `id` is present and no longer than 64 characters; ensure `memo` is at most 256 characters. |
| BATCH_NOT_EXIST | F | The batch payout does not exist. | Confirm `id` matches a batch returned by \[Create a Batch Payout\](https://docs.worldfirst.com/wfdocs/api-sdk/create_a_batch_payout). |
| BATCH_PAYOUT_STATUS_NOT_SUPPORTED | F | Only a batch payout in INIT or PENDING_APPROVAL status can be cancelled. | Check the batch `status` via \[Query a Batch Payout\](https://docs.worldfirst.com/wfdocs/api-sdk/query_a_batch_payout); use \[Delete a Batch Payout\](https://docs.worldfirst.com/wfdocs/api-sdk/delete_a_batch_payout) for drafts in `INIT`, and contact support if execution has already started. |

## Request headers and authentication

Set the headers for the application's authentication mode. RSA requests use `Client-Id`, `Request-Time`, and `Signature`. Verify the signature against the raw response before parsing it. For delegated accounts, send either `account-id` or `access-token` as specified by the endpoint, at most one per request. See the [common authentication guide](../../../common/README.md).

The client sends a single request. The caller validates business parameters against this contract and handles idempotent retries or asynchronous polling. Avoid logging full requests, full responses, card numbers, CVVs, tokens, download URLs, or RFI materials.

## JSON request example

```json
{
  "id": "20260808BATCH00001",
  "memo": "Superseded by a corrected batch created on 2026-08-09."
}
```

## JSON response example

```json
{
  "result": {
    "resultCode": "SUCCESS",
    "resultStatus": "S",
    "resultMessage": "success"
  },
  "id": "20260808BATCH00001",
  "status": "CANCELLED",
  "createdAt": "2026-08-08T09:15:00+08:00",
  "updatedAt": "2026-08-08T18:00:00+08:00",
  "requestId": "req_batch_20260808_0001",
  "batchName": "Aug 8 supplier payouts",
  "cancelledAt": "2026-08-08T18:00:00+08:00",
  "memo": "Superseded by a corrected batch created on 2026-08-09.",
  "totalItemCount": 3,
  "validItemCount": 3
}
```

## Integration

Follow the [common integration guide](../../../common/README.md) to send the HTTPS request with your chosen language's HTTP client.
