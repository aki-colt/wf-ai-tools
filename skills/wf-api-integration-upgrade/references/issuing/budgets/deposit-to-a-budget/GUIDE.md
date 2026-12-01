# Deposit to a Budget 接口接入指引

## 接口说明

从源余额账户向预算账户划拨资金（入金）。仅 `ACTIVE` 状态的预算账户可入金，否则返回 `BUDGET_ACCOUNT_STATUS_INACTIVE`；源余额账户余额不足时返回 `BALANCE_NOT_ENOUGH`。

> **资金变动接口**：`requestId` 必填且在 `partnerId` 内唯一，重试必须复用同一取值以免重复扣款；结果不确定（`U`）时稍后用原 `requestId` 和完全相同的业务参数重试，最多重试 3 次（不含首次请求）；仍未知则保留未知结果并联系 WorldFirst 技术支持。

## 官方文档

- [deposit_to_a_budget 官方文档](https://docs.worldfirst.com/wfdocs/api-sdk/deposit_to_a_budget)
- 枚举取值（`BalanceType`、`BudgetStatus`）见本模块 [README](../README.md)

## 请求地址

`POST /api/open/v1/issuing/budgets/deposit`

## 请求头

| Header | Required | Description |
|--------|----------|-------------|
| `Content-Type` | Yes | `application/json; charset=UTF-8` |
| `Client-Id` | Yes | WF client identifier |
| `Request-Time` | Yes | ISO 8601，e.g. `2026-08-08T08:00:00+08:00` |
| `Signature` | Yes | `algorithm=RSA256, keyVersion=2, signature=<urlEncodedBase64>` |

## 请求参数

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `requestId` | string | Yes | 幂等键，最大 64 字符，需在 `partnerId` 内唯一；重试须复用同一取值以免重复扣款 |
| `id` | string | Yes | 预算账户唯一标识，最大 64 字符；取自 `create_a_budget` 返回的 `id` |
| `balanceType` | string | Yes | 入金来源余额账户类型：`NORMAL_BALANCE`（普通余额，即电商余额，默认）、`SAME_NAME_TOP_UP_BALANCE`（同名充值余额） |
| `amount` | Amount | Yes | 入金金额，`value` 须大于 0 |

### Amount Object

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `currency` | string | Yes | ISO 4217 三字母货币代码；离岸人民币使用 `CNH` |
| `value` | long | Yes | 以**最小货币单位**表示的整数金额，须大于 0（如 10.02 USD → `1002`） |

### 请求示例

```json
{
  "requestId": "req_deposit_20260808****",
  "id": "BUDGET_20260401100101****",
  "balanceType": "NORMAL_BALANCE",
  "amount": {
    "currency": "USD",
    "value": 1002
  }
}
```

## 响应参数

| Field | Type | Description |
|-------|------|-------------|
| `result` | Result | API 调用结果（`resultStatus` S/F/U、`resultCode`、`resultMessage`） |
| `id` | string | 预算账户唯一标识，最大 64 字符，回显请求值 |
| `balanceType` | string | 本次入金使用的来源余额账户类型，回显请求值 |
| `amount` | Amount | 入金金额，回显请求值 |
| `status` | string | 入金操作状态，如 `SUCCESS` |

### 响应示例

```json
{
  "result": {
    "resultCode": "SUCCESS",
    "resultMessage": "Success.",
    "resultStatus": "S"
  },
  "id": "BUDGET_20260401100101****",
  "balanceType": "NORMAL_BALANCE",
  "amount": {
    "currency": "USD",
    "value": 1002
  },
  "status": "SUCCESS"
}
```

## 错误码

| resultCode | resultStatus | 说明 | Troubleshooting |
|------------|--------------|------|-----------------|
| `SUCCESS` | S | 入金受理成功 | 核对返回的 `status` 与预算账户余额 |
| `BUDGET_NOT_FOUND` | F | 预算账户不存在 | 核对 `id` 是否正确 |
| `BUDGET_ACCOUNT_STATUS_INACTIVE` | F | 预算账户非 ACTIVE 状态 | 仅 `ACTIVE` 预算账户可入金，先用 `query_a_budget` 确认状态 |
| `BALANCE_NOT_ENOUGH` | F | 余额不足 | 确认来源余额账户资金充足后重试 |
| `USER_NOT_EXIST` | F | 用户不存在 | 使用正确的用户信息重试 |
| `AUTHORIZATION_NOT_EXIST` | F | 授权关系不存在 | 重试前确认 `account-id` / `access-token` 授权关系有效 |
| `CONTRACT_CHECK_FAIL` | F | 合约校验失败 | 联系万里汇支持确认合约状态后重试 |
| `REPEAT_REQ_INCONSISTENT` | F | 相同 `requestId` 参数不一致 | 保持参数完全一致，或改用新的 `requestId` |
| `PARAM_ILLEGAL` | F | 参数非法 | 核对 `balanceType` 取值与 `amount.value`（>0、最小货币单位） |
| `PROCESS_FAIL` | F | 通用业务失败 | **不要重试**，联系万里汇支持 |
| `UNKNOWN_EXCEPTION` | U | 未知异常 | 稍后用原 `requestId` + 相同参数重试，最多重试 3 次；仍未知则携带 `requestId` 和时间戳联系 WorldFirst 技术支持，不换新幂等键 |

## TypeScript 接入

按[TypeScript 接入指南](../../../common/README.md)构建客户端并调用 `client.post("enhanced/issuing/budgets/deposit-to-a-budget", request)`。请求字段与业务结果以本页定义为准。
