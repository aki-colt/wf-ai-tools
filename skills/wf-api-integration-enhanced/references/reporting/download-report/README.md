# 报表下载（Download Report）模块

官方规格：[概览](https://docs.worldfirst.com/wfdocs/api-sdk/download_report_overview)；核对日期：2026-11-18。

## 接口列表

| 接口 | GUIDE 路径 | Endpoint |
|---|---|---|
| `create_a_report` | [create-a-report/GUIDE.md](create-a-report/GUIDE.md) | `POST /api/open/v1/reports/create` |
| `query_a_report` | [query-a-report/GUIDE.md](query-a-report/GUIDE.md) | `POST /api/open/v1/reports/query` |
| `list_reports` | [list-reports/GUIDE.md](list-reports/GUIDE.md) | `POST /api/open/v1/reports/list` |

## 集成流程与边界

- 本模块创建可下载报表任务，不是 Statement 明细查询或通用 File 下载。
- 支持 ACCOUNT_STATEMENTS_REPORT，格式 CSV/XLSX/PDF；fromDate/toDate 同时提供或同时省略，日期起止含边界，结束不得早于开始。
- 明确需要的余额类型请显式传 balanceTypes；预算筛选带 budgetAccountIds 会自动加入 BUDGET_BALANCE。PDF 才处理 needEsign/pdfFields。
- 创建返回任务 ID 和 PROCESSING；轮询查询直到 report.status=SUCCESS 或 FAILED（设置间隔和总时限）。注意状态、downloadUrl 位于 report 对象内，不能按顶层读取。
- 列表返回任务摘要。任务成功后，向 `report.downloadUrl` 返回的完整地址发送独立 HTTPS GET。WorldFirst 签名与令牌用于 API 网关请求。链接过期时重新查询任务。
- Service 覆盖官方 3 个任务 API，二进制下载由客户 HTTP 客户端处理；下载 URL 不记日志。failureCode 是开放值，不限定枚举。
- resultStatus=S 不等于文件生成成功；PROCESS_FAIL 按接口错误表不可自动重试。

## 接入方式

按[通用接入指南](../../common/README.md)配置 HTTPS 和认证，从目标接口的 `GUIDE.md` 及同目录的 `payloads.schema.json` 获取请求和响应规则。

## 枚举参考


### ReportType

|  |  |
| --- | --- |
| **Value** | **Description** |
| `ACCOUNT_STATEMENTS_REPORT` | Account statement report. Provides an official account statement with transaction history and key financial information for month-end close, audit, and third-party verification. |

### FileFormat

|  |  |
| --- | --- |
| **Value** | **Description** |
| `CSV` | Comma-separated values format. |
| `XLSX` | Microsoft Excel (XLSX) format. |
| `PDF` | PDF format. Supports optional e-signature and extra display columns. |

### ReportStatus

Status of the report generation task, used by Create a Report, Query a Report, and List Reports. A task reaching `SUCCESS` means the report file was generated successfully. For the statuses of transactions recorded in statements, see [StatementStatus](https://docs.worldfirst.com/wfdocs/api-sdk/statement_report_overview.md#Ihfc3).

|  |  |
| --- | --- |
| **Value** | **Description** |
| `PROCESSING` | The report is being generated. |
| `SUCCESS` | The report was generated successfully and can be downloaded via `downloadUrl`. |
| `FAILED` | Report generation failed. See `failureCode` and `failureMessage`. |

### TransactionType

|  |  |
| --- | --- |
| **Value** | **Description** |
| `TRANSFER` | Transfer |
| `TRANSFER_REFUND` | Transfer refund |
| `WITHDRAWAL` | Withdrawal |
| `WITHDRAWAL_REFUND` | Withdrawal refund |
| `CONVERSION` | Currency conversion |
| `CONVERSION_DEAL` | Currency conversion (locked rate) |
| `CHARGE` | Service fee |
| `CHARGE_REFUND` | Service fee refund |
| `DEDUCTION` | Deduction |
| `FUND_COLLECTION` | Fund collection |
| `COLLECTION` | Collection |
| `COLLECTION_REFUND` | Collection refund |
| `PAYMENT` | Payment |
| `CASH_BACK` | Cash back |
| `TOP_UP` | Top-up |

### BalanceType

|  |  |
| --- | --- |
| **Value** | **Description** |
| `NORMAL_BALANCE` | Standard e-commerce balance (default when `balanceTypes` is omitted). |
| `SAME_NAME_TOP_UP_BALANCE` | Same-name top-up balance, funded via a same-name bank account. |
| `BUDGET_BALANCE` | Budget account balance. A user may have multiple budget accounts. Use with `budgetAccountIds` to target specific budgets. |
| `OVERFLOW_BALANCE` | Overflow balance, funds exceeding the budget account limit. |
