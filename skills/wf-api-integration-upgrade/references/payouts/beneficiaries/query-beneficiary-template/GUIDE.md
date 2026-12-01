# Query a Beneficiary Template 接口接入指引

## 接口说明

查询指定地区、币种和账户类型的收款人字段模板，了解创建收款人时需要提供哪些字段及其校验规则。

## 官方文档

- [query_beneficiary_template 官方文档](https://docs.worldfirst.com/wfdocs/api-sdk/query_beneficiary_template)

## 请求地址

`POST /api/open/v1/beneficiaries/queryTemplate`

## 请求参数

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `region` | string | Yes | 地区（ISO 3166 两位字母代码，如 `US`、`GB`） |
| `currency` | string | Yes | 币种（ISO 4217 三字母代码，如 `USD`、`EUR`） |
| `accountType` | string | No | 账户类型，查询数字钱包模板时必填：`BANK_ACCOUNT`、`DIGITAL_WALLET` |
| `entityType` | string | No | 实体类型，须与 `accountType` 和 `relationType` 同时提供或同时省略：`COMPANY`、`PERSONAL` |
| `relationType` | string | No | 关系类型，须与 `accountType` 和 `entityType` 同时提供或同时省略：`SAME_NAME`、`THIRD_PARTY`、`RELATED_MERCHANT` |
| `paymentType` | string | No | 支付方式，省略时返回合并所有支付类型的模板：`LOCAL`、`CROSS` |
| `walletBrandName` | string | No | 钱包品牌名称，`accountType` 为 `DIGITAL_WALLET` 时必填，见 [WalletBrandName](https://docs.worldfirst.com/wfdocs/api-sdk/beneficiaries_overview) |

### 请求示例

```json
{
  "region": "US",
  "currency": "USD",
  "paymentType": "LOCAL"
}
```

## 响应参数

| Field | Type | Description |
|-------|------|-------------|
| `result` | Result | API 调用结果，见 [Result](https://docs.worldfirst.com/wfdocs/api-sdk/result) |
| `templates` | array[BeneficiaryTemplate] | 字段模板列表，每次最多返回 5 个模板 |

### BeneficiaryTemplate 字段

| Field | Type | Description |
|-------|------|-------------|
| `fields` | array[TemplateField] | 字段列表，每个模板最多 20 个字段 |
| `walletBrandName` | string | 钱包品牌名称，`accountType` 为 `DIGITAL_WALLET` 时返回，见 [WalletBrandName](https://docs.worldfirst.com/wfdocs/api-sdk/beneficiaries_overview) |

### TemplateField 字段

| Field | Type | Description |
|-------|------|-------------|
| `fieldName` | string | 字段名称 |
| `fieldDescription` | string | 字段描述 |
| `required` | string | 是否必填：`Y`=必填，`N`=选填 |
| `restrictionType` | string | 限制类型：`PATTERN_RESTRICTION`（正则）、`OPTIONS_RESTRICTION`（枚举） |
| `restrictionMsg` | string | 限制提示信息 |
| `restrictionRegex` | string | 正则表达式（`restrictionType` 为 `PATTERN_RESTRICTION` 时返回） |
| `restrictionOptions` | array[TemplateOption] | 可选项列表（`restrictionType` 为 `OPTIONS_RESTRICTION` 时返回） |

### TemplateOption 字段

| Field | Type | Description |
|-------|------|-------------|
| `optionName` | string | 选项名称 |
| `optionValue` | string | 选项值 |

### 响应示例

```json
{
  "result": {
    "resultCode": "SUCCESS",
    "resultMessage": "success",
    "resultStatus": "S"
  },
  "templates": [
    {
      "fields": [
        {
          "fieldName": "bankAccountName",
          "fieldDescription": "Beneficiary account name",
          "required": "Y",
          "restrictionType": "PATTERN_RESTRICTION",
          "restrictionMsg": "Only English letters, numbers, and special characters are supported. Max 70 characters.",
          "restrictionRegex": "^[A-Za-z0-9/() .,-?:'+&@]{0,70}$"
        },
        {
          "fieldName": "accountType",
          "fieldDescription": "Account Type",
          "required": "Y",
          "restrictionType": "OPTIONS_RESTRICTION",
          "restrictionMsg": "Please fill out this required field",
          "restrictionOptions": [
            { "optionName": "BANK_ACCOUNT", "optionValue": "BANK_ACCOUNT" },
            { "optionName": "DIGITAL_WALLET", "optionValue": "DIGITAL_WALLET" }
          ]
        }
      ]
    }
  ]
}
```

## 错误码

| resultCode | resultStatus | 说明 | 排查建议 |
|------------|--------------|------|----------|
| `SUCCESS` | S | 成功 | — |
| `PARAM_ILLEGAL` | F | 参数非法 | 确认 `region` 为 ISO 3166 两位代码、`currency` 为 ISO 4217 代码；查询钱包模板时确认 `accountType` 为 `DIGITAL_WALLET` 且提供 `walletBrandName` |
| `UN_SUPPORT_BUSINESS` | F | 不支持的业务 | 确认参数值在支持范围内后重试 |
| `USER_NOT_EXIST` | F | 用户不存在 | 使用有效的用户凭证重试 |

## TypeScript 接入

按[TypeScript 接入指南](../../../common/README.md)构建客户端并调用 `client.post("enhanced/payouts/beneficiaries/query-beneficiary-template", request)`。请求字段与业务结果以本页定义为准。
