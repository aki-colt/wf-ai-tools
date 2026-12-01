# 全局账户（Global Accounts）模块

## 官方文档

- [WorldFirst 开发者文档 - Global Accounts](https://docs.worldfirst.com/wfdocs/api-sdk/global_accounts_overview)

## 接口列表

| 接口 | 目录 | 说明 | Endpoint |
|------|------|------|----------|
| 创建全局账户 | `create-a-global-account/GUIDE.md` | 开通全球收款账户，指定银行地区和收款能力 | `POST /api/open/v1/globalAccounts/create` |
| 查询全局账户 | `query-a-global-account/GUIDE.md` | 根据账户 ID 查询全局账户详细信息 | `POST /api/open/v1/globalAccounts/query` |
| 列表查询全局账户 | `list-global-accounts/GUIDE.md` | 分页查询全局账户列表，支持多维度过滤 | `POST /api/open/v1/globalAccounts/list` |
| 更新全局账户 | `update-a-global-account/GUIDE.md` | 更新全局账户昵称 | `POST /api/open/v1/globalAccounts/update` |
| 关闭全局账户 | `close-a-global-account/GUIDE.md` | 永久关闭全局账户，关闭后不可恢复 | `POST /api/open/v1/globalAccounts/close` |

## 接入方式

按[通用接入指南](../../common/README.md)配置 HTTPS 和认证，从目标接口的 `GUIDE.md` 及同目录的 `payloads.schema.json` 获取请求和响应规则。

## 注意事项

### create_a_global_account
- `requestId` 为幂等键，每次请求必须唯一（建议使用 UUID），重复的 requestId 会被拒绝
- `bankRegion` 需为 ISO 3166 两位代码（如 US、GB、HK）
- `requiredFeatures` 最多 10 个元素，每个指定一种币种 + 支付方式组合
- 账户创建可能返回 `PROCESSING` 状态，需轮询 query 接口确认最终状态

### query_a_global_account
- `id` 为创建账户时返回的唯一标识
- 不同状态的账户返回字段不同（如 `ACTIVE` 返回 accountNumber，`CLOSED` 返回 closeReason）

### list_global_accounts
- 使用**游标分页**（cursor-based pagination）
- `limit` 取值范围 1-20
- 首次请求不传 `cursor`，后续请求传入上一次响应返回的 `nextCursor`
- 当 `nextCursor` 为空时表示已到最后一页

### update_a_global_account
- 仅支持修改 `nickName` 字段
- 账户需为 `ACTIVE` 状态才能更新

### close_a_global_account
- 关闭操作**不可逆**，关闭后账户无法收款且无法重新开启
- 仅 `ACTIVE` 状态的账户可被关闭

## 枚举参考

### GlobalAccountStatus

| 值 | 说明 |
|----|------|
| `PROCESSING` | 账户创建中 |
| `ACTIVE` | 账户正常，可收款 |
| `FAILED` | 账户创建失败 |
| `CLOSED` | 账户已永久关闭 |

### PaymentType

| 值 | 说明 |
|----|------|
| `LOCAL` | 本地清算（如 ACH、SEPA、Faster Payments） |
| `CROSS` | 跨境汇款（如 SWIFT） |

### AccountType

| 值 | 说明 |
|----|------|
| `CHECKING` | 支票账户（目前仅支持此类型） |
