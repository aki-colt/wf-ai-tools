# State Management Module

## Official documentation

- [WorldFirst Developer Document - Statement](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/statement)
- [inquiryStatementList](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/inquiry_statement_list) | [inquiryStatementDetail](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/inquiry_statement_detail)

## Endpoints

| Endpoint | Directory | Description |
|------|------|------|
| Query State Water Flows | `inquiry-statement-list/` | Queries by page WF account transactions streaming |
| Query State Details | `inquiry-statement-detail/` | Query details of the specified stateflow |

## Typical call process

1. Call `inquiryStatementList` to get status stream list, get `accountingBizNo`
2. Get single-flow details using `accountingBizNo` for callers `inquiryStatementDetail`

## Implementation notes

- `pageSize` Fixed to 10, no caller changes allowed
- `pageNumber` Scope 1-50
- When `fuzzyName` is empty, the interval between `startTime` and `endTime` does not exceed 100 days
- Time format: ISO 8601 with timezone, e.g. `2024-01-01T00:00:00+08:00`
- `inquiryStatementDetail` `accountingBizNo` must be obtained through `inquiryStatementList`

## Integration

Press [common integration guide](../common/README.md) Configure HTTPS and authenticate, and open the target `GUIDE.md` with `payloads.schema.json` from the interface list.
