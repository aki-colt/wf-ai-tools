# inquirySubuser integration guide

See [payloads.schema.json](payloads.schema.json) for the request (root) and response (`#/$defs/response`) fields and descriptions.

## Overview

List WorldFirst main-account and sub-account information with pagination. Only the main account can call this endpoint.

## Official documentation

- [inquirySubuser official documentation](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/inquiry_subuser)

## Endpoint

`POST /amsin/api/v1/business/user/inquirySubuser`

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

### SubUserInfo Subject (primaryUserInformation/ userInformations elements)

| Field | Type | Max Length | Description |
|-------|------|------------|-------------|
| `userId` | String | 32 | Miles Remit Users ID |
| `userName` | UserName | — | Username (main account returns) |
| `logonId` | String | 128 | User-in-account |
| `userNickName` | UserName | — | Sub-account Nick (sub-account returns) |
| `userAddress` | Address | — | User Address |
| `userEmail` | String | 67 | User Mailbox |
| `userMobile` | String | 32 | User cell number |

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
| `region` | String | 2 | Country/ Area ISO-3166 2-letter code (required) |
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

`UNKNOWN_EXCEPTION`, `REQUEST_TRAFFIC_EXCEED_LIMIT`

## Implementation notes

- Only **Main account** can call this interface, sub-account calls will return `USER_ACCOUNT_NOT_PRIMARY`
- `pageNumber` From 1, not supported 0 or negative
- `primaryUserInformation` returns main account information, `userInformations` returns the list of sub-accounts on the current page
- Sub-account Use `userNickName` field for nicknames and main account use `userName` field

## Integration

Follow the [common integration guide](../../common/README.md) to send the HTTPS request with your chosen language's HTTP client.
