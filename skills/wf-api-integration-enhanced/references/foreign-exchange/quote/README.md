# 外汇报价（Quote）模块

## 官方文档

- [WorldFirst 开发者文档 - Quote Overview](https://docs.worldfirst.com/wfdocs/api-sdk/quote_overview)
- [query_rates](https://docs.worldfirst.com/wfdocs/api-sdk/query_rates) | [query_rate_history](https://docs.worldfirst.com/wfdocs/api-sdk/query_rate_history) | [create_a_quote](https://docs.worldfirst.com/wfdocs/api-sdk/create_a_quote)

## 接口列表

| 接口 | 目录 | 说明 | Endpoint |
|------|------|------|----------|
| 查询实时汇率 | `query-rates/GUIDE.md` | 批量查询一个或多个货币对的实时汇率 | `POST /api/open/v1/fx/rates/query` |
| 查询历史汇率 | `query-rate-history/GUIDE.md` | 查询指定货币对在时间范围内的历史汇率（按小时粒度） | `POST /api/open/v1/fx/rates/queryHistory` |
| 创建绑定报价 | `create-quote/GUIDE.md` | 生成具有约束力的 FX 报价，锁定汇率用于后续交易 | `POST /api/open/v1/fx/quotes/create` |

## 接入方式

按[通用接入指南](../../common/README.md)配置 HTTPS 和认证，从目标接口的 `GUIDE.md` 及同目录的 `payloads.schema.json` 获取请求和响应规则。

## 注意事项

### query_rates
- `rateConditions` 必填，支持最多 50 个查询条件
- 每个条件中 `sellAmount` 和 `buyAmount` 至少提供一个，且只能有一侧包含 `value`
- 可选 `settlementDate` 参数用于查询特定结算日的汇率
- 响应中的 `rateDetails` 列表顺序与请求中的 `rateConditions` 顺序一致

### query_rate_history
- `sellCurrency`、`buyCurrency`、`startTime`、`endTime` 均为必填
- 时间范围使用 ISO 8601 格式（UTC）
- 返回按小时粒度的历史汇率数据，最多 720 条记录
- 当查询范围包含当前时间时，`currentRate` 字段返回最新汇率

### create_a_quote
- `dealType` 必填，支持 `SPOT`、`UNFUNDED_SPOT`、`FORWARD` 三种类型
- `sellAmount` 和 `buyAmount` 至少提供一个，且只能有一侧包含 `value`
- `FORWARD` 类型必须提供 `creditSupport`（保证金信息）和 `settlementPeriod`（结算周期）
- `UNFUNDED_SPOT` 和 `FORWARD` 类型必须提供 `settlementPeriod`
- `SPOT` 类型禁止提供 `settlementPeriod`
- 报价具有有效期（`expiresAt`），必须在过期前使用 `quoteId` 创建交易

## 枚举类型说明

### DealType（交易类型）
- `SPOT`: 标准即期交易，自动结算
- `UNFUNDED_SPOT`: 无资金即期交易，需要显式结算
- `FORWARD`: 远期交易，需要保证金和结算周期

### SettlementMode（结算模式）
- `FIXED`: 固定结算日期
- `FLEXIBLE`: 灵活结算日期
- `WINDOWED`: 窗口结算周期（需要 `startDate`）
