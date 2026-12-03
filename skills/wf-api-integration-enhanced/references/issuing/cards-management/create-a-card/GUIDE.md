# Create a Card

> Specification source: [Official create_a_card](https://docs.worldfirst.com/wfdocs/api-sdk/create_a_card). Check date: 2026-11-18.
> Read the [module README](../README.md) before generating code. Use the official field names, case, required-field conditions, and error codes for this endpoint.

`POST /api/open/v1/issuing/cards/create`

Issue a new virtual card, optionally linked to a cardholder and a budget account, with transaction limits and authorization controls.

See [payloads.schema.json](payloads.schema.json) for the request (root) and response (`#/$defs/response`) fields and descriptions.

## Request Parameters

#### transactionLimits (array of TransactionLimits)
##### limits (array of TransactionLimit, REQUIRED)
###### interval (string, REQUIRED)

Limit period. Supported values: PER_TRANSACTION, DAILY, MONTHLY, and ALL_TIME.

###### rangeAmount (integer, REQUIRED)

Limit ceiling, in the smallest currency unit. Minimum 1.

## Error Codes

| resultCode | resultStatus | resultMessage | Troubleshooting |
| --- | --- | --- | --- |
| SUCCESS | S | Success. | N/A |
| PARAM_ILLEGAL | F | Illegal parameters exist. | Provide `requestId`, `cardBrand`, `email`, `mobilePhone`, and `billingAddress`. Verify any supplied `transactionLimits` and `authorizationControl` against their field definitions. |
| RISK_REJECT | F | Request rejected due to risk concerns. | Contact WorldFirst support to review the risk decision. |
| CARDHOLDER_NOT_EXIST | F | Cardholder {cardholderId} not found. | Verify the `cardholderId` is correct, or omit it to create a card without a cardholder. |
| USER_NOT_EXIST | F | The user does not exist. | Retry with correct user information. |
| USER_NO_PERMISSION | F | User does not have permission. | Retry with a user that has card-issuing permission. |
| CONTRACT_CHECK_FAIL | F | The contract check has failed. | Contact WorldFirst support to confirm the contract status, then retry. |
| REPEAT_REQ_INCONSISTENT | F | Repeated requests are inconsistent. | A prior request reused this `requestId` with different parameters. Keep all parameters identical, or use a new `requestId`. |
| UN_SUPPORT_BUSINESS | F | Unsupported business. | The requested card configuration is not supported. Contact WorldFirst support. |
| AUTHORIZATION_NOT_EXIST | F | The authorization does not exist. | Verify the `account-id` / `access-token` authorization before retrying. |
| PROCESS_FAIL | F | A general business failure occurred. Do not retry. | Do not retry. Contact WorldFirst support. |

## Request headers and authentication

Set the headers for the application's authentication mode. RSA requests use `Client-Id`, `Request-Time`, and `Signature`. Verify the signature against the raw response before parsing it. For delegated accounts, send either `account-id` or `access-token` as specified by the endpoint, at most one per request. See the [common authentication guide](../../../common/README.md).

The client sends a single request. The caller validates business parameters against this contract and handles idempotent retries or asynchronous polling. Avoid logging full requests, full responses, card numbers, CVVs, tokens, download URLs, or RFI materials.

## JSON request example

```json
{
  "requestId": "req_card_create_001",
  "cardBrand": "MASTERCARD",
  "cardNickName": "Team Travel Card",
  "note": "Marketing Q2 budget",
  "email": "cardholder@example.com",
  "mobilePhone": "+8613800138000",
  "billingAddress": {
    "address1": "No.1 Test Street",
    "address2": "Suite 100",
    "city": "Shanghai",
    "state": "Shanghai",
    "region": "CN",
    "zipCode": "200000"
  },
  "transactionLimits": [
    {
      "currency": "USD",
      "limits": [
        {
          "interval": "PER_TRANSACTION",
          "rangeAmount": 1000
        },
        {
          "interval": "DAILY",
          "rangeAmount": 5000
        },
        {
          "interval": "MONTHLY",
          "rangeAmount": 50000
        },
        {
          "interval": "ALL_TIME",
          "rangeAmount": 200000
        }
      ]
    }
  ],
  "authorizationControl": {
    "allowedAuthTimes": 100,
    "allowedCurrencies": [
      "USD",
      "EUR",
      "GBP"
    ],
    "cardActiveAt": "2026-06-19T00:00:00Z",
    "cardCancelAt": "2027-06-18T00:00:00Z"
  },
  "metadata": {
    "purpose": "vendor-payment",
    "department": "finance"
  }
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
  "id": "CARD_20260618190272001208****",
  "status": "PENDING",
  "cardholderId": "CH_20260302290272001208****",
  "mediaType": "VIRTUAL",
  "createdAt": "2026-06-18T02:06:34Z",
  "cardBrand": "MASTERCARD",
  "cardNickName": "Team Travel Card",
  "note": "Marketing Q2 budget",
  "email": "cardholder@example.com",
  "mobilePhone": "+86*******0881",
  "billingAddress": {
    "city": "Shanghai",
    "region": "CN",
    "zipCode": "200000"
  },
  "transactionLimits": [
    {
      "currency": "USD",
      "limits": [
        {
          "interval": "PER_TRANSACTION",
          "rangeAmount": 1000
        },
        {
          "interval": "DAILY",
          "rangeAmount": 5000
        },
        {
          "interval": "MONTHLY",
          "rangeAmount": 50000
        },
        {
          "interval": "ALL_TIME",
          "rangeAmount": 200000
        }
      ]
    }
  ],
  "authorizationControl": {
    "allowedAuthTimes": 100,
    "allowedCurrencies": [
      "USD",
      "EUR",
      "GBP"
    ],
    "cardActiveAt": "2026-06-19T00:00:00Z",
    "cardCancelAt": "2027-06-18T00:00:00Z"
  }
}
```

## Integration

Follow the [common integration guide](../../../common/README.md) to send the HTTPS request with your chosen language's HTTP client.
