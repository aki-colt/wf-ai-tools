# editBeneficiary 接口接入指引

## 接口说明

修改收款人昵称。

## 官方文档

- [editBeneficiary 官方文档](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/edit_beneficiary)

## 请求地址

`POST /amsin/api/v1/business/account/editBeneficiary`

## 请求参数

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `beneficiaryToken` | String | **Yes** | 收款人令牌（Base64），最大 128 字符 |
| `beneficiaryNick` | String | **Yes** | 新昵称，最大 70 字符 |

## 响应参数

| Field | Type | Description |
|-------|------|-------------|
| `result` | Result | API result |
| `beneficiaryToken` | String | 收款人令牌 |

## 接入方式

按[通用接入指南](../../common/README.md)使用所选语言的 HTTP 客户端发送本页定义的 HTTPS 请求，并按同目录的 [JSON Schema](payloads.schema.json) 核对请求和响应。
