# Create a Beneficiary 接口接入指引

## 接口说明

注册新的付款收款人（银行账户或数字钱包）。创建后生成唯一 beneficiaryId，可用于后续代发请求。

## 官方文档

- [create_a_beneficiary 官方文档](https://docs.worldfirst.com/wfdocs/api-sdk/create_a_beneficiary)

## 请求地址

`POST /api/open/v1/beneficiaries/create`

## 请求头

| Header | Required | Description |
|--------|----------|-------------|
| `Content-Type` | Yes | `application/json; charset=UTF-8` |
| `Client-Id` | Yes | WF client identifier |
| `Request-Time` | Yes | ISO 8601 |
| `Signature` | Yes | `algorithm=RSA256, keyVersion=2, signature=<urlEncodedBase64>` |

## 请求参数

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `accountType` | string | Yes | 账户类型：`BANK_ACCOUNT`、`DIGITAL_WALLET` |
| `entityType` | string | Yes | 实体类型：`COMPANY`、`PERSONAL` |
| `relationType` | string | Yes | 关系类型：`SAME_NAME`、`THIRD_PARTY`、`RELATED_MERCHANT` |
| `region` | string | Yes | 收款方地区（ISO 3166） |
| `currency` | string | Yes | 账户币种（ISO 4217） |
| `paymentType` | string | No | 支付方式：`LOCAL`、`CROSS` |
| `nickname` | string | No | 显示名称（最多 70 字符） |
| `phone` | string | No | 联系电话（最多 64 字符） |
| `email` | string | No | 联系邮箱（最多 64 字符） |
| `address` | string | No | 街道地址（最多 256 字符） |
| `city` | string | No | 城市（最多 64 字符） |
| `referenceBeneficiaryId` | string | No | 内部参考 ID（最多 64 字符） |
| `serviceCategory` | string | No | 业务类别 |
| `bankDetails` | BankDetail | No | 银行账户详情（accountType 为 BANK_ACCOUNT 时必填） |
| `walletDetails` | WalletDetail | No | 钱包账户详情（accountType 为 DIGITAL_WALLET 时必填） |

### BankDetail 主要字段

| Field | Type | Description |
|-------|------|-------------|
| `accountHolderName` | UserName | 账户持有人合法姓名 |
| `accountNumber` | string | 银行账号 |
| `iban` | string | IBAN |
| `bankBIC` | string | SWIFT/BIC 代码 |
| `routingNumber` | string | 本地清算路由号 |
| `bankName` | string | 银行名称 |
| `beneficiaryRegion` | string | 收款方国家/地区代码 |
| `beneficiaryDepositType` | string | 存款类型：`CC`（活期）、`CP`（定期） |

### WalletDetail 字段

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `accountHolderName` | UserName | Yes | 钱包账户持有人姓名 |
| `walletBrandName` | string | Yes | 钱包品牌（OVO、GOPAY、ALIPAY 等） |
| `accountNumber` | string | No | 钱包账号或关联手机号/邮箱 |
| `walletAccountType` | string | No | 钱包账户类型（WORLDFIRST、ALIPAY） |
| `iban` | string | No | 关联 IBAN |

### 请求示例

```json
{
  "region": "US",
  "currency": "USD",
  "nickname": "Supplier A",
  "paymentType": "LOCAL",
  "accountType": "BANK_ACCOUNT",
  "entityType": "PERSONAL",
  "relationType": "THIRD_PARTY",
  "bankDetails": {
    "beneficiaryRegion": "US",
    "accountNumber": "50001121",
    "routingNumber": "021000021",
    "bankName": "JPMorgan Chase Bank, NA"
  }
}
```

## 响应参数

| Field | Type | Description |
|-------|------|-------------|
| `result` | Result | API 调用结果 |
| `id` | string | 收款人唯一标识 |
| `status` | string | 状态：`PROCESSING`、`ACTIVE`、`REJECTED` |
| `region` | string | 地区 |
| `accountType` | string | 账户类型 |
| `entityType` | string | 实体类型 |
| `relationType` | string | 关系类型 |
| `currency` | string | 币种 |
| `paymentType` | string | 支付方式 |
| `nickname` | string | 显示名称 |
| `bankDetails` | BankDetail | 银行账户详情 |
| `walletDetails` | WalletDetail | 钱包账户详情 |
| `createdAt` | datetime | 创建时间 |

### 响应示例

```json
{
  "result": {
    "resultCode": "SUCCESS",
    "resultMessage": "success.",
    "resultStatus": "S"
  },
  "id": "202604011001010101",
  "status": "ACTIVE",
  "createdAt": "2026-03-30T12:08:56+08:00",
  "currency": "USD",
  "region": "US",
  "nickname": "Supplier A",
  "paymentType": "LOCAL",
  "accountType": "BANK_ACCOUNT",
  "entityType": "PERSONAL",
  "relationType": "THIRD_PARTY",
  "bankDetails": {
    "beneficiaryRegion": "US",
    "accountNumber": "50001121",
    "routingNumber": "021000021",
    "bankName": "JPMorgan Chase Bank, NA"
  }
}
```

## 错误码

| resultCode | resultStatus | 说明 |
|------------|--------------|------|
| `SUCCESS` | S | 成功 |
| `PARAM_ILLEGAL` | F | 参数非法 |
| `CONTRACT_CHECK_FAIL` | F | 合约校验失败 |
| `RISK_REJECT` | F | 风控拒绝 |
| `BENEFICIARY_ALREADY_EXISTED` | F | 收款人已存在 |
| `USER_NO_PERMISSION` | F | 无权限 |

## TypeScript 接入

按[TypeScript 接入指南](../../../common/README.md)构建客户端并调用 `client.post("enhanced/payouts/beneficiaries/create-a-beneficiary", request)`。请求字段与业务结果以本页定义为准。
