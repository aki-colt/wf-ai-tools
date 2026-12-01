# Query OTP Config 接口接入指引

## 接口说明

查询账户下卡片的 3DS 一次性密码（OTP）通知是否通过 API 投递，返回 `otpApiNotifyPreference`（`ON` 接收 / `OFF` 不接收）。配置作用于**账户维度**，不针对单张卡片。**本接口无请求参数**，请求体为 `{}`。

## 官方文档

- [query_otp_config 官方文档](https://docs.worldfirst.com/wfdocs/api-sdk/query_otp_config)
- 枚举取值（`OtpApiNotifyPreference`）见本模块 [README](../README.md)

## 请求地址

`POST /api/open/v1/issuing/cards/queryOtpConfig`

## 请求头

| Header | Required | Description |
|--------|----------|-------------|
| `Content-Type` | Yes | `application/json; charset=UTF-8` |
| `Client-Id` | Yes | WF client identifier |
| `Request-Time` | Yes | ISO 8601，e.g. `2026-08-08T08:00:00+08:00` |
| `Signature` | Yes | `algorithm=RSA256, keyVersion=2, signature=<urlEncodedBase64>` |

## 请求参数

无。请求体为 `{}`。

### 请求示例

```json
{}
```

## 响应参数

| Field | Type | Description |
|-------|------|-------------|
| `result` | Result | API 调用结果（`resultStatus` S/F/U、`resultCode`、`resultMessage`） |
| `otpApiNotifyPreference` | string | 3DS OTP 通知是否通过 API 投递：`ON`（通过 API 接收）、`OFF`（不通过 API 接收） |

### 响应示例

```json
{
  "result": {
    "resultCode": "SUCCESS",
    "resultMessage": "success",
    "resultStatus": "S"
  },
  "otpApiNotifyPreference": "OFF"
}
```

## 错误码

| resultCode | resultStatus | 说明 | Troubleshooting |
|------------|--------------|------|-----------------|
| `SUCCESS` | S | 查询成功 | - |
| `USER_NOT_EXIST` | F | 用户不存在 | 使用正确的用户信息重试 |
| `BUDGET_NOT_FOUND` | F | 预算账户不存在 | 核对 `id` 是否正确 |
| `CONTRACT_CHECK_FAIL` | F | 合约校验失败 | 联系万里汇支持确认合约状态后重试 |
| `PARAM_ILLEGAL` | F | 参数非法 | 核对请求字段是否符合本规范 |
| `AUTHORIZATION_NOT_EXIST` | F | 授权关系不存在 | 确认 `account-id` / `access-token` 授权关系有效后重试 |
| `PROCESS_FAIL` | F | 通用业务失败 | **不要重试**，联系万里汇支持 |
| `UNKNOWN_EXCEPTION` | U | 未知异常 | 稍后重试；若问题持续联系万里汇支持 |

## TypeScript 接入

按[TypeScript 接入指南](../../../common/README.md)构建客户端并调用 `client.post("enhanced/issuing/otp-management/query-otp-config", request)`。请求字段与业务结果以本页定义为准。
