# inquiryBeneficiaryList 接口接入指引

## 接口说明

分页查询已绑定的收款人列表。

## 官方文档

- [inquiryBeneficiaryList 官方文档](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/inquiry_beneficiary_list)

## 请求地址

`POST /amsin/api/v1/business/account/inquiryBeneficiaryList`

## 请求参数

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `pageSize` | Integer | **Yes** | 每页条数，最大 50 |
| `pageNumber` | Integer | **Yes** | 页码（从 1 开始） |
| `beneficiaryToken` | String | No | 精确匹配 |
| `beneficiaryNick` | String | No | 模糊匹配 |
| `bankAccountNo` | String | No | 模糊匹配 |
| `currencyList` | List\<String\> | No | 币种过滤 |
| `assetType` | String | No | `BANK_ACCOUNT` 或 `ALIPAY_ACCOUNT` |

## 响应参数

| Field | Type | Description |
|-------|------|-------------|
| `result` | Result | API result |
| `responseId` | String | 响应 ID |
| `beneficiaries` | List\<Beneficiary\> | 收款人列表 |
| `totalCount` | Integer | 总条数 |
| `totalPageNumber` | Integer | 总页数 |
| `currentPageNumber` | Integer | 当前页码 |

## TypeScript 接入

按[TypeScript 接入指南](../../common/README.md)构建客户端并调用 `client.post("classic/beneficiary/inquiry-list", request)`。请求字段与业务结果以本页定义为准。
