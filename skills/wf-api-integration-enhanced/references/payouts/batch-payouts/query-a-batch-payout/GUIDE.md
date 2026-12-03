# Query a Batch Payout

> Specification source: [Official query_a_batch_payout](https://docs.worldfirst.com/wfdocs/api-sdk/query_a_batch_payout). Check date: 2026-11-18.
> Read the [module README](../README.md) before generating code. Use the official field names, case, required-field conditions, and error codes for this endpoint.

`POST /api/open/v1/batchPayouts/query`

Retrieves the current state and metadata of a batch payout, including its lifecycle timestamps, reference pricing summary, and (when applicable) the reason it was rejected under your approval policy. Poll this endpoint after [Submit a Batch Payout](https://docs.worldfirst.com/wfdocs/api-sdk/submit_a_batch_payout.md) to monitor progression through PENDING_APPROVAL → PROCESSING → COMPLETED. To inspect individual items, use [List Batch Payout Items](https://docs.worldfirst.com/wfdocs/api-sdk/list_batch_payout_items.md).

See [payloads.schema.json](payloads.schema.json) for the request (root) and response (`#/$defs/response`) fields and descriptions.

## Error Codes

| resultCode | resultStatus | resultMessage | Troubleshooting |
| --- | --- | --- | --- |
| SUCCESS | S | Success | N/A |
| PARAM_ILLEGAL | F | Illegal parameters exist. | Verify `id` is present and no longer than 64 characters. |
| BATCH_NOT_EXIST | F | The batch payout does not exist. | Confirm `id` matches a batch returned by \[Create a Batch Payout\](https://docs.worldfirst.com/wfdocs/api-sdk/create_a_batch_payout). |

## Request headers and authentication

Set the headers for the application's authentication mode. RSA requests use `Client-Id`, `Request-Time`, and `Signature`. Verify the signature against the raw response before parsing it. For delegated accounts, send either `account-id` or `access-token` as specified by the endpoint, at most one per request. See the [common authentication guide](../../../common/README.md).

The client sends a single request. The caller validates business parameters against this contract and handles idempotent retries or asynchronous polling. Avoid logging full requests, full responses, card numbers, CVVs, tokens, download URLs, or RFI materials.

## JSON request example

```json
{
  "id": "20260808BATCH00001"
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
  "status": "COMPLETED",
  "createdAt": "2026-08-08T09:15:00+08:00",
  "updatedAt": "2026-08-09T10:30:00+08:00",
  "submittedAt": "2026-08-08T14:00:00+08:00",
  "completedAt": "2026-08-09T10:30:00+08:00",
  "requestId": "req_batch_20260808_0001",
  "batchName": "Aug 8 supplier payouts",
  "totalItemCount": 3,
  "validItemCount": 2,
  "calculationSummary": {
    "lastCalculatedAt": "2026-08-08T13:55:00+08:00",
    "currencyPairs": [
      {
        "currencyPair": "USD/USD",
        "clientRate": 1.0,
        "sourceAmount": {
          "currency": "USD",
          "value": 500000
        },
        "payoutAmount": {
          "currency": "USD",
          "value": 500000
        },
        "feeRate": "0.001",
        "feeAmount": {
          "currency": "USD",
          "value": 500
        },
        "feeItemList": [
          {
            "feeItemType": "PAYOUT_SERVICE_FEE",
            "feeItemAmount": {
              "currency": "USD",
              "value": 500
            }
          }
        ]
      },
      {
        "currencyPair": "USD/EUR",
        "clientRate": 0.9234,
        "sourceAmount": {
          "currency": "USD",
          "value": 300000
        },
        "payoutAmount": {
          "currency": "EUR",
          "value": 277020
        },
        "feeRate": "0.0005",
        "feeAmount": {
          "currency": "USD",
          "value": 150
        },
        "feeItemList": [
          {
            "feeItemType": "PAYOUT_SERVICE_FEE",
            "feeItemAmount": {
              "currency": "USD",
              "value": 150
            }
          }
        ],
        "originalFeeRate": "0.001",
        "originalFeeAmount": {
          "currency": "USD",
          "value": 300
        },
        "promotionList": [
          {
            "promotionName": "August Fee Discount",
            "promotionType": "FEE_DISCOUNT",
            "activeTime": "2026-08-01T00:00:00+08:00",
            "expiredTime": "2026-08-31T23:59:59+08:00"
          }
        ]
      }
    ]
  }
}
```

## Integration

Follow the [common integration guide](../../../common/README.md) to send the HTTPS request with your chosen language's HTTP client.
