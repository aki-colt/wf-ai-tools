# Query a Budget 接口接入指引

## 接口说明

按预算账户 ID 查询其详情与**多币种余额**。`balanceAmounts` 每个币种至多一条记录；`status` 为 `FAILED` 时余额列表为空。常用于入金/出金前后核对预算账户可用资金。

## 官方文档

- [query_a_budget 官方文档](https://docs.worldfirst.com/wfdocs/api-sdk/query_a_budget)
- 枚举取值（`BudgetStatus`）见本模块 [README](../README.md)

## 请求地址

`POST /api/open/v1/issuing/budgets/query`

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
| `id` | string | Yes | 预算账户唯一标识，最大 64 字符；取自 `create_a_budget` 返回的 `id` |

### 请求示例

```json
{
  "id": "BUDGET_20260401100101****"
}
```

## 响应参数

| Field | Type | Description |
|-------|------|-------------|
| `result` | Result | API 调用结果（`resultStatus` S/F/U、`resultCode`、`resultMessage`） |
| `id` | string | 预算账户唯一标识，最大 64 字符 |
| `name` | string | 预算账户名称 |
| `status` | string | 预算账户当前状态：`ACTIVE`（已激活可用，非终态）、`FAILED`（创建失败，终态） |
| `createdAt` | datetime | 预算账户创建时间，ISO 8601 扩展格式 |
| `balanceAmounts` | array[Amount] | 多币种余额列表，每个币种至多一条；`status` 为 `FAILED` 时返回空列表 |

### Amount Object

| Field | Type | Description |
|-------|------|-------------|
| `currency` | string | ISO 4217 三字母货币代码；离岸人民币使用 `CNH` |
| `value` | long | 以**最小货币单位**表示的整数金额（如 100.50 USD → `10050`；200 JPY → `200`） |

### 响应示例

```json
{
  "result": {
    "resultCode": "SUCCESS",
    "resultMessage": "success",
    "resultStatus": "S"
  },
  "id": "BUDGET_20260808100101****",
  "name": "Marketing Cards Q3",
  "status": "ACTIVE",
  "createdAt": "2026-08-08T10:56:52Z",
  "balanceAmounts": [
    { "currency": "USD", "value": 100 }
  ]
}
```

## 错误码

| resultCode | resultStatus | 说明 | Troubleshooting |
|------------|--------------|------|-----------------|
| `SUCCESS` | S | 查询成功 | - |
| `BUDGET_NOT_FOUND` | F | 预算账户不存在 | 核对 `id` 是否正确，可用 `list_budgets` 获取有效 ID |
| `USER_NOT_EXIST` | F | 用户不存在 | 使用正确的用户信息重试 |
| `AUTHORIZATION_NOT_EXIST` | F | 授权关系不存在 | 重试前确认 `account-id` / `access-token` 授权关系有效 |
| `CONTRACT_CHECK_FAIL` | F | 合约校验失败 | 联系万里汇支持确认合约状态后重试 |
| `PARAM_ILLEGAL` | F | 参数非法 | 核对 `id` 是否符合本规范 |
| `PROCESS_FAIL` | F | 通用业务失败 | **不要重试**，联系万里汇支持 |
| `UNKNOWN_EXCEPTION` | U | 未知异常 | 稍后重试；若问题持续联系万里汇支持 |

## TypeScript 接入

按[TypeScript 接入指南](../../../common/README.md)构建客户端并调用 `client.post("enhanced/issuing/budgets/query-a-budget", request)`。请求字段与业务结果以本页定义为准。
