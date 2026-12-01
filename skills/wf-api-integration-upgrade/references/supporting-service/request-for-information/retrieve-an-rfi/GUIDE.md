# Retrieve an RFI

> 规格来源：[官方 retrieve_an_rfi](https://docs.worldfirst.com/wfdocs/api-sdk/retrieve_an_rfi)；核对日期：2026-11-18。
> 生成前先读 [模块 README](../README.md)。保留官方字段、大小写、必填条件及本接口错误表；不要由其他模块推断。

`POST /api/open/v1/rfis/query`

Retrieves a single Request for Information (RFI) by its ID, including the full questions array with the detailed information the merchant must provide. This is the only endpoint that returns question details; [List RFIs](https://docs.worldfirst.com/wfdocs/api-sdk/list_rfis.md) and webhook notifications return summaries without questions. To retrieve an RFI for a connected account, a platform passes the target account in the account-id request header. WorldFirst validates that the account-id is linked to the caller; otherwise it returns AUTHORIZATION_NOT_EXIST. See [Authentication](https://docs.worldfirst.com/wfdocs/api-sdk/authentication.md).

## Request Parameters

#### id (string, REQUIRED)

Unique identifier of the RFI to retrieve. This is the only accepted field in the request body.

## Response Parameters

#### result (Result)

See [Result](https://docs.worldfirst.com/wfdocs/api-sdk/result.md).

#### id (string)

Unique identifier of the RFI.

#### accountId (string)

ID of the account the RFI belongs to.

#### rfiType (string)

Type of the RFI, indicating the business scenario it originates from. See [RfiType](https://docs.worldfirst.com/wfdocs/api-sdk/request_for_information_overview.md#i0VUp).

#### status (string)

Current status of the RFI. See [RfiStatus](https://docs.worldfirst.com/wfdocs/api-sdk/request_for_information_overview.md#MZfNh).

#### instruction (string)

Human-readable, top-level instruction describing what the merchant needs to provide. Returned only when the RFI has a top-level instruction.

#### expiresAt (datetime)

Deadline for answering the RFI; the RFI is automatically marked EXPIRED once passed. ISO 8601 UTC format (ending with Z). Returned only when the RFI has a deadline.

#### questions (array)

List of questions (the requested information) the merchant must answer. Returned only when the RFI has question details.

##### id (string)

Unique identifier of the question. Echo it back in answers\[\].questionId when responding.

##### auditKey (string)

Machine anchor that locates the corresponding required form field (for example, basicInformation.companyName.value). A free-form string, not an enum; its value varies by business scenario.

##### description (string)

Returned only when the review provides a specific description.

##### answerType (string)

Type of answer expected, which determines whether to provide files, text, or textList when responding.

-   `ATTACHMENT`: File-upload question; provide files.
-   `TEXT`: Free-text question; provide text.
-   `TEXTLIST`: Text-list question; provide textList.

##### required (boolean)

Whether an answer to this question is mandatory.

#### createdAt (datetime)

Time the RFI was created. ISO 8601 UTC format (ending with Z).

#### updatedAt (datetime)

Time the RFI was last updated. ISO 8601 UTC format (ending with Z).

## Error Codes

| resultCode | resultStatus | resultMessage | Troubleshooting |
| --- | --- | --- | --- |
| SUCCESS | S | success | N/A |
| RFI_NOT_FOUND | F | The requested RFI does not exist. Please verify the id and retry. | Check the `id` matches an existing RFI. |
| AUTHORIZATION_NOT_EXIST | F | You do not have permission to operate this RFI. Please verify your account-id. | Check the `account-id` header is linked to the calling client. |
| PARAM_ILLEGAL | F | The request parameters are invalid. | Check `id` is present and well-formed. |
| PROCESS_FAIL | F | A general business failure occurred. | Retry later; if it persists, contact WorldFirst support. |

## 请求头与 TypeScript 集成

本 Skill 沿用官方仍支持的 RSA 模式：Content-Type、Client-Id、Request-Time、Signature 由 [WorldFirstClient](../../../common/README.md) 生成，响应强制验签。官网 API Key 示例不与本模板 RSA 请求混用。代理账户头使用 EnhancedAccountContext（account-id / access-token 二选一）；未提供则操作凭证所属账户。公共配置与依赖见 [common README](../../../common/README.md)。

客户端发送单次请求。调用方按本页契约校验业务参数，并负责幂等重试或异步轮询。避免记录完整请求、响应、卡号、CVV、令牌、下载链接或 RFI 材料。

## 请求 JSON 示例

```json
{
  "id": "20260818191210001360300000****1"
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

## TypeScript 接入

按[TypeScript 接入指南](../../../common/README.md)构建客户端并调用 `client.post("enhanced/supporting-service/request-for-information/retrieve-an-rfi", request)`。请求字段与业务结果以本页定义为准。
