# Create a Confirmation Letter 接口接入指引

## 接口说明

创建确认函下载任务。任务异步处理 —— 创建后通过 Query a Confirmation Letter 轮询获取结果，任务完成后使用预签名 URL 下载 PDF。

## 官方文档

- [Create a Confirmation Letter 官方文档](https://docs.worldfirst.com/wfdocs/api-sdk/create_a_confirmation_letter)

## 请求地址

`POST /api/open/v1/confirmationLetters/create`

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
| `requestId` | string | Yes | 幂等键，每次请求使用唯一值（如 UUID），避免因重试导致重复创建任务。最大 64 字符 |
| `confirmationLetterType` | string | Yes | 确认函类型：`STATEMENT_DETAIL_LETTER`（交易证明函）或 `ACCOUNT_VERIFICATION_LETTER`（账户验证函） |
| `statementDetailLetterParams` | StatementDetailLetterParams | Conditional | 当 `confirmationLetterType` 为 `STATEMENT_DETAIL_LETTER` 时必填 |
| `accountVerificationLetterParams` | AccountVerificationLetterParams | Conditional | 当 `confirmationLetterType` 为 `ACCOUNT_VERIFICATION_LETTER` 时必填 |

### StatementDetailLetterParams Object

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `statementId` | string | Yes | 对账单 ID，最大 64 字符 |
| `electronicallySigned` | boolean | No | 是否包含电子签名，省略时默认 `false` |
| `language` | string | No | 生成确认函的语言，省略时默认 `EN_GB`，最大 10 字符 |

### AccountVerificationLetterParams Object

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `globalAccountId` | string | Yes | 全球账户 ID，最大 64 字符 |

### 请求示例（STATEMENT_DETAIL_LETTER）

```json
{
  "requestId": "f18d0117-095a-4782-a9f1-eeb16c3b****",
  "confirmationLetterType": "STATEMENT_DETAIL_LETTER",
  "statementDetailLetterParams": {
    "statementId": "STM202604230001",
    "electronicallySigned": true,
    "language": "EN_GB"
  }
}
```

### 请求示例（ACCOUNT_VERIFICATION_LETTER）

```json
{
  "requestId": "a29e0228-106b-5893-b0g2-ffc27d4c****",
  "confirmationLetterType": "ACCOUNT_VERIFICATION_LETTER",
  "accountVerificationLetterParams": {
    "globalAccountId": "GA202604010001"
  }
}
```

## 响应参数

| Field | Type | Description |
|-------|------|-------------|
| `result` | Result | API 调用结果（`resultStatus` S/F/U、`resultCode`、`resultMessage`） |
| `id` | string | 下载任务的唯一标识符，用于后续查询任务状态 |
| `status` | string | 任务状态，新创建的任务始终为 `PROCESSING` |
| `createdAt` | datetime | 任务创建时间，ISO 8601 扩展格式 |

### 响应示例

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

## 错误码

| resultCode | resultStatus | resultMessage | Troubleshooting |
|------------|--------------|---------------|-----------------|
| `SUCCESS` | S | success | — |
| `PARAM_ILLEGAL` | F | Illegal parameter. Refer to the API documentation to verify the request header and parameters, then retry. | 检查 `confirmationLetterType` 是否使用合法值；`STATEMENT_DETAIL_LETTER` 类型需提供 `statementDetailLetterParams.statementId`；`ACCOUNT_VERIFICATION_LETTER` 类型需提供 `accountVerificationLetterParams.globalAccountId` |
| `REPEAT_REQ_INCONSISTENT` | F | A request with the same requestId already exists but with different parameters. Use a new requestId or the same parameters. | `requestId` 已被使用但参数不同，请生成新的唯一 `requestId` |
| `ORDER_NOT_EXIST` | F | The specified statement does not exist. Verify the statementId and retry. | `statementDetailLetterParams.statementId` 不存在，请通过 List Statements 核实 |
| `ACCOUNT_NOT_EXIST` | F | The specified global account does not exist. | `accountVerificationLetterParams.globalAccountId` 不存在，请通过 Query a Global Account 核实 |
| `USER_NOT_EXIST` | F | The user does not exist. Verify the account information and retry. | 调用方账户不存在，请核实 `account-id` header 或关联账户 |
| `CONTRACT_CHECK_FAIL` | F | The contract check has failed. Verify the contract status and retry. | 调用方无所需合约或权限 |
| `PROCESS_FAIL` | F | A general business failure occurred. Do not retry. | 确认函创建失败，请检查错误信息详情 |

## TypeScript 接入

按[TypeScript 接入指南](../../../common/README.md)构建客户端并调用 `client.post("enhanced/supporting-service/confirmation-letters/create-confirmation-letter", request)`。请求字段与业务结果以本页定义为准。
