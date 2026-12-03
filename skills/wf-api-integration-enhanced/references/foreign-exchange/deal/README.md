# Foreign transaction (Deal) module

## Official documentation

- [WorldFirst Developer Document - Deal Overview](https://docs.worldfirst.com/wfdocs/api-sdk/deal_overview)
- [create_a_deal](https://docs.worldfirst.com/wfdocs/api-sdk/create_a_deal) | [query_a_deal](https://docs.worldfirst.com/wfdocs/api-sdk/query_a_deal) | [cancel_a_deal](https://docs.worldfirst.com/wfdocs/api-sdk/cancel_a_deal) | [list_deals](https://docs.worldfirst.com/wfdocs/api-sdk/list_deals) | [list_margin_charge_records](https://docs.worldfirst.com/wfdocs/api-sdk/list_margin_charge_records)

## Endpoints

| Endpoint | Directory | Description | Endpoint |
|------|------|------|----------|
| Create transaction | `create-deal/GUIDE.md` | Execute a FX deal with a valid quote. Supports SPOT/UNFUNDED_SPOT/FORWARD. | `POST /api/open/v1/fx/deals/create` |
| Query transactions | `query-deal/GUIDE.md` | Retrieve complete transaction details through transaction ID, track settlement status | `POST /api/open/v1/fx/deals/query` |
| Cancel transaction | `cancel-deal/GUIDE.md` | Cancel unsettled transactions, PROCESSING status only can be cancelled | `POST /api/open/v1/fx/deals/cancel` |
| Query Transaction List | `list-deals/GUIDE.md` | Query transaction records by page, supporting the creation of time-frame filters by selling/ buying currency, status | `POST /api/open/v1/fx/deals/list` |
| Check bond recovery records | `list-margin-charge-records/GUIDE.md` | Page-by-page query for deposit recovery records for forward transactions, supporting transaction ID, scene, status, create time-frame filters | `POST /api/open/v1/fx/deals/listMarginChargeRecords` |

## Integration

Configure HTTPS and authentication using the [common integration guide](../../common/README.md). Read the endpoint's `GUIDE.md` and adjacent `payloads.schema.json` for request and response rules.

## Implementation notes

### create_a_deal
- `requestId` is required. Use a unique idempotency ID for each create request to prevent duplicate submissions.
- `quoteId` is required. Obtain it from the Quote API and ensure it is valid and unexpired when creating the deal.
- The quote determines the deal type. SPOT settles automatically. UNFUNDED_SPOT and FORWARD require explicit settlement through the Settlement API.
- FORWARD The transaction requires security management, which freezes the initial bond when created
- Forward transactions need to be registered as valid LEI (Legal Agency Identifier)

### query_a_deal
- `id` required, must be a valid transaction created by the current account
- Reply field returns conditionally according to transaction type and status:
  - `creditSupport`: Only FORWARD transactions return
  - `settlementPeriod`: Only UNFUNDED_SPOT and FORWARD transactions return
  - `unSettleBuyAmount` / `unSettleSellAmount`: only UNFUNDED_SPOT/FORWARD returns when the status is PROCESSING/CANCELLED
  - `cancelFeeAmount`: Return only when status is CANCELLED
  - `settledAt`: Return only after settlement
  - `failedAt` / `failureCode` / `failureMessage`: returns only when the status is FAILED

### cancel_a_deal
- `id` Required, the transaction must be in PROCESSING status and belong to the current account
- After cancellation status becomes CANCELLED, `cancelledAt` fill cancel time stamp
- Cancellation fees may be charged according to transaction type (`cancelFeeAmount`)
- UNFUNDED_SPOT and FORWARD will be filled when cancelled `unSettleBuyAmount` and `unSettleSellAmount`
- Transactions settled (SUCCESS) or failed (FAILED) are irrevocable

### list_deals
- All request fields are optional. `limit` defaults to 20 and accepts values from 1 to 100.
- Use cursor pagation: No first transmission `cursor`, follow-up to last response `nextCursor`. `nextCursor` is `null` indicates that it has reached the last page
- `fromCreatedAt` / `toCreatedAt` Maximum Query Range 31 days, extra than the time window to split
- The structure of each transaction in `items` is consistent with the `query_deal` response, reusable `DealRecord` understand
- Reply field returns conditionally by transaction type and status:
  - `creditSupport`: Only FORWARD transactions return
  - `settlementPeriod`: Only UNFUNDED_SPOT and FORWARD transactions return
  - `unSettleBuyAmount` / `unSettleSellAmount`: only UNFUNDED_SPOT/FORWARD returns when the status is PROCESSING/CANCELLED
  - `cancelFeeAmount`: Return only when status is CANCELLED
  - `settledAt`: Return only after settlement
  - `failedAt` / `failureCode` / `failureMessage`: returns only when the status is FAILED
- Use `query_deal`. Batch reconciliations with status track interface when only full details are checked

### list_margin_charge_records
- All request fields are optional. `limit` defaults to 20 and accepts values from 1 to 100.
- Use cursor pagation: No first transmission `cursor`, follow-up to last response `nextCursor`. `nextCursor` is `null` indicates that it has reached the last page
- `fromCreatedAt` / `toCreatedAt` Maximum Query Range 31 days, extra than the time window to split
- Only forward (FORWARD) transactions have a record of collection of deposits, SPOT transactions without a bond
- Reply field returns conditionally with status:
  - `cancelReason` / `cancelledAt`: return only `status` as CANCELLED
  - `succeededAt`: only `status` returns when SUCCESS
  - `closedOutAt`: only `status` returns when CLOSED_OUT
  - `closeOutAt`: Trigger return at strong average
  - `failedAt`: `status` returns when FAILED
  - `dueAt`: Guarantee payment deadline returned (`PENDING` / `OVERDUE` meso-state used to press judgement) when applicable

## Enum reference

### DealType (type of transaction)

| Value | Description |
|------|------|
| `SPOT` | Standard spot transactions, automatic settlement |
| `UNFUNDED_SPOT` | Unfunded spot-off transactions need to be cleared through Settlement API |
| `FORWARD` | Forward transactions, requiring bond and settlement period |

### DealStatus (transaction status)

| Value | Description |
|------|------|
| `PROCESSING` | Transactions in process, awaiting settlement |
| `SUCCESS` | Transactions successfully completed and settled |
| `CANCELLED` | Transactions cancelled by user or system |
| `FAILED` | Transactions failed in processing |

### DealMode (settlement mode)

| Value | Description |
|------|------|
| `FIXED` | Fixed settlement date |
| `FLEXIBLE` | Flexible settlement date |
| `WINDOWED` | Window Settlement Cycle (Requirement `startDate`) |

### MarginScene

| Value | Description |
|------|------|
| `INITIAL_MARGIN` | Initial bond required to create the transaction |
| `ADDITION_MARGIN` | Additional bonds due to market fluctuations |
| `RELEASE_MARGIN` | Bonds released after settlement or cancellation |

### MarginAction (Guardy action)

| Value | Description |
|------|------|
| `FREEZE` | Freezing (locking) deposit funds |
| `UNFREEZE` | Unfrozen (release) bond funds |

### MarginChargeStatus (Secure recovery status)

| Value | Description |
|------|------|
| `PENDING` | Guarantee payments pending processing |
| `OVERDUE` | The bond is overdue and is currently within grace period. |
| `CLOSED_OUT` | Mandatory stowdown due to default |
| `SUCCESS` | Successful recovery or release of bond |
| `FAILED` | Unable to pursue or release bonds |
| `CANCELLED` | The bond is cancelled. |


### MarginCancelReason (Cause of deposit cancellation)

| Value | Description |
|------|------|
| `DEALER_CANCELLED` | Cancel by the trading counter |
| `RELEASE` | Guarantee released after transaction settlement |
| `MARGIN_EXEMPT` | Guarantee waiver |
