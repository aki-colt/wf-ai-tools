# Query Rate History 接口接入指引

## 接口说明

查询指定货币对在时间范围内的历史汇率数据，按小时粒度返回。当查询范围包含当前时间时，还会返回最新汇率快照。

## 官方文档

- [query_rate_history 官方文档](https://docs.worldfirst.com/wfdocs/api-sdk/query_rate_history)

## 请求地址

`POST /api/open/v1/fx/rates/queryHistory`

## 请求头

| Header | Required | Description |
|--------|----------|-------------|
| `Content-Type` | Yes | `application/json; charset=UTF-8` |
| `Client-Id` | Yes | WF client identifier |
| `Request-Time` | Yes | ISO 8601，e.g. `2026-04-02T10:00:00+08:00` |
| `Signature` | Yes | `algorithm=RSA256, keyVersion=2, signature=<urlEncodedBase64>` |

## 请求参数

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `sellCurrency` | string | Yes | 卖出币种（ISO 4217 三字母代码） |
| `buyCurrency` | string | Yes | 买入币种（ISO 4217 三字母代码） |
| `startTime` | datetime | Yes | 查询时间范围起始（ISO 8601 格式） |
| `endTime` | datetime | Yes | 查询时间范围结束（ISO 8601 格式），按小时间隔返回汇率数据直到此时间 |

### 请求示例

```json
{
  "sellCurrency": "USD",
  "buyCurrency": "HKD",
  "startTime": "2026-04-01T00:00:00Z",
  "endTime": "2026-04-02T00:00:00Z"
}
```

## 响应参数

| Field | Type | Description |
|-------|------|-------------|
| `result` | Result | API 调用结果（`resultStatus` S/F/U、`resultCode`、`resultMessage`） |
| `sellCurrency` | string | 卖出币种（回显请求值） |
| `buyCurrency` | string | 买入币种（回显请求值） |
| `currentRate` | RateHistoryDetail | 最新汇率快照，当查询时间范围包含当前时间且汇率服务可提供实时报价时返回 |
| `historicalRates` | array[RateHistoryDetail] | 历史汇率快照列表（按小时间隔），最多 720 个元素 |

### RateHistoryDetail Object

| Field | Type | Description |
|-------|------|-------------|
| `clientRate` | decimal | 客户端汇率，8 位小数 |
| `marketRate` | decimal | 市场参考汇率，8 位小数，仅当汇率服务提供市场汇率时返回 |
| `time` | datetime | 汇率快照时间戳（ISO 8601 格式） |

### 响应示例

```json
{
  "result": {
    "resultCode": "SUCCESS",
    "resultMessage": "success",
    "resultStatus": "S"
  },
  "sellCurrency": "USD",
  "buyCurrency": "HKD",
  "currentRate": {
    "clientRate": 7.78500000,
    "marketRate": 7.78000000,
    "time": "2026-04-02T10:00:00Z"
  },
  "historicalRates": [
    {
      "clientRate": 7.78300000,
      "marketRate": 7.77800000,
      "time": "2026-04-01T00:00:00Z"
    },
    {
      "clientRate": 7.78450000,
      "marketRate": 7.77950000,
      "time": "2026-04-01T01:00:00Z"
    }
  ]
}
```

## 错误码

| resultCode | resultStatus | 说明 |
|------------|--------------|------|
| `SUCCESS` | S | 查询成功 |
| `UNKNOWN_EXCEPTION` | U | 未知异常，联系技术支持 |
| `PARAM_ILLEGAL` | F | 参数非法，检查必填字段和时间范围 |
| `USER_NOT_EXIST` | F | 用户不存在或未完成 KYC 验证 |
| `AUTHORIZATION_NOT_EXIST` | F | 授权关系不存在 |
| `CURRENCY_NOT_SUPPORTED` | F | 指定的币种不支持 |

## TypeScript 接入

按[TypeScript 接入指南](../../../common/README.md)构建客户端并调用 `client.post("enhanced/foreign-exchange/quote/query-rate-history", request)`。请求字段与业务结果以本页定义为准。
