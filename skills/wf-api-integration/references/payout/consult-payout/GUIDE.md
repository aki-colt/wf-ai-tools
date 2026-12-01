# consultPayout 接口接入指引

## 接口说明

在发起跨币种 createPayout 之前，调用此接口获取汇率报价（quoteId）。获取到 quoteId 后，将其传入 createPayout 请求的 `transferToDetail.transferQuote.quoteId` 字段。

## 官方文档

- [consultPayout 官方文档](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/consult_payout)

## 请求地址

`POST /amsin/api/v1/business/fund/consultPayout`

## 请求头

| Header | Required | Description |
|--------|----------|-------------|
| `Client-Id` | Yes | WF client identifier |
| `Signature` | Yes | `algorithm=RSA256, keyVersion=2, signature=<base64>` |
| `Content-Type` | Yes | `application/json; charset=UTF-8` |
| `Request-Time` | Yes | ISO 8601, e.g. `2019-04-04T12:08:56+08:00` |
| `Connected-AccountId` | Conditional | 平台客户操作商户账户时必填 |

## 请求参数

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `transferFromDetail` | Object | **Yes** | 付款方详情，必须指定 `transferFromAmount.currency` |
| `transferToDetail` | Object | **Yes** | 收款方详情（含 `transferToAmount`） |
| `businessSceneCode` | String | Conditional | 收款币种为 CNY 时必填：`THIRD_PARTY_PAYOUT` / `SAME_NAME_PAYOUT` |

### 接口约束

- `transferFromAmount.value` 和 `transferToAmount.value` 不能同时指定（二选一）

## 响应参数

| Field | Type | Condition | Description |
|-------|------|-----------|-------------|
| `result` | Object | Always | `resultStatus` (S/F/U), `resultCode`, `resultMessage` |
| `chargeMode` | String | S | 计费模式：`INNER_DEDUCT` / `OUTER_DEDUCT` |
| `transferFromDetail` | TransferFromDetail | S | 计算后的付款方金额 |
| `transferToDetail` | TransferToDetail | S | 计算后的收款方金额（含 `transferQuote`，其中包含 `quoteId`） |
| `availableQuota` | Amount | S (CNY) | 剩余可结汇额度（收款币种为 CNY 时返回） |

## 跨币种代发流程

1. **调用 consultPayout** 获取 quoteId
2. **从响应中提取 quoteId**：`response.transferToDetail.transferQuote.quoteId`
3. **调用 createPayout** 时传入 `transferToDetail.transferQuote.quoteId = quoteId`
4. **若返回 PROCESSING**，调用 inquiryPayout 轮询最终状态

## 错误码

### 不可重试 (resultStatus=F)

`PARAM_ILLEGAL`, `PROCESS_FAIL`, `INVALID_API`, `INVALID_CLIENT`, `INVALID_SIGNATURE`, `METHOD_NOT_SUPPORTED`, `UN_SUPPORT_BUSINESS`, `USER_NO_PERMISSION`, `CURRENCY_NOT_SUPPORT`, `USER_NOT_EXIST`, `USER_ACCOUNT_ABNORMAL`, `USER_STATUS_ABNORMAL`, `CONTRACT_NOT_EXIST`, `CONTRACT_CHECK_FAIL`, `CARD_INFO_NOT_MATCH`

### 可重试 (resultStatus=U) — 最多 7 次，指数退避

`UNKNOWN_EXCEPTION`, `REQUEST_TRAFFIC_EXCEED_LIMIT`, `FEE_EXCEPTION`

## TypeScript 接入

按[TypeScript 接入指南](../../common/README.md)构建客户端并调用 `client.post("classic/payout/consult-payout", request)`。请求字段与业务结果以本页定义为准。
