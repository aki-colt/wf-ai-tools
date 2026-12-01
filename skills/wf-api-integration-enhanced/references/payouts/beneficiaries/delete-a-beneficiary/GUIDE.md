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

## 接入方式

按[通用接入指南](../../../common/README.md)使用所选语言的 HTTP 客户端发送本页定义的 HTTPS 请求，并按同目录的 [JSON Schema](payloads.schema.json) 核对请求和响应。
