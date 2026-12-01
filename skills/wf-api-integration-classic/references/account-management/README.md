# 账户管理模块 (Account Management)

## 官方文档

- [WorldFirst 开发者文档 - Account](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/account)
- [inquiryAccount](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/inquiry_account) | [inquiryBalance](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/inquiry_balance) | [inquiryAvailableQuota](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/inquiry_available_quota) | [inquirySubuser](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/inquiry_subuser) | [inquiryStore](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/inquiry_store) | [notifyVostro](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/notify_vostro) | [notifyBalanceChange](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/notify_balance_change)

## 接口列表

| 接口 | 目录 | 说明 |
|------|------|------|
| 查询账户信息 | `inquiry-account/` | 查询 WF 账户信息，包括账户类型、账号、激活状态、币种、银行账户等 |
| 查询余额 | `inquiry-balance/` | 查询 WF 账户余额，支持按币种和余额类型过滤 |
| 查询结汇额度 | `inquiry-available-quota/` | 查询可申报的结汇额度，支持四种累计方式 |
| 查询子账号信息 | `inquiry-subuser/` | 查询万里汇主账号及子账号信息，支持分页 |
| 查询店铺信息 | `inquiry-store/` | 查询店铺信息及店铺关联账号信息，支持分页 |
| 充值通知 | `notify-vostro/` | 接收万里汇充值/垫付回调通知（WF → 集成商） |
| 余额变动通知 | `notify-balance-change/` | 接收万里汇余额账户动账变动回调通知（WF → 集成商） |

## 注意事项

### inquiryAccount
- `accountType` 为必填字段，支持 `RECEIVE_ACCOUNT`、`VIRTUAL_ACCOUNT`、`ALIPAY_WALLET`、`ALIPAY_SHADOW_WALLET`、`ALIPAY_ORIGIN_WALLET`
- `RECEIVE_ACCOUNT` / `ALIPAY_WALLET` 时 `referenceCustomerId` 必填
- `VIRTUAL_ACCOUNT` 时 `accessToken` 必填
- `ALIPAY_SHADOW_WALLET` 时 `accountId` 必填

### inquiryBalance
- `currencyList` 为空则返回所有币种余额
- `balanceTypes` 支持 `NORMAL_BALANCE`（默认）、`SAME_NAME_TOP_UP_BALANCE`、`BUDGET_BALANCE`
- 当 `balanceTypes` 包含 `BUDGET_BALANCE` 时，`budgetAccountId` 必填
- 余额 `value` 为最小货币单位的整数（如 USD 100.00 → value = 10000）

### inquiryAvailableQuota
- 支持四种累计方式：`USER_ID`、`RECEIVING_ACCOUNT`、`VIRTUAL_ACCOUNT`、`BENEFICIARY`
- `BENEFICIARY` 方式时 `tradeType` 必填（`GOODS` 或 `SERVICE`）

### inquirySubuser
- `pageSize` 和 `pageNumber` 均为必填，`pageNumber` 从 1 开始
- 仅**主账号**可调用，子账号调用将返回 `USER_ACCOUNT_NOT_PRIMARY`
- `primaryUserInformation` 返回主账号信息，`userInformations` 返回当前页子账号列表
- 子账号使用 `userNickName` 字段表示昵称，主账号使用 `userName` 字段

### inquiryStore
- `pageSize` 和 `pageNumber` 均为必填，`pageNumber` 从 1 开始
- `authorizedStatus` 取值为 `AUTHORIZED`（已授权）或 `NEVER_AUTHORIZED`（未授权）
- `accountInformation` 中的 `AccountInfo` 结构与 `inquiryAccount` 接口返回的一致，包含银行账户详情
- `accountType` 支持 `RECEIVE_ACCOUNT`、`VIRTUAL_ACCOUNT`、`ALIPAY_WALLET`

### notifyVostro
- **回调通知接口**（WF → 集成商），非主动调用接口
- `fundingId` 为幂等字段，集成商应基于此字段做去重
- `balanceResult.resultCode` 取值：`SUCCESS`（垫付成功）、`REFUND`（退款成功）
- 集成商需返回成功响应，否则万里汇将重试最多 7 次（间隔：2分钟、10分钟、10分钟、1小时、2小时、6小时、15小时）
- `balanceChangeAmount.value` 为最小货币单位的整数

### notifyBalanceChange
- **回调通知接口**（WF → 集成商），非主动调用接口
- `notifySequence` 为通知时序，集成商可用于排序和去重
- `balanceChangeLogs` 为余额变动记录列表，每条记录包含动账金额、实时余额、交易类型等
- `transactionAmount.value` 正数为入账，负数为出账
- `transactionType` 常见取值：`TRANSFER`、`WITHDRAWAL`、`COLLECTION`、`CONVERSION`、`CHARGE` 等
- 集成商需返回成功响应，否则万里汇将重试最多 7 次（间隔：2分钟、10分钟、10分钟、1小时、2小时、6小时、15小时）

## 接入方式

按[通用接入指南](../common/README.md)配置 HTTPS 和认证，并从接口列表打开目标 `GUIDE.md` 与同目录的 `payloads.schema.json`。
