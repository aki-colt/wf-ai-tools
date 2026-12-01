# List Cardholders 接口接入指引

## 接口说明

分页查询当前账户下的持卡人列表，可按持卡人状态过滤。采用游标分页，适用于持卡人台账核对、批量筛选待审核或已通过持卡人等场景。

## 官方文档

- [list_cardholders 官方文档](https://docs.worldfirst.com/wfdocs/api-sdk/list_cardholders)
- 枚举取值（`CardholderType`、`CardholderStatus`）见 [Cardholders Overview](https://docs.worldfirst.com/wfdocs/api-sdk/cardholders_overview)

## 请求地址

`POST /api/open/v1/issuing/cardholders/list`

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
| `status` | string | No | 按持卡人状态过滤（CardholderStatus 枚举）；不传时返回全部状态 |
| `limit` | integer | Yes | 每页记录数，取值范围 1-50；不传时默认 20 |
| `cursor` | string | No | 分页游标；首次请求省略，后续传入上次响应的 `nextCursor` |

### 游标分页说明

- **首次请求**：不传 `cursor`，API 返回 `nextCursor`
- **后续请求**：将上次响应的 `nextCursor` 作为 `cursor` 传入
- **最后一页**：响应中**不返回** `nextCursor`，以其缺失作为结果集结束的标志
- **totalCount**：仅在查询条件允许时返回，**不可**用于分页控制

### 请求示例

```json
{
  "status": "ACTIVE",
  "limit": 20
}
```

> 带游标的后续请求示例：

```json
{
  "status": "ACTIVE",
  "limit": 20,
  "cursor": "eyJsYXN0SWQiOiJjaF9hYmMxMjN4eXoifQ=="
}
```

## 响应参数

| Field | Type | Description |
|-------|------|-------------|
| `result` | Result | API 调用结果（`resultStatus` S/F/U、`resultCode`、`resultMessage`） |
| `items` | array[CardholderRecord] | 当前页持卡人列表，无匹配时返回空列表 |
| `nextCursor` | string | 下一页游标，未返回表示已无更多数据 |
| `prevCursor` | string | 上一页游标 |
| `totalCount` | integer | 匹配的持卡人总数，仅在查询条件允许时返回 |

### CardholderRecord Object

字段与 query_a_cardholder 响应一致。

| Field | Type | Description |
|-------|------|-------------|
| `id` | string | 持卡人唯一标识，最大 64 字符 |
| `type` | string | 持卡人类型（CardholderType 枚举） |
| `status` | string | 持卡人当前状态（CardholderStatus 枚举） |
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
  "items": [
    {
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
  ],
  "nextCursor": "eyJsYXN0SWQiOiJjaF9hYmMxMjN4eXoifQ==",
  "totalCount": 42
}
```

## 错误码

| resultCode | resultStatus | 说明 | Troubleshooting |
|------------|--------------|------|-----------------|
| `SUCCESS` | S | 查询成功 | — |
| `PARAM_ILLEGAL` | F | 参数非法 | 确认 `limit` 在 1-50 区间且 `status` 为支持的取值 |
| `AUTHORIZATION_NOT_EXIST` | F | 授权关系不存在 | 重试前确认 `account-id` / `access-token` 授权关系有效 |
| `USER_NOT_EXIST` | F | 用户不存在 | 使用正确的用户信息重试 |
| `UNKNOWN_EXCEPTION` | F | 未知异常 | 稍后重试；若问题持续联系万里汇支持 |

## TypeScript 接入

按[TypeScript 接入指南](../../../common/README.md)构建客户端并调用 `client.post("enhanced/issuing/cardholders/list-cardholders", request)`。请求字段与业务结果以本页定义为准。
