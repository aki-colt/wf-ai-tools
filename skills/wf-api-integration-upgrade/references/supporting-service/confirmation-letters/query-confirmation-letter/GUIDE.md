# Query a Confirmation Letter 接口接入指引

## 接口说明

查询确认函下载任务的状态和结果。当任务完成（`SUCCESS`）时，响应中包含预签名下载链接及其过期时间。

## 官方文档

- [Query a Confirmation Letter 官方文档](https://docs.worldfirst.com/wfdocs/api-sdk/query_a_confirmation_letter)

## 请求地址

`POST /api/open/v1/confirmationLetters/query`

## 请求头

| Header | Required | Description |
|--------|----------|-------------|
| `Content-Type` | Yes | `application/json; charset=UTF-8` |
| `Client-Id` | Yes | WF client identifier |
| `Request-Time` | Yes | ISO 8601，e.g. `2026-04-27T12:08:56+08:00` |
| `Signature` | Yes | `algorithm=RSA256, keyVersion=2, signature=<urlEncodedBase64>` |

## 请求参数

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `id` | string | Yes | 下载任务的唯一标识符，由 Create a Confirmation Letter 接口返回。最大 64 字符 |

### 请求示例

```json
{
  "id": "f18d0117-095a-4782-a9f1-eeb16c3b****"
}
```

## 响应参数

| Field | Type | Description |
|-------|------|-------------|
| `result` | Result | API 调用结果（`resultStatus` S/F/U、`resultCode`、`resultMessage`） |
| `id` | string | 下载任务标识符（回显） |
| `status` | string | 任务状态：`PROCESSING`（处理中）、`SUCCESS`（成功）、`FAIL`（失败） |
| `downloadUrl` | string | 预签名下载链接，仅在 `status` 为 `SUCCESS` 时返回。最大 2,048 字符 |
| `downloadUrlExpiresAt` | datetime | 下载链接过期时间，仅在 `status` 为 `SUCCESS` 时返回。ISO 8601 扩展格式 |
| `failureCode` | string | 业务失败原因码，仅在 `status` 为 `FAIL` 时返回 |
| `failureMessage` | string | 失败原因的纯文本描述，仅在 `status` 为 `FAIL` 时返回 |
| `createdAt` | datetime | 任务创建时间，ISO 8601 扩展格式 |

### 响应示例（SUCCESS）

```json
{
  "result": {
    "resultCode": "SUCCESS",
    "resultMessage": "success",
    "resultStatus": "S"
  },
  "id": "f18d0117-095a-4782-a9f1-eeb16c3b****",
  "status": "SUCCESS",
  "downloadUrl": "https://example.com/files/****1234.pdf",
  "downloadUrlExpiresAt": "2026-04-28T12:08:56+08:00",
  "createdAt": "2026-04-27T12:08:56+08:00"
}
```

### 响应示例（PROCESSING）

```json
{
  "result": {
    "resultCode": "SUCCESS",
    "resultMessage": "success",
    "resultStatus": "S"
  },
  "id": "f18d0117-095a-4782-a9f1-eeb16c3b****",
  "status": "PROCESSING",
  "createdAt": "2026-04-27T12:08:56+08:00"
}
```

### 响应示例（FAIL）

```json
{
  "result": {
    "resultCode": "SUCCESS",
    "resultMessage": "success",
    "resultStatus": "S"
  },
  "id": "f18d0117-095a-4782-a9f1-eeb16c3b****",
  "status": "FAIL",
  "failureCode": "STATEMENT_NOT_FOUND",
  "failureMessage": "The specified statement does not exist.",
  "createdAt": "2026-04-27T12:08:56+08:00"
}
```

## 错误码

| resultCode | resultStatus | resultMessage | Troubleshooting |
|------------|--------------|---------------|-----------------|
| `SUCCESS` | S | success | — |
| `PROCESS_FAIL` | F | A general business failure occurred. Do not retry. | 查询无法完成，请核实 `id` 是否为由 Create a Confirmation Letter 返回的有效任务标识符 |

## TypeScript 接入

按[TypeScript 接入指南](../../../common/README.md)构建客户端并调用 `client.post("enhanced/supporting-service/confirmation-letters/query-confirmation-letter", request)`。请求字段与业务结果以本页定义为准。
