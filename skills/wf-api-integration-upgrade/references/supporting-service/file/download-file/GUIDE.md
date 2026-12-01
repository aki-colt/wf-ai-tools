# Download a File 接口接入指引

## 接口说明

根据文件 ID 获取已上传文件的临时下载链接。下载链接有效期 1 小时，过期后需重新调用接口获取新链接。

## 官方文档

- [Download a File 官方文档](https://docs.worldfirst.com/wfdocs/api-sdk/download_a_file)

## 请求地址

`POST /api/open/v1/files/download`

## 请求头

| Header | Required | Description |
|--------|----------|-------------|
| `Content-Type` | Yes | `application/json; charset=UTF-8` |
| `Client-Id` | Yes | WF client identifier |
| `Request-Time` | Yes | ISO 8601，e.g. `2026-04-30T10:30:00+08:00` |
| `Signature` | Yes | `algorithm=RSA256, keyVersion=2, signature=<urlEncodedBase64>` |

## 请求参数

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `id` | string | Yes | 唯一文件标识符，由 Upload a File 接口返回 |

### 请求示例

```json
{
  "id": "20260430_a1b2c3d4****"
}
```

## 响应参数

| Field | Type | Description |
|-------|------|-------------|
| `result` | Result | API 调用结果（`resultStatus` S/F/U、`resultCode`、`resultMessage`） |
| `id` | string | 唯一文件标识符 |
| `fileName` | string | 原始文件名 |
| `createdAt` | datetime | 文件原始上传时间，ISO 8601 格式 |
| `downloadUrl` | string | 临时下载链接，有效期 1 小时。仅在 `resultStatus` 为 `S` 时返回 |
| `downloadUrlExpiresAt` | datetime | 下载链接过期时间，ISO 8601 格式。仅在 `resultStatus` 为 `S` 时返回 |

### 响应示例

```json
{
  "result": {
    "resultCode": "SUCCESS",
    "resultMessage": "success",
    "resultStatus": "S"
  },
  "id": "20260430_a1b2c3d4****",
  "fileName": "business_license.pdf",
  "createdAt": "2026-04-30T10:30:00+08:00",
  "downloadUrl": "https://api.worldfirst.com/v1/files/download/20260430_a1b2c3d4****?token=eyJhbGciOi...&expires=3600",
  "downloadUrlExpiresAt": "2026-04-30T11:30:00+08:00"
}
```

## 错误码

| resultCode | resultStatus | resultMessage | Troubleshooting |
|------------|--------------|---------------|-----------------|
| `SUCCESS` | S | success | — |
| `PARAM_ILLEGAL` | F | Invalid file ID. | 提供由 Upload a File 接口返回的有效文件 ID |
| `FILE_NOT_FOUND` | F | File not found. | 指定的文件 ID 不存在或已被删除 |
| `SYSTEM_ERROR` | F | System error. | 使用相同参数重试 |
| `AUTHORIZATION_NOT_EXIST` | F | oauth not exist. | 验证 `account-id` 属于当前平台商户 |

## TypeScript 接入

按[TypeScript 接入指南](../../../common/README.md)构建客户端并调用 `client.post("enhanced/supporting-service/file/download-file", request)`。请求字段与业务结果以本页定义为准。
