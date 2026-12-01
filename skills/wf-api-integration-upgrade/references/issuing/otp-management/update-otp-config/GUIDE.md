# Update OTP Config 接口接入指引

## 接口说明

开启或关闭通过 API 接收账户下卡片的 3DS 一次性密码（OTP）通知。配置作用于**账户维度**，对账户下全部卡片生效。响应仅返回调用结果，**不回显配置值**，需再次调用 `query_otp_config` 确认生效配置。

## 官方文档

- [update_otp_config 官方文档](https://docs.worldfirst.com/wfdocs/api-sdk/update_otp_config)
- 枚举取值（`OtpApiNotifyPreference`）见本模块 [README](../README.md)

## 请求地址

`POST /api/open/v1/issuing/cards/updateOtpConfig`

## 请求头

| Header | Required | Description |
|--------|----------|-------------|
| `Content-Type` | Yes | `application/json; charset=UTF-8` |
| `Client-Id` | Yes | WF client identifier |
| `Request-Time` | Yes | ISO 8601，e.g. `2026-08-08T08:00:00+08:00` |
| `Signature` | Yes | `algorithm=RSA256, keyVersion=2, signature=<urlEncodedBase64>` |

## 请求参数

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `otpApiNotifyPreference` | string | Yes | 是否通过 API 接收 3DS OTP 通知：`ON`（接收）、`OFF`（不接收）；其他取值返回 `PARAM_ILLEGAL` |

### 请求示例

```json
{
  "otpApiNotifyPreference": "ON"
}
```

## 响应参数

| Field | Type | Description |
|-------|------|-------------|
| `result` | Result | API 调用结果（`resultStatus` S/F/U、`resultCode`、`resultMessage`）。`resultStatus=S` 即表示配置已更新 |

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
| `SUCCESS` | S | 配置更新成功 | 可调用 `query_otp_config` 确认生效值 |
| `USER_NOT_EXIST` | F | 用户不存在 | 使用正确的用户信息重试 |
| `CONTRACT_CHECK_FAIL` | F | 合约校验失败 | 联系万里汇支持确认合约状态后重试 |
| `PARAM_ILLEGAL` | F | 参数非法 | 核对 `otpApiNotifyPreference` 是否为 `ON` / `OFF` |
| `AUTHORIZATION_NOT_EXIST` | F | 授权关系不存在 | 确认 `account-id` / `access-token` 授权关系有效后重试 |
| `PROCESS_FAIL` | F | 通用业务失败 | **不要重试**，联系万里汇支持 |
| `UNKNOWN_EXCEPTION` | U | 未知异常 | 稍后重试；若问题持续联系万里汇支持 |

## TypeScript 接入

按[TypeScript 接入指南](../../../common/README.md)构建客户端并调用 `client.post("enhanced/issuing/otp-management/update-otp-config", request)`。请求字段与业务结果以本页定义为准。
