# 代发（Payouts）模块

## 官方文档

- [WorldFirst 开发者文档 - Payouts](https://docs.worldfirst.com/wfdocs/api-sdk/payouts_overview)

## 接口列表

| 接口 | 目录 | 说明 | Endpoint |
|------|------|------|----------|
| 咨询代发 | `consult-a-payout/GUIDE.md` | 预校验代发并获取手续费和汇率估算，不实际移动资金 | `POST /api/open/v1/payouts/consult` |
| 创建代发 | `create-a-payout/GUIDE.md` | 发起代发到收款方银行账户或电子钱包 | `POST /api/open/v1/payouts/create` |
| 查询代发 | `query-a-payout/GUIDE.md` | 根据代发单 ID 查询当前状态和详情 | `POST /api/open/v1/payouts/query` |

## 接入方式

按[通用接入指南](../../common/README.md)配置 HTTPS 和认证，从目标接口的 `GUIDE.md` 及同目录的 `payloads.schema.json` 获取请求和响应规则。

## 对接流程

### 同币种代发

1. 调用 `createPayout` 发起代发（无需 consult）
2. 响应 `status=PROCESSING` 时，调用 `queryPayout` 轮询最终状态
3. 最终状态为 `SUCCESS`（成功）或 `FAIL`（失败）

### 跨币种代发

1. 调用 `consultPayout` 获取汇率报价（`quoteId`）
2. 将 `quoteId` 传入 `createPayout` 的 `transferQuote.quoteId` 锁定汇率
3. 响应 `status=PROCESSING` 时，调用 `queryPayout` 轮询最终状态

### 轮询策略

- 最多 7 次，指数退避：5/10/20/40/80/160/320 分钟
- 最终状态：`SUCCESS`（成功）、`FAIL`（失败）、`RETURN`（退回）

## 注意事项

- `requestId` 为幂等键，每次创建代发必须唯一（建议使用 UUID）
- `sourceAmount.value` 与 `payoutAmount.value` 不能同时指定，二选一
- `sourceAmount.currency` 和 `payoutAmount.currency` 都必须指定
- 跨币种代发必须先调用 `consultPayout` 获取 `quoteId`，`quoteId` 有过期时间
- `purposeCode` 为必填字段
- 收款方信息提供方式三选一：`beneficiaryId`（已注册收款人）、`bankDetails`（直接传卡详情）、`walletDetails`（钱包账户）
- 资金类接口结果不可假定：必须通过 `queryPayout` 或异步通知确认最终状态

## 枚举参考

### PayoutStatus

| 值 | 说明 |
|----|------|
| `PROCESSING` | 代发处理中 |
| `SUCCESS` | 代发成功 |
| `FAIL` | 代发失败，检查 `failureCode` 和 `failureMessage` |
| `RETURN` | 资金退回，检查 `returnedAmount` 和 `returnedAt` |

### BusinessSceneCode

| 值 | 说明 |
|----|------|
| `PAYOUT` | 代理代发 |
| `THIRD_PARTY_TRANSFER` | 转账到第三方银行账户 |
| `THIRD_PARTY_PAYOUT` | 代发到第三方卡 |
| `SAME_NAME_TRANSFER` | 同名银行账户提现 |
| `SAME_NAME_PAYOUT` | 同名卡提现 |
| `BENEFICIARY_TOKEN_TRANSFER` | 已注册收款人转账 |
| `PURCHASE_TRANSFER` | 供应商采购代发 |

### PurposeCode

| 值 | 说明 |
|----|------|
| `GDS` | 货物付款 |
| `TXS` | 税务付款 |
| `ACM` | 代理佣金 |
| `GST` | 服务付款 |
| `COM` | 佣金付款 |
| `TOA` | 同名提现 |
| `SAL` | 工资薪酬 |

### PaymentNetwork

支持 ACH、SEPA、SEPA_INSTANT、FASTER_PAYMENTS、CHAPS、BACS、FPS、CHATS、SWIFT、FEDWIRE、TARGET2、NPP、BECS、FAST 等多种清算网络，完整列表见 [官方文档](https://docs.worldfirst.com/wfdocs/api-sdk/payouts_overview)。
