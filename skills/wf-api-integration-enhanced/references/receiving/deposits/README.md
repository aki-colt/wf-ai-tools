# 存款（Deposits）模块

## 官方文档

- [WorldFirst 开发者文档 - Deposits Overview](https://docs.worldfirst.com/wfdocs/api-sdk/deposits_overview)
- [query_a_deposit](https://docs.worldfirst.com/wfdocs/api-sdk/query_a_deposit) | [list_deposits](https://docs.worldfirst.com/wfdocs/api-sdk/list_deposits)

## 接口列表

| 接口 | 目录 | 说明 | Endpoint |
|------|------|------|----------|
| 查询存款详情 | `query-deposit/GUIDE.md` | 根据 ID 查询单笔存款的完整详情 | `POST /api/open/v1/deposits/query` |
| 查询存款列表 | `list-deposits/GUIDE.md` | 分页查询存款列表，支持按状态、类型、币种、时间范围过滤 | `POST /api/open/v1/deposits/list` |

## 接入方式

按[通用接入指南](../../common/README.md)配置 HTTPS 和认证，从目标接口的 `GUIDE.md` 及同目录的 `payloads.schema.json` 获取请求和响应规则。

## 注意事项

### query_deposit
- `id` 必填，使用 List Deposits 返回的 ID 或存款 webhook 通知中的 ID
- 响应中的 `amount`、`feeAmount`、`quote` 等字段仅在特定状态下返回（如 SUCCESS、PARTIAL_REFUNDED、REFUNDED）
- `initiatingPaymentMethod` 仅在付款方信息可识别时返回
- `bankDetails` 和 `walletDetails` 根据 `paymentAccountType` 互斥返回

### list_deposits
- 使用**游标分页**（cursor-based pagination），非传统页码分页
- `limit` 取值范围 1-100，必填
- 首次请求不传 `cursor`，后续请求传入上一次响应返回的 `nextCursor`
- 当 `nextCursor` 为空时表示已到最后一页
- `fromCreatedAt` / `toCreatedAt` 必须成对使用，类型为 `String`，使用 ISO 8601 格式
- 游标有效期为 7 天，过期后需重新从第一页开始查询
- `items` 列表中的存款记录按 `createdAt` 降序排列

## 枚举类型说明

### DepositType（存款业务类型）
- `THIRD_PARTY`: B2B 第三方贸易付款
- `MARKETPLACE`: 电商平台结算（如 Amazon、Shopify、eBay）
- `PSP`: 支付服务商结算（如 Stripe、PayPal）
- `SAME_NAME_TOPUP`: 同名银行账户充值
- `CARD_SAME_NAME_TOPUP`: 同名银行卡充值
- `DEVELOPER`: 开发者收入（如 App Store、Google Play）
- `FREELANCER`: 自由职业者收入（如 Upwork、Fiverr）
- `TAX_REFUND`: 退税
- `UNKNOWN`: 未知来源

### DepositStatus（存款生命周期状态）
- `PROCESSING`: 处理中（等待清算、hold release 或风控审核）
- `WAITING_CLAIM`: 等待商户认领存款类型或补充收款信息
- `UNDER_CLAIM`: 商户已提交认领申请，审核中
- `SUCCESS`: 资金已入账，未发生退款
- `PARTIAL_REFUNDED`: 资金已入账，但发生部分退款
- `REFUNDED`: 全额退款（终态）
- `CANCELLED`: 保留终态：入账前取消（当前未使用）

### ReceiveMethodType（收款账户类型）
- `VA`: Global Account（全球账户）
- `RA`: Receiving Account（收款账户）

### AccountType（付款方账户类型）
- `BANK_ACCOUNT`: 银行账户转账
- `DIGITAL_WALLET`: 数字钱包转账

### WalletBrandName（数字钱包品牌）
- `OVO`、`GOPAY`、`DANA`、`LINKAJA`、`SHOPEEPAY`、`GCASH`、`VNPT`、`MOMO`、`ZALOPAY`、`VNPAY`、`JAZZCASH`、`EASYPAISA`、`BKASH`、`TNGD`、`WORLDFIRST`、`ALIPAY`
