# Revoke a Token 接口接入指引

## 接口说明

撤销已发放的访问令牌。撤销后令牌立即失效，无法再用于 API 调用。适用于用户断开账户连接或不再需要访问权限的场景。

## 官方文档

- [revoke_a_token 官方文档](https://docs.worldfirst.com/wfdocs/api-sdk/revoke_a_token)

## 请求地址

`POST /api/open/v1/oauth/revoke`

## 请求头

| Header | Required | Description |
|--------|----------|-------------|
| `Content-Type` | Yes | `application/json; charset=UTF-8` |
| `Client-Id` | Yes | WF client identifier |
| `Request-Time` | Yes | ISO 8601，e.g. `2026-06-24T07:13:29+08:00` |
| `Signature` | Yes | `algorithm=RSA256, keyVersion=2, signature=<urlEncodedBase64>` |

## 请求参数

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `token` | string | Yes | 要撤销的访问令牌。最大长度：512 字符 |

### 请求示例

```json
{
  "token": "SG_WDFTW3HK_xxxx****"
}
```

## 响应参数

| Field | Type | Description |
|-------|------|-------------|
| `result` | Result | API 调用结果（`resultStatus` S/F/U、`resultCode`、`resultMessage`）。参见 [Result](https://docs.worldfirst.com/wfdocs/api-sdk/result) |

### 响应示例

```json
{
  "result": {
    "resultCode": "SUCCESS",
    "resultStatus": "S",
    "resultMessage": "success"
  }
}
```

## 错误码

| resultCode | resultStatus | 说明 |
|------------|--------------|------|
| `SUCCESS` | S | 撤销成功 |
| `PARAM_ILLEGAL` | F | 缺少必填参数或参数格式无效 |
| `PROCESS_FAIL` | F | 一般性业务失败，不可重试 |
| `AUTHORIZATION_NOT_EXIST` | F | 授权不存在（令牌已被撤销或从未发放） |

## TypeScript 接入

按[TypeScript 接入指南](../../../common/README.md)构建客户端并调用 `client.post("enhanced/authorization/oauth2/revoke-token", request)`。请求字段与业务结果以本页定义为准。

## 注意事项

- 撤销后令牌**立即失效**，使用该令牌的所有后续 API 调用将失败
- 适用于用户主动断开账户连接、应用卸载或安全事件响应等场景
- 撤销不存在的令牌会返回 `AUTHORIZATION_NOT_EXIST` 错误，可视为幂等操作
- 撤销访问令牌后，关联的刷新令牌也将失效
- 建议在撤销后清理本地存储的令牌信息，避免误用已撤销的令牌
- 撤销操作不可逆，如需再次访问需重新发起授权流程
