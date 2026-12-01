# Delete a Beneficiary 接口接入指引

## 接口说明

永久删除收款人。删除后 ID 不可在代发请求中复用。

## 官方文档

- [delete_a_beneficiary 官方文档](https://docs.worldfirst.com/wfdocs/api-sdk/delete_a_beneficiary)

## 请求地址

`POST /api/open/v1/beneficiaries/delete`

## 请求参数

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `id` | string | Yes | 收款人 ID |

## TypeScript 接入

按[TypeScript 接入指南](../../../common/README.md)构建客户端并调用 `client.post("enhanced/payouts/beneficiaries/delete-a-beneficiary", request)`。请求字段与业务结果以本页定义为准。
