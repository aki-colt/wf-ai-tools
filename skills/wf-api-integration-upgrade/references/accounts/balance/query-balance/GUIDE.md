# Query Balance 接口接入指引

## 接口说明

查询商户账户中每种币种的当前余额。支持按币种和余额类型过滤，包括普通余额（NORMAL_BALANCE）、同名充值余额（SAME_NAME_TOP_UP_BALANCE）、预算余额（BUDGET_BALANCE）。

## 官方文档

- [query_balance 官方文档](https://docs.worldfirst.com/wfdocs/api-sdk/query_balance)

## 请求地址

`POST /api/open/v1/balances/query`

## 请求头

| Header | Required | Description |
|--------|----------|-------------|
| `Content-Type` | Yes | `application/json; charset=UTF-8` |
| `Client-Id` | Yes | WF client identifier |
| `Request-Time` | Yes | ISO 8601，e.g. `2024-01-01T12:08:56+08:00` |
| `Signature` | Yes | `algorithm=RSA256, keyVersion=2, signature=<urlEncodedBase64>` |

## 请求参数

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `currencies` | array[string] | No | ISO 4217 货币代码列表，最多 50 个；为空则返回所有币种 |
| `balanceTypes` | array[string] | No | 余额类型，默认 `NORMAL_BALANCE`；可选值：`NORMAL_BALANCE`、`SAME_NAME_TOP_UP_BALANCE`、`BUDGET_BALANCE` |
| `budgetAccountId` | string | Conditional | 预算账户 ID；当 `balanceTypes` 包含 `BUDGET_BALANCE` 时**必填** |

### 余额类型说明

| 值 | 说明 |
|----|------|
| `NORMAL_BALANCE` | 普通余额（默认） |
| `SAME_NAME_TOP_UP_BALANCE` | 同名充值余额 |
| `BUDGET_BALANCE` | 预算余额（需配合 budgetAccountId） |

### 请求示例

```json
{
  "currencies": ["USD", "CNY"],
  "balanceTypes": ["NORMAL_BALANCE", "BUDGET_BALANCE"],
  "budgetAccountId": "budget_account_001"
}
```

## 响应参数

| Field | Type | Description |
|-------|------|-------------|
| `result` | Result | API 调用结果（`resultStatus` S/F/U、`resultCode`、`resultMessage`） |
| `balances` | array[BalanceItem] | 余额列表 |

### BalanceItem Object

| Field | Type | Description |
|-------|------|-------------|
| `currency` | string | ISO 4217 币种代码 |
| `balanceType` | string | 余额类型（`NORMAL_BALANCE` / `SAME_NAME_TOP_UP_BALANCE` / `BUDGET_BALANCE`） |
| `availableAmount` | Amount | 可用余额 |
| `frozenAmount` | Amount | 冻结余额 |

### Amount Object

| Field | Type | Description |
|-------|------|-------------|
| `currency` | string | 币种代码 |
| `value` | integer | 金额值，最小货币单位（如 USD 100.00 → value = 10000） |

### 响应示例

```json
{
  "result": {
    "resultStatus": "S",
    "resultCode": "SUCCESS",
    "resultMessage": "success"
  },
  "balances": [
    {
      "currency": "USD",
      "balanceType": "NORMAL_BALANCE",
      "availableAmount": {
        "currency": "USD",
        "value": 1000000
      },
      "frozenAmount": {
        "currency": "USD",
        "value": 50000
      }
    },
    {
      "currency": "CNY",
      "balanceType": "NORMAL_BALANCE",
      "availableAmount": {
        "currency": "CNY",
        "value": 5000000
      },
      "frozenAmount": {
        "currency": "CNY",
        "value": 0
      }
    }
  ]
}
```

## 错误码

| resultCode | resultStatus | 说明 |
|------------|--------------|------|
| `SUCCESS` | S | 调用成功 |
| `PARAM_ILLEGAL` | F | 参数非法，不可重试 |
| `ACCOUNT_NOT_EXIST` | F | 账户不存在，不可重试 |
| `CONTRACT_CHECK_FAIL` | F | 合约校验失败，不可重试 |
| `AUTHORIZATION_NOT_EXIST` | F | 授权不存在，不可重试 |
| `USER_NOT_EXIST` | F | 用户不存在，不可重试 |
| `UNKNOWN_EXCEPTION` | U | 未知异常，可重试 |

## TypeScript 接入

按[TypeScript 接入指南](../../../common/README.md)构建客户端并调用 `client.post("enhanced/accounts/balance/query-balance", request)`。请求字段与业务结果以本页定义为准。
