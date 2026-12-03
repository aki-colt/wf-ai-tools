# Calculate a Batch Payout

> Specification source: [Official calculate_a_batch_payout](https://docs.worldfirst.com/wfdocs/api-sdk/calculate_a_batch_payout). Check date: 2026-11-18.
> Read the [module README](../README.md) before generating code. Use the official field names, case, required-field conditions, and error codes for this endpoint.

`POST /api/open/v1/batchPayouts/calculate`

Runs validation and pricing across every item in a batch payout and returns the aggregated FX quote. Call this endpoint on a batch in INIT status to preview indicative totals per currency pair and confirm that all items are valid before calling [Submit a Batch Payout](https://docs.worldfirst.com/wfdocs/api-sdk/submit_a_batch_payout.md). The returned totals, fees, and rates are for reference only — final amounts and exchange rates are calculated at real payout processing. Items flagged as INVALID must be corrected via [Remove Items from a Batch Payout](https://docs.worldfirst.com/wfdocs/api-sdk/remove_items_from_a_batch_payout.md) plus [Add Items to a Batch Payout](https://docs.worldfirst.com/wfdocs/api-sdk/add_items_to_a_batch_payout.md) before submission.

See [payloads.schema.json](payloads.schema.json) for the request (root) and response (`#/$defs/response`) fields and descriptions.

## Error Codes

| resultCode | resultStatus | resultMessage | Troubleshooting |
| --- | --- | --- | --- |
| SUCCESS | S | Success | N/A |
| SYSTEM_ERROR | U | A system error occurred. | Retry after a short delay. If the issue persists, contact WorldFirst technical support. |
| PARAM_ILLEGAL | F | Illegal parameters exist. | Verify `id` is present and no longer than 64 characters. |
| UN_SUPPORT_BUSINESS | F | Unsupported business. | Verify the `businessSceneCode` value and ensure the currency combination is supported. |
| CONTRACT_NOT_EXIST | F | The contract does not exist. | Ensure the required payout contract is in place, then retry. |
| AUTHORIZATION_NOT_EXIST | F | The authorization does not exist. | Confirm the OAuth authorization is still active for the target account. |
| USER_NOT_EXIST | F | The user does not exist. | Verify the user identified by the request, then retry with correct user information. |
| USER_STATUS_ABNORMAL | F | The status of the user is abnormal. | Contact WorldFirst technical support to check the user status. |
| ACCOUNT_NOT_EXIST | F | The account does not exist. | Verify the payer account exists, then retry. |
| ACCOUNT_STATUS_ABNORMAL | F | The account status is abnormal. | Retry with an account in a valid status, or contact WorldFirst technical support. |
| BATCH_STATUS_INVALID | F | A quote can only be created in INIT status. | Confirm the batch is in `INIT` via \[Query a Batch Payout\](https://docs.worldfirst.com/wfdocs/api-sdk/query_a_batch_payout); submitted or terminated batches cannot be re-quoted. |
| BATCH_NOT_EXIST | F | The batch payout does not exist. | Confirm `id` matches a batch returned by \[Create a Batch Payout\](https://docs.worldfirst.com/wfdocs/api-sdk/create_a_batch_payout). |
| BATCH_ITEM_EMPTY | F | No item in the batch payout. | Add at least one item using \[Add Items to a Batch Payout\](https://docs.worldfirst.com/wfdocs/api-sdk/add_items_to_a_batch_payout). |
| BATCH_HAS_INVALID_ITEM | F | An item in the batch payout failed validation. | Call \[List Batch Payout Items\](https://docs.worldfirst.com/wfdocs/api-sdk/list_batch_payout_items) with `status=INVALID` to inspect failures; remove or replace the offending items and retry. |
| CURRENCY_NOT_SUPPORTED | F | The specified currency is not supported. | Ensure each item's `sourceAmount.currency` and `payoutAmount.currency` are supported by your account; contact WorldFirst if unsure. |
| TRADE_AMOUNT_IS_NOT_ENOUGH | F | The trade amount is not enough. | Check the trade orders associated with the items and ensure their available amount covers the payout amounts. |
| BENEFICIARY_NOT_EXIST | F | The beneficiary does not exist. | Verify each item's `beneficiary.beneficiaryId` refers to an existing beneficiary. |
| BALANCE_INSUFFICIENT | F | Insufficient balance. | Ensure the payer account has sufficient balance to fund the batch, or reduce the payout amounts. |
| EXCEED_MAX_COUNT_LIMIT | F | The maximum count limit has been exceeded. | Reduce the number of items or contact WorldFirst technical support to increase the limit. |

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
  "status": "INIT",
  "createdAt": "2026-08-08T09:15:00+08:00",
  "updatedAt": "2026-08-08T11:00:00+08:00",
  "requestId": "req_batch_20260808_0001",
  "batchName": "Aug 8 supplier payouts",
  "totalItemCount": 2,
  "validItemCount": 2,
  "calculationSummary": {
    "lastCalculatedAt": "2026-08-08T11:00:00+08:00",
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
