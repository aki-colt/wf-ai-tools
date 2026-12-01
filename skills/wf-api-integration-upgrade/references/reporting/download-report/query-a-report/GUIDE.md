# Query a Report

> 规格来源：[官方 query_a_report](https://docs.worldfirst.com/wfdocs/api-sdk/query_a_report)；核对日期：2026-11-18。
> 生成前先读 [模块 README](../README.md)。保留官方字段、大小写、必填条件及本接口错误表；不要由其他模块推断。

`POST /api/open/v1/reports/query`

Retrieve the status and details of a single report task by its ID. Poll this endpoint after Create a Report until report.status becomes SUCCESS, then download the file by sending a GET request directly to report.downloadUrl before it expires.

## Request Parameters

#### id (string, REQUIRED)

Unique report task identifier returned by Create a Report.

## Response Parameters

#### result (Result)

See [Result](https://docs.worldfirst.com/wfdocs/api-sdk/result.md).

#### report (Report)

Report task details.

##### id (string)

Unique report task identifier.

##### status (string)

Report generation task status. See [ReportStatus](https://docs.worldfirst.com/wfdocs/api-sdk/download_report_overview.md). Transaction-level statuses are defined by [StatementStatus](https://docs.worldfirst.com/wfdocs/api-sdk/statement_report_overview.md#Ihfc3).

-   `PROCESSING`: The report is being generated.
-   `SUCCESS`: The report is ready; download it via downloadUrl.
-   `FAILED`: Report generation failed; see failureCode and failureMessage.

##### failureCode (string)

Business failure reason code. Returned when status is FAILED. This is an open value passed through from the downstream system, not a fixed enum; handle unknown values gracefully.

##### failureMessage (string)

Business failure reason description. Returned when status is FAILED. Use it together with failureCode to determine the root cause.

##### reportType (string)

Report type.

-   `ACCOUNT_STATEMENTS_REPORT`: Account statement report.

##### fileFormat (string)

Output file format.

-   `CSV`: Comma-separated values format.
-   `XLSX`: Microsoft Excel (XLSX) format.
-   `PDF`: PDF format.

##### fileName (string)

File name. Returned once the file name has been determined.

##### fromDate (string)

Start date of the report data range (inclusive), following the ISO 8601 standard. See [Data Types](https://docs.worldfirst.com/wfdocs/api-sdk/data_types.md).

##### toDate (string)

End date of the report data range (inclusive), following the ISO 8601 standard. See [Data Types](https://docs.worldfirst.com/wfdocs/api-sdk/data_types.md).

##### downloadUrl (string)

Pre-signed file download link. Send a GET request directly to this URL to download the report file. Returned when status is SUCCESS. The link is time-limited; call Query a Report again to obtain a fresh link after it expires.

##### downloadUrlExpiresAt (datetime)

Expiry time of the download link, following the ISO 8601 standard. See [Data Types](https://docs.worldfirst.com/wfdocs/api-sdk/data_types.md). Returned when status is SUCCESS.

##### createdAt (datetime)

Creation time, following the ISO 8601 standard. See [Data Types](https://docs.worldfirst.com/wfdocs/api-sdk/data_types.md).

## Error Codes

| resultCode | resultStatus | resultMessage | Troubleshooting |
| --- | --- | --- | --- |
| SUCCESS | S | success | N/A |
| PARAM_ILLEGAL | F | Illegal parameter. Refer to the API documentation to verify the request header and parameters, then retry. | Ensure `id` is present and correctly formatted. |
| ORDER_NOT_EXIST | F | The specified order does not exist. Verify the id and retry. | Confirm the `id` was returned by Create a Report and belongs to the current account. |
| USER_NOT_EXIST | F | The specified user does not exist. Verify the credentials and retry. | Verify your authentication credentials and the `account-id` header. |
| AUTHORIZATION_NOT_EXIST | F | The authorization does not exist. Verify the OAuth token and retry. | Verify the `access-token`; re-authorize if it has expired. |
| PROCESS_FAIL | F | A general business failure occurred. Do not retry. | Do not retry. Contact customer support if the issue persists. |

## 请求头与 TypeScript 集成

本 Skill 沿用官方仍支持的 RSA 模式：Content-Type、Client-Id、Request-Time、Signature 由 [WorldFirstClient](../../../common/README.md) 生成，响应强制验签。官网 API Key 示例不与本模板 RSA 请求混用。代理账户头使用 EnhancedAccountContext（account-id / access-token 二选一）；未提供则操作凭证所属账户。公共配置与依赖见 [common README](../../../common/README.md)。

客户端发送单次请求。调用方按本页契约校验业务参数，并负责幂等重试或异步轮询。避免记录完整请求、响应、卡号、CVV、令牌、下载链接或 RFI 材料。

## 请求 JSON 示例

```json
{
  "id": "RPT202608080000****"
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
  "report": {
    "id": "RPT202608080000****",
    "status": "SUCCESS",
    "reportType": "ACCOUNT_STATEMENTS_REPORT",
    "fileFormat": "CSV",
    "fileName": "STATEMENTS_2026-08-01_2026-08-08",
    "fromDate": "2026-08-01",
    "toDate": "2026-08-08",
    "downloadUrl": "https://example.com/files/****1234.csv",
    "downloadUrlExpiresAt": "2026-08-09T12:08:56+08:00",
    "createdAt": "2026-08-08T12:08:56+08:00"
  }
}
```

## TypeScript 接入

按[TypeScript 接入指南](../../../common/README.md)构建客户端并调用 `client.post("enhanced/reporting/download-report/query-a-report", request)`。请求字段与业务结果以本页定义为准。
