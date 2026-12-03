# Respond to an RFI

> Specification source: [Officially response_to_an_rfi](https://docs.worldfirst.com/wfdocs/api-sdk/response_to_an_rfi). Check date: 2026-11-18.
> Read the [module README](../README.md) before generating code. Use the official field names, case, required-field conditions, and error codes for this endpoint.

`POST /api/open/v1/rfis/respond`

Submits the merchant's answers to the questions in a Request for Information (RFI). Each element in answers corresponds to one question returned by [Retrieve an RFI](https://docs.worldfirst.com/wfdocs/api-sdk/retrieve_an_rfi.md). Provide files for ATTACHMENT questions, text for TEXT questions, and textList for TEXTLIST questions, according to each question's answerType. Upload any files first via [Upload a File](https://docs.worldfirst.com/wfdocs/api-sdk/upload_a_file.md) and use the returned id as fileId. This is a stateful action. It requires the RFI to be in ACTION_REQUIRED status and advances it to ANSWERED. Repeated calls when the status is not ACTION_REQUIRED return RFI_INVALID_STATUS without side effects, so the operation is idempotent.

See [payloads.schema.json](payloads.schema.json) for the request (root) and response (`#/$defs/response`) fields and descriptions.

## Request Parameters

#### answers (array, REQUIRED)
##### files (array)
###### fileId (string, REQUIRED)

Unique file identifier. Use the id returned by [Upload a File](https://docs.worldfirst.com/wfdocs/api-sdk/upload_a_file.md).

###### fileName (string, REQUIRED)

Original file name including extension. Use the fileName returned by [Upload a File](https://docs.worldfirst.com/wfdocs/api-sdk/upload_a_file.md).

## Error Codes

| resultCode | resultStatus | resultMessage | Troubleshooting |
| --- | --- | --- | --- |
| SUCCESS | S | success | N/A |
| RFI_NOT_FOUND | F | The requested RFI does not exist. Please verify the id and retry. | Check the `id` matches an existing RFI. |
| RFI_INVALID_STATUS | F | The RFI is not in ACTION_REQUIRED status and cannot be responded to. | Retrieve the RFI and confirm its `status` is `ACTION_REQUIRED` before responding. |
| AUTHORIZATION_NOT_EXIST | F | You do not have permission to operate this RFI. Please verify your account-id. | Check the `account-id` header is linked to the calling client. |
| PARAM_ILLEGAL | F | The request parameters are invalid. | Check each answer provides the field required by its question's `answerType` (`files` / `text` / `textList`). |
| PROCESS_FAIL | F | A general business failure occurred. | Retry later; if it persists, contact WorldFirst support. |

## Request headers and authentication

Set the headers for the application's authentication mode. RSA requests use `Client-Id`, `Request-Time`, and `Signature`. Verify the signature against the raw response before parsing it. For delegated accounts, send either `account-id` or `access-token` as specified by the endpoint, at most one per request. See the [common authentication guide](../../../common/README.md).

The client sends a single request. The caller validates business parameters against this contract and handles idempotent retries or asynchronous polling. Avoid logging full requests, full responses, card numbers, CVVs, tokens, download URLs, or RFI materials.

## JSON request example

```json
{
  "id": "20260818191210001360300000****1",
  "answers": [
    {
      "questionId": "20260818191210001370300000****1",
      "text": "Example Trading Ltd."
    },
    {
      "questionId": "20260818191210001370300000****2",
      "files": [
        {
          "fileId": "BIZ_ENTERPRISE_FILE_GENERAL_DOCUMENT_20260731191530000024978000****4",
          "fileName": "certificate_of_incorporation.jpg"
        }
      ]
    }
  ]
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
  "status": "ANSWERED",
  "createdAt": "2026-08-18T12:37:05Z",
  "updatedAt": "2026-08-18T12:44:36Z"
}
```

## Integration

Follow the [common integration guide](../../../common/README.md) to send the HTTPS request with your chosen language's HTTP client.
