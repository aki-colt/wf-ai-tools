# State Report Module

## Official documentation

- [WorldFirst Developer Document - State Report Overview](https://docs.worldfirst.com/wfdocs/api-sdk/statement_report_overview)
- [list_statements](https://docs.worldfirst.com/wfdocs/api-sdk/list_statements) | [query_a_statement](https://docs.worldfirst.com/wfdocs/api-sdk/query_a_statement)

## Endpoints

| Endpoint | Directory | Description | Endpoint |
|------|------|------|----------|
| Query State Details | `query-a-statement/GUIDE.md` | Query complete details of the single statement according to ID | `POST /api/open/v1/statements/query` |
| Query State List | `list-statements/GUIDE.md` | Queries by page status list, supports filtering by transaction type, currency, balance type, time range | `POST /api/open/v1/statements/list` |

## Integration

Configure HTTPS and authentication using the [common integration guide](../../common/README.md). Read the endpoint's `GUIDE.md` and adjacent `payloads.schema.json` for request and response rules.

## Implementation notes

### query_a_statement
- `id` Must be filled, returned with List Statements ID
- `failureCode` and `failureMessage` return only when `status` is `FAIL`
- `feeItemType` returns only when `transactionType` is `CHARGE`
- `exchangeRate` Returns only in transactions involving currency conversion
- `goodsInfo` Return only in transactions involving customs declarations
- `combinedTransactions` returns linkd translation list (e.g. feed deductions, etc.)
- Payer and beneficiory information in `fundFlowDetail` is out of allergies

### list_statements
- Use **♪ Cursor pagination ♪** (cursor-based page), non-traditional page numbers
- `limit` Value range 1-100, required
- First request not to transmit `cursor`, follow-up request to last returned `nextCursor`
- When `nextCursor` is empty, it means it's reached the last page.
- `fromTransactAt` / `toTransactAt` must be used in pairs, with a maximum time span of 100 days
- `transactionTypes`, `currencies`, `balanceTypes` number group type, supports multivalue filtering (OR logic)
- When `balanceTypes` contains `BUDGET_BALANCE`, must be passed into `budgetAccountIds`
- `keyword` Support vague matching of each other's names and comments

## Enum reference

### TransactionType (type of transaction)
- `TRANSFER`: Transfers
- `TRANSFER_REFUND`: Transfers
- `WITHDRAWAL`: Excerpt
- `WITHDRAWAL_REFUND`: Refund
- `CONVERSION`: Currency conversion
- `CONVERSION_DEAL`: Currency conversion (locking exchange rate)
- `CHARGE`: Services
- `CHARGE_REFUND`: Services charge
- `DEDUCTION`: Deductions
- `FUND_COLLECTION`: Collection of funds
- `COLLECTION`: Collections
- `COLLECTION_REFUND`: Collections
- `PAYMENT`: Payments
- `CASH_BACK`: Return
- `TOP_UP`: Fill

### StatementStatus (statement status)
- `INIT`: Created
- `PROCESSING`: Processing
- `PENDING`: To be addressed
- `SUCCESS`: Success
- `FAIL`: Failed
- `REFUNDED`: Refunded

### BalanceType (Case type of balance)
- `NORMAL_BALANCE`: Standard battery balance (default value, used when `balanceTypes` omitted)
- `SAME_NAME_TOP_UP_BALANCE`: Balance of the full value of the same name
- `BUDGET_BALANCE`: Budget account balances to be used in conjunction with `budgetAccountIds`

### FeeItemType (fee item type)
- `OBO_SERVICE_FEE`: On-Behalf-Of services
- `REMIT_SERVICE_FEE`: Fees for basic services for remittances

### FailureCode (Counter of failure code)
- `CURRENCY_NOT_SUPPORT`: not supported
- `CARD_INFO_NOT_MATCH`: Bank card information does not match
- `ORDER_IS_REVERSED`: Order is on the move.
- `ORDER_IS_CLOSED`: Order closed
- `AMOUNT_EXCEED_LIMIT`: Exceeding amount
- `RISK_REJECT`: Wind control refused
- `BALANCE_NOT_ENOUGH`: Insufficient balance (channel side)

### StatementAccountType (account type)
- `WORLDFIRST`: WorldFirst Account
- `BANK_CARD`: bank card
- `VIRTUAL_ACCOUNT`. WorldFirst virtual account (VA).
- `ALIPAY_CN`: Alipay China Wallet
- `MINI_ACCOUNT`: Applet account
- `INST_ACCOUNT`: Institutional accounts
- `INNER_ACCOUNT`: Internal accounts
- `OVO`: OVO Wallet (beneficiory only)
