# Foreign exchange settlement module

## Official documentation

- [WorldFirst Developer Document - Setlement Overview](https://docs.worldfirst.com/wfdocs/api-sdk/settlement_overview)
- [create_a_settlement](https://docs.worldfirst.com/wfdocs/api-sdk/create_a_settlement) | [query_a_settlement](https://docs.worldfirst.com/wfdocs/api-sdk/query_a_settlement) | [list_settlements](https://docs.worldfirst.com/wfdocs/api-sdk/list_settlements)

## Endpoints

| Endpoint | Directory | Description | Endpoint |
|------|------|------|----------|
| Create Settlement | `create-settlement/GUIDE.md` | Launch FX Settlement, SPOT Use quoteId, FORWARD/UNFUNDED_SPOT Use dealId | `POST /api/open/v1/fx/settlements/create` |
| Query Settlement | `query-settlement/GUIDE.md` | Retrieve complete settlement details by clearing ID, track settlement status | `POST /api/open/v1/fx/settlements/query` |
| Query Settlement List | `list-settlements/GUIDE.md` | Query the settlement record by page, supporting the creation of time-frame filters by transaction ID, currency, status | `POST /api/open/v1/fx/settlements/list` |

## Integration

Configure HTTPS and authentication using the [common integration guide](../../common/README.md). Read the endpoint's `GUIDE.md` and adjacent `payloads.schema.json` for request and response rules.

## Implementation notes

### create_a_settlement
- `requestId` is required. Use a unique idempotency ID for each settlement request to prevent duplicate submissions.
- For SPOT settlement, provide `quoteId`. Omit `dealId`, `sellAmount`, and `buyAmount`.
- For FORWARD or UNFUNDED_SPOT settlement, provide `dealId` and exactly one of `sellAmount` and `buyAmount`. Omit `quoteId`.
- FORWARD and UNFUNDED_SPOT specify the expected settlement date through `settlementDate` (YYYY-MM-DD, UTC)
- `beneficiary`, where `beneficiaryId` and `accountType` (BANK_ACCOUNT) require
- `reference` and `memo` are optional field notes for business reconciliations and transactions, respectively

### query_a_settlement
- `id` Required, must be a valid settlement created by the current account
- Reply field returns conditionally according to settlement status:
  - `dealId`: FORWARD and UNFUNDED_SPOT settlements only return
  - `beneficiary`: only returns when bank account is raised
  - `feeAmount`: Responds to `Amount` objects at the top, meaning settlement feed. Consequences to string fields `memo`
  - `settledAt`: Only return after settlement has been successful
  - `failedAt` / `failureCode` / `failureMessage`: returns only when the status is FAILED

### list_settlements
- All request fields are optional. `limit` defaults to 20 and accepts values from 1 to 100.
- Use cursor pagation: No first transmission `cursor`, follow-up to last response `nextCursor`. `nextCursor` is `null` indicates that it has reached the last page
- `fromCreatedAt` / `toCreatedAt` Maximum query span 30 days, extra than the time window to split
- Checks all settlements of a forward/unfunded transaction by pressing `dealId` for settlement reconciliation
- Conditional response fields. `dealId` and `settlementDate` apply only to FORWARD/UNFUNDED_SPOT. `beneficiary` applies only to bank account withdrawals. `feeAmount` applies only to FORWARD/UNFUNDED_SPOT and bank account withdrawals. `settledAt` applies only to SUCCESS. `failedAt`, `failureCode`, and `failureMessage` apply only to FAILED.
- Use `query_settlement`. Batch reconciliations with status track interface when only full details are checked

## Enum reference

### SettlementStatus (states settled)
- `PROCESSING`: Settlement in process
- `SUCCESS`: Settlement successfully completed
- `FAILED`: Settlement failed

### SettlementAccountType (beneficial account type)
- `BANK_ACCOUNT`: bank account, only this type is currently supported

### Associated DealType (transaction type)
- `SPOT`: Immediate transaction, automatic settlement (created through quoteId)
- `UNFUNDED_SPOT`: Unfunded spot-to-end transactions to be settled (created through dealId)
- `FORWARD`: Forward transactions, with open settlement (created through dealId)
