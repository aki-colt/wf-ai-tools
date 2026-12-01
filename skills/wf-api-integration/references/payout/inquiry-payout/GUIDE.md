# inquiryPayout 接口接入指引

## 接口说明

查询代发单的处理状态。当 createPayout 返回 `PROCESSING` 时，必须调用此接口轮询最终结果。

## 官方文档

- [inquiryPayout 官方文档](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/inquiry_payout)

## 请求地址

`POST /amsin/api/v1/business/fund/inquiryPayout`

## 请求参数

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `transferId` | String | Conditional | WF 生成的代发单 ID。与 `transferRequestId` 二选一 |
| `transferRequestId` | String | Conditional | 集成商定义的请求 ID。与 `transferId` 二选一 |

## 响应参数

| Field | Type | Condition | Description |
|-------|------|-----------|-------------|
| `result` | Object | Always | **API 调用级别**结果 |
| `transferResult` | Object | result.S | **代发单级别**结果 |
| `transferRequestId` | String | result.S | 请求 ID |
| `transferId` | String | result.S | 转账 ID |
| `transferFinishTime` | String | result.S | 完成时间 |
| `chargeMode` | String | result.S | 计费模式 |

### 两层结果区分

- `result.resultStatus=S` → 本次查询 API 调用成功，继续查看 `transferResult`
- `transferResult.resultCode=SUCCESS` → 代发单最终成功
- `transferResult.resultCode=PROCESSING` → 代发仍在处理中，继续轮询
- `transferResult.resultStatus=F` → 代发失败

### TransferResult Object

| Field | Type | Description |
|-------|------|-------------|
| `resultStatus` | String | `S` — 成功或处理中；`F` — 失败；`U` — 可重试 |
| `resultCode` | String | `SUCCESS` / `PROCESSING` / 失败码 |
| `resultMessage` | String | 结果描述 |

## 轮询策略

最多 7 次，指数退避：5/10/20/40/80/160/320 分钟。

## TypeScript 接入

按[TypeScript 接入指南](../../common/README.md)构建客户端并调用 `client.post("classic/payout/inquiry-payout", request)`。请求字段与业务结果以本页定义为准。
