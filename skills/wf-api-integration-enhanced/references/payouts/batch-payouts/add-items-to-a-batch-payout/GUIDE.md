# Add Items to a Batch Payout

> Specification source: [Officially, add_items_to_a_batch_payout](https://docs.worldfirst.com/wfdocs/api-sdk/add_items_to_a_batch_payout). Check date: 2026-11-18.
> Read the [module README](../README.md) before generating code. Use the official field names, case, required-field conditions, and error codes for this endpoint.

`POST /api/open/v1/batchPayouts/addItems`

Append up to 10 payout items to an existing batch per call until the batch reaches its 100-item limit. The batch must be in INIT status; invalid items are returned with validation details without blocking other items in the request. Each item follows the same structure as a [Create a Payout](https://docs.worldfirst.com/wfdocs/api-sdk/create_a_payout.md) request for its payout scenario. fvtPreference, oboPreference, paymentType, and paymentNetwork are defined in [Create a Batch Payout](https://docs.worldfirst.com/wfdocs/api-sdk/create_a_batch_payout.md) and applied to every item in the batch.

See [payloads.schema.json](payloads.schema.json) for the request (root) and response (`#/$defs/response`) fields and descriptions.

## Error Codes

| resultCode | resultStatus | resultMessage | Troubleshooting |
| --- | --- | --- | --- |
| SUCCESS | S | Success | N/A |
| PARAM_ILLEGAL | F | Illegal parameters exist | Verify that `items` contains 1–10 entries and that each field meets its documented constraints. |
| REPEAT_REQ_INCONSISTENT | F | Repeated requests are inconsistent | Reuse the original payload for the same item `requestId`, or assign a new `requestId`. |
| CONTRACT_CHECK_FAIL | F | The contract check has failed | Check the contract status, then retry. |
| CONTRACT_NOT_EXIST | F | The contract does not exist | Ensure the required payout contract is in place, then retry. |
| UN_SUPPORT_BUSINESS | F | Unsupported business | Verify each item's `businessSceneCode` value and ensure the currency combination is supported. |
| USER_NOT_EXIST | F | The user does not exist | Verify the user identified by the request, then retry with correct user information. |
| ACCOUNT_NOT_EXIST | F | The account does not exist | Verify the payer account exists, then retry. |
| ACCOUNT_STATUS_ABNORMAL | F | The account status is abnormal | Retry with an account in a valid status, or contact WorldFirst technical support. |
| USER_ACCOUNT_ABNORMAL | F | The user account status is abnormal | The payer account is in an abnormal state. Retry with a valid account. |
| USER_NO_PERMISSION | F | User does not have permission | Confirm the user has permission to manage batch payouts, or retry with a user that has the required permissions. |
| AUTHORIZATION_NOT_EXIST | F | The authorization does not exist | Confirm the OAuth authorization is still active for the target account. |
| CURRENCY_NOT_SUPPORTED | F | The specified currency is not supported | Confirm that the currency codes in each item's `sourceAmount` and `payoutAmount` are supported by your account. |
| CARD_STATUS_INVALID | F | Card status is invalid | Check the card status and retry with a valid card. |
| CARD_INFO_ABNORMAL | F | Card info abnormal | Check the item's `beneficiary.bankDetails` fields and retry with valid account information. |
| CARD_CERTIFICATE_INFO_MISS | F | Card certificate info is missing | Provide the required certificate information in the item's `beneficiary.bankDetails`. |
| WALLET_INFO_ABNORMAL | F | Wallet info abnormal | Check the item's `beneficiary.walletDetails` fields and retry with valid wallet information. |
| WALLET_TEMPLATE_NOT_EXIST | F | Wallet template does not exist | Check the item's `beneficiary.walletDetails.walletBrandName`. |
| BALANCE_NOT_ENOUGH | F | Insufficient balance | Ensure the payer account has sufficient balance. |
| AMOUNT_EXCEED_LIMIT | F | Amount exceeds limit | Reduce the item amount to within the allowed limit. |
| BATCH_PAYOUT_NOT_FOUND | F | Batch payout not found | Confirm that `id` belongs to the current account context. |
| BATCH_ITEM_STATUS_NOT_SUPPORTED | F | Item status does not support this operation | Do not resubmit an item that has already advanced to an unsupported status. |
| BATCH_PAYOUT_STATUS_NOT_SUPPORTED | F | Batch status does not support this operation | Add items only while the batch is in `INIT` status. |

## Project scenario structure

Read [item-scenarios.md](../item-scenarios.md), press bank account, wallet, already beneficial, WF account or Chinese payment scene to fill the nested fields.

## Request headers and authentication

Set the headers for the application's authentication mode. RSA requests use `Client-Id`, `Request-Time`, and `Signature`. Verify the signature against the raw response before parsing it. For delegated accounts, send either `account-id` or `access-token` as specified by the endpoint, at most one per request. See the [common authentication guide](../../../common/README.md).

The client sends a single request. The caller validates business parameters against this contract and handles idempotent retries or asynchronous polling. Avoid logging full requests, full responses, card numbers, CVVs, tokens, download URLs, or RFI materials.

## JSON request example

```json
{
  "id": "bp_20260808****",
  "items": [
    {
      "requestId": "req_item_20260808_0001",
      "businessSceneCode": "THIRD_PARTY_PAYOUT",
      "beneficiary": {
        "accountType": "BANK_ACCOUNT",
        "beneficiaryId": "ben_9f7c****"
      },
      "payoutAmount": {
        "value": 500000,
        "currency": "USD"
      },
      "purposeCode": "SAL",
      "reference": "Salary August 2026",
      "transferMemo": "Employee ID E1001"
    }
  ]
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
  "createdAt": "2026-08-08T10:00:00+08:00",
  "updatedAt": "2026-08-08T10:05:00+08:00",
  "requestId": "req_batch_20260808_0001",
  "batchName": "Payroll 2026-08",
  "transferMemo": "August payroll run",
  "totalItemCount": 2,
  "validItemCount": 0,
  "items": [
    {
      "requestId": "req_item_20260808_0001",
      "itemId": "item_20260808_0001",
      "status": "INVALID",
      "failureCode": "BENEFICIARY_INACTIVE",
      "failureMessage": "The referenced beneficiary is not ACTIVE. Activate the beneficiary or use an active beneficiary."
    }
  ]
}
```

## Integration

Follow the [common integration guide](../../../common/README.md) to send the HTTPS request with your chosen language's HTTP client.
