# 额度管理（Budget）模块

预算账户（Budget Account）用于划拨并管控卡片消费资金。本模块覆盖预算账户的创建、详情与多币种余额查询、账户列表、入金（充值）、出金（提现）以及每日余额与资金流水查询。

> 单个商户账户**最多持有 3 个预算账户**；预算账户一经创建**不可关闭**。仅 `ACTIVE` 状态的预算账户可入金/出金。入金出金为资金变动操作，必须携带唯一 `requestId`。

## 官方文档

- [create_a_budget](https://docs.worldfirst.com/wfdocs/api-sdk/create_a_budget) | [query_a_budget](https://docs.worldfirst.com/wfdocs/api-sdk/query_a_budget) | [list_budgets](https://docs.worldfirst.com/wfdocs/api-sdk/list_budgets)
- [deposit_to_a_budget](https://docs.worldfirst.com/wfdocs/api-sdk/deposit_to_a_budget) | [withdraw_from_a_budget](https://docs.worldfirst.com/wfdocs/api-sdk/withdraw_from_a_budget) | [list_daily_balances](https://docs.worldfirst.com/wfdocs/api-sdk/list_daily_balances)

## 接口列表

| 接口 | 目录 | 说明 | Endpoint |
|------|------|------|----------|
| 创建预算账户 | `create-a-budget/GUIDE.md` | 创建预算账户以划拨并持有发卡消费资金 | `POST /api/open/v1/issuing/budgets/create` |
| 查询预算账户 | `query-a-budget/GUIDE.md` | 按 ID 查询预算账户详情与多币种余额 | `POST /api/open/v1/issuing/budgets/query` |
| 查询预算账户列表 | `list-budgets/GUIDE.md` | 列出当前账户下全部预算账户（无参数、不分页） | `POST /api/open/v1/issuing/budgets/list` |
| 预算账户入金 | `deposit-to-a-budget/GUIDE.md` | 从源余额账户向预算账户划拨资金 | `POST /api/open/v1/issuing/budgets/deposit` |
| 预算账户出金 | `withdraw-from-a-budget/GUIDE.md` | 将预算账户资金退回余额账户 | `POST /api/open/v1/issuing/budgets/withdraw` |
| 查询每日余额 | `list-daily-balances/GUIDE.md` | 按日期区间查询日终余额与当日资金流入/流出（游标分页） | `POST /api/open/v1/issuing/budgets/listDailyBalance` |

## 接入方式

按[通用接入指南](../../common/README.md)配置 HTTPS 和认证，从目标接口的 `GUIDE.md` 及同目录的 `payloads.schema.json` 获取请求和响应规则。

## 注意事项

### create_a_budget
- `requestId` 必填，为幂等键（最大 64 字符），每次创建请求必须唯一；网络重试须复用同一取值，避免重复创建
- 单个商户账户最多 3 个预算账户，超出返回 `BUDGET_ACCOUNT_NUMBER_OVER_LIMIT`；建议创建前先用 `list_budgets` 核对
- `name` 可选（最大 50 字符），不传时由系统自动分配
- 预算账户一经创建**不可关闭**，无关闭/删除接口
- 创建成功后 `status` 为 `ACTIVE`（区别于持卡人需等待 KYC 审核）

### query_a_budget
- `id` 必填，为 `create_a_budget` 返回的预算账户标识
- `balanceAmounts` 每币种至多一条；`status` 为 `FAILED` 时返回空列表
- 金额 `value` 为**最小货币单位**整数，展示前需按币种小数位换算

### list_budgets
- **无请求参数**，请求体为 `{}`；`ListBudgetsRequest` 无业务字段，仅为统一调用形态与后续扩展保留
- **不分页**：响应仅 `result` 与 `items`，无 `nextCursor`/`prevCursor`/`totalCount`
- `items` 每项字段与 `query_a_budget` 响应一致但**不含余额**，需要余额须再调 `query_a_budget`

### deposit_to_a_budget
- `requestId`、`id`、`balanceType`、`amount` 均为必填；`amount.value` 须大于 0
- `balanceType` 为入金**来源**余额账户类型：`NORMAL_BALANCE`（普通余额，即电商余额，默认）、`SAME_NAME_TOP_UP_BALANCE`（同名充值余额）
- 仅 `ACTIVE` 预算账户可入金，否则返回 `BUDGET_ACCOUNT_STATUS_INACTIVE`；来源账户资金不足返回 `BALANCE_NOT_ENOUGH`
- 资金变动操作：`resultStatus=U` 表示结果未知，不能判定成功或失败；稍后用原 `requestId` + 完全相同的业务参数重试，最多重试 3 次（不含首次请求），仍未知则保留未知结果并携带 `requestId` 和时间戳联系 WorldFirst 技术支持。**禁止为重试同一笔操作生成新 `requestId`**。
- 依据：[官方 Result 通用错误规则](https://docs.worldfirst.com/wfdocs/api-sdk/result)及入金/出金接口错误表；`PROCESS_FAIL` 不重试。`BudgetService` 仅封装单次调用，重试由调用方安排。
- 集成建议：`query_a_budget` 可辅助核对余额，但余额变化不能单独证明某笔操作成功，不将查余额作为官方规定的重试前置步骤。

### withdraw_from_a_budget
- `requestId`、`id`、`amount` 均为必填；`amount.value` 须大于 0，币种须与被出金预算账户一致
- 仅 `ACTIVE` 预算账户可出金；预算账户可用余额不足返回 `BALANCE_NOT_ENOUGH`
- 响应不回显 `balanceType`（入金独有），出金资金一律退回余额账户
- 资金变动操作：幂等与结果未知处置规则同 `deposit_to_a_budget`

### list_daily_balances
- `startDate`、`endDate` 必填，格式 `yyyy-MM-dd`（客户本地时区），**区间跨度不超过 31 天**，超出返回 `PARAM_ILLEGAL`
- `budgetId` 可选（不传返回全部预算账户）；`currencies` 可选（ISO 4217 三字母，最多 10 项）
- `limit` 取值范围 1-100，不传时默认 20
- 响应列表字段名为 **`dailyBalances`**（非 `items`）；分页终止以 **`nextCursor` 缺失**为准
- 每条记录的 `endOfDayBalance`/`dailyFundInAmount`/`dailyFundOutAmount` 均为 `Amount` 对象

## 枚举类型说明

### BudgetStatus（预算账户状态）

| 取值 | 说明 |
|------|------|
| `ACTIVE` | 账户已激活，可正常使用；非终态 |
| `FAILED` | 账户创建失败；终态 |

### BalanceType（余额账户类型）

用于 `deposit_to_a_budget` 指定入金来源余额账户类型（请求与响应均回显）。

| 取值 | 说明 |
|------|------|
| `NORMAL_BALANCE` | 普通余额账户（电商余额），默认类型 |
| `SAME_NAME_TOP_UP_BALANCE` | 同名充值余额账户，由同名银行账户转入资金 |

## 模块专用错误码

以下错误码由本模块接口引入，已作「发卡预算账户（Budgets）模块错误码」分节追加到共享枚举
`{basePackage}.wf.model.exception.WfErrorCode`（`USER_NOT_EXIST`、`AUTHORIZATION_NOT_EXIST`、`CONTRACT_CHECK_FAIL`、`REPEAT_REQ_INCONSISTENT`、`PARAM_ILLEGAL`、`PROCESS_FAIL`、`UNKNOWN_EXCEPTION`、`BALANCE_NOT_ENOUGH`、`USER_NO_PERMISSION`、`SYSTEM_ERROR` 等为通用/跨模块码，已在该枚举既有分节中定义，不重复追加）：

| resultCode | resultStatus | 出现接口 | 说明 |
|------------|--------------|----------|------|
| `BUDGET_ACCOUNT_NUMBER_OVER_LIMIT` | F | create | 预算账户数量超过 3 个上限，复用已有账户 |
| `BUDGET_NOT_FOUND` | F | query / deposit / withdraw | 预算账户不存在，`id` 有误 |
| `BUDGET_ACCOUNT_STATUS_INACTIVE` | F | deposit / withdraw | 预算账户非 `ACTIVE` 状态，不可出入金 |
