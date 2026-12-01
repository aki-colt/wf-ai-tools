# Query a Cardholder 接口接入指引

## 接口说明

通过持卡人 ID 查询持卡人详情与审核状态。创建持卡人后轮询本接口即可获知 KYC 审核结果：状态达到 `ACTIVE` 表示可发卡，`FAILED` 表示审核未通过或已被拒绝。

## 官方文档

- [query_a_cardholder 官方文档](https://docs.worldfirst.com/wfdocs/api-sdk/query_a_cardholder)
- 枚举取值（`CardholderType`、`CardholderStatus`）见 [Cardholders Overview](https://docs.worldfirst.com/wfdocs/api-sdk/cardholders_overview)

## 请求地址

`POST /api/open/v1/issuing/cardholders/query`

## 请求头

| Header | Required | Description |
|--------|----------|-------------|
| `Content-Type` | Yes | `application/json; charset=UTF-8` |
| `Client-Id` | Yes | WF client identifier |
| `Request-Time` | Yes | ISO 8601，e.g. `2024-01-15T08:00:00+08:00` |
| `Signature` | Yes | `algorithm=RSA256, keyVersion=2, signature=<urlEncodedBase64>` |

## 请求参数

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `id` | string | Yes | 持卡人唯一标识，由 create_a_cardholder 返回，最大 64 字符 |

### 请求示例

```json
{
  "id": "ch_abc123xyz"
}
```

## 响应参数

| Field | Type | Description |
|-------|------|-------------|
| `result` | Result | API 调用结果（`resultStatus` S/F/U、`resultCode`、`resultMessage`） |
| `id` | string | 持卡人唯一标识，最大 64 字符 |
| `type` | string | 持卡人类型（CardholderType 枚举） |
| `status` | string | 持卡人当前状态（CardholderStatus 枚举），创建后轮询此字段获知审核结果 |
| `personInfo` | PersonInfo | 持卡人个人信息 |
| `nationality` | string | 持卡人国籍，ISO 3166-1 alpha-3 三字母国家代码 |
| `createdAt` | datetime | 持卡人创建时间（ISO 8601 格式） |

### PersonInfo Object

| Field | Type | Description |
|-------|------|-------------|
| `userName` | UserName | 持卡人姓名，见 Data Types |
| `dateOfBirth` | string | 出生日期，格式 `yyyy-MM-dd` |

### 响应示例

```json
{
  "result": {
    "resultCode": "SUCCESS",
    "resultMessage": "success",
    "resultStatus": "S"
  },
  "id": "ch_abc123xyz",
  "type": "EMPLOYEE",
  "status": "ACTIVE",
  "personInfo": {
    "userName": {
      "firstName": "San",
      "lastName": "Zhang",
      "fullName": "San Zhang"
    },
    "dateOfBirth": "1990-06-15"
  },
  "nationality": "CHN",
  "createdAt": "2024-01-15T08:00:00Z"
}
```

## 错误码

| resultCode | resultStatus | 说明 | Troubleshooting |
|------------|--------------|------|-----------------|
| `SUCCESS` | S | 查询成功 | — |
| `PARAM_ILLEGAL` | F | 参数非法 | 确认 `id` 已传入且格式正确 |
| `CARDHOLDER_NOT_EXIST` | F | 持卡人不存在 | ID 有误或该持卡人已被删除，可通过 List Cardholders 确认 |
| `AUTHORIZATION_NOT_EXIST` | F | 授权关系不存在 | 重试前确认 `account-id` / `access-token` 授权关系有效 |
| `USER_NOT_EXIST` | F | 用户不存在 | 使用正确的用户信息重试 |
| `UNKNOWN_EXCEPTION` | F | 未知异常 | 稍后重试；若问题持续联系万里汇支持 |

## TypeScript 接入

按[TypeScript 接入指南](../../../common/README.md)构建客户端并调用 `client.post("enhanced/issuing/cardholders/query-a-cardholder", request)`。请求字段与业务结果以本页定义为准。
