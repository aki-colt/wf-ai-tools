# inquiryAccount integration guide

See [payloads.schema.json](payloads.schema.json) for the request (root) and response (`#/$defs/response`) fields and descriptions.

## Overview

Get WorldFirst account information, including the account type, account number, activation status, currency, and bank account details.

## Official documentation

- [inquiryAccount official documentation](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/inquiry_account)

## Endpoint

`POST /amsin/api/v1/business/account/inquiryAccount`

## Request headers

| Header | Required | Description |
|--------|----------|-------------|
| `Client-Id` | Yes | WF client identifier |
| `Signature` | Yes | `algorithm=RSA256, keyVersion=2, signature=<urlEncodedBase64>` |
| `Content-Type` | Yes | `application/json; charset=UTF-8` |
| `Request-Time` | Yes | ISO 8601 |
| `Connected-AccountId` | Conditional | Required while the platform's client operates a business account |

## Response parameters

### AccountInfo Object

| Field | Type | Description |
|-------|------|-------------|
| `accountNo` | String | Account number (returned on `VIRTUAL_ACCOUNT` / `RECEIVE_ACCOUNT`) |
| `currencyList` | List\<String\> | List of accounts currencies (ISO-4217) |
| `accountType` | String | Account type |
| `accountStatus` | String | Account status: `ACTIVE` (activated), `ABNORMAL` (extraordinary) |
| `bankAccountList` | List\<BankAccount\> | Bank account information (returned on `VIRTUAL_ACCOUNT` |

### BankAccount Object

| Field | Type | Description |
|-------|------|-------------|
| `bankAccountNo` | String | Bank account number |
| `holderName` | UserName | Name of account head |
| `holderAccountType` | String | Household head account type: `INDIVIDUAL` / `COMPANY` |
| `holderAddress` | Address | Address of head of household |
| `currencyList` | List\<String\> | VA List of equivalent currencies |
| `bankName` | String | Bank name |
| `routingNumber` | String | Reciled on USD + US |
| `bankAddress` | Address | Bank address |
| `bankRegion` | String | Country/area where the bank is located (ISO-3166 II letters) |
| `bankBIC` | String | Bank BIC code (8-11 places) |
| `bankAccountIBAN` | String | IBAN (EUR + EU or GBP + GB required) |
| `bankAccountBSB` | String | BSB number (required at AUD + AU or NZD + NZ) |
| `accountCreationDate` | String | Account creation time |
| `bankCode` | String | Bank Code |
| `branchCode` | String | Bank branch code |
| `bankAccountType` | String | Bank account type: `checking` / `saving` required at JPY/CAD |
| `collectionArea` | String | Collection area: `GLOBAL` / `LOCAL` (required at AUD/NZD) |
| `wireRoutingNumber` | String | Wire remittance route number (required on USD+ US) |
| `sortCode` | String | Sort Code (required on GBP + GB or EUR + GB) |

### Customer Object

| Field | Type | Description |
|-------|------|-------------|
| `accountId` | String | WorldFirst Account Identification |
| `referenceCustomerId` | String | Integrator User ID |
| `customerCompanyName` | String | Name of registered company |
| `certificateList` | List\<Certificate\> | Business licence information |
| `legalEntityType` | String | Type of legal entity: `INDIVIDUAL` / `COMPANY` |
| `logonId` | String | Login account |
| `verificationLevel` | String | Identification level: `NOT_ALLOW_COLLECTION` / `ALLOW_COLLECTION` |

### Certificate Object

| Field | Type | Description |
|-------|------|-------------|
| `certificateNo` | String | Business licence number |
| `certificateType` | String | Certificate type: `ENTERPRISE_REGISTRATION` |

### AlipayCustomer Object

| Field | Type | Description |
|-------|------|-------------|
| `alipayNo` | String | Alipay Account |
| `companyName` | String | Name of enterprise |
| `region` | String | Country/area (ISO-3166 II) |

### UserName Object

| Field | Type | Description |
|-------|------|-------------|
| `firstName` | String | Name |
| `middleName` | String | Intermediate name |
| `lastName` | String | Family name |
| `fullName` | String | Full Name |

### Address Object

| Field | Type | Description |
|-------|------|-------------|
| `region` | String | Country/area (ISO-3166 II) |
| `state` | String | Province/State |
| `city` | String | Urban |
| `address1` | String | First line of address |
| `address2` | String | Address Line 2 |
| `zipCode` | String | Postage |

## Error codes

### System Result Code (not retries resultStatus = F)

`PARAM_ILLEGAL`, `OAUTH_FAIL`, `INVALID_API`, `INVALID_CLIENT`, `INVALID_SIGNATURE`, `METHOD_NOT_SUPPORTED`, `KEY_NOT_FOUND`, `MEDIA_TYPE_NOT_ACCEPTABLE`

### Business Outcome Code (not retryable resultStatus = F)

`ACCESS_DENIED`, `ACCOUNT_NOT_EXIST`, `ACCESS_TOKEN_EXPIRED`, `AUTHORIZATION_NOT_EXIST`

### Retryable (resultStatus = U)

`UNKNOWN_EXCEPTION`, `REQUEST_TRAFFIC_EXCEED_LIMIT`

## Request example

```json
{
  "accountType": "RECEIVE_ACCOUNT",
  "referenceCustomerId": "YOUR_CUSTOMER_ID"
}
```

## Response example

```json
{
  "accountInfos": [
    {
      "accountNo": "20000001234567",
      "accountStatus": "ACTIVE",
      "accountType": "RECEIVE_ACCOUNT",
      "currencyList": ["EUR"]
    },
    {
      "accountNo": "20000001234568",
      "accountStatus": "ACTIVE",
      "accountType": "RECEIVE_ACCOUNT",
      "currencyList": ["USD"]
    }
  ],
  "customer": {
    "certificateList": [
      {
        "certificateNo": "91110000MA0XXXXXX",
        "certificateType": "ENTERPRISE_REGISTRATION"
      }
    ],
    "customerCompanyName": "Example Company Ltd.",
    "accountId": "20000001234567"
  },
  "accountId": "20000001234567",
  "responseId": "a1b2c3d4e5f6",
  "result": {
    "resultStatus": "S",
    "resultCode": "SUCCESS",
    "resultMessage": "success"
  }
}
```

## Integration

Follow the [common integration guide](../../common/README.md) to send the HTTPS request with your chosen language's HTTP client.

## Implementation notes

1. **accountType Condition required rule** ：
   - `RECEIVE_ACCOUNT` / `ALIPAY_WALLET` ~ `referenceCustomerId` required
   - `VIRTUAL_ACCOUNT` `accessToken` required
   - `ALIPAY_SHADOW_WALLET` `accountId` required
2. **Retry Policy**: Suggested implementation of exponential backoff mechanism upon encounter with `U` status, up to 7 retryes
