# Card transactions (Transactions) module

Official specification: [Overview](https://docs.worldfirst.com/wfdocs/api-sdk/transactions_overview). Check date: 2026-11-18.

## Endpoints

| Endpoint | GUIDE Path | Endpoint |
|---|---|---|
| `list_card_transactions` | [list-card-transactions/GUIDE.md](list-card-transactions/GUIDE.md) | `POST /api/open/v1/issuing/transactions/list` |

## Integration workflow and scope

- This module is a card transaction (payment/ refund) query, not foreign exchange Deal or State Reporting.
- limit/fromCreatedAt/toCreatedAt required, limited to 1-100 (recommended 10) for a time frame not exceeding 100 days. Time string retention ISO 8601 time zone.
- `statuses` accepts up to 9 values and `budgetAccountIds` up to 50 IDs. `cardNo` accepts the last four digits or the full 16-digit number. Keep full card numbers out of logs.
- Keep the query condition constant by page, using the server end nextCursor. Stops empty. tradeAmount/inAmount/outAmount uses memor crisis units, does not use floating points. exchangeRate The official type is String.
- CARD_REFUND indicates that the original status cannot be classified as success or failure for unconnected transaction refund. Part of cancellation/ part of refund is to be retained. updatedAt Only on Webhook snapshot returns, this interface does not require it to be non-empty.

## Integration

Configure HTTPS and authentication using the [common integration guide](../../common/README.md). Read the endpoint's `GUIDE.md` and adjacent `payloads.schema.json` for request and response rules.

## Enum reference


### TransactionStatus

|  |  |
| --- | --- |
| **Value** | **Description** |
| `WAITING_DEDUCT` | Awaiting deduction. |
| `PROCESSING` | Processing. |
| `WAITING_CLEARANCE` | Awaiting clearance. |
| `SUCCESS` | Transaction succeeded. |
| `FAILED` | Transaction failed. |
| `PARTIAL_CANCELLED` | Partial authorization cancelled. |
| `CANCELLED` | Authorization cancelled. |
| `PARTIAL_REFUNDED` | Partially refunded. |
| `REFUNDED` | Refunded. |

### BillType

|  |  |
| --- | --- |
| **Value** | **Description** |
| `CARD_PAYMENT` | Card payment. |
| `CARD_REFUND` | Card refund. |

### PayerBalanceType

|  |  |
| --- | --- |
| **Value** | **Description** |
| `NORMAL_BALANCE` | Standard balance. |
| `SAME_NAME_TOP_UP_BALANCE` | Same-name top-up balance. |
| `BUDGET_BALANCE` | Budget balance. |
