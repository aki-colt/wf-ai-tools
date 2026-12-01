# 卡交易记录（Transactions）模块

官方规格：[概览](https://docs.worldfirst.com/wfdocs/api-sdk/transactions_overview)；核对日期：2026-11-18。

## 接口列表

| 接口 | GUIDE 路径 | Endpoint |
|---|---|---|
| `list_card_transactions` | [list-card-transactions/GUIDE.md](list-card-transactions/GUIDE.md) | `POST /api/open/v1/issuing/transactions/list` |

## 集成流程与边界

- 本模块是卡交易（支付/退款）查询，不是外汇 Deal 或 Statement Report。
- limit/fromCreatedAt/toCreatedAt 必填，limit 为 1–100（推荐 10），时间范围不超过 100 天；时间字符串保留 ISO 8601 时区。
- statuses 最多 9 个，budgetAccountIds 最多 50 个；cardNo 可为末四位或完整 16 位，后者不得出现在日志。
- 分页保持查询条件不变，使用服务端 nextCursor；为空停止。tradeAmount/inAmount/outAmount 均使用最小货币单位，不使用浮点数；exchangeRate 官方类型为 string。
- CARD_REFUND 表示未关联原交易的退款；部分撤销/部分退款需保留原状态，不能只归类为成功或失败。updatedAt 仅在 Webhook 快照返回，本接口不要要求它非空。

## 接入方式

按[通用接入指南](../../common/README.md)配置 HTTPS 和认证，从目标接口的 `GUIDE.md` 及同目录的 `payloads.schema.json` 获取请求和响应规则。

## 枚举参考


### TransactionStatus

|  |  |
| --- | --- |
| **Value** | **Description** |
| `WAITING_DEDUCT` | Awaiting deduction. |
| `PROCESSING` | Processing. |
| `WAITING_CLEARANCE` | Awaiting clearance. |
| `SUCCESS` | Transaction succeeded. |
| `FAILED` | Transaction failed. |
| `PARTIAL_CANCELLED` | Partial authorization cancelled. |
| `CANCELLED` | Authorization cancelled. |
| `PARTIAL_REFUNDED` | Partially refunded. |
| `REFUNDED` | Refunded. |

### BillType

|  |  |
| --- | --- |
| **Value** | **Description** |
| `CARD_PAYMENT` | Card payment. |
| `CARD_REFUND` | Card refund. |

### PayerBalanceType

|  |  |
| --- | --- |
| **Value** | **Description** |
| `NORMAL_BALANCE` | Standard balance. |
| `SAME_NAME_TOP_UP_BALANCE` | Same-name top-up balance. |
| `BUDGET_BALANCE` | Budget balance. |
