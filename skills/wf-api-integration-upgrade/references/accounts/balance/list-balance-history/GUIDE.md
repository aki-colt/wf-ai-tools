# List Balance History 接口接入指引

## 接口说明

分页查询商户账户余额变动记录。每条记录记录一次入账或出账事件，包括变动金额、变动后余额快照和交易时间戳。适用于对账和审计场景。采用游标分页。

## 官方文档

- [list_balance_history 官方文档](https://docs.worldfirst.com/wfdocs/api-sdk/list_balance_history)

## 请求地址

`POST /api/open/v1/balances/listHistory`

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
| `limit` | integer | No | 每页记录数，范围 1-100，默认 20 |
| `cursor` | string | No | 分页游标；首次请求省略，后续请求传入上次响应的 `nextCursor` |
| `currency` | string | No | ISO 4217 币种过滤；为空则返回所有币种变动记录 |
| `fromTransactAt` | datetime | No | 查询起始时间（ISO 8601），e.g. `2024-01-01T00:00:00+08:00` |
| `toTransactAt` | datetime | No | 查询结束时间（ISO 8601）；距 `fromTransactAt` 不超过 3 个月 |

### 游标分页说明

- **首次请求**：不传 `cursor`，API 返回 `nextCursor`
- **后续请求**：将上次响应的 `nextCursor` 作为 `cursor` 传入
- **最后一页**：`nextCursor` 为 `null`，表示无更多数据
- **排序**：返回记录按 `transactedAt` 降序排列

### 请求示例

```json
{
  "limit": 20,
  "currency": "USD",
  "fromTransactAt": "2024-01-01T00:00:00+08:00",
  "toTransactAt": "2024-03-31T23:59:59+08:00"
}
```

> 带游标的后续请求示例：

```json
{
  "limit": 20,
  "cursor": "eyJwYWdlIjoyMX0=",
  "currency": "USD",
  "fromTransactAt": "2024-01-01T00:00:00+08:00",
  "toTransactAt": "2024-03-31T23:59:59+08:00"
}
```

## 响应参数

| Field | Type | Description |
|-------|------|-------------|
| `result` | Result | API 调用结果（`resultStatus` S/F/U、`resultCode`、`resultMessage`） |
| `nextCursor` | string | 下一页游标；最后一页为 `null` |
| `prevCursor` | string | 上一页游标；第一页为 `null` |
| `items` | array[BalanceHistoryRecord] | 余额变动记录列表，按 `transactedAt` 降序 |

### BalanceHistoryRecord Object

| Field | Type | Description |
|-------|------|-------------|
| `id` | string | 记录唯一标识 |
| `currency` | string | ISO 4217 币种代码 |
| `changeAmount` | Amount | 变动金额（正数为入账，负数为出账） |
| `balanceAmount` | Amount | 变动后余额快照 |
| `description` | string | 变动描述 |
| `transactedAt` | datetime | 交易时间（ISO 8601） |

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
  "nextCursor": "eyJwYWdlIjoyMX0=",
  "prevCursor": null,
  "items": [
    {
      "id": "rec_20240315_001",
      "currency": "USD",
      "changeAmount": {
        "currency": "USD",
        "value": 500000
      },
      "balanceAmount": {
        "currency": "USD",
        "value": 1500000
      },
      "description": "Incoming transfer",
      "transactedAt": "2024-03-15T10:30:00+08:00"
    },
    {
      "id": "rec_20240310_002",
      "currency": "USD",
      "changeAmount": {
        "currency": "USD",
        "value": -200000
      },
      "balanceAmount": {
        "currency": "USD",
        "value": 1000000
      },
      "description": "Payout to supplier",
      "transactedAt": "2024-03-10T14:20:00+08:00"
    }
  ]
}
```

## 错误码

| resultCode | resultStatus | 说明 |
|------------|--------------|------|
| `SUCCESS` | S | 调用成功 |
| `PARAM_ILLEGAL` | F | 参数非法，不可重试 |
| `INVALID_CURSOR` | F | 游标无效或已过期，不可重试 |
| `ACCOUNT_NOT_EXIST` | F | 账户不存在，不可重试 |
| `CONTRACT_CHECK_FAIL` | F | 合约校验失败，不可重试 |
| `AUTHORIZATION_NOT_EXIST` | F | 授权不存在，不可重试 |
| `UNKNOWN_EXCEPTION` | U | 未知异常，可重试 |

## TypeScript 接入

按[TypeScript 接入指南](../../../common/README.md)构建客户端并调用 `client.post("enhanced/accounts/balance/list-balance-history", request)`。请求字段与业务结果以本页定义为准。
