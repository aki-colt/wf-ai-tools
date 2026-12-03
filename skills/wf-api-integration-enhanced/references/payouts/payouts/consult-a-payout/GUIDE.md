# Consult a Payout integration guide

See [payloads.schema.json](payloads.schema.json) for the request (root) and response (`#/$defs/response`) fields and descriptions.

## Overview

Validate the payout and estimate fees and exchange rates. No funds are moved. Use this endpoint to verify the route, preview fees, and get a quote ID to lock the rate.

## Official documentation

- [consult_a_payout official documentation](https://docs.worldfirst.com/wfdocs/api-sdk/consult_a_payout)

## Endpoint

`POST /api/open/v1/payouts/consult`

## Request headers

| Header | Required | Description |
|--------|----------|-------------|
| `Content-Type` | Yes | `application/json; charset=UTF-8` |
| `Client-Id` | Yes | WF client identifier |
| `Request-Time` | Yes | ISO 8601 |
| `Signature` | Yes | `algorithm=RSA256, keyVersion=2, signature=<urlEncodedBase64>` |

## Request parameters

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `sourceAmount` | Amount | No | The amount of the source currency from the payer account. `sourceAmount` and `payoutAmount` shall be specified `currency`, but only `value`. See [Data Types](https://docs.worldfirst.com/wfdocs/api-sdk/data_types) |
| `payoutAmount` | Amount | No | `sourceAmount` and `payoutAmount` shall specify the amount received in the target currency `currency`, but only `value`. See [Data Types](https://docs.worldfirst.com/wfdocs/api-sdk/data_types) |

### Request example

```json
{
  "businessSceneCode": "THIRD_PARTY_PAYOUT",
  "paymentType": "LOCAL",
  "paymentNetwork": "ACH",
  "payer": {
    "region": "HK",
    "phone": "176xxxxxxxx",
    "email": "123@gmail.com",
    "name": {
      "firstName": "Lebron",
      "lastName": "James",
      "fullName": "Lebron James"
    },
    "address": {
      "address1": "xxxxxx",
      "address2": "xxxxx2",
      "zipCode": "4001001"
    }
  },
  "beneficiary": {
    "region": "HK",
    "phone": "176xxxxxxxx",
    "email": "123@gmail.com",
    "beneficiaryId": "xxxxxxxxxx"
  },
  "sourceAmount": { "currency": "HKD" },
  "payoutAmount": { "currency": "USD", "value": 10000 },
  "purposeCode": "GDS",
  "fvtPreference": "NEED_FVT",
  "oboPreference": "NEED_OBO",
  "reference": "pay to xxx",
  "transferMemo": "rest memo"
}
```

## Response parameters

### Response example

```json
{
  "result": {
    "resultCode": "SUCCESS",
    "resultMessage": "success",
    "resultStatus": "S"
  },
  "businessSceneCode": "THIRD_PARTY_PAYOUT",
  "paymentType": "LOCAL",
  "paymentNetwork": "ACH",
  "transferQuote": {
    "quoteId": "12345678910xxx",
    "currencyPair": "HKD/USD",
    "clientRate": "7.892342342",
    "effectiveAt": "2025-04-19T13:08:56Z",
    "expiresAt": "2026-04-19T13:08:56Z"
  },
  "payer": {
    "region": "HK",
    "phone": "176xxxxxxxx",
    "email": "123@gmail.com",
    "name": {
      "firstName": "Lebron",
      "lastName": "James",
      "fullName": "Lebron James"
    },
    "address": {
      "address1": "xxxxxx",
      "address2": "xxxxx2",
      "zipCode": "4001001"
    }
  },
  "beneficiary": {
    "region": "HK",
    "phone": "176xxxxxxxx",
    "email": "123@gmail.com",
    "beneficiaryId": "xxxxxxxxxx"
  },
  "sourceAmount": { "currency": "HKD", "value": 78900 },
  "payoutAmount": { "currency": "USD", "value": 10000 },
  "feeAmount": { "currency": "USD", "value": 100 },
  "purposeCode": "GDS",
  "fvtPreference": "NEED_FVT",
  "oboPreference": "NEED_OBO",
  "reference": "pay to xxx",
  "transferMemo": "rest memo"
}
```

## Error codes

| resultCode | resultStatus | resultMessage | Troubleshooting |
|------------|--------------|---------------|----------|
| `SUCCESS` | S | Success | — |
| `PARAM_ILLEGAL` | F | Illegal parameters exist. | Check request headers and parameters against API documents |
| `UNKNOWN_EXCEPTION` | U | The API call failed due to an unknown error. | Serviceend error, try again later. Contact WorldFirst technical support if the problem continues |
| `UN_SUPPORT_BUSINESS` | F | Unsupported business. | Validate `businessSceneCode` values and ensure that currency combinations are supported |
| `CURRENCY_NOT_SUPPORTED` | F | The currency is not supported. | Confirming the correct currency code in `sourceAmount` and `payoutAmount` |
| `USER_NOT_EXIST` | F | The user does not exist. | Retry using a valid user voucher |
| `USER_STATUS_ABNORMAL` | F | The status of the user is abnormal. | Try again with normal other users using status |
| `USER_NO_PERMISSION` | F | User does not have permission. | Ensure that the user has the permissions required for this payout type |
| `CONTRACT_CHECK_FAIL` | F | The contract check has failed. | Verify contract retry after status |
| `WALLET_TEMPLATE_NOT_EXIST` | F | Wallet template does not exist. | This Payout type wallet template does not exist, check `beneficiary.walletDetails.walletBrandName` |
| `WALLET_INFO_ABNORMAL` | F | Wallet info abnormal. | Check `beneficiary.walletDetails` fields and retry using valid wallet information |
| `BENEFICIARY_NOT_EXIST` | F | Beneficiary does not exist. | Ensure that `beneficiary.beneficiaryId` points to registered beneficial |
| `CARD_INFO_ABNORMAL` | F | Card information is abnormal. | Check `beneficiary.bankDetails` fields and try again using valid account information |

## Integration

Follow the [common integration guide](../../../common/README.md) to send the HTTPS request with your chosen language's HTTP client.
