# Account Management Module

## Official documentation

- [WorldFirst Developer Document - Account](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/account)
- [inquiryAccount](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/inquiry_account) | [inquiryBalance](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/inquiry_balance) | [inquiryAvailableQuota](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/inquiry_available_quota) | [inquirySubuser](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/inquiry_subuser) | [inquiryStore](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/inquiry_store) | [notifyVostro](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/notify_vostro) | [notifyBalanceChange](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/notify_balance_change)

## Endpoints

| Endpoint | Directory | Description |
|------|------|------|
| Query account information | `inquiry-account/` | Query WF account information, including account type, account number, active status, currency, bank account etc. |
| Query balance | `inquiry-balance/` | Query WF account balances, supporting filtering by currency and balance type |
| Query FX level | `inquiry-available-quota/` | Search for declared FX level, supporting four cumulative approaches |
| Query Sub-account Information | `inquiry-subuser/` | Query WorldFirst Main Account and sub-account information, support page break |
| Query store information | `inquiry-store/` | Query store information and shop-associated account information, support page break |
| Fill Notification | `notify-vostro/` | Receive multi-mile collection/arrival notifications (WF integrator) |
| Notification of changes in balance | `notify-balance-change/` | Receive callback notifications of changes in the accounts of the millions of miles of exchange balances (WF  integrator) |

## Implementation notes

### inquiryAccount
- `accountType` for required field, support `RECEIVE_ACCOUNT`, `VIRTUAL_ACCOUNT`, `ALIPAY_WALLET`, `ALIPAY_SHADOW_WALLET`, `ALIPAY_ORIGIN_WALLET`
- `RECEIVE_ACCOUNT` / `ALIPAY_WALLET` time `referenceCustomerId` required
- `VIRTUAL_ACCOUNT` Time to fill `accessToken`
- `ALIPAY_SHADOW_WALLET` Time to fill `accountId`

### inquiryBalance
- `currencyList` returns all currency balances when empty
- `balanceTypes` Support `NORMAL_BALANCE` (default), `SAME_NAME_TOP_UP_BALANCE`, `BUDGET_BALANCE`
- When `balanceTypes` contains `BUDGET_BALANCE`, `budgetAccountId` required
- Balance `value` is an integer of minutes crisis units (e.g. USD 100.00  value= 10000)

### inquiryAvailableQuota
- Support four cumulative approaches: `USER_ID`, `RECEIVING_ACCOUNT`, `VIRTUAL_ACCOUNT`, `BENEFICIARY`
- `BENEFICIARY` Mode `tradeType` required (`GOODS` or `SERVICE`)

### inquirySubuser
- `pageSize` and `pageNumber` are required, `pageNumber` Start with 1
- Only **Main account** Callable, sub-account call will return `USER_ACCOUNT_NOT_PRIMARY`
- `primaryUserInformation` returns main account information, `userInformations` returns the current page sub-account list
- Sub-account Use `userNickName` field for nicknames and main account use `userName` field

### inquiryStore
- `pageSize` and `pageNumber` are required, `pageNumber` Start with 1
- `authorizedStatus` Value taken as `AUTHORIZED` (authorized) or `NEVER_AUTHORIZED` (unauthorized)
- The `AccountInfo` structure in `accountInformation` is consistent with the return of the `inquiryAccount` interface and contains bank account details
- `accountType` Support `RECEIVE_ACCOUNT`, `VIRTUAL_ACCOUNT`, `ALIPAY_WALLET`

### notifyVostro
- **webhook notification interface** (WF  integrator), non-active call for interfaces
- The integrator uses `fundingId` as the idempotency key for deduplication.
- `balanceResult.resultCode` Values: `SUCCESS` (advance successful), `REFUND` (refund successful)
- Integrator needs to return a successful response, otherwise WorldFirst will try again up to 7 times (spacing: 2 minutes, 10 minutes, 10 minutes, 1 hour, 2 hours, 6 hours, 15 hours)
- `balanceChangeAmount.value` Integer number of minutes crisis units

### notifyBalanceChange
- **webhook notification interface** (WF  integrator), non-active call for interfaces
- `notifySequence` For the notification time series, integrator can be used to sort and weigh
- `balanceChangeLogs` is a list of balances change records, each record contains a moving amount, a real-time balance, a transaction type, etc.
- `transactionAmount.value` Positives are recorded and negatives are accounted for.
- `transactionType` Common extract: `TRANSFER`, `WITHDRAWAL`, `COLLECTION`, `CONVERSION`, `CHARGE` et al.
- Integrator needs to return a successful response, otherwise WorldFirst will try again up to 7 times (spacing: 2 minutes, 10 minutes, 10 minutes, 1 hour, 2 hours, 6 hours, 15 hours)

## Integration

Press [common integration guide](../common/README.md) Configure HTTPS and authenticate, and open the target `GUIDE.md` with `payloads.schema.json` from the interface list.
