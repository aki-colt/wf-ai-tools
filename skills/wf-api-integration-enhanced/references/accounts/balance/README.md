# Balance (Balance) module

## Official documentation

- [WorldFirst Developer Document - Account](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/account)
- [query_balance](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/query_balance) | [list_balance_history](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/list_balance_history)

## Endpoints

| Endpoint | Directory | Description | Endpoint |
|------|------|------|----------|
| Query balance | `query-balance/GUIDE.md` | Query WF account balances, supporting filtering by currency and balance type | `POST /api/open/v1/balances/query` |
| Query balance change history | `list-balance-history/GUIDE.md` | Query balance change history, support cursor pagement and time-frame filter | `POST /api/open/v1/balances/listHistory` |

## Integration

Configure HTTPS and authentication using the [common integration guide](../../common/README.md). Read the endpoint's `GUIDE.md` and adjacent `payloads.schema.json` for request and response rules.

## Implementation notes

### query_balance
- `currencies` returns the balance in all currencies, supported by up to 50 currencies.
- `balanceTypes` Support `NORMAL_BALANCE` (default), `SAME_NAME_TOP_UP_BALANCE`, `BUDGET_BALANCE`
- When `balanceTypes` contains `BUDGET_BALANCE`, `budgetAccountId` required
- Balance `value` is an integer of minutes crisis units (e.g. USD 100.00  value= 10000)

### list_balance_history
- Use **♪ Cursor pagination ♪** (cursor-based page), non-traditional page numbers
- `limit` Value range 1-100, default 20
- First request not to transmit `cursor`, follow-up request to last returned `nextCursor`
- When `nextCursor` is empty, it means it's reached the last page.
- `fromTransactAt` / `toTransactAt` type is `String`, using ISO 8601 format (e.g. `2024-01-01T00:00:00Z`)
- Time range is limited, specific ceilings are available in WF official document
- `changeAmount.value` Positives are recorded and negatives are accounted for.
