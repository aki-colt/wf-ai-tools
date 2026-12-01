# Query Available Settlement Quota 接口接入指引

## 接口说明

查询指定币种和累积方式下的剩余 CNY 结算额度。响应按累积标识和币种拆分可用额度明细，帮助在发起付款前判断是否有足够的结算额度。

## 官方文档

- [query_available_settlement_quota 官方文档](https://docs.worldfirst.com/wfdocs/api-sdk/query_available_settlement_quota)

## 请求地址

`POST /api/open/v1/tradeOrders/queryQuota`

## 请求头

| Header | Required | Description |
|--------|----------|-------------|
| `Content-Type` | Yes | `application/json; charset=UTF-8` |
| `Client-Id` | Yes | WF client identifier |
| `Request-Time` | Yes | ISO 8601，e.g. `2026-05-08T14:30:00+08:00` |
| `Signature` | Yes | `algorithm=RSA256, keyVersion=2, signature=<urlEncodedBase64>` |

## 请求参数

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `currency` | string | Yes | 查询币种，ISO 4217 三字母代码（如 `USD`、`EUR`） |
| `quotaAccumulationId` | string | Yes | 与 quotaAccumulationMethod 配对的累积标识 |
| `quotaAccumulationMethod` | string | Conditional | 额度累积方式（QuotaAccumulationMethod 枚举），传入 `USER_ID` 时可不传 |
| `tradeCategory` | string | Conditional | 贸易类别过滤：`GOODS` 或 `SERVICE`，仅在查询受益人级别额度时必填 |

### 请求示例

```json
{
  "currency": "USD",
  "quotaAccumulationMethod": "BENEFICIARY_ID",
  "quotaAccumulationId": "RA_****",
  "tradeCategory": "GOODS"
}
```

## 响应参数

| Field | Type | Description |
|-------|------|-------------|
| `result` | Result | API 调用结果（`resultStatus` S/F/U、`resultCode`、`resultMessage`） |
| `availableQuotas` | array | 可用额度明细，按累积标识拆分，最多 100 条 |
| `createdAt` | datetime | 额度快照时间戳（ISO 8601 扩展格式） |

### AvailableQuotaEntry Object

| Field | Type | Description |
|-------|------|-------------|
| `quotaAccumulationId` | string | 该额度条目的累积标识 |
| `availableQuota` | Amount | 以请求币种汇总的总可用额度 |
| `availableQuotaByCurrency` | array | 按币种拆分的可用额度明细 |

### QuotaByCurrency Object

| Field | Type | Description |
|-------|------|-------------|
| `value` | integer | 额度金额，最小货币单位（如 USD 的分） |
| `currency` | string | 币种代码，ISO 4217 三字母代码 |

### Amount Object

| Field | Type | Description |
|-------|------|-------------|
| `currency` | string | 币种代码（ISO-4217） |
| `value` | integer | 金额值，最小货币单位（如 USD 100.00 → value = 10000） |

### 响应示例

```json
{
  "result": {
    "resultCode": "SUCCESS",
    "resultMessage": "success",
    "resultStatus": "S"
  },
  "createdAt": "2026-05-08T14:30:00+08:00",
  "availableQuotas": [
    {
      "quotaAccumulationId": "RA_****",
      "availableQuota": { "value": 100000, "currency": "USD" },
      "availableQuotaByCurrency": [
        { "value": 100000, "currency": "USD" }
      ]
    }
  ]
}
```

## 错误码

| resultCode | resultStatus | 说明 |
|------------|--------------|------|
| `SUCCESS` | S | 查询成功 |
| `PARAM_ILLEGAL` | F | 参数非法（如 currency 格式错误、quotaAccumulationId 为空），不可重试 |
| `ACCOUNT_NOT_EXIST` | F | 账户不存在，不可重试 |
| `CONTRACT_CHECK_FAIL` | F | 合约校验失败，不可重试 |
| `PROCESS_FAIL` | F | 业务处理失败，不可重试 |
| `INVOKE_ICIF_FAIL` | F | 内部服务调用失败，可重试 |
| `UNKNOWN_EXCEPTION` | U | 未知异常，可重试 |

## TypeScript 接入

按[TypeScript 接入指南](../../../common/README.md)构建客户端并调用 `client.post("enhanced/supporting-service/tradeOrders/query-quota", request)`。请求字段与业务结果以本页定义为准。
