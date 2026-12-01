# 外汇结算（Settlement）模块

## 官方文档

- [WorldFirst 开发者文档 - Settlement Overview](https://docs.worldfirst.com/wfdocs/api-sdk/settlement_overview)
- [create_a_settlement](https://docs.worldfirst.com/wfdocs/api-sdk/create_a_settlement) | [query_a_settlement](https://docs.worldfirst.com/wfdocs/api-sdk/query_a_settlement) | [list_settlements](https://docs.worldfirst.com/wfdocs/api-sdk/list_settlements)

## 接口列表

| 接口 | 目录 | 说明 | Endpoint |
|------|------|------|----------|
| 创建结算 | `create-settlement/GUIDE.md` | 发起 FX 结算，SPOT 使用 quoteId，FORWARD/UNFUNDED_SPOT 使用 dealId | `POST /api/open/v1/fx/settlements/create` |
| 查询结算 | `query-settlement/GUIDE.md` | 通过结算 ID 检索完整结算详情，跟踪结算状态 | `POST /api/open/v1/fx/settlements/query` |
| 查询结算列表 | `list-settlements/GUIDE.md` | 分页查询结算记录，支持按交易 ID、币种、状态、创建时间范围过滤 | `POST /api/open/v1/fx/settlements/list` |

## 接入方式

按[通用接入指南](../../common/README.md)配置 HTTPS 和认证，从目标接口的 `GUIDE.md` 及同目录的 `payloads.schema.json` 获取请求和响应规则。

## 注意事项

### create_a_settlement
- `requestId` 必填，幂等 ID 用于防止重复提交，每次创建结算请求必须唯一
- SPOT 结算：提供 `quoteId`，**不得**提供 `dealId`、`sellAmount`、`buyAmount`
- FORWARD / UNFUNDED_SPOT 结算：提供 `dealId`，并指定 `sellAmount` 或 `buyAmount`（二选一），**不得**提供 `quoteId`
- FORWARD 和 UNFUNDED_SPOT 可通过 `settlementDate` 指定期望结算日期（YYYY-MM-DD，UTC）
- 涉及银行账户出金时需提供 `beneficiary`，其中 `beneficiaryId` 和 `accountType`（BANK_ACCOUNT）必填
- `reference` 和 `memo` 为可选字段，分别用于业务对账和交易备注

### query_a_settlement
- `id` 必填，必须是当前账户创建的有效结算
- 响应字段根据结算状态有条件返回：
  - `dealId`：仅 FORWARD 和 UNFUNDED_SPOT 结算返回
  - `beneficiary`：仅涉及银行账户出金时返回
  - `feeAmount`：响应顶层的 `Amount` 对象，表示结算手续费；与字符串字段 `memo` 同级
  - `settledAt`：仅结算成功后返回
  - `failedAt`/`failureCode`/`failureMessage`：仅状态为 FAILED 时返回

### list_settlements
- 所有请求参数均可选：`limit` 不传时默认 20，取值范围 1-100
- 采用游标分页：首次不传 `cursor`，后续传入上次响应的 `nextCursor`；`nextCursor` 为 `null` 表示已到最后一页
- `fromCreatedAt`/`toCreatedAt` 最大查询跨度 30 天，超出需拆分时间窗口分批拉取
- 可按 `dealId` 反查某笔远期/无资金即期交易关联的全部结算，用于交割核对
- 响应字段有条件返回：`dealId`/`settlementDate` 仅 FORWARD/UNFUNDED_SPOT；`beneficiary` 仅银行账户出金；`feeAmount` 仅 FORWARD/UNFUNDED_SPOT 且银行账户出金；`settledAt` 仅 SUCCESS；`failedAt`/`failureCode`/`failureMessage` 仅 FAILED
- 仅需查单笔完整详情时，优先用 `query_settlement`；批量对账与状态跟踪用本接口

## 枚举类型说明

### SettlementStatus（结算状态）
- `PROCESSING`: 结算正在处理中
- `SUCCESS`: 结算已成功完成
- `FAILED`: 结算已失败

### SettlementAccountType（收款人账户类型）
- `BANK_ACCOUNT`: 银行账户，目前仅支持该类型

### 关联的 DealType（交易类型）
- `SPOT`: 即期交易，自动结算（通过 quoteId 创建）
- `UNFUNDED_SPOT`: 无资金即期交易，需显式结算（通过 dealId 创建）
- `FORWARD`: 远期交易，需显式结算（通过 dealId 创建）
