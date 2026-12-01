# Query a Beneficiary 接口接入指引

## 接口说明

根据收款人 ID 查询完整详情，包括状态、账户信息和银行/钱包详情。

## 官方文档

- [query_a_beneficiary 官方文档](https://docs.worldfirst.com/wfdocs/api-sdk/query_a_beneficiary)

## 请求地址

`POST /api/open/v1/beneficiaries/query`

## 请求参数

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `id` | string | Yes | 收款人 ID |

### 请求示例

```json
{
  "id": "20260412123235345"
}
```

## 响应参数

返回完整的 Beneficiary 对象（与 create_a_beneficiary 响应结构相同）。

| Field | Type | Description |
|-------|------|-------------|
| `result` | Result | API 调用结果，见 [Result](https://docs.worldfirst.com/wfdocs/api-sdk/result) |
| `id` | string | 收款人唯一标识，用于后续 update/delete/payout 操作 |
| `status` | string | 状态，见 [BeneficiaryStatus](https://docs.worldfirst.com/wfdocs/api-sdk/beneficiaries_overview)，仅 `ACTIVE` 状态可用于代发 |
| `region` | string | 地区（ISO 3166 两位字母代码） |
| `accountType` | string | 账户类型：`BANK_ACCOUNT`、`DIGITAL_WALLET` |
| `entityType` | string | 实体类型：`COMPANY`、`PERSONAL` |
| `relationType` | string | 关系类型：`SAME_NAME`、`THIRD_PARTY`、`RELATED_MERCHANT` |
| `currency` | string | 账户币种（ISO 4217 三字母代码） |
| `paymentType` | string | 支付方式：`LOCAL`、`CROSS` |
| `nickname` | string | 显示名称 |
| `phone` | string | 联系电话 |
| `email` | string | 联系邮箱 |
| `address` | string | 街道地址 |
| `city` | string | 城市 |
| `bankDetails` | BankDetail | 银行账户详情（`accountType` 为 `BANK_ACCOUNT` 时返回） |
| `walletDetails` | WalletDetail | 钱包账户详情（`accountType` 为 `DIGITAL_WALLET` 时返回） |
| `createdAt` | datetime | 创建时间（ISO 8601） |

### 响应示例

```json
{
  "result": {
    "resultCode": "SUCCESS",
    "resultMessage": "success.",
    "resultStatus": "S"
  },
  "id": "20260412123235345",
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

| resultCode | resultStatus | 说明 | 排查建议 |
|------------|--------------|------|----------|
| `SUCCESS` | S | 成功 | — |
| `PARAM_ILLEGAL` | F | 参数非法 | 确认 `id` 参数不为空且不超过 64 字符 |
| `BENEFICIARY_NOT_FOUND` | F | 收款人不存在 | 确认 `id` 正确，可使用 List Beneficiaries 查找正确的 ID |
| `PROCESS_FAIL` | F | 业务处理失败，请勿重试 | 联系 WorldFirst 技术支持 |
| `UN_SUPPORT_BUSINESS` | F | 不支持的业务 | 确认参数值在支持范围内后重试 |
| `USER_NO_PERMISSION` | F | 无权限 | 使用有权限的账户重试 |
| `INVALID_CLIENT` | F | 客户端无效 | 确认 Client ID 存在且有效 |
| `USER_NOT_EXIST` | F | 用户不存在 | 使用有效的用户凭证重试 |

## TypeScript 接入

按[TypeScript 接入指南](../../../common/README.md)构建客户端并调用 `client.post("enhanced/payouts/beneficiaries/query-a-beneficiary", request)`。请求字段与业务结果以本页定义为准。
