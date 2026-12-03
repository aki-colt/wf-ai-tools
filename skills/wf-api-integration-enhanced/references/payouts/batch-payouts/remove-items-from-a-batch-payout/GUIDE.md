# Remove Items from a Batch Payout

> Specification source: [Officially remove_items_froms_a_batch_payout](https://docs.worldfirst.com/wfdocs/api-sdk/remove_items_from_a_batch_payout). Check date: 2026-11-18.
> Read the [module README](../README.md) before generating code. Use the official field names, case, required-field conditions, and error codes for this endpoint.

`POST /api/open/v1/batchPayouts/removeItems`

Removes one or more payment items from an existing batch payout. Only batches in INIT status and items in INIT or INVALID status can be removed. Use this endpoint to clean up invalid items reported by [Add Items to a Batch Payout](https://docs.worldfirst.com/wfdocs/api-sdk/add_items_to_a_batch_payout.md) or [Calculate a Batch Payout](https://docs.worldfirst.com/wfdocs/api-sdk/calculate_a_batch_payout.md) before submission.

See [payloads.schema.json](payloads.schema.json) for the request (root) and response (`#/$defs/response`) fields and descriptions.

## Error Codes

| resultCode | resultStatus | resultMessage | Troubleshooting |
| --- | --- | --- | --- |
| SUCCESS | S | Success | N/A |
| PARAM_ILLEGAL | F | Illegal parameters exist. | Verify `id` and `itemIds` format; ensure `itemIds` has at most 100 elements. |
| AUTHORIZATION_NOT_EXIST | F | The authorization does not exist. | Confirm the OAuth authorization is still active for the target account. |
| BATCH_NOT_EXIST | F | The batch payout does not exist. | Confirm `id` matches a batch returned by \[Create a Batch Payout\](https://docs.worldfirst.com/wfdocs/api-sdk/create_a_batch_payout). |
| BATCH_STATUS_INVALID | F | Items can only be removed when the batch payout is in INIT status. | Check the batch `status` via \[Query a Batch Payout\](https://docs.worldfirst.com/wfdocs/api-sdk/query_a_batch_payout); removal is not allowed after submission. |

## Request headers and authentication

Set the headers for the application's authentication mode. RSA requests use `Client-Id`, `Request-Time`, and `Signature`. Verify the signature against the raw response before parsing it. For delegated accounts, send either `account-id` or `access-token` as specified by the endpoint, at most one per request. See the [common authentication guide](../../../common/README.md).

The client sends a single request. The caller validates business parameters against this contract and handles idempotent retries or asynchronous polling. Avoid logging full requests, full responses, card numbers, CVVs, tokens, download URLs, or RFI materials.

## JSON request example

```json
{
  "id": "20260808BATCH00001",
  "itemIds": [
    "item_20260808_0002",
    "item_20260808_0005"
  ]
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
  "status": "INIT",
  "createdAt": "2026-08-08T09:15:00+08:00",
  "updatedAt": "2026-08-08T10:20:00+08:00",
  "requestId": "req_batch_20260808_0001",
  "batchName": "Aug 8 supplier payouts",
  "totalItemCount": 3,
  "validItemCount": 3
}
```

## Integration

Follow the [common integration guide](../../../common/README.md) to send the HTTPS request with your chosen language's HTTP client.
