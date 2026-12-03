# List Card Transactions

> Specification source: [Official list_card_transactions](https://docs.worldfirst.com/wfdocs/api-sdk/list_card_transactions). Check date: 2026-11-18.
> Read the [module README](../README.md) before generating code. Use the official field names, case, required-field conditions, and error codes for this endpoint.

`POST /api/open/v1/issuing/transactions/list`

List card transaction records with time-range and attribute filters, using cursor-based pagination.

See [payloads.schema.json](payloads.schema.json) for the request (root) and response (`#/$defs/response`) fields and descriptions.

## Error Codes

| resultCode | resultStatus | resultMessage | Troubleshooting |
| --- | --- | --- | --- |
| SUCCESS | S | Success. | N/A |
| PARAM_ILLEGAL | F | Illegal parameters exist. For example, an invalid date or the time period exceeds 100 days. | Verify request fields, especially the date range (≤ 100 days). |
| CONTRACT_NOT_EXIST | F | The contract check has failed. | Contact WorldFirst support to confirm the contract status, then retry. |
| ACCESS_TOKEN_EXPIRED | F | The access token expired. | Refresh the token to obtain a new access token, then retry. |
| AUTHORIZATION_NOT_EXIST | F | The authorization does not exist. | Contact WorldFirst support to verify the authorization relationship. |
| USER_NOT_EXIST | F | The user does not exist. | Verify the `account-id` or `access-token`. |

## Request headers and authentication

Set the headers for the application's authentication mode. RSA requests use `Client-Id`, `Request-Time`, and `Signature`. Verify the signature against the raw response before parsing it. For delegated accounts, send either `account-id` or `access-token` as specified by the endpoint, at most one per request. See the [common authentication guide](../../../common/README.md).

The client sends a single request. The caller validates business parameters against this contract and handles idempotent retries or asynchronous polling. Avoid logging full requests, full responses, card numbers, CVVs, tokens, download URLs, or RFI materials.

## JSON request example

```json
{
  "limit": 10,
  "fromCreatedAt": "2026-01-01T00:00:00+08:00",
  "toCreatedAt": "2026-01-31T00:00:00+08:00",
  "statuses": [
    "SUCCESS"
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
  "items": [
    {
      "id": "2026****",
      "createdAt": "2026-01-01T12:01:01+08:00",
      "status": "SUCCESS",
      "transactedAt": "2026-01-15T12:01:01+08:00",
      "maskedCardNo": "************9509",
      "cardNickName": "My Travel Card",
      "cardId": "2026****",
      "merchantName": "AMAZON****",
      "merchantCategoryCode": "5411",
      "merchantRegion": "US",
      "authCode": "123456",
      "tradeRegion": "US",
      "tradeAmount": {
        "value": 10000,
        "currency": "USD"
      },
      "inAmount": {
        "value": 0,
        "currency": "USD"
      },
      "outAmount": {
        "value": 10000,
        "currency": "USD"
      },
      "exchangeRate": "7.1234",
      "billType": "CARD_PAYMENT",
      "payerAccountNo": "2208****",
      "payerBudgetId": "34589****",
      "payerBalanceType": "NORMAL_BALANCE"
    }
  ],
  "nextCursor": "eyJwYWdlIjoyfQ=="
}
```

## Integration

Follow the [common integration guide](../../../common/README.md) to send the HTTPS request with your chosen language's HTTP client.
