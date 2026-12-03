# Trade order (Trade Organisations) module

## Official documentation

- [WorldFirst Developer Document - Trade Organisations Overview](https://docs.worldfirst.com/wfdocs/api-sdk/trade_orders_overview)
- [submit_trade_orders](https://docs.worldfirst.com/wfdocs/api-sdk/submit_trade_orders) | [query_trade_orders](https://docs.worldfirst.com/wfdocs/api-sdk/query_trade_orders) | [query_available_settlement_quota](https://docs.worldfirst.com/wfdocs/api-sdk/query_available_settlement_quota)

> **Important hints**: This interface is restricted to approved businesses. Please contact us for approval, and we will tailor your solutions.

## Endpoints

| Endpoint | Directory | Description | Endpoint |
|------|------|------|----------|
| Presented to trade | `submit-trade-orders/GUIDE.md` | Submit B2B/B2C trade order for association to pay or accumulate CNY cross-border settlement | `POST /api/open/v1/tradeOrders/submit` |
| Query for Trade | `query-trade-orders/GUIDE.md` | Process status and results submitted to trade order according to batch ID query | `POST /api/open/v1/tradeOrders/query` |
| Query amount available for settlement | `query-quota/GUIDE.md` | Query the remaining CNY settlement amount under specified currency and cumulative mode | `POST /api/open/v1/tradeOrders/queryQuota` |

## Integration

Configure HTTPS and authentication using the [common integration guide](../../common/README.md). Read the endpoint's `GUIDE.md` and adjacent `payloads.schema.json` for request and response rules.

## Implementation notes

### submit_trade_orders
- `batchRequestId` is the idempotency key. Use a unique value, such as UUID, per request. Reuse it on retries to prevent duplicate submissions.
- `tradeOrders` List up to 100, at least 1
- The `goods` list of [a] for each order is up to 200, at least 1
- `shipping` required at `tradeCategory` as `GOODS`
- Synchronization returns `status = ACCEPTED`, the final result is to be Queries via the query interface

### query_trade_orders
- For `id`, use the batch ID returned by the submit endpoint.
- When `status` is `COMPLETED`, `tradeOrders` contains the final outcome of each order
- `remainingAmount` returns only in query response, indicating the balance of the orderable amount

### query_available_settlement_quota
- `quotaAccumulationMethod` Do not transmit when entering `USER_ID`, query the amount of all cumulative entities
- `tradeCategory` Required only when searching for the level of beneficiary
- `availableQuotas` returns up to 100

## Enum reference

### SceneCode (business scene code)
- `PAY_INTO_CHINA`: B2C CNY Settlement of entry into China, used to accumulate entry CNY Settlement amount
- `B2B_FUNDS_ASSOCIATION`: B2B Financial association, linking B2B funds or credit notices to trade order

### QuotaAccumulationMethod (Accumulation of amounts)
- `USER_ID`: WorldFirst Account ID
- `GLOBAL_ACCOUNT`: WorldFirst Global account number (virtual account)
- `RECEIVING_ACCOUNT`: WorldFirst Remitting account number
- `BENEFICIARY_ID`: The only identifier of the beneficiary (external allocation at the time of the creation of the beneficiary ID)
- `BATCH_NO`: External batch number
- `DEPOSIT_ID`: B2B Deposit / Collection ID

### BatchStatus (Batch status)
- `ACCEPTED`: lot received and stored, submit (sync) and query returned
- `PROCESSING`: All trades in the batch order is being processed
- `COMPLETED`: All trades in the batch order processed, query and webhook returned

### TradeCategory (Category of trade)
- `GOODS`: Trade in goods
- `SERVICE`: Trade in services

### OrderDirection (Fund orientation)
- `CREDIT`: Collection (inbound)
- `DEBIT`: Outbound refund

### OrderStatus (order status)
- `ACCEPTED`: Trade order accepted settlement declaration, submit and query returned
- `TRADE_AMOUNT_OVER_LIMIT`: Trade overvalued, order filtered silently, returned only submit
- `AVAILABLE`: Order can be used for settlement, amount accumulated successfully, only query returns
- `REJECTED`: rejection of order (value exceeded or failed to verify), only query returns
- `PARTIAL_DECLARED`: Settlement amount partially consumed, only query returns
- `DECLARED`: The settlement is fully consumed, only query returns

### LogisticsMode (logistics mode)
- `DROPSHIPPING`: Payout, the seller doesn't have it, the supplier delivers it directly to the buyer
- `REGULAR_MODE`: General logistics model
