# 余额（Balance）模块

## 官方文档

- [WorldFirst 开发者文档 - Account](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/account)
- [query_balance](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/query_balance) | [list_balance_history](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/list_balance_history)

## 接口列表

| 接口 | 目录 | 说明 | Endpoint |
|------|------|------|----------|
| 查询余额 | `query-balance/GUIDE.md` | 查询 WF 账户余额，支持按币种和余额类型过滤 | `POST /api/open/v1/balances/query` |
| 查询余额变动历史 | `list-balance-history/GUIDE.md` | 查询余额变动历史记录，支持游标分页和按币种、时间范围过滤 | `POST /api/open/v1/balances/listHistory` |

## 接入方式

按[通用接入指南](../../common/README.md)配置 HTTPS 和认证，从目标接口的 `GUIDE.md` 及同目录的 `payloads.schema.json` 获取请求和响应规则。

## 注意事项

### query_balance
- `currencies` 为空则返回所有币种余额，最多支持 50 个币种
- `balanceTypes` 支持 `NORMAL_BALANCE`（默认）、`SAME_NAME_TOP_UP_BALANCE`、`BUDGET_BALANCE`
- 当 `balanceTypes` 包含 `BUDGET_BALANCE` 时，`budgetAccountId` 必填
- 余额 `value` 为最小货币单位的整数（如 USD 100.00 → value = 10000）

### list_balance_history
- 使用**游标分页**（cursor-based pagination），非传统页码分页
- `limit` 取值范围 1-100，默认 20
- 首次请求不传 `cursor`，后续请求传入上一次响应返回的 `nextCursor`
- 当 `nextCursor` 为空时表示已到最后一页
- `fromTransactAt` / `toTransactAt` 类型为 `String`，使用 ISO 8601 格式（如 `2024-01-01T00:00:00Z`）
- 时间范围跨度有限制，具体上限参见 WF 官方文档
- `changeAmount.value` 正数为入账，负数为出账
