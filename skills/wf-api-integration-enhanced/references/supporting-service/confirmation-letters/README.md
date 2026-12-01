# 确认函（Confirmation Letters）模块

## 官方文档

- [WorldFirst 开发者文档 - Confirmation Letters Overview](https://docs.worldfirst.com/wfdocs/api-sdk/confirmation_letters_overview)
- [Create a Confirmation Letter](https://docs.worldfirst.com/wfdocs/api-sdk/create_a_confirmation_letter) | [Query a Confirmation Letter](https://docs.worldfirst.com/wfdocs/api-sdk/query_a_confirmation_letter)

## 接口列表

| 接口 | 目录 | 说明 | Endpoint |
|------|------|------|----------|
| 创建确认函 | `create-confirmation-letter/GUIDE.md` | 创建确认函下载任务（异步处理） | `POST /api/open/v1/confirmationLetters/create` |
| 查询确认函 | `query-confirmation-letter/GUIDE.md` | 查询任务状态，获取预签名下载链接 | `POST /api/open/v1/confirmationLetters/query` |

## 接入方式

按[通用接入指南](../../common/README.md)配置 HTTPS 和认证，从目标接口的 `GUIDE.md` 及同目录的 `payloads.schema.json` 获取请求和响应规则。

## 注意事项

### create_a_confirmation_letter
- `requestId` 为幂等键，每次请求应使用唯一值（如 UUID），避免因重试导致重复创建任务
- `confirmationLetterType` 支持两种类型：
  - `STATEMENT_DETAIL_LETTER`：基于对账单记录的交易证明函，需提供 `statementDetailLetterParams`
  - `ACCOUNT_VERIFICATION_LETTER`：全球账户验证信息，需提供 `accountVerificationLetterParams`
- `statementDetailLetterParams.electronicallySigned` 默认为 `false`（无电子签名）
- `statementDetailLetterParams.language` 默认为 `EN_GB`，最大 10 字符
- 任务创建后状态为 `PROCESSING`，需通过查询接口轮询获取结果

### query_a_confirmation_letter
- `id` 为创建任务时返回的唯一任务标识符
- 任务状态 `SUCCESS` 时返回 `downloadUrl` 和 `downloadUrlExpiresAt`
- 任务状态 `FAIL` 时返回 `failureCode` 和 `failureMessage`
- 下载链接为预签名 URL，请在过期前完成下载

## 枚举类型说明

### ConfirmationLetterType（确认函类型）
- `STATEMENT_DETAIL_LETTER`: 基于对账单记录的交易证明函，需提供 `statementDetailLetterParams`
- `ACCOUNT_VERIFICATION_LETTER`: 全球账户验证信息，需提供 `accountVerificationLetterParams`

### TaskStatus（任务状态）
- `PROCESSING`: 任务处理中，由 `create` 和 `query` 接口返回
- `SUCCESS`: 任务成功完成，可获取 `downloadUrl`，由 `query` 接口和 `confirmationLetters.SUCCESS` webhook 返回
- `FAIL`: 任务失败，查看 `failureCode` 和 `failureMessage` 了解详情，由 `query` 接口和 `confirmationLetters.FAIL` webhook 返回
