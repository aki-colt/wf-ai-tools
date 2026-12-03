# Foreign exchange reference data (Reference) module

## Official documentation

- [WorldFirst Developer Document - Reference Overview](https://docs.worldfirst.com/wfdocs/api-sdk/reference_overview)
- [query_trading_calendar](https://docs.worldfirst.com/wfdocs/api-sdk/query_trading_calendar) | [query_supported_currencies](https://docs.worldfirst.com/wfdocs/api-sdk/query_supported_currencies)

## Endpoints

| Endpoint | Directory | Description | Endpoint |
|------|------|------|----------|
| Query transaction calendar | `query-calendar/GUIDE.md` | Query for the date of the available transaction or settlement within the date of the specified currency pair and type of transaction | `POST /api/open/v1/fx/references/queryCalendar` |
| Query Support Currency | `query-supported-currencies/GUIDE.md` | Query FX list of currency pairs supported by transactions, filtered by transaction type | `POST /api/open/v1/fx/references/queryCurrencies` |

## Integration

Configure HTTPS and authentication using the [common integration guide](../../common/README.md). Read the endpoint's `GUIDE.md` and adjacent `payloads.schema.json` for request and response rules.

## Implementation notes

### query_trading_calendar
- `dealType`, `startDate`, `endDate`, `buyCurrency`, `sellCurrency` are required
- `calendarType` is optional field, default is `DEAL_CALENDAR` (transaction calendar)
- `startDate` and `endDate` in `YYYY-MM-DD`(UTC), `startDate` must be earlier than `endDate`
- `buyCurrency` and `sellCurrency` follow ISO standard three-letter currency codes
- `dealType` Valid value: `SPOT` (immediate), `UNFUNDED_SPOT` (no immediate funding), `FORWARD` (remote)
- `calendarType` Valid value: `DEAL_CALENDAR` (transaction calendar, default), `SETTLEMENT_CALENDAR` (settlement calendar)
- The response field `availableDates` contains date strings in `YYYY-MM-DD` format.

### query_supported_currencies
- `dealType` required, valid value: `SPOT`, `UNFUNDED_SPOT`, `FORWARD`
- Response `currencyPairs` is a list of `CurrencyPair`, each consisting of `sellCurrency`+`buyCurrency`, which is a three-letter code for ISO 4217
- Before creating a quote (`create_quote`), use this endpoint to check whether the currency pair is supported.
- This interface is a reference data query, no page break, one-time return of all matching currencies

## Enum reference

### DealType (type of transaction)
- `SPOT`: Immediate transaction calendar
- `UNFUNDED_SPOT`: Unfunded spotter calendar
- `FORWARD`: Forward transaction calendar

### CalendarType (Calendar type)
- `DEAL_CALENDAR`: transaction calendar, display date to create transaction (default)
- `SETTLEMENT_CALENDAR`: Settlement calendar, displaying the date when the settlement can be completed
