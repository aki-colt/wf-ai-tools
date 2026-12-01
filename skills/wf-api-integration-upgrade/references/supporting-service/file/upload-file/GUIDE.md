# Upload a File 接口接入指引

## 接口说明

上传 base64 编码的文件至 WorldFirst，用于开户、KYC/KYB 验证及其他辅助材料提交。上传成功后返回唯一文件 ID，可用于后续下载。

## 官方文档

- [Upload a File 官方文档](https://docs.worldfirst.com/wfdocs/api-sdk/upload_a_file)

## 请求地址

`POST /api/open/v1/files/upload`

## 请求头

| Header | Required | Description |
|--------|----------|-------------|
| `Content-Type` | Yes | `application/json; charset=UTF-8` |
| `Client-Id` | Yes | WF client identifier |
| `Request-Time` | Yes | ISO 8601，e.g. `2026-04-30T10:30:00+08:00` |
| `Signature` | Yes | `algorithm=RSA256, keyVersion=2, signature=<urlEncodedBase64>` |

## 请求参数

| Field         | Type | Required | Description                                                                             |
|---------------|------|----------|-----------------------------------------------------------------------------------------|
| `fileContent` | string | Yes | Base64 编码的文件内容，原始文件大小不超过 7 MB                                                           |
| `fileName`    | string | Yes | 原始文件名（含扩展名），允许扩展名：`pdf`、`jpg`、`jpeg`、`png`，不允许字符：`, / : * ? " < > \|`（逗号和竖线均为半角） 长度不超过 256 字符 |

### 请求示例

```json
{
  "fileContent": "JVBERi0xLjQKMSAwIG9iago8PA...",
  "fileName": "business_license.pdf"
}
```

## 响应参数

| Field | Type | Description |
|-------|------|-------------|
| `result` | Result | API 调用结果（`resultStatus` S/F/U、`resultCode`、`resultMessage`） |
| `id` | string | 系统分配的唯一文件标识符 |
| `fileName` | string | 原始文件名 |
| `createdAt` | datetime | 文件上传时间，ISO 8601 格式 |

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
  "createdAt": "2026-04-30T10:30:00+08:00"
}
```

## 错误码

| resultCode | resultStatus | resultMessage | Troubleshooting |
|------------|--------------|---------------|-----------------|
| `SUCCESS` | S | success | — |
| `PARAM_ILLEGAL` | F | fileContent is not valid base64 encoding. | 检查 `fileContent` 是否为合法的 base64 编码 |
| `PARAM_ILLEGAL` | F | fileName length exceeds 256 characters. | 缩短 `fileName` 后重试 |
| `PARAM_ILLEGAL` | F | Unsupported file extension. | 使用以下扩展名之一：pdf、jpg、jpeg、png |
| `PARAM_ILLEGAL` | F | fileName contains illegal characters. | 移除文件名中的非法字符：`, / : * ? " < > \|`（逗号和竖线均为半角） |
| `FILE_SIZE_TOO_LARGE` | F | File size is too large. | 确保原始文件大小不超过 7 MB |
| `SYSTEM_ERROR` | F | System error. | 使用相同参数重试 |
| `AUTHORIZATION_NOT_EXIST` | F | oauth not exist. | 验证 `account-id` 属于当前平台商户 |

## TypeScript 接入

按[TypeScript 接入指南](../../../common/README.md)构建客户端并调用 `client.post("enhanced/supporting-service/file/upload-file", request)`。请求字段与业务结果以本页定义为准。
