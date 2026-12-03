# inquiryStore integration guide

See [payloads.schema.json](payloads.schema.json) for the request (root) and response (`#/$defs/response`) fields and descriptions.

## Overview

Get store information and details of the accounts linked to the store.

## Official documentation

- [inquiryStore official documentation](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/inquiry_store)

## Endpoint

`POST /amsin/api/v1/business/store/inquiryStore`

## Request headers

| Header | Required | Description |
|--------|----------|-------------|
| `Client-Id` | Yes | WF client identifier |
| `Signature` | Yes | `algorithm=RSA256, keyVersion=2, signature=<urlEncodedBase64>` |
| `Content-Type` | Yes | `application/json; charset=UTF-8` |
| `Request-Time` | Yes | ISO 8601 |
| `Connected-AccountId` | Conditional | Required while the platform's client operates a business account |
| `Access-Token` | Conditional | Use OAUTH authorization |

## Response parameters

### StoreInfo Object

| Field | Type | Description |
|-------|------|-------------|
| `storeName` | String | Shop name |
| `marketplaceName` | String | Name of the platform |
| `authorizedStatus` | String | Shop authorization status: `AUTHORIZED` (authorized), `NEVER_AUTHORIZED` (unauthorized) |
| `accountInformation` | List\<AccountInfo\> | Store account number information |

### AccountInfo Object

| Field | Type | Description |
|-------|------|-------------|
| `accountNo` | String | WorldFirst reading account number, when accountType is VIRTUAL_ACCOUNT or RECEIVE_ACCOUNT, it must be passed. Maximum 64 characters |
| `currencyList` | List\<String\> | List of currency of accounts (ISO-4217]. Support: USD, EUR, GBP, NZD, CAD, AUD, JPY, SGD, HKD, CNH, PLN, SEK, MXN |
| `accountType` | String | Query type: `RECEIVE_ACCOUNT`, `VIRTUAL_ACCOUNT`, `ALIPAY_WALLET` |
| `accountStatus` | String | Account status: `ACTIVE` (activated), `ABNORMAL` (extraordinary) |
| `bankAccountList` | List\<BankAccount\> | Bank account message, when accountType is VIRTUAL_ACCOUNT |

### BankAccount Object

| Field | Type | Description |
|-------|------|-------------|
| `bankAccountNo` | String | Bank account number. Maximum 64 characters |
| `holderName` | UserName | Name of account head |
| `holderAccountType` | String | Head of household account type: `INDIVIDUAL`, `COMPANY` |
| `holderAddress` | Address | Address of head of household |
| `currencyList` | List\<String\> | VA List of equivalent currencies |
| `bankName` | String | Bank name. Maximum 128 characters |
| `routingNumber` | String | Reciled at USD + US. Maximum 64 characters |
| `bankAddress` | Address | Bank address |
| `bankRegion` | String | Country/area where the bank is located (ISO-3166 2 letters) |
| `bankBIC` | String | Bank BIC code (8-11 bits). Maximum 11 characters |
| `bankAccountIBAN` | String | IBAN (EUR + EU or GBP + GB required). Maximum 34 characters |
| `bankAccountBSB` | String | BSB number (required at AUD + AU or NZD + NZ). Maximum 128 characters |
| `accountCreationDate` | String | Account creation time |
| `bankCode` | String | Bank code. Maximum 128 characters |
| `branchCode` | String | Bank branch code. Maximum 128 characters |
| `bankAccountType` | String | Bank account type: `checking`, `saving` (required at JPY/CAD). Maximum 34 characters |
| `collectionArea` | String | Collection area: `GLOBAL`, `LOCAL` (required at AUD/NZD). Maximum 34 characters |
| `wireRoutingNumber` | String | Wire remittance route number (required at USD + US). Maximum 64 characters |
| `sortCode` | String | Sort Code (required at GBP + GB or EUR + GB). Fixed 6 characters |

### UserName Object

| Field | Type | Max Length | Description |
|-------|------|------------|-------------|
| `firstName` | String | 32 | Name |
| `middleName` | String | 32 | Intermediate name |
| `lastName` | String | 32 | Family name |
| `fullName` | String | 96 | Full name (required) |

### Address Object

| Field | Type | Max Length | Description |
|-------|------|------------|-------------|
| `region` | String | 2 | Country/area 2 letter code ISO-3166 |
| `state` | String | 8 | Province/State/shire |
| `city` | String | 32 | Urban |
| `address1` | String | 128 | First line of address |
| `address2` | String | 128 | Address Line 2 |
| `zipCode` | String | 32 | Postage |

## Error codes

### Non-retryable (resultStatus=F)

`PARAM_ILLEGAL`, `INVALID_SIGNATURE`, `INVALID_API`, `INVALID_CLIENT`,
`KEY_NOT_FOUND`, `ACCESS_DENIED`, `PROCESS_FAIL`, `UN_SUPPORT_BUSINESS`,
`ACCESS_TOKEN_EXPIRED`, `INVALID_ACCESS_TOKEN`, `USER_ACCOUNT_NOT_PRIMARY`,
`AUTHORIZATION_NOT_EXIST`, `METHOD_NOT_SUPPORTED`

### Retryable (resultStatus=U)

`UNKNOWN_EXCEPTION`

## Request example

```json
{
  "pageSize": 10,
  "pageNumber": 1
}
```

## Response example

```json
{
  "currentPageNumber": 1,
  "result": {
    "resultStatus": "S",
    "resultCode": "SUCCESS",
    "resultMessage": "success."
  },
  "storeInformation": [
    {
      "accountInformation": [
        {
          "accountNo": "***********",
          "accountStatus": "ACTIVE",
          "accountType": "VIRTUAL_ACCOUNT",
          "bankAccountList": [
            {
              "accountCreationDate": "2023-06-19",
              "bankAccountNo": "*******8396",
              "bankAddress": {
                "address1": "***************************************",
                "region": "HK"
              },
              "bankBIC": "CHASHKHH",
              "bankName": "JP Morgan Chase HONG KONG BRANCH",
              "collectionArea": "GLOBAL",
              "currencyList": ["AUD"],
              "holderName": {
                "fullName": "Z***g"
              }
            }
          ],
          "currencyList": ["AUD"]
        }
      ],
      "authorizedStatus": "NEVER_AUTHORIZED",
      "marketplaceName": "SameName Topup",
      "storeName": "-"
    }
  ],
  "totalCount": 281,
  "totalPageNumber": 29
}
```

## Integration

Follow the [common integration guide](../../common/README.md) to send the HTTPS request with your chosen language's HTTP client.

## Implementation notes

1. **Page Break Parameters**: `pageNumber` From 1, not supported 0 or negative
2. **Shop Authorization**: `authorizedStatus` value `AUTHORIZED` (authorized) or `NEVER_AUTHORIZED` (unauthorized)
3. **accountInformation Reuse**: The store-linked account information structure is consistent with the `AccountInfo` returned from the `inquiryAccount` interface
4. **Retry Policy**: Advising an exponential backoff mechanism when encountering `U` status, 7 times at most, time interval: 5 minutes, 10 minutes, 20 minutes, 40 minutes, 80 minutes, 160 minutes, 320 minutes
