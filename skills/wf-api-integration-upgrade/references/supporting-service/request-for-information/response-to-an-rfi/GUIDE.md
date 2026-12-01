# Respond to an RFI

> 规格来源：[官方 response_to_an_rfi](https://docs.worldfirst.com/wfdocs/api-sdk/response_to_an_rfi)；核对日期：2026-11-18。
> 生成前先读 [模块 README](../README.md)。保留官方字段、大小写、必填条件及本接口错误表；不要由其他模块推断。

`POST /api/open/v1/rfis/respond`

Submits the merchant's answers to the questions in a Request for Information (RFI). Each element in answers corresponds to one question returned by [Retrieve an RFI](https://docs.worldfirst.com/wfdocs/api-sdk/retrieve_an_rfi.md). Provide files for ATTACHMENT questions, text for TEXT questions, and textList for TEXTLIST questions, according to each question's answerType. Upload any files first via [Upload a File](https://docs.worldfirst.com/wfdocs/api-sdk/upload_a_file.md) and use the returned id as fileId. This is a stateful action. It requires the RFI to be in ACTION_REQUIRED status and advances it to ANSWERED. Repeated calls when the status is not ACTION_REQUIRED return RFI_INVALID_STATUS without side effects, so the operation is idempotent.

## Request Parameters

#### id (string, REQUIRED)

Unique identifier of the RFI to respond to.

#### answers (array, REQUIRED)

List of answers; each element corresponds to one question in the RFI's questions array. Provide 1–50 elements.

##### questionId (string, REQUIRED)

Identifier of the question being answered, matching questions\[\].id.

##### files (array)

List of uploaded file objects. Required when the corresponding question's answerType is ATTACHMENT. Provide up to 10 files, each up to 7 MB. Upload files first via [Upload a File](https://docs.worldfirst.com/wfdocs/api-sdk/upload_a_file.md) to obtain each fileId.

###### fileId (string, REQUIRED)

Unique file identifier. Use the id returned by [Upload a File](https://docs.worldfirst.com/wfdocs/api-sdk/upload_a_file.md).

###### fileName (string, REQUIRED)

Original file name including extension. Use the fileName returned by [Upload a File](https://docs.worldfirst.com/wfdocs/api-sdk/upload_a_file.md).

##### text (string)

Free-text answer content. Required when the corresponding question's answerType is TEXT.

##### textList (array)

Text-list answer content. Required when the corresponding question's answerType is TEXTLIST. Provide up to 20 elements.

## Response Parameters

#### result (Result)

See [Result](https://docs.worldfirst.com/wfdocs/api-sdk/result.md).

#### id (string)

Unique identifier of the RFI.

#### status (string)

Status of the RFI after the operation. Fixed to ANSWERED on a successful response. See [RfiStatus](https://docs.worldfirst.com/wfdocs/api-sdk/request_for_information_overview.md#MZfNh).

#### createdAt (datetime)

Time the RFI was created. ISO 8601 UTC format (ending with Z).

#### updatedAt (datetime)

Time the RFI was updated by this operation. ISO 8601 UTC format (ending with Z).

## Error Codes

| resultCode | resultStatus | resultMessage | Troubleshooting |
| --- | --- | --- | --- |
| SUCCESS | S | success | N/A |
| RFI_NOT_FOUND | F | The requested RFI does not exist. Please verify the id and retry. | Check the `id` matches an existing RFI. |
| RFI_INVALID_STATUS | F | The RFI is not in ACTION_REQUIRED status and cannot be responded to. | Retrieve the RFI and confirm its `status` is `ACTION_REQUIRED` before responding. |
| AUTHORIZATION_NOT_EXIST | F | You do not have permission to operate this RFI. Please verify your account-id. | Check the `account-id` header is linked to the calling client. |
| PARAM_ILLEGAL | F | The request parameters are invalid. | Check each answer provides the field required by its question's `answerType` (`files` / `text` / `textList`). |
| PROCESS_FAIL | F | A general business failure occurred. | Retry later; if it persists, contact WorldFirst support. |

## 请求头与 TypeScript 集成

本 Skill 沿用官方仍支持的 RSA 模式：Content-Type、Client-Id、Request-Time、Signature 由 [WorldFirstClient](../../../common/README.md) 生成，响应强制验签。官网 API Key 示例不与本模板 RSA 请求混用。代理账户头使用 EnhancedAccountContext（account-id / access-token 二选一）；未提供则操作凭证所属账户。公共配置与依赖见 [common README](../../../common/README.md)。

客户端发送单次请求。调用方按本页契约校验业务参数，并负责幂等重试或异步轮询。避免记录完整请求、响应、卡号、CVV、令牌、下载链接或 RFI 材料。

## 请求 JSON 示例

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

## 响应 JSON 示例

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

## TypeScript 接入

按[TypeScript 接入指南](../../../common/README.md)构建客户端并调用 `client.post("enhanced/supporting-service/request-for-information/response-to-an-rfi", request)`。请求字段与业务结果以本页定义为准。
