# Create a Report

> 规格来源：[官方 create_a_report](https://docs.worldfirst.com/wfdocs/api-sdk/create_a_report)；核对日期：2026-11-18。
> 生成前先读 [模块 README](../README.md)。保留官方字段、大小写、必填条件及本接口错误表；不要由其他模块推断。

`POST /api/open/v1/reports/create`

Create an asynchronous report generation task. The report is not returned immediately; use the returned id to poll Query a Report until the status becomes SUCCESS, then download the file by sending a GET request directly to the returned downloadUrl.

## Request Parameters

#### requestId (string, REQUIRED)

Idempotency key. Use a unique value (e.g., UUID) for each creation.

#### reportType (string, REQUIRED)

Type of report to generate.

-   `ACCOUNT_STATEMENTS_REPORT`: Account statement report for reconciliation, audit, and third-party verification.

#### fileFormat (string, REQUIRED)

Output file format.

-   `CSV`: Comma-separated values format.
-   `XLSX`: Microsoft Excel (XLSX) format.
-   `PDF`: PDF format; supports needEsign and pdfFields.

#### language (string)

Report language. Defaults to en_US when omitted.

-   `en_US`: English.
-   `zh_CN`: Simplified Chinese.

#### fromDate (string)

Start date of the report data range (inclusive), following the ISO 8601 standard. See [Data Types](https://docs.worldfirst.com/wfdocs/api-sdk/data_types.md). Provide fromDate and toDate together or omit both; toDate must be greater than or equal to fromDate.

#### toDate (string)

End date of the report data range (inclusive), following the ISO 8601 standard. See [Data Types](https://docs.worldfirst.com/wfdocs/api-sdk/data_types.md). Provide fromDate and toDate together or omit both.

#### currencies (array)

Filter the report to specific currencies, following the ISO 4217 standard. See [Data Types](https://docs.worldfirst.com/wfdocs/api-sdk/data_types.md). Up to 10 currencies. Omit to include all currencies.

#### transactionTypes (array)

Filter the report to specific transaction types. Omit to include all transaction types. See [TransactionType](https://docs.worldfirst.com/wfdocs/api-sdk/download_report_overview.md#oIX4W).

#### balanceTypes (array)

Filter the report to specific balance types. Omit to use the server default; explicitly supply balanceTypes when a specific balance selection is required. See [BalanceType](https://docs.worldfirst.com/wfdocs/api-sdk/download_report_overview.md#qbJBv).

#### budgetAccountIds (array)

Filter by budget account IDs. When provided, the BUDGET_BALANCE balance type is added automatically.

#### needEsign (boolean)

Whether the report requires an electronic signature. Defaults to false. Effective only when fileFormat is PDF.

#### pdfFields (array)

Extra display columns for the PDF report. Effective only when fileFormat is PDF. Omit to use the default columns.

-   `accountingType`: Include the accounting type column.
-   `description`: Include the description column.

#### fileName (string)

Custom file name. A name is generated automatically when omitted.

## Response Parameters

#### result (Result)

See [Result](https://docs.worldfirst.com/wfdocs/api-sdk/result.md).

#### id (string)

Unique report task identifier. Use this ID to poll Query a Report. Once status is SUCCESS, download the file from the returned downloadUrl.

#### status (string)

Report generation task status. See [ReportStatus](https://docs.worldfirst.com/wfdocs/api-sdk/download_report_overview.md). A newly created task starts as PROCESSING. Transaction-level statuses are defined by [StatementStatus](https://docs.worldfirst.com/wfdocs/api-sdk/statement_report_overview.md#Ihfc3).

-   `PROCESSING`: The report is being generated.
-   `SUCCESS`: The report is ready for download.
-   `FAILED`: Report generation failed.

#### createdAt (datetime)

Creation time, following the ISO 8601 standard. See [Data Types](https://docs.worldfirst.com/wfdocs/api-sdk/data_types.md).

## Error Codes

| resultCode | resultStatus | resultMessage | Troubleshooting |
| --- | --- | --- | --- |
| SUCCESS | S | success | N/A |
| PARAM_ILLEGAL | F | Illegal parameter. Refer to the API documentation to verify the request header and parameters, then retry. | Check `reportType`, `fileFormat`, and the `fromDate`/`toDate` pair (both provided or both omitted, `toDate` ≥ `fromDate`). |
| REPEAT_REQ_INCONSISTENT | F | A request with the same requestId already exists but with different parameters. Use a new requestId or the same parameters. | Reuse the original parameters for the same `requestId`, or generate a new `requestId`. |
| USER_NOT_EXIST | F | The specified user does not exist. Verify the credentials and retry. | Verify your authentication credentials and the `account-id` header. |
| AUTHORIZATION_NOT_EXIST | F | The authorization does not exist. Verify the OAuth token and retry. | Verify the `access-token`; re-authorize if it has expired. |
| PROCESS_FAIL | F | A general business failure occurred. Do not retry. | Do not retry. Contact customer support if the issue persists. |

## 请求头与 TypeScript 集成

本 Skill 沿用官方仍支持的 RSA 模式：Content-Type、Client-Id、Request-Time、Signature 由 [WorldFirstClient](../../../common/README.md) 生成，响应强制验签。官网 API Key 示例不与本模板 RSA 请求混用。代理账户头使用 EnhancedAccountContext（account-id / access-token 二选一）；未提供则操作凭证所属账户。公共配置与依赖见 [common README](../../../common/README.md)。

客户端发送单次请求。调用方按本页契约校验业务参数，并负责幂等重试或异步轮询。避免记录完整请求、响应、卡号、CVV、令牌、下载链接或 RFI 材料。

## 请求 JSON 示例

```json
{
  "requestId": "f18d0117-095a-4782-a9f1-eeb16c3b0808",
  "reportType": "ACCOUNT_STATEMENTS_REPORT",
  "fileFormat": "CSV",
  "fromDate": "2026-08-01T00:00:00+08:00",
  "toDate": "2026-08-08T23:59:59+08:00"
}
```

## 响应 JSON 示例

```json
{
  "result": {
    "resultCode": "SUCCESS",
    "resultMessage": "success",
    "resultStatus": "S"
  },
  "id": "RPT202608080000****",
  "status": "PROCESSING",
  "createdAt": "2026-08-08T12:08:56+08:00"
}
```

## TypeScript 接入

按[TypeScript 接入指南](../../../common/README.md)构建客户端并调用 `client.post("enhanced/reporting/download-report/create-a-report", request)`。请求字段与业务结果以本页定义为准。
