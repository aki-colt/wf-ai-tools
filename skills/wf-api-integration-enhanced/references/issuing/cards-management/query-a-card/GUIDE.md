# Query a Card

> Specification source: [Official query_a_card](https://docs.worldfirst.com/wfdocs/api-sdk/query_a_card). Check date: 2026-11-18.
> Read the [module README](../README.md) before generating code. Use the official field names, case, required-field conditions, and error codes for this endpoint.

`POST /api/open/v1/issuing/cards/query`

Retrieve the full details of a card by its ID, including status, limits, and authorization controls. A cancelled card (status=CANCELLED) is still returned by this query; filter by the status field client-side if needed.

See [payloads.schema.json](payloads.schema.json) for the request (root) and response (`#/$defs/response`) fields and descriptions.

## Error Codes

| resultCode | resultStatus | resultMessage | Troubleshooting |
| --- | --- | --- | --- |
| SUCCESS | S | Success. | N/A |
| CARD_NOT_FOUND | F | Card {id} not found. | Verify the `id` is correct. |
| PARAM_ILLEGAL | F | Illegal parameters exist. | Verify request fields against this reference. |
| USER_NO_PERMISSION | F | User does not have permission. | Retry with a user that has permission for this card. |
| INVALID_CLIENT | F | The client is invalid. | Verify your client credentials. |
| ASSET_NOT_EXIT | F | Asset does not exist. | The card asset does not exist; verify the `id`. |
| PROCESS_FAIL | F | A general business failure occurred. Do not retry. | Do not retry. Contact WorldFirst support. |

## Request headers and authentication

Set the headers for the application's authentication mode. RSA requests use `Client-Id`, `Request-Time`, and `Signature`. Verify the signature against the raw response before parsing it. For delegated accounts, send either `account-id` or `access-token` as specified by the endpoint, at most one per request. See the [common authentication guide](../../../common/README.md).

The client sends a single request. The caller validates business parameters against this contract and handles idempotent retries or asynchronous polling. Avoid logging full requests, full responses, card numbers, CVVs, tokens, download URLs, or RFI materials.

## JSON request example

```json
{
  "id": "CARD_20260624290272001208****"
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
  "id": "CARD_20260624290272001208****",
  "status": "ACTIVE",
  "cardholderId": "CH_20250625290272001208****",
  "mediaType": "VIRTUAL",
  "createdAt": "2026-06-24T06:45:35Z",
  "cardBrand": "MASTERCARD",
  "cardNumber": "****3226",
  "expiryDate": "06/31",
  "last4Digits": "3226",
  "cardNickName": "Team Travel Card",
  "note": "QA note",
  "purpose": "LODGING",
  "email": "cardholder@example.com",
  "mobilePhone": "+86*******0881",
  "billingAddress": {
    "address1": "No.1 Test Street",
    "city": "Shanghai",
    "state": "Shanghai",
    "region": "CN",
    "zipCode": "000000"
  },
  "transactionLimits": [
    {
      "currency": "USD",
      "limits": [
        {
          "interval": "PER_TRANSACTION",
          "rangeAmount": 100000,
          "usedAmount": 0,
          "remainAmount": 100000
        },
        {
          "interval": "DAILY",
          "rangeAmount": 200000,
          "usedAmount": 0,
          "remainAmount": 200000
        },
        {
          "interval": "MONTHLY",
          "rangeAmount": 300000,
          "usedAmount": 0,
          "remainAmount": 300000
        },
        {
          "interval": "ALL_TIME",
          "rangeAmount": 400000,
          "usedAmount": 0,
          "remainAmount": 400000
        }
      ]
    }
  ],
  "authorizationControl": {
    "allowedAuthTimes": 5,
    "allowedCurrencies": [
      "USD"
    ],
    "cardActiveAt": "2026-06-24T09:29:59Z",
    "cardCancelAt": "2026-06-27T07:30:00Z"
  }
}
```

## Integration

Follow the [common integration guide](../../../common/README.md) to send the HTTPS request with your chosen language's HTTP client.
