# Delete a Cardholder 接口接入指引

## 接口说明

永久删除持卡人，仅在名下已无任何关联卡片时可执行。删除不可恢复；响应仅返回调用结果，`resultStatus=S` 即表示删除成功。

## 官方文档

- [delete_a_cardholder 官方文档](https://docs.worldfirst.com/wfdocs/api-sdk/delete_a_cardholder)

## 请求地址

`POST /api/open/v1/issuing/cardholders/delete`

## 请求头

| Header | Required | Description |
|--------|----------|-------------|
| `Content-Type` | Yes | `application/json; charset=UTF-8` |
| `Client-Id` | Yes | WF client identifier |
| `Request-Time` | Yes | ISO 8601，e.g. `2024-01-15T08:00:00+08:00` |
| `Signature` | Yes | `algorithm=RSA256, keyVersion=2, signature=<urlEncodedBase64>` |

## 请求参数

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `id` | string | Yes | 待删除的持卡人唯一标识，最大 64 字符 |

### 请求示例

```json
{
  "id": "ch_abc123xyz"
}
```

## 响应参数

| Field | Type | Description |
|-------|------|-------------|
| `result` | Result | 删除结果；`resultStatus=S` 确认持卡人已删除 |

### 响应示例

```json
{
  "result": {
    "resultCode": "SUCCESS",
    "resultMessage": "success",
    "resultStatus": "S"
  }
}
```

## 错误码

| resultCode | resultStatus | 说明 | Troubleshooting |
|------------|--------------|------|-----------------|
| `SUCCESS` | S | 删除成功 | 持卡人已删除 |
| `PARAM_ILLEGAL` | F | 参数非法 | 确认 `id` 已传入且格式正确 |
| `CARDHOLDER_NOT_EXIST` | F | 持卡人不存在 | ID 有误或已被删除，可通过 List Cardholders 确认 |
| `CARDHOLDER_HAS_ASSOCIATED_CARD` | F | 持卡人仍有卡片关联，无法删除 | 先取消或解绑该持卡人名下所有卡片，再重试删除 |
| `AUTHORIZATION_NOT_EXIST` | F | 授权关系不存在 | 重试前确认 `account-id` / `access-token` 授权关系有效 |
| `USER_NOT_EXIST` | F | 用户不存在 | 使用正确的用户信息重试 |
| `UNKNOWN_EXCEPTION` | F | 未知异常 | **先用 Query a Cardholder 确认删除是否已生效再决定是否重试**；若问题持续联系万里汇支持 |

## TypeScript 接入

按[TypeScript 接入指南](../../../common/README.md)构建客户端并调用 `client.post("enhanced/issuing/cardholders/delete-a-cardholder", request)`。请求字段与业务结果以本页定义为准。
