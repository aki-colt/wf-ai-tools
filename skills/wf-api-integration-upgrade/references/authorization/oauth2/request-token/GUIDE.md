# Request a Token 接口接入指引

## 接口说明

使用授权码或刷新令牌换取访问令牌。在 [Authorize](../authorize/GUIDE.md) 步骤获取授权码后，使用此接口换取访问令牌；也可在访问令牌过期前使用刷新令牌获取新的访问令牌。

## 官方文档

- [request_a_token 官方文档](https://docs.worldfirst.com/wfdocs/api-sdk/request_a_token)

## 请求地址

`POST /api/open/v1/oauth/token`

## 请求头

| Header | Required | Description |
|--------|----------|-------------|
| `Content-Type` | Yes | `application/json; charset=UTF-8` |
| `Client-Id` | Yes | WF client identifier |
| `Request-Time` | Yes | ISO 8601，e.g. `2026-06-24T07:13:29+08:00` |
| `Signature` | Yes | `algorithm=RSA256, keyVersion=2, signature=<urlEncodedBase64>` |

## 请求参数

| Field | Type | Required | Description                                                                                  |
|-------|------|----------|----------------------------------------------------------------------------------------------|
| `grantType` | string | Yes | 授权类型。支持值：`AUTHORIZATION_CODE`（使用授权码换取令牌）、`REFRESH_TOKEN`（刷新现有访问令牌）                           |
| `code` | string | Conditional | 授权码，从 authorize 重定向回调中获取。当 `grantType` 为 `AUTHORIZATION_CODE` 时必填。最大长度：256 字符。有效期 10 分钟，单次使用 |
| `refreshToken` | string | Conditional | 刷新令牌。当 `grantType` 为 `REFRESH_TOKEN` 时必填。最大长度：256 字符。在有效期内可重复使用                              |

### 请求示例（使用授权码）

```json
{
  "grantType": "AUTHORIZATION_CODE",
  "code": "SG_WDFTW3HK_zzzz****"
}
```

### 请求示例（使用刷新令牌）

```json
{
  "grantType": "REFRESH_TOKEN",
  "refreshToken": "SG_WDFTW3HK_yyyy****"
}
```

## 响应参数

| Field | Type | Description |
|-------|------|-------------|
| `result` | Result | API 调用结果（`resultStatus` S/F/U、`resultCode`、`resultMessage`）。参见 [Result](https://docs.worldfirst.com/wfdocs/api-sdk/result) |
| `accessToken` | string | 访问令牌，用于后续 API 调用的身份认证 |
| `expiresAt` | string | 访问令牌过期时间。**ISO 8601** 格式（如 `2026-06-24T07:13:29Z`） |
| `refreshToken` | string | 刷新令牌，用于获取新的访问令牌（支持刷新时返回） |
| `refreshTokenExpiresAt` | string | 刷新令牌过期时间（支持刷新时返回）。**ISO 8601** 格式 |
| `accountId` | string | 令牌有权访问的 WorldFirst 账户 ID。最大长度：64 字符 |
| `scope` | string | 已授权的权限范围，空格分隔。参见 [Scopes](https://docs.worldfirst.com/wfdocs/api-sdk/oauth2_overview) |

### 响应示例

```json
{
  "result": {
    "resultCode": "SUCCESS",
    "resultStatus": "S",
    "resultMessage": "success"
  },
  "accessToken": "SG_WDFTW3HK_xxxx****",
  "expiresAt": "2026-06-24T07:13:29Z",
  "refreshToken": "SG_WDFTW3HK_yyyy****",
  "refreshTokenExpiresAt": "2026-07-24T07:13:29Z",
  "accountId": "acct_50045123",
  "scope": "payouts:write accounts:read"
}
```

## 错误码

| resultCode | resultStatus | 说明 |
|------------|--------------|------|
| `SUCCESS` | S | 令牌发放成功 |
| `PARAM_ILLEGAL` | F | 缺少必填参数或参数格式无效 |
| `PROCESS_FAIL` | F | 一般性业务失败，不可重试 |
| `AUTH_CODE_NOT_EXIST` | F | 授权码不存在 |
| `AUTH_CODE_EXPIRED` | F | 授权码已过期 |

## TypeScript 接入

按[TypeScript 接入指南](../../../common/README.md)构建客户端并调用 `client.post("enhanced/authorization/oauth2/request-token", request)`。请求字段与业务结果以本页定义为准。

## 注意事项

- `grantType` 为 `AUTHORIZATION_CODE` 时，必须提供 `code`
- `grantType` 为 `REFRESH_TOKEN` 时，必须提供 `refreshToken`
- 授权码有效期 10 分钟，且仅能使用一次
- 刷新令牌在有效期内可重复使用
- `expiresAt` 和 `refreshTokenExpiresAt` 均为 ISO 8601 格式
- 建议在访问令牌过期前提前刷新（如提前 5 分钟），避免 API 调用因令牌过期而失败
- 令牌应安全存储（加密），避免泄露
