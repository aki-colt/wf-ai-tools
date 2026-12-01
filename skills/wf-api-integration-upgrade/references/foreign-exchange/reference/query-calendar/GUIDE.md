# Query Trading Calendar 接口接入指引

## 接口说明

查询指定货币对和交易类型在给定日期范围内的交易日历。返回可创建交易或可完成结算的可用日期列表，具体取决于请求的日历类型。

## 官方文档

- [query_trading_calendar 官方文档](https://docs.worldfirst.com/wfdocs/api-sdk/query_trading_calendar)

## 请求地址

`POST /api/open/v1/fx/references/queryCalendar`

## 请求头

| Header | Required | Description |
|--------|----------|-------------|
| `Content-Type` | Yes | `application/json; charset=UTF-8` |
| `Client-Id` | Yes | WF client identifier |
| `Request-Time` | Yes | ISO 8601，e.g. `2026-04-02T04:09:30+08:00` |
| `Signature` | Yes | `algorithm=RSA256, keyVersion=2, signature=<urlEncodedBase64>` |

## 请求参数

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `dealType` | string | Yes | 交易类型：`SPOT`、`UNFUNDED_SPOT`、`FORWARD` |
| `startDate` | string | Yes | 查询起始日期，格式 `YYYY-MM-DD`（UTC） |
| `endDate` | string | Yes | 查询结束日期，格式 `YYYY-MM-DD`（UTC） |
| `buyCurrency` | string | Yes | 买入货币，ISO 4217 三字母代码（如 `USD`） |
| `sellCurrency` | string | Yes | 卖出货币，ISO 4217 三字母代码（如 `HKD`） |
| `calendarType` | string | No | 日历类型：`DEAL_CALENDAR`（默认）或 `SETTLEMENT_CALENDAR` |

### 请求示例

```json
{
  "dealType": "FORWARD",
  "startDate": "2026-04-02",
  "endDate": "2026-04-30",
  "buyCurrency": "USD",
  "sellCurrency": "HKD"
}
```

## 响应参数

| Field | Type          | Description |
|-------|---------------|-------------|
| `result` | Result        | API 调用结果（`resultStatus` S/F/U、`resultCode`、`resultMessage`） |
| `availableDates` | array[string] | 可用日期列表，`YYYY-MM-DD` 格式字符串 |

### 响应示例

```json
{
  "result": {
    "resultCode": "SUCCESS",
    "resultMessage": "success",
    "resultStatus": "S"
  },
  "availableDates": [
    "2026-04-03", "2026-04-06", "2026-04-07", "2026-04-08", "2026-04-09",
    "2026-04-10", "2026-04-13", "2026-04-14", "2026-04-15", "2026-04-16"
  ]
}
```

## 错误码

| resultCode | resultStatus | 说明 | Troubleshooting |
|------------|--------------|------|-----------------|
| `SUCCESS` | S | 查询成功 | — |
| `PARAM_ILLEGAL` | F | 参数非法 | 验证所有必填参数已提供且格式正确，`startDate`/`endDate` 为 YYYY-MM-DD，货币代码为有效 ISO 4217 |
| `USER_NOT_EXIST` | F | 用户不存在 | 验证商户账户有效且已完成 KYC |
| `AUTHORIZATION_NOT_EXIST` | F | 授权不存在 | 检查 `Client-Id` 头及授权关系 |
| `FX_DEAL_DATE_RANGE_NOT_SUPPORTED` | F | 日期范围不支持 | 调整日期范围至该交易类型允许的交易窗口内 |
| `UNKNOWN_EXCEPTION` | U | 未知异常 | 联系 WorldFirst 技术支持 |

## TypeScript 接入

按[TypeScript 接入指南](../../../common/README.md)构建客户端并调用 `client.post("enhanced/foreign-exchange/reference/query-calendar", request)`。请求字段与业务结果以本页定义为准。
