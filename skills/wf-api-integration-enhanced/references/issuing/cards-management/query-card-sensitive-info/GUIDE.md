# Query Card Sensitive Info

> 规格来源：[官方 query_card_sensitive_info](https://docs.worldfirst.com/wfdocs/api-sdk/query_card_sensitive_info)；核对日期：2026-11-18。
> 生成前先读 [模块 README](../README.md)。保留官方字段、大小写、必填条件及本接口错误表；不要由其他模块推断。

`POST /api/open/v1/issuing/cards/querySensitiveInfo`

Retrieve a card's sensitive information (full card number, CVV, expiry date). Handle the response in a PCI-compliant manner.

## Request Parameters

#### id (string, REQUIRED)

Unique card identifier. Max 64 characters.

## Response Parameters

#### result (Result)

See [Result](https://docs.worldfirst.com/wfdocs/api-sdk/result.md).

#### id (string)

Unique card identifier. Max 64 characters.

#### accountId (string)

User account ID. Max 64 characters.

#### cardNumber (string)

Full card number. Max 19 characters.

#### cvv (string)

CVV security code. Max 4 characters.

#### expiryDate (string)

Card expiry date. Format MM/YY.

## Error Codes

| resultCode | resultStatus | resultMessage | Troubleshooting |
| --- | --- | --- | --- |
| SUCCESS | S | Success. | N/A |
| PARAM_ILLEGAL | F | Illegal parameters exist. | Verify request fields against this reference. |
| PARTNER_INFO_NOT_EXIST | F | Business partner info does not exist. | Contact WorldFirst support to verify partner onboarding. |
| PARTNER_STATUS_INVALID | F | Business partner status is invalid. | Contact WorldFirst support to confirm partner status. |
| AUTHORIZATION_NOT_EXIST | F | The authorization does not exist. | Verify the `account-id` / `access-token` authorization. |
| ASSET_NOT_EXIT | F | Asset does not exist. | Verify the `id` is correct. |
| RISK_REJECT | F | Request rejected due to risk concerns. | Contact WorldFirst support to review the risk decision. |
| ASSET_CARD_DECRYPT_ERROR | F | Card number decryption error. | Retry later; contact WorldFirst support if it persists. |
| USER_NOT_EXIST | F | The user does not exist. | Retry with correct user information. |
| USER_NO_PERMISSION | F | User does not have permission. | Retry with a user that has permission for this card. |
| CARD_NOT_FOUND | F | Card not found. | Verify the `id` is correct. |
| CARD_STATUS_INVALID | F | Card status is invalid. | Sensitive info is only available for eligible card statuses. |
| PROCESS_FAIL | F | A general business failure occurred. Do not retry. | Do not retry. Contact WorldFirst support. |
| UNKNOWN_EXCEPTION | U | An unknown exception occurred. | Server error. Retry later; contact WorldFirst support if it persists. |

## 请求头与认证

按应用已配置的认证方式设置请求头。RSA 请求使用 `Client-Id`、`Request-Time` 和 `Signature`，并在解析响应前用原文验签。代理账户按端点规则发送 `account-id` 或 `access-token`，每次请求最多使用一个。详见[通用认证说明](../../../common/README.md)。

客户端发送单次请求。调用方按本页契约校验业务参数，并负责幂等重试或异步轮询。避免记录完整请求、响应、卡号、CVV、令牌、下载链接或 RFI 材料。

## 请求 JSON 示例

```json
{
  "id": "2026062229027200120603300003203"
}
```

## 响应 JSON 示例

```json
{
  "result": {
    "resultCode": "SUCCESS",
    "resultMessage": "success",
    "resultStatus": "S"
  },
  "id": "2026062229027200120603300003203",
  "accountId": "2120120018****",
  "cardNumber": "5262********9419",
  "cvv": "***",
  "expiryDate": "06/31"
}
```

## 接入方式

按[通用接入指南](../../../common/README.md)使用所选语言的 HTTP 客户端发送本页定义的 HTTPS 请求，并按同目录的 [JSON Schema](payloads.schema.json) 核对请求和响应。
