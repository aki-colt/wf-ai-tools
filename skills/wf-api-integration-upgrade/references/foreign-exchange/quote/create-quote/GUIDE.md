# Create a Quote 接口接入指引

## 接口说明

生成具有约束力的 FX 报价，锁定汇率用于后续交易创建。返回的报价包含报价 ID、汇率和过期时间。支持即期（SPOT）、无资金即期（UNFUNDED_SPOT）和远期（FORWARD）三种交易类型。

## 官方文档

- [create_a_quote 官方文档](https://docs.worldfirst.com/wfdocs/api-sdk/create_a_quote)

## 请求地址

`POST /api/open/v1/fx/quotes/create`

## 请求头

| Header | Required | Description |
|--------|----------|-------------|
| `Content-Type` | Yes | `application/json; charset=UTF-8` |
| `Client-Id` | Yes | WF client identifier |
| `Request-Time` | Yes | ISO 8601，e.g. `2026-04-02T04:08:56+08:00` |
| `Signature` | Yes | `algorithm=RSA256, keyVersion=2, signature=<urlEncodedBase64>` |

## 请求参数

| Field | Type | Required | Description |
|-------|------|--------|-------------|
| `sellAmount` | Amount | Yes | 卖出金额，与 buyAmount 至少提供一个，且只能有一侧包含 value |
| `buyAmount` | Amount | Yes | 买入金额，与 sellAmount 至少提供一个，且只能有一侧包含 value |
| `dealType` | string | Yes | 交易类型：SPOT、UNFUNDED_SPOT、FORWARD |
| `creditSupport` | CreditSupport | No | 信用支持信息，当 dealType 为 FORWARD 时必填 |
| `settlementPeriod` | SettlementPeriod | No | 结算周期，SPOT 禁止使用；UNFUNDED_SPOT 和 FORWARD 必填 |

### Amount Object

| Field | Type | Description |
|-------|------|-------------|
| `currency` | string | 币种代码（ISO-4217 三字母代码） |
| `value` | integer | 金额值，最小货币单位（如 USD 100.00 → value = 10000） |

### CreditSupport Object

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `marginCurrency` | string | Yes | 保证金币种（ISO 4217 标准，固定 3 字符） |
| `marginAmount` | Amount | Yes | 保证金金额 |
| `creditLineAmount` | Amount | Yes | 信用额度 |
| `creditLineBaseAmount` | Amount | Yes | 信用额度基准金额 |

### SettlementPeriod Object

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `startDate` | string | No | 结算开始日期（YYYY-MM-DD 格式，UTC），UNFUNDED_SPOT 禁止使用；FORWARD 且 mode 为 WINDOWED 时必填 |
| `endDate` | string | Yes | 结算结束日期（YYYY-MM-DD 格式，UTC），UNFUNDED_SPOT 和 FORWARD 必填 |
| `mode` | string | No | 结算日期类型：FIXED（固定）、FLEXIBLE（灵活）、WINDOWED（窗口） |

### 请求示例

#### SPOT 交易

```json
{
  "sellAmount": { "currency": "USD", "value": 10000 },
  "buyAmount": { "currency": "HKD" },
  "dealType": "SPOT"
}
```

#### UNFUNDED_SPOT 交易

```json
{
  "sellAmount": { "currency": "USD", "value": 10000 },
  "buyAmount": { "currency": "HKD" },
  "dealType": "UNFUNDED_SPOT",
  "settlementPeriod": {
    "endDate": "2026-04-05",
    "mode": "FIXED"
  }
}
```

#### FORWARD 交易

```json
{
  "sellAmount": { "currency": "USD", "value": 10000 },
  "buyAmount": { "currency": "HKD" },
  "dealType": "FORWARD",
  "creditSupport": {
    "marginCurrency": "USD",
    "marginAmount": { "currency": "USD", "value": 1000 },
    "creditLineAmount": { "currency": "USD", "value": 50000 },
    "creditLineBaseAmount": { "currency": "USD", "value": 100000 }
  },
  "settlementPeriod": {
    "startDate": "2026-05-01",
    "endDate": "2026-05-31",
    "mode": "WINDOWED"
  }
}
```

## 响应参数

| Field | Type | Description |
|-------|------|-------------|
| `result` | Result | API 调用结果（`resultStatus` S/F/U、`resultCode`、`resultMessage`） |
| `quote` | QuoteDetail | 报价详情 |
| `sellAmount` | Amount | 卖出金额 |
| `buyAmount` | Amount | 买入金额 |
| `dealType` | string | 交易类型 |
| `creditSupport` | CreditSupport | 信用支持信息，当 dealType 为 FORWARD 时返回 |
| `settlementPeriod` | SettlementPeriod | 结算周期信息 |

### QuoteDetail Object

| Field | Type | Description |
|-------|------|-------------|
| `quoteId` | string | 报价唯一标识符，使用此 ID 进行后续交易创建 |
| `currencyPair` | string | 货币对，格式为 BASE/QUOTE（如 USD/HKD），固定 7 字符 |
| `clientRate` | decimal | 报价汇率，8 位小数 |
| `effectiveAt` | datetime | 报价生效时间（ISO 8601 格式） |
| `expiresAt` | datetime | 报价过期时间（ISO 8601 格式），必须在此时间前接受报价 |

### 响应示例

```json
{
  "result": {
    "resultCode": "SUCCESS",
    "resultMessage": "success",
    "resultStatus": "S"
  },
  "quote": {
    "quoteId": "QT20260402120****",
    "currencyPair": "USD/HKD",
    "clientRate": 7.78500000,
    "effectiveAt": "2026-04-02T04:08:56Z",
    "expiresAt": "2026-04-02T04:09:56Z"
  },
  "sellAmount": { "currency": "USD", "value": 10000 },
  "buyAmount": { "currency": "HKD", "value": 77850 },
  "dealType": "SPOT"
}
```

## 错误码

| resultCode | resultStatus | 说明 |
|------------|--------------|------|
| `SUCCESS` | S | 创建成功 |
| `UNKNOWN_EXCEPTION` | U | 未知异常，联系技术支持 |
| `PARAM_ILLEGAL` | F | 参数非法，检查必填字段和交易类型约束 |
| `USER_NOT_EXIST` | F | 用户不存在或未完成 KYC 验证 |
| `AUTHORIZATION_NOT_EXIST` | F | 授权关系不存在 |
| `CURRENCY_NOT_SUPPORTED` | F | 指定的币种不支持 |
| `FX_FORWARD_LEI_CHECK_FAILED` | F | 远期交易的 LEI 检查失败 |
| `FX_DEAL_QUOTA_NOT_ENOUGH` | F | 交易额度不足 |
| `FX_CURRENCY_PAIR_RISK_BREAK` | F | 货币对触发风控 |

## TypeScript 接入

按[TypeScript 接入指南](../../../common/README.md)构建客户端并调用 `client.post("enhanced/foreign-exchange/quote/create-quote", request)`。请求字段与业务结果以本页定义为准。
