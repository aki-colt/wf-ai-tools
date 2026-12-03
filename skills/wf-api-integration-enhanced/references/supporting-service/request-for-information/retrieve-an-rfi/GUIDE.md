# Retrieve an RFI

> Specification source: [Officially retrieve_an_rfi](https://docs.worldfirst.com/wfdocs/api-sdk/retrieve_an_rfi). Check date: 2026-11-18.
> Read the [module README](../README.md) before generating code. Use the official field names, case, required-field conditions, and error codes for this endpoint.

`POST /api/open/v1/rfis/query`

Retrieves a single Request for Information (RFI) by its ID, including the full questions array with the detailed information the merchant must provide. This is the only endpoint that returns question details; [List RFIs](https://docs.worldfirst.com/wfdocs/api-sdk/list_rfis.md) and webhook notifications return summaries without questions. To retrieve an RFI for a connected account, a platform passes the target account in the account-id request header. WorldFirst validates that the account-id is linked to the caller; otherwise it returns AUTHORIZATION_NOT_EXIST. See [Authentication](https://docs.worldfirst.com/wfdocs/api-sdk/authentication.md).

See [payloads.schema.json](payloads.schema.json) for the request (root) and response (`#/$defs/response`) fields and descriptions.

## Error Codes

| resultCode | resultStatus | resultMessage | Troubleshooting |
| --- | --- | --- | --- |
| SUCCESS | S | success | N/A |
| RFI_NOT_FOUND | F | The requested RFI does not exist. Please verify the id and retry. | Check the `id` matches an existing RFI. |
| AUTHORIZATION_NOT_EXIST | F | You do not have permission to operate this RFI. Please verify your account-id. | Check the `account-id` header is linked to the calling client. |
| PARAM_ILLEGAL | F | The request parameters are invalid. | Check `id` is present and well-formed. |
| PROCESS_FAIL | F | A general business failure occurred. | Retry later; if it persists, contact WorldFirst support. |

## Request headers and authentication

Set the headers for the application's authentication mode. RSA requests use `Client-Id`, `Request-Time`, and `Signature`. Verify the signature against the raw response before parsing it. For delegated accounts, send either `account-id` or `access-token` as specified by the endpoint, at most one per request. See the [common authentication guide](../../../common/README.md).

The client sends a single request. The caller validates business parameters against this contract and handles idempotent retries or asynchronous polling. Avoid logging full requests, full responses, card numbers, CVVs, tokens, download URLs, or RFI materials.

## JSON request example

```json
{
  "id": "20260818191210001360300000****1"
}
```

## JSON response example

```json
{
  "result": {
    "resultStatus": "S",
    "resultCode": "SUCCESS",
    "resultMessage": "success"
  },
  "id": "20260818191210001360300000****1",
  "accountId": "21201203489****3",
  "rfiType": "KYC_ONGOING_CDD_RFI",
  "status": "CLOSED",
  "instruction": "Please re-confirm your company name and upload the certificate of incorporation.",
  "questions": [
    {
      "id": "20260818191210001370300000****1",
      "auditKey": "basicInformation.companyName.value",
      "description": "The document has expired",
      "answerType": "TEXT",
      "required": true
    },
    {
      "id": "20260818191210001370300000****2",
      "auditKey": "basicInformation.companyCertificateOfIncorporation",
      "description": "The document is mismatched",
      "answerType": "ATTACHMENT",
      "required": true
    }
  ],
  "createdAt": "2026-08-18T12:37:05Z",
  "updatedAt": "2026-08-19T02:53:31Z"
}
```

## Integration

Follow the [common integration guide](../../../common/README.md) to send the HTTPS request with your chosen language's HTTP client.
