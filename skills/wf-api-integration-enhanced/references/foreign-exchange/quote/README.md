# Foreign exchange quite (Quote) module

## Official documentation

- [WorldFirst Developer Document - Quote Overview](https://docs.worldfirst.com/wfdocs/api-sdk/quote_overview)
- [query_rates](https://docs.worldfirst.com/wfdocs/api-sdk/query_rates) | [query_rate_history](https://docs.worldfirst.com/wfdocs/api-sdk/query_rate_history) | [create_a_quote](https://docs.worldfirst.com/wfdocs/api-sdk/create_a_quote)

## Endpoints

| Endpoint | Directory | Description | Endpoint |
|------|------|------|----------|
| Query in real time | `query-rates/GUIDE.md` | Batch query real time for one or more currencies | `POST /api/open/v1/fx/rates/query` |
| Query History | `query-rate-history/GUIDE.md` | Queries the history of the specified currency over time | `POST /api/open/v1/fx/rates/queryHistory` |
| Create binding quite | `create-quote/GUIDE.md` | Create a binding FX quote and lock the exchange rate for a later deal. | `POST /api/open/v1/fx/quotes/create` |

## Integration

Configure HTTPS and authentication using the [common integration guide](../../common/README.md). Read the endpoint's `GUIDE.md` and adjacent `payloads.schema.json` for request and response rules.

## Implementation notes

### query_rates
- `rateConditions` Required, supports up to 50 query conditions
- `sellAmount` and `buyAmount` in each condition provide at least one, and only one side contains `value`
- Optional `settlementDate` parameter to query exchange rate for a particular settlement date
- The response `rateDetails` list order is consistent with the request `rateConditions` order

### query_rate_history
- `sellCurrency`, `buyCurrency`, `startTime`, `endTime` are required
- Time-frame use ISO 8601 format (UTC)
- Returns history by hour particle size, maximum 720 records
- The `currentRate` field returns the most recent exchange rate when the query range contains the current time

### create_a_quote
- `dealType` Required, supports `SPOT`, `UNFUNDED_SPOT`, `FORWARD` three types
- `sellAmount` and `buyAmount` provide at least one, and only one side contains `value`
- `FORWARD` type must provide `creditSupport` (Guardy information) and `settlementPeriod` (settlement cycle)
- The `UNFUNDED_SPOT` and `FORWARD` types must be provided `settlementPeriod`
- `SPOT` Type prohibited provision `settlementPeriod`
- Quote has value period (`expiresAt`), must use `quoteId` to create a transaction before expiry

## Enum reference

### DealType (type of transaction)
- `SPOT`: Standard spotter, automatic settlement
- `UNFUNDED_SPOT`: Unfunded spot-off transactions, requiring explicit settlement
- `FORWARD`: Forward transactions, requiring bond and settlement period

### SettlementMode (settlement mode)
- `FIXED`: Fixed settlement date
- `FLEXIBLE`: Flexible settlement date
- `WINDOWED`: Window clearing cycle (required `startDate`)
