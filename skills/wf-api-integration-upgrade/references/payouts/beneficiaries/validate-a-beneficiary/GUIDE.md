# Validate a Beneficiary 接口接入指引

## 接口说明

预校验收款人信息而不实际创建。用于在调用 create_a_beneficiary 前验证字段格式和约束是否符合要求，提前发现字段级错误。

## 官方文档

- [validate_a_beneficiary 官方文档](https://docs.worldfirst.com/wfdocs/api-sdk/validate_a_beneficiary)

## 请求地址

`POST /api/open/v1/beneficiaries/validate`

## 请求参数

与 create_a_beneficiary 请求参数相同。

### 请求示例

```json
{
  "region": "US",
  "currency": "USD",
  "accountType": "BANK_ACCOUNT",
  "entityType": "PERSONAL",
  "relationType": "THIRD_PARTY",
  "bankDetails": {
    "beneficiaryRegion": "US",
    "accountNumber": "50001121",
    "routingNumber": "021000021"
  }
}
```

## 响应参数

| Field | Type | Description |
|-------|------|-------------|
| `result` | Result | API 调用结果，见 [Result](https://docs.worldfirst.com/wfdocs/api-sdk/result)。result 为 SUCCESS 且 validationErrors 为空数组时表示校验通过 |
| `validationErrors` | array | 字段级校验错误列表（全部通过时为空数组，最多 50 条） |

#### validationErrors 子参数

| Field | Type | Description |
|-------|------|-------------|
| `field` | string | 校验失败的字段路径（点号分隔，如 `bankDetails.sortCode`）。最多 256 字符 |
| `type` | string | 错误类型：`FIELD_OPTION_NOT_MATCH`（值不在允许选项中）、`FIELD_PATTERN_NOT_MATCH`（值不匹配正则） |
| `desc` | string | 纯文本错误描述。最多 512 字符 |
| `restrictionRegex` | string | 需匹配的正则表达式（`type` 为 `FIELD_PATTERN_NOT_MATCH` 时返回） |
| `restrictionOptions` | array | 允许的选项值列表（`type` 为 `FIELD_OPTION_NOT_MATCH` 时返回） |

#### restrictionOptions 子参数

| Field | Type | Description |
|-------|------|-------------|
| `optionName` | string | 选项显示名称 |
| `optionValue` | string | 选项提交值 |

### 响应示例

```json
{
  "result": {
    "resultCode": "SUCCESS",
    "resultMessage": "success",
    "resultStatus": "S"
  },
  "validationErrors": []
}
```

### 校验失败响应示例

```json
{
  "result": {
    "resultCode": "PARAM_ILLEGAL",
    "resultMessage": "Illegal parameters exist.",
    "resultStatus": "F"
  },
  "validationErrors": [
    {
      "field": "bankDetails.sortCode",
      "type": "FIELD_PATTERN_NOT_MATCH",
      "desc": "sortCode format is invalid",
      "restrictionRegex": "^[0-9]{6}$"
    }
  ]
}
```

## 错误码

| resultCode | resultStatus | 说明 | 排查建议 |
|------------|--------------|------|------------|
| `SUCCESS` | S | 成功 | — |
| `PARAM_ILLEGAL` | F | 参数不合法 | 查看 `validationErrors` 中的字段级错误详情，修正后重试 |
| `PROCESS_FAIL` | F | 业务处理失败 | 不可重试，联系 WorldFirst 技术支持 |
| `UN_SUPPORT_BUSINESS` | F | 不支持的业务 | 确认参数值在支持范围内后重试 |
| `USER_NO_PERMISSION` | F | 用户无权限 | 使用有权限的用户账号重试 |
| `INVALID_CLIENT` | F | 客户端无效 | 确认 Client ID 存在且有效 |
| `USER_NOT_EXIST` | F | 用户不存在 | 使用有效的用户凭证重试 |

## TypeScript 接入

按[TypeScript 接入指南](../../../common/README.md)构建客户端并调用 `client.post("enhanced/payouts/beneficiaries/validate-a-beneficiary", request)`。请求字段与业务结果以本页定义为准。
