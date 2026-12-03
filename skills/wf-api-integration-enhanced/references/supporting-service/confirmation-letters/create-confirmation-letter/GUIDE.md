# Create a Confirmation Letter integration guide

See [payloads.schema.json](payloads.schema.json) for the request (root) and response (`#/$defs/response`) fields and descriptions.

## Overview

Create a confirmation letter download task. The task runs asynchronously. Poll Query a Confirmation Letter and use the pre-signed URL to download the PDF once the task completes.

## Official documentation

- [Create a Confirmation Letter official documentation](https://docs.worldfirst.com/wfdocs/api-sdk/create_a_confirmation_letter)

## Endpoint

`POST /api/open/v1/confirmationLetters/create`

## Request headers

| Header | Required | Description |
|--------|----------|-------------|
| `Content-Type` | Yes | `application/json; charset=UTF-8` |
| `Client-Id` | Yes | WF client identifier |
| `Request-Time` | Yes | ISO 8601, e.g. `2026-04-27T12:08:56+08:00` |
| `Signature` | Yes | `algorithm=RSA256, keyVersion=2, signature=<urlEncodedBase64>` |

## Request parameters

### StatementDetailLetterParams Object

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `statementId` | string | Yes | State ID, max. 64 characters |
| `electronicallySigned` | boolean | No | Whether to include an electronic signature, default when omitting `false` |
| `language` | string | No | The language in which the confirmation is generated, default `EN_GB` when omitted, maximum 10 characters |

### AccountVerificationLetterParams Object

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `globalAccountId` | string | Yes | Global Account ID, max. 64 characters |

### Request Example (STATEMENT_DETAIL_LETTER)

```json
{
  "requestId": "f18d0117-095a-4782-a9f1-eeb16c3b****",
  "confirmationLetterType": "STATEMENT_DETAIL_LETTER",
  "statementDetailLetterParams": {
    "statementId": "STM202604230001",
    "electronicallySigned": true,
    "language": "EN_GB"
  }
}
```

### Request Example (ACCOUNT_VERIFICATION_LETTER)

```json
{
  "requestId": "a29e0228-106b-5893-b0g2-ffc27d4c****",
  "confirmationLetterType": "ACCOUNT_VERIFICATION_LETTER",
  "accountVerificationLetterParams": {
    "globalAccountId": "GA202604010001"
  }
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
  "id": "f18d0117-095a-4782-a9f1-eeb16c3b****",
  "status": "PROCESSING",
  "createdAt": "2026-04-27T12:08:56+08:00"
}
```

## Error codes

| resultCode | resultStatus | resultMessage | Troubleshooting |
|------------|--------------|---------------|-----------------|
| `SUCCESS` | S | success | — |
| `PARAM_ILLEGAL` | F | Illegal parameter. Refer to the API documentation to verify the request header and parameters, then retry. | Check whether `confirmationLetterType` legal value. `STATEMENT_DETAIL_LETTER` type to provide `statementDetailLetterParams.statementId`. `ACCOUNT_VERIFICATION_LETTER` type to provide `accountVerificationLetterParams.globalAccountId` |
| `REPEAT_REQ_INCONSISTENT` | F | A request with the same requestId already exists but with different parameters. Use a new requestId or the same parameters. | `requestId` has been used but the parameters differ, please generate a new unique `requestId` |
| `ORDER_NOT_EXIST` | F | The specified statement does not exist. Verify the statementId and retry. | `statementDetailLetterParams.statementId` does not exist, please verify through List Statements |
| `ACCOUNT_NOT_EXIST` | F | The specified global account does not exist. | `accountVerificationLetterParams.globalAccountId` does not exist, please verify by Query a Global Account |
| `USER_NOT_EXIST` | F | The user does not exist. Verify the account information and retry. | The caller account does not exist, please verify `account-id` header or associated account |
| `CONTRACT_CHECK_FAIL` | F | The contract check has failed. Verify the contract status and retry. | Caller doesn't have the required contract or permission |
| `PROCESS_FAIL` | F | A general business failure occurred. Do not retry. | The confirmation letter could not be created. Review the error details. |

## Integration

Follow the [common integration guide](../../../common/README.md) to send the HTTPS request with your chosen language's HTTP client.
