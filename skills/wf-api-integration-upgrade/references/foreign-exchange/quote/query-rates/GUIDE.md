# Query Rates 接口接入指引

## 接口说明

批量查询一个或多个货币对的实时汇率。支持最多 50 个查询条件，可指定卖出金额或买入金额来获取对应的汇率。可选提供结算日期以查询特定值日的汇率。

## 官方文档

- [query_rates 官方文档](https://docs.worldfirst.com/wfdocs/api-sdk/query_rates)

## 请求地址

`POST /api/open/v1/fx/rates/query`

## 请求头

| Header | Required | Description |
|--------|----------|-------------|
| `Content-Type` | Yes | `application/json; charset=UTF-8` |
| `Client-Id` | Yes | WF client identifier |
| `Request-Time` | Yes | ISO 8601，e.g. `2026-04-02T12:08:56+08:00` |
| `Signature` | Yes | `algorithm=RSA256, keyVersion=2, signature=<urlEncodedBase64>` |

## 请求参数

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `rateConditions` | array[RateCondition] | Yes | 汇率查询条件列表，支持最多 50 个元素 |
| `settlementDate` | string | No | 结算日期（YYYY-MM-DD 格式，UTC），固定 10 字符，用于查询特定结算日的汇率 |

### RateCondition Object

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `sellAmount` | Amount | No | 卖出金额，与 buyAmount 至少提供一个，且只能有一侧包含 value |
| `buyAmount` | Amount | No | 买入金额，与 sellAmount 至少提供一个，且只能有一侧包含 value |

### Amount Object

| Field | Type | Description |
|-------|------|-------------|
| `currency` | string | 币种代码（ISO-4217 三字母代码） |
| `value` | integer | 金额值，最小货币单位（如 USD 100.00 → value = 10000） |

### 请求示例

```json
{
  "rateConditions": [
    {
      "sellAmount": { "currency": "USD", "value": 10000 },
      "buyAmount": { "currency": "HKD" }
    }
  ]
}
```

## 响应参数

| Field | Type | Description |
|-------|------|-------------|
| `result` | Result | API 调用结果（`resultStatus` S/F/U、`resultCode`、`resultMessage`） |
| `settlementDate` | string | 结算日期（YYYY-MM-DD 格式，UTC），当请求中提供 settlementDate 时返回 |
| `rateDetails` | array[RateDetail] | 汇率查询结果列表，最多 100 个元素 |

### RateDetail Object

| Field | Type | Description |
|-------|------|-------------|
| `sellAmount` | Amount | 卖出金额 |
| `buyAmount` | Amount | 买入金额 |
| `clientRate` | decimal | 客户端汇率，8 位小数 |
| `createdAt` | datetime | 汇率创建时间（ISO 8601 格式） |

### 响应示例

```json
{
  "result": {
    "resultCode": "SUCCESS",
    "resultMessage": "success",
    "resultStatus": "S"
  },
  "rateDetails": [
    {
      "sellAmount": { "currency": "USD", "value": 10000 },
      "buyAmount": { "currency": "HKD", "value": 77850 },
      "clientRate": 7.78500000,
      "createdAt": "2026-04-02T12:08:56Z"
    }
  ]
}
```

## 错误码

| resultCode | resultStatus | 说明 |
|------------|--------------|------|
| `SUCCESS` | S | 查询成功 |
| `UNKNOWN_EXCEPTION` | U | 未知异常，联系技术支持 |
| `PARAM_ILLEGAL` | F | 参数非法，检查必填字段和格式 |
| `USER_NOT_EXIST` | F | 用户不存在或未完成 KYC 验证 |
| `AUTHORIZATION_NOT_EXIST` | F | 授权关系不存在 |
| `CURRENCY_NOT_SUPPORTED` | F | 指定的币种不支持 |
| `FX_SETTLEMENT_DATE_NOT_SUPPORTED` | F | 该货币对不支持此结算日期 |
| `FX_CURRENCY_PAIR_RISK_BREAK` | F | 货币对触发风控 |

## TypeScript 接入

按[TypeScript 接入指南](../../../common/README.md)构建客户端并调用 `client.post("enhanced/foreign-exchange/quote/query-rates", request)`。请求字段与业务结果以本页定义为准。
