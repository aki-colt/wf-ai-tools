# List Margin Charge Records 接口接入指引

## 接口说明

分页查询远期交易（FORWARD）的保证金追缴记录，支持按交易 ID、保证金场景、状态和创建时间范围过滤，用于跟踪保证金的冻结、追加与释放。采用游标分页。

## 官方文档

- [list_margin_charge_records 官方文档](https://docs.worldfirst.com/wfdocs/api-sdk/list_margin_charge_records)
- 枚举取值（`MarginScene`、`MarginAction`、`MarginChargeStatus`、`MarginCancelReason`）见 [Deal Overview](https://docs.worldfirst.com/wfdocs/api-sdk/deal_overview)

## 请求地址

`POST /api/open/v1/fx/deals/listMarginChargeRecords`

## 请求头

| Header | Required | Description |
|--------|----------|-------------|
| `Content-Type` | Yes | `application/json; charset=UTF-8` |
| `Client-Id` | Yes | WF client identifier |
| `Request-Time` | Yes | ISO 8601，e.g. `2026-04-02T04:10:00+08:00` |
| `Signature` | Yes | `algorithm=RSA256, keyVersion=2, signature=<urlEncodedBase64>` |

## 请求参数

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `limit` | integer | No | 每页记录数，取值范围 1-100；不传时默认 20 |
| `cursor` | string | No | 分页游标；首次请求省略，后续请求传入上次响应的 `nextCursor` 或 `prevCursor` |
| `dealId` | string | No | 按交易 ID 过滤，仅返回指定交易关联的保证金记录 |
| `scene` | string | No | 按保证金场景过滤（MarginScene 枚举，如 `INITIAL_MARGIN`） |
| `status` | string | No | 按保证金追缴状态过滤（MarginChargeStatus 枚举，如 `SUCCESS`） |
| `fromCreatedAt` | datetime | No | 创建时间范围起始（ISO 8601 格式）；最大查询跨度 31 天 |
| `toCreatedAt` | datetime | No | 创建时间范围结束（ISO 8601 格式） |

### 游标分页说明

- **首次请求**：不传 `cursor`，API 返回 `nextCursor`
- **后续请求**：将上次响应的 `nextCursor` 作为 `cursor` 传入
- **最后一页**：`nextCursor` 为 `null`，表示无更多数据
- **时间范围**：`fromCreatedAt` 与 `toCreatedAt` 的最大跨度为 31 天，超范围查询需缩小时间窗口分批拉取

### 请求示例

```json
{
  "limit": 10,
  "dealId": "DEAL20260402001",
  "scene": "INITIAL_MARGIN"
}
```

> 带游标的后续请求示例：

```json
{
  "limit": 10,
  "cursor": "eyJjcmVhdGVkQXQiOiIyMDI2LTA0LTAyVDA0OjEwOjAwIn0=",
  "dealId": "DEAL20260402001",
  "scene": "INITIAL_MARGIN"
}
```

## 响应参数

| Field | Type | Description |
|-------|------|-------------|
| `result` | Result | API 调用结果（`resultStatus` S/F/U、`resultCode`、`resultMessage`） |
| `items` | array[MarginChargeRecord] | 保证金追缴记录列表 |
| `nextCursor` | string | 下一页游标，为空表示无更多数据 |
| `prevCursor` | string | 上一页游标 |

### MarginChargeRecord Object

| Field | Type | Description |
|-------|------|-------------|
| `id` | string | 保证金追缴记录唯一标识 |
| `dealId` | string | 关联交易 ID |
| `scene` | string | 保证金场景（MarginScene 枚举，如 `INITIAL_MARGIN`） |
| `action` | string | 保证金动作类型（MarginAction 枚举，如 `FREEZE`） |
| `status` | string | 保证金追缴状态（MarginChargeStatus 枚举） |
| `cancelReason` | string | 取消原因（MarginCancelReason 枚举），`status` 为 CANCELLED 时返回 |
| `amount` | Amount | 保证金金额 |
| `dueAt` | datetime | 保证金缴纳截止时间，适用时返回 |
| `closeOutAt` | datetime | 强制平仓触发时间，触发强平时返回 |
| `succeededAt` | datetime | 完成时间，`status` 为 SUCCESS 时返回 |
| `failedAt` | datetime | 追缴失败时间，追缴失败时返回 |
| `cancelledAt` | datetime | 取消时间，`status` 为 CANCELLED 时返回 |
| `closedOutAt` | datetime | 强制平仓完成时间，`status` 为 CLOSED_OUT 时返回 |
| `createdAt` | datetime | 记录创建时间（ISO 8601 格式） |

### Amount Object

| Field | Type | Description |
|-------|------|-------------|
| `currency` | string | 币种代码（ISO-4217） |
| `value` | integer | 金额值，最小货币单位（如 USD 25.00 → value = 2500） |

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
      "id": "MARGIN20260402001",
      "dealId": "DEAL20260402001",
      "scene": "INITIAL_MARGIN",
      "action": "FREEZE",
      "status": "SUCCESS",
      "amount": { "currency": "USD", "value": 2500 },
      "succeededAt": "2026-04-02T04:30:00Z",
      "createdAt": "2026-04-02T04:10:00Z"
    }
  ]
}
```

## 错误码

官方契约当前仅列出 `SUCCESS`，其余结果码遵循 WF 通用错误码规范（`resultStatus` 为 `F`/`U`）。
下表列出客户端 `WfErrorCode` 已定义、本接口可能命中的通用码（非契约逐条枚举，仅供排查参考）：

| resultCode | resultStatus | 说明 | Troubleshooting |
|------------|--------------|------|-----------------|
| `SUCCESS` | S | 查询成功 | — |
| `PARAM_ILLEGAL` | F | 参数非法 | 检查 `limit` 是否在 1-100 区间、时间参数是否为合法 ISO 8601 格式且跨度不超过 31 天 |
| `INVALID_CURSOR` | F | 游标无效或已过期 | 去掉 `cursor` 从第一页重新查询 |
| `AUTHORIZATION_NOT_EXIST` | F | 授权不存在 | 确保 API Key 具有 FX 交易权限 |
| `USER_NOT_EXIST` | F | 用户不存在 | 验证 API 凭据和商户账户 |
| `UNKNOWN_EXCEPTION` | U | 未知异常，可重试 | 携带交易 ID 与时间重试，若问题持续联系技术支持 |

## TypeScript 接入

按[TypeScript 接入指南](../../../common/README.md)构建客户端并调用 `client.post("enhanced/foreign-exchange/deal/list-margin-charge-records", request)`。请求字段与业务结果以本页定义为准。
