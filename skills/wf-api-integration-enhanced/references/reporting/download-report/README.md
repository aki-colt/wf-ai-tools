# Report Download (Download Report) Module

Official specification: [Overview](https://docs.worldfirst.com/wfdocs/api-sdk/download_report_overview). Check date: 2026-11-18.

## Endpoints

| Endpoint | GUIDE Path | Endpoint |
|---|---|---|
| `create_a_report` | [create-a-report/GUIDE.md](create-a-report/GUIDE.md) | `POST /api/open/v1/reports/create` |
| `query_a_report` | [query-a-report/GUIDE.md](query-a-report/GUIDE.md) | `POST /api/open/v1/reports/query` |
| `list_reports` | [list-reports/GUIDE.md](list-reports/GUIDE.md) | `POST /api/open/v1/reports/list` |

## Integration workflow and scope

- This module creates downloadable report tasks, not statement details or generic File downloads.
- Support ACCOUNT_STATEMENTS_REPORT, format CSV/XLSX/PDF. fromDate/toDate provides or omits at the same time, date ends with boundary, end not earlier than beginning.
- Clear required balance types should be faxed to balanceTypes. Budget filters budgetAccountIds will automatically be added to BUDGET_BALANCE. PDF only handle needEsign/pdfFields.
- Creates return tasks ID and PROCESSING. poll queries until report.status=SUCCESS or FAILED (set interval and total time). Note that status, downloadUrl is located in a report object and cannot be read at the top.
- The list returns the task summary. After a successful task, send a stand-alone HTTPS GET. WorldFirst signature and token to the full address returned by `report.downloadUrl` for the API gateway request. Retrieve the task when the link is expired.
- Service covers the official 3 tasks API, binary downloads are processed by the client HTTP client. Downloading URL logless. failureCode is open, with no listings.
- resultStatus =S is not equal to a successful file generation. PROCESS_FAIL Use the interface error list to not automatically retry.

## Integration

Configure HTTPS and authentication using the [common integration guide](../../common/README.md). Read the endpoint's `GUIDE.md` and adjacent `payloads.schema.json` for request and response rules.

## Enum reference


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
