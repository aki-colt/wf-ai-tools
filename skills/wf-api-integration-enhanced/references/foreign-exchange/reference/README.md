# 外汇参考数据（Reference）模块

## 官方文档

- [WorldFirst 开发者文档 - Reference Overview](https://docs.worldfirst.com/wfdocs/api-sdk/reference_overview)
- [query_trading_calendar](https://docs.worldfirst.com/wfdocs/api-sdk/query_trading_calendar) | [query_supported_currencies](https://docs.worldfirst.com/wfdocs/api-sdk/query_supported_currencies)

## 接口列表

| 接口 | 目录 | 说明 | Endpoint |
|------|------|------|----------|
| 查询交易日历 | `query-calendar/GUIDE.md` | 查询指定货币对和交易类型在日期范围内的可用交易日或结算日 | `POST /api/open/v1/fx/references/queryCalendar` |
| 查询支持币种 | `query-supported-currencies/GUIDE.md` | 查询 FX 交易支持的货币对列表，可按交易类型过滤 | `POST /api/open/v1/fx/references/queryCurrencies` |

## 接入方式

按[通用接入指南](../../common/README.md)配置 HTTPS 和认证，从目标接口的 `GUIDE.md` 及同目录的 `payloads.schema.json` 获取请求和响应规则。

## 注意事项

### query_trading_calendar
- `dealType`、`startDate`、`endDate`、`buyCurrency`、`sellCurrency` 均为必填
- `calendarType` 为可选字段，默认为 `DEAL_CALENDAR`（交易日历）
- `startDate` 和 `endDate` 格式为 `YYYY-MM-DD`（UTC），`startDate` 必须早于 `endDate`
- `buyCurrency` 和 `sellCurrency` 遵循 ISO 4217 标准三字母货币代码
- `dealType` 有效值：`SPOT`（即期）、`UNFUNDED_SPOT`（无资金即期）、`FORWARD`（远期）
- `calendarType` 有效值：`DEAL_CALENDAR`（交易日历，默认）、`SETTLEMENT_CALENDAR`（结算日历）
- 响应 `availableDates` 为 `YYYY-MM-DD` 格式的日期字符串列表

### query_supported_currencies
- `dealType` 必填，有效值：`SPOT`、`UNFUNDED_SPOT`、`FORWARD`
- 响应 `currencyPairs` 为 `CurrencyPair` 列表，每项由 `sellCurrency` + `buyCurrency` 组成，均为 ISO 4217 三字母代码
- 建议在创建报价（`create_quote`）前调用本接口校验目标货币对是否支持，避免报价创建失败
- 本接口为参考数据查询，无分页，一次性返回全部匹配货币对

## 枚举类型说明

### DealType（交易类型）
- `SPOT`: 即期交易日历
- `UNFUNDED_SPOT`: 无资金即期交易日历
- `FORWARD`: 远期交易日历

### CalendarType（日历类型）
- `DEAL_CALENDAR`: 交易日历，显示可创建交易的日期（默认）
- `SETTLEMENT_CALENDAR`: 结算日历，显示可完成结算的日期
