# Create a Cardholder 接口接入指引

## 接口说明

注册持卡人并提交身份证明材料进入 KYC 审核。创建成功后持卡人状态固定为 `PENDING`，需通过查询接口轮询审核结果，状态达到 `ACTIVE` 后方可向其发卡。

## 官方文档

- [create_a_cardholder 官方文档](https://docs.worldfirst.com/wfdocs/api-sdk/create_a_cardholder)
- 枚举取值（`CardholderType`、`CardholderStatus`）见 [Cardholders Overview](https://docs.worldfirst.com/wfdocs/api-sdk/cardholders_overview)

## 请求地址

`POST /api/open/v1/issuing/cardholders/create`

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
| `requestId` | string | Yes | 幂等键，最大 64 字符；每次创建请求需唯一（建议 UUID），重试须复用同一取值以免重复创建 |
| `type` | string | Yes | 持卡人类型（CardholderType 枚举），决定所上传身份材料文件的解析方式 |
| `personInfo` | PersonInfo | Yes | 持卡人个人详情，用于 KYC 审核 |
| `nationality` | string | Yes | 持卡人国籍，ISO 3166-1 alpha-3 三字母国家代码（如 `CHN`） |
| `identification` | Identification | Yes | 提交 KYC 审核的身份证明材料 |

### PersonInfo Object

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `userName` | UserName | Yes | 持卡人姓名，见 Data Types |
| `dateOfBirth` | string | Yes | 出生日期，格式 `yyyy-MM-dd` |

### Identification Object

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `fileList` | array[IdentificationFile] | Yes | 已上传的证明文件列表。`EMPLOYEE` 与 `SHAREHOLDER` 必须包含身份证明文件，关系证明可选但建议提供；万里汇按列表顺序与业务规则识别各文件 |

### IdentificationFile Object

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `fileKey` | string | Yes | 文件上传接口返回的文件 key；需先上传各证明材料文件，再将返回的 key 填入此处 |
| `fileName` | string | Yes | 原始文件名（含扩展名），如 `passport_front.jpg` |

### 请求示例

```json
{
  "requestId": "req_20240115_001",
  "type": "EMPLOYEE",
  "personInfo": {
    "userName": {
      "firstName": "San",
      "lastName": "Zhang"
    },
    "dateOfBirth": "1990-06-15"
  },
  "nationality": "CHN",
  "identification": {
    "fileList": [
      { "fileKey": "file_key_001", "fileName": "passport_front.jpg" },
      { "fileKey": "file_key_002", "fileName": "relationship_proof.jpg" }
    ]
  }
}
```

## 响应参数

| Field | Type | Description |
|-------|------|-------------|
| `result` | Result | API 调用结果（`resultStatus` S/F/U、`resultCode`、`resultMessage`） |
| `id` | string | 持卡人唯一标识，最大 64 字符；用于后续查询、列表、删除及发卡 |
| `type` | string | 持卡人类型，回显请求值 |
| `status` | string | 持卡人当前状态，创建后始终为 `PENDING` |
| `personInfo` | PersonInfo | 持卡人个人信息，回显请求值 |
| `nationality` | string | 持卡人国籍，ISO 3166-1 alpha-3 三字母国家代码 |
| `createdAt` | datetime | 持卡人创建时间（ISO 8601 格式） |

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
  "status": "PENDING",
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
| `SUCCESS` | S | 创建成功 | 持卡人已创建并提交审核 |
| `PARAM_ILLEGAL` | F | 参数非法 | 核对 `type`、`nationality`（ISO 3166-1 alpha-3）与 `personInfo.dateOfBirth`（`yyyy-MM-dd`）是否符合本规范 |
| `DUPLICATE_CARDHOLDER` | F | 持卡人信息重复 | 相同身份的持卡人已存在，改用 List Cardholders 查询已有记录，不要重复创建 |
| `CONTRACT_CHECK_FAIL` | F | 合约校验失败 | 联系万里汇支持确认合约状态后重试 |
| `AUTHORIZATION_NOT_EXIST` | F | 授权关系不存在 | 重试前确认 `account-id` / `access-token` 授权关系有效 |
| `USER_NOT_EXIST` | F | 用户不存在 | 使用正确的用户信息重试 |
| `RISK_REJECT` | F | 请求被风控拒绝 | 不要重试，携带 `requestId` 联系万里汇支持 |
| `UNKNOWN_EXCEPTION` | F | 未知异常 | 使用相同 `requestId` 稍后重试；若问题持续联系万里汇支持 |

## TypeScript 接入

按[TypeScript 接入指南](../../../common/README.md)构建客户端并调用 `client.post("enhanced/issuing/cardholders/create-a-cardholder", request)`。请求字段与业务结果以本页定义为准。
