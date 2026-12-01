# 对账单（Statement Report）模块

## 官方文档

- [WorldFirst 开发者文档 - Statement Report Overview](https://docs.worldfirst.com/wfdocs/api-sdk/statement_report_overview)
- [list_statements](https://docs.worldfirst.com/wfdocs/api-sdk/list_statements) | [query_a_statement](https://docs.worldfirst.com/wfdocs/api-sdk/query_a_statement)

## 接口列表

| 接口 | 目录 | 说明 | Endpoint |
|------|------|------|----------|
| 查询对账单详情 | `query-a-statement/GUIDE.md` | 根据 ID 查询单笔对账单的完整详情 | `POST /api/open/v1/statements/query` |
| 查询对账单列表 | `list-statements/GUIDE.md` | 分页查询对账单列表，支持按交易类型、币种、余额类型、时间范围过滤 | `POST /api/open/v1/statements/list` |

## 接入方式

按[通用接入指南](../../common/README.md)配置 HTTPS 和认证，从目标接口的 `GUIDE.md` 及同目录的 `payloads.schema.json` 获取请求和响应规则。

## 注意事项

### query_a_statement
- `id` 必填，使用 List Statements 返回的 ID
- `failureCode` 和 `failureMessage` 仅在 `status` 为 `FAIL` 时返回
- `feeItemType` 仅在 `transactionType` 为 `CHARGE` 时返回
- `exchangeRate` 仅在涉及币种转换的交易中返回
- `goodsInfo` 仅在涉及海关申报的交易中返回
- `combinedTransactions` 返回关联交易列表（如手续费扣款等）
- `fundFlowDetail` 中的付款方和收款人信息已脱敏

### list_statements
- 使用**游标分页**（cursor-based pagination），非传统页码分页
- `limit` 取值范围 1-100，必填
- 首次请求不传 `cursor`，后续请求传入上一次响应返回的 `nextCursor`
- 当 `nextCursor` 为空时表示已到最后一页
- `fromTransactAt` / `toTransactAt` 必须成对使用，最大时间跨度 100 天
- `transactionTypes`、`currencies`、`balanceTypes` 为数组类型，支持多值过滤（OR 逻辑）
- 当 `balanceTypes` 包含 `BUDGET_BALANCE` 时，必须传入 `budgetAccountIds`
- `keyword` 支持模糊匹配对方名称和备注

## 枚举类型说明

### TransactionType（交易类型）
- `TRANSFER`: 转账
- `TRANSFER_REFUND`: 转账退款
- `WITHDRAWAL`: 提现
- `WITHDRAWAL_REFUND`: 提现退款
- `CONVERSION`: 币种转换
- `CONVERSION_DEAL`: 币种转换（锁定汇率）
- `CHARGE`: 服务费
- `CHARGE_REFUND`: 服务费退款
- `DEDUCTION`: 扣款
- `FUND_COLLECTION`: 资金归集
- `COLLECTION`: 收款
- `COLLECTION_REFUND`: 收款退款
- `PAYMENT`: 付款
- `CASH_BACK`: 返现
- `TOP_UP`: 充值

### StatementStatus（对账单状态）
- `INIT`: 已创建
- `PROCESSING`: 处理中
- `PENDING`: 待处理
- `SUCCESS`: 成功
- `FAIL`: 失败
- `REFUNDED`: 已退款

### BalanceType（余额类型）
- `NORMAL_BALANCE`: 标准电商余额（默认值，当 `balanceTypes` 省略时使用）
- `SAME_NAME_TOP_UP_BALANCE`: 同名充值余额
- `BUDGET_BALANCE`: 预算账户余额，需配合 `budgetAccountIds` 使用

### FeeItemType（费用项类型）
- `OBO_SERVICE_FEE`: On-Behalf-Of 服务费
- `REMIT_SERVICE_FEE`: 汇款基础服务费

### FailureCode（失败原因码）
- `CURRENCY_NOT_SUPPORT`: 币种不支持
- `CARD_INFO_NOT_MATCH`: 银行卡信息不匹配
- `ORDER_IS_REVERSED`: 订单已冲正
- `ORDER_IS_CLOSED`: 订单已关闭
- `AMOUNT_EXCEED_LIMIT`: 金额超限
- `RISK_REJECT`: 风控拒绝
- `BALANCE_NOT_ENOUGH`: 余额不足（渠道侧）

### StatementAccountType（账户类型）
- `WORLDFIRST`: WorldFirst 账户
- `BANK_CARD`: 银行卡
- `VIRTUAL_ACCOUNT`: WorldFirst 虚拟账户（VA）
- `ALIPAY_CN`: 支付宝中国钱包
- `MINI_ACCOUNT`: 小程序账户
- `INST_ACCOUNT`: 机构账户
- `INNER_ACCOUNT`: 内部账户
- `OVO`: OVO 钱包（仅收款方）
