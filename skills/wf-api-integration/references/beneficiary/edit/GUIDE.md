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

## TypeScript 接入

按[TypeScript 接入指南](../../common/README.md)构建客户端并调用 `client.post("classic/beneficiary/edit", request)`。请求字段与业务结果以本页定义为准。
