# Query Supported Currencies 接口接入指引

## 接口说明

查询 FX 交易支持的货币对列表，可按交易类型过滤，用于在创建报价前确认目标货币对是否可用。

## 官方文档

- [query_supported_currencies 官方文档](https://docs.worldfirst.com/wfdocs/api-sdk/query_supported_currencies)

## 请求地址

`POST /api/open/v1/fx/references/queryCurrencies`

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
| `dealType` | string | Yes | 按交易类型过滤，仅返回该交易类型支持的货币对。有效值：`SPOT`（即期）、`UNFUNDED_SPOT`（无资金即期）、`FORWARD`（远期） |

### 请求示例

```json
{
  "dealType": "FORWARD"
}
```

## 响应参数

| Field | Type | Description |
|-------|------|-------------|
| `result` | Result | API 调用结果（`resultStatus` S/F/U、`resultCode`、`resultMessage`） |
| `currencyPairs` | array[CurrencyPair] | 支持的货币对列表 |

### CurrencyPair Object

| Field | Type | Description |
|-------|------|-------------|
| `sellCurrency` | string | 卖出币种，ISO 4217 三字母代码 |
| `buyCurrency` | string | 买入币种，ISO 4217 三字母代码 |

### 响应示例

```json
{
  "result": {
    "resultCode": "SUCCESS",
    "resultMessage": "success",
    "resultStatus": "S"
  },
  "currencyPairs": [
    { "sellCurrency": "USD", "buyCurrency": "HKD" },
    { "sellCurrency": "USD", "buyCurrency": "JPY" },
    { "sellCurrency": "GBP", "buyCurrency": "EUR" }
  ]
}
```

## 错误码

| resultCode | resultStatus | 说明 | Troubleshooting |
|------------|--------------|------|-----------------|
| `SUCCESS` | S | 查询成功 | — |
| `PARAM_ILLEGAL` | F | 参数非法 | 检查 `dealType` 是否为 SPOT/UNFUNDED_SPOT/FORWARD 之一 |
| `USER_NOT_EXIST` | F | 用户不存在 | 验证 API 凭据和商户账户 |
| `AUTHORIZATION_NOT_EXIST` | F | 授权不存在 | 确保 API Key 具有 FX 参考数据查询权限 |
| `UNKNOWN_EXCEPTION` | U | 未知异常，可重试 | 稍后重试，若问题持续联系技术支持 |

## TypeScript 接入

按[TypeScript 接入指南](../../../common/README.md)构建客户端并调用 `client.post("enhanced/foreign-exchange/reference/query-supported-currencies", request)`。请求字段与业务结果以本页定义为准。
