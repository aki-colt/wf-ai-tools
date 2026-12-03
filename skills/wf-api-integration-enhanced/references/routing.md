# Enhanced API routing

## Quick decision tree

Identify the business operation, then select its module. Read the module README to find the specific endpoint.

```
Integrate with the WorldFirst Enhanced API
        |
        +-- OAuth authorization or token management? --> Authorization Module (authorization/oauth2)
        |       |
        |       +-- Start browser-based OAuth authorization? --> authorize
        |       +-- Exchange an authorization code or refresh token for an access token? --> request_a_token
        |       +-- Revoke an access token? --> revoke_a_token
        |
        +-- Manage batch payouts? --> Batch Payouts (payouts/batch-payouts)
        |       |
        |       +-- create_a_batch_payout
        |       +-- add_items_to_a_batch_payout
        |       +-- remove_items_from_a_batch_payout
        |       +-- list_batch_payout_items
        |       +-- calculate_a_batch_payout
        |       +-- submit_a_batch_payout
        |       +-- query_a_batch_payout
        |       +-- delete_a_batch_payout
        |       +-- cancel_a_batch_payout
        |
        +-- Manage cards? --> Cards Management (issuing/cards-management)
        |       |
        |       +-- create_a_card
        |       +-- query_a_card
        |       +-- list_cards
        |       +-- query_card_sensitive_info
        |       +-- update_a_card
        |
        +-- List card transactions? --> Transactions (issuing/transactions)
        |       |
        |       +-- list_card_transactions
        |
        +-- Generate or download a report? --> Download Report (reporting/download-report)
        |       |
        |       +-- create_a_report
        |       +-- query_a_report
        |       +-- list_reports
        |
        +-- Handle a request for information (RFI)? --> Request for Information (supporting-service/request-for-information)
        |       |
        |       +-- retrieve_an_rfi
        |       +-- response_to_an_rfi
        |       +-- list_rfis
        |
        +-- Query balances or their history? --> Balance Module accounts/balance
        |       |
        |       +-- Query the current account balance? --> query_balance
        |       +-- List balance history? --> list_balance_history
        |
        +-- Manage global accounts? --> Global Receiving Account Module (accounts/global-accounts)
        |       |
        |       +-- Create a global account? --> create_a_global_account
        |       +-- Get details of a global account? --> query_a_global_account
        |       +-- List all global accounts? --> list_global_accounts
        |       +-- Update global account information? --> update_a_global_account
        |       +-- Close the global account? --> close_a_global_account
        |
        +-- Query deposits? --> Deposit Module receiving/deposits
        |       |
        |       +-- Get details of a deposit? --> query_deposit
        |       +-- List deposits with pagination? --> list_deposits
        |
        +-- Query account statements or transaction records? --> Billing Module (reporting/statement-report)
        |       |
        |       +-- List statements with pagination? --> list_statements
        |       +-- Query for individual statement details? --> query_a_statement
        |
        +-- Manage connected accounts? --> Secondary Business Management Module (connected/connected-accounts)
        |       |
        |       +-- Create a connected account? --> create_a_connected_account
        |       +-- Get details of a connected account? --> query_a_connected_account
        |       +-- List connected accounts? --> list_connected_accounts
        |
        +-- Get exchange rates or create a quote? --> Foreign exchange Qote Module (foreign-exchange/quote)
        |       |
        |       +-- Query real-time rates in bulk? --> query_rates
        |       +-- Get historical FX rates? --> query_rate_history
        |       +-- Create a binding quote? --> create_quote
        |
        +-- Manage FX deals? --> Foreign transaction module (foreign-exchange/deal)
        |       |
        |       +-- Create a deal? --> create_deal
        |       +-- Get details of a deal? --> query_deal
        |       +-- Cancel the deal? --> cancel_deal
        |       +-- List deals with pagination? --> list_deals
        |       +-- List margin charge records? --> list_margin_charge_records
        |
        +-- Manage FX settlements? --> Foreign exchange settings module (foreign-exchange/settlement)
        |       |
        |       +-- Create a settlement? --> create_settlement
        |       +-- Get details of a settlement? --> query_settlement
        |       +-- List settlements with pagination? --> list_settlements
        |
        +-- Query for foreign exchange reference data (transaction calendar, etc.)? --> Foreign exchange reference data module (foreign-exchange/reference)
        |       |
        |       +-- Get a trading or settlement calendar? --> query_calendar
        |       +-- List supported currency pairs? --> query_supported_currencies
        |
        +-- Upload or download files (open account/ KYC materials etc.)? --> File Module (supporting-service/file-upload-download)
        |       |
        |       +-- Uploading files (base64 encoding)? --> upload_a_file
        |       +-- Get a temporary download link for the file? --> download_a_file
        |
        +-- Create or download a confirmation letter? --> Confirmation letter module (supporting-service/confirmation-letters)
        |       |
        |       +-- Create confirmation download task (transaction certificate/account validation letter)? --> create_a_confirmation_letter
        |       +-- Query confirmation task status and download links? --> query_a_confirmation_letter
        |
        +-- Submit or query trade order? --> Trade order module (supporting-service/trade-orders)
        |       |
        |       +-- Submit a trade order? --> submit_trade_orders
        |       +-- Query trade order batch processing status? --> query_trade_orders
        |       +-- Query available settlement quota? --> query_quota
        |
        +-- Manage cardholders? --> Sent Module (issuing/cardholders)
        |       |
        |       +-- Register a cardholder and submit KYC documentation? --> create_a_cardholder
        |       +-- Get cardholder details and review status? --> query_a_cardholder
        |       +-- List cardholders with pagination? --> list_cardholders
        |       +-- Delete a cardholder? --> delete_a_cardholder
        |
        +-- Manage card budget accounts? --> Amount Management Module issuing/budget
        |       |
        |       +-- Create a budget account? --> create_a_budget
        |       +-- Query budget account details and multi-currency balances? --> query_a_budget
        |       +-- List all budget accounts? --> list_budgets
        |       +-- Move funds from the balance account to a budget? --> deposit_to_a_budget
        |       +-- Withdraw from a budget to the balance account? --> withdraw_from_a_budget
        |       +-- Get end-of-day balances and daily fund flows? --> list_daily_balances
        |
        +-- Configure 3DS OTP notifications? --> OTP Configuration management module issuing/otp-management
        |       |
        |       +-- Get the API notification preference for OTPs? --> query_otp_config
        |       +-- Update the API notification preference for OTPs? --> update_otp_config
        |
        +-- Manage beneficiaries or initiate a payout? --> Payouts Classification
                |
                +-- Manage beneficiaries? --> Payee Module (payouts/beneficiaries)
                |       |
                |       +-- Get a beneficiary field template? --> query_beneficiary_template
                |       +-- Create a beneficiary? --> create_a_beneficiary
                |       +-- Get beneficiary details? --> query_a_beneficiary
                |       +-- List beneficiaries? --> list_beneficiaries
                |       +-- Update a beneficiary? --> update_a_beneficiary
                |       +-- Delete a beneficiary? --> delete_a_beneficiary
                |       +-- Validate beneficiary data? --> validate_a_beneficiary
                |
                +-- Create or query a payout? --> Single Payment Module (payouts/payouts)
                        |
                        +-- Preview payout fees and exchange rates? --> consult_a_payout
                        +-- Start payout? --> create_a_payout
                        +-- Query for payout status? --> query_a_payout
```

## Scenario keywords

Use these keywords to select a module, then read its README. Give priority to specific operations such as batch payouts, card transactions, report downloads, and requests for information. If several modules could match, clarify the business operation with the user.

| Keywords and operation names | Module |
| --- | --- |
| batchPayouts, bulk payments, payroll batches, batch approval, `create_a_batch_payout`, `add_items_to_a_batch_payout`, `remove_items_from_a_batch_payout`, `list_batch_payout_items`, `calculate_a_batch_payout`, `submit_a_batch_payout`, `query_a_batch_payout`, `delete_a_batch_payout`, `cancel_a_batch_payout` | Batch payouts (payouts/batch-payouts) |
| open or issue a card, freeze or unfreeze, cancel a card, spending limits, sensitive card details, CVV, `create_a_card`, `query_a_card`, `list_cards`, `query_card_sensitive_info`, `update_a_card` | Card management (issuing/cards-management) |
| card payments, card refunds, transaction types, CARD_PAYMENT, CARD_REFUND, `list_card_transactions` | Card transactions (issuing/transactions) |
| create or export a report, report task, CSV, PDF, XLSX, `create_a_report`, `query_a_report`, `list_reports` | Report downloads (reporting/download-report) |
| RFI, supporting documents, compliance questions, KYC or CDD follow-up, `retrieve_an_rfi`, `response_to_an_rfi`, `list_rfis` | Requests for information (supporting-service/request-for-information) |
| authorization, authCode, access token, refresh token, permissions, callback, token revocation, `authorize`, `request_a_token`, `revoke_a_token` | OAuth (authorization/oauth2) |
| available balance, currency balances, balance movements, balance history, `query_balance`, `list_balance_history` | Balances (accounts/balance) |
| receiving account, global collection, opening or closing a global account, account nickname, `create_a_global_account`, `query_a_global_account`, `list_global_accounts`, `update_a_global_account`, `close_a_global_account` | Global accounts (accounts/global-accounts) |
| incoming funds, credit records, source amount, deposit status or refund, `query_deposit`, `list_deposits` | Deposits (receiving/deposits) |
| beneficiary or payee, bank details, wallet details, beneficiary template, validation, `create_a_beneficiary`, `query_a_beneficiary`, `list_beneficiaries`, `update_a_beneficiary`, `delete_a_beneficiary`, `validate_a_beneficiary`, `query_beneficiary_template` | Beneficiaries (payouts/beneficiaries) |
| payout consultation, FX quote, cross-currency payout, payout status, `consult_a_payout`, `create_a_payout`, `query_a_payout` | Single payouts (payouts/payouts) |
| linked account, merchant onboarding, KYC, KYB, referenceAccountId, `create_a_connected_account`, `query_a_connected_account`, `list_connected_accounts` | Connected accounts (connected/connected-accounts) |
| statements, reconciliation, ledger entries, transaction records, `list_statements`, `query_a_statement` | Statements (reporting/statement-report) |
| currency pair, live or historical rates, binding quote, spot or forward deal quote, `query_rates`, `query_rate_history`, `create_quote` | FX quotes (foreign-exchange/quote) |
| create or cancel an FX deal, deal status, margin release or call, MarginScene, MarginChargeStatus, CLOSED_OUT, `create_deal`, `query_deal`, `cancel_deal`, `list_deals`, `list_margin_charge_records` | FX deals (foreign-exchange/deal) |
| settlement status, settle an FX deal, settlement reconciliation, SPOT, FORWARD, UNFUNDED_SPOT, `create_settlement`, `query_settlement`, `list_settlements` | FX settlements (foreign-exchange/settlement) |
| available dates, trading day, settlement day, DEAL_CALENDAR, SETTLEMENT_CALENDAR, calendarType, supported currencies, `query_calendar`, `query_supported_currencies` | FX reference data (foreign-exchange/reference) |
| Base64 content, fileContent, fileName, fileId, downloadUrl, KYC document, account-opening attachment, `upload_a_file`, `download_a_file` | File uploads and downloads (supporting-service/file-upload-download) |
| transaction confirmation, account verification, STATEMENT_DETAIL_LETTER, ACCOUNT_VERIFICATION_LETTER, statementId, globalAccountId, electronicallySigned, downloadUrl, failureCode, `create_a_confirmation_letter`, `query_a_confirmation_letter` | Confirmation letters (supporting-service/confirmation-letters) |
| B2B or B2C trade, settlement quota, quotaAccumulation, sceneCode, tradeCategory, GOODS, SERVICE, referenceOrderNo, batchRequestId, `submit_trade_orders`, `query_trade_orders`, `query_quota` | Trade orders (supporting-service/trade-orders) |
| register or remove cardholder, identity documents, KYC review, CardholderType, CardholderStatus, INDIVIDUAL, EMPLOYEE, SHAREHOLDER, `create_a_cardholder`, `query_a_cardholder`, `list_cardholders`, `delete_a_cardholder` | Cardholders (issuing/cardholders) |
| budget account, fund transfer, multi-currency balances, balanceAmounts, balanceType, NORMAL_BALANCE, SAME_NAME_TOP_UP_BALANCE, endOfDayBalance, daily fund flow, `create_a_budget`, `query_a_budget`, `list_budgets`, `deposit_to_a_budget`, `withdraw_from_a_budget`, `list_daily_balances` | Budgets (issuing/budget) |
| OTP, 3DS, one-time password, notification delivery, otpApiNotifyPreference, OtpApiNotifyPreference, ON, OFF, `query_otp_config`, `update_otp_config` | OTP management (issuing/otp-management) |

## Module and endpoint index

Open the module README for the endpoint guides. The adjacent `payloads.schema.json` provides payload fields and descriptions. Guides cover API calls, examples, and error handling.

| Modules | Directory | Endpoint |
|------|------|------|
| Volume payments | [payouts/batch-payouts](payouts/batch-payouts/README.md) | create_a_batch_payout, add_items_to_a_batch_payout, remove_items_from_a_batch_payout, list_batch_payout_items, calculate_a_batch_payout, submit_a_batch_payout, query_a_batch_payout, delete_a_batch_payout, cancel_a_batch_payout |
| card management | [issuing/cards-management](issuing/cards-management/README.md) | create_a_card, query_a_card, list_cards, query_card_sensitive_info, update_a_card |
| State Management | [issuing/transactions](issuing/transactions/README.md) | list_card_transactions |
| Report Download | [reporting/download-report](reporting/download-report/README.md) | create_a_report, query_a_report, list_reports |
| Supporting information RFI | [supporting-service/request-for-information](supporting-service/request-for-information/README.md) | retrieve_an_rfi, response_to_an_rfi, list_rfis |
| Delegation of authority | [authorization/oauth2](authorization/oauth2/README.md) | authorize, request_a_token, revoke_a_token |
| Balance | [accounts/balance](accounts/balance/README.md) | query_balance, list_balance_history |
| Global recording account | [accounts/global-accounts](accounts/global-accounts/README.md) | create_a_global_account, query_a_global_account, list_global_accounts, update_a_global_account, close_a_global_account |
| Conned account management | [connected/connected-accounts](connected/connected-accounts/README.md) | create_a_connected_account, query_a_connected_account, list_connected_accounts |
| Deposits | [receiving/deposits](receiving/deposits/README.md) | query_deposit, list_deposits |
| Beneficiary | [payouts/beneficiaries](payouts/beneficiaries/README.md) | query_beneficiary_template, create_a_beneficiary, query_a_beneficiary, list_beneficiaries, update_a_beneficiary, delete_a_beneficiary, validate_a_beneficiary |
| Single payment | [payouts/payouts](payouts/payouts/README.md) | consult_a_payout, create_a_payout, query_a_payout |
| Account | [reporting/statement-report](reporting/statement-report/README.md) | list_statements, query_a_statement |
| Foreign exchange quite | [foreign-exchange/quote](foreign-exchange/quote/README.md) | query_rates, query_rate_history, create_quote |
| Foreign transaction | [foreign-exchange/deal](foreign-exchange/deal/README.md) | create_deal, query_deal, cancel_deal, list_deals, list_margin_charge_records |
| Foreign exit setlement | [foreign-exchange/settlement](foreign-exchange/settlement/README.md) | create_settlement, query_settlement, list_settlements |
| Foreign exchange reference data | [foreign-exchange/reference](foreign-exchange/reference/README.md) | query_calendar, query_supported_currencies |
| File Upload/Download | [supporting-service/file-upload-download](supporting-service/file-upload-download/README.md) | upload_a_file, download_a_file |
| Confirmation | [supporting-service/confirmation-letters](supporting-service/confirmation-letters/README.md) | create_a_confirmation_letter, query_a_confirmation_letter |
| Trade | [supporting-service/trade-orders](supporting-service/trade-orders/README.md) | submit_trade_orders, query_trade_orders, query_quota |
| Cardholders | [issuing/cardholders](issuing/cardholders/README.md) | create_a_cardholder, query_a_cardholder, list_cardholders, delete_a_cardholder |
| Amount management | [issuing/budget](issuing/budget/README.md) | create_a_budget, query_a_budget, list_budgets, deposit_to_a_budget, withdraw_from_a_budget, list_daily_balances |
| OTP Configuration management | [issuing/otp-management](issuing/otp-management/README.md) | query_otp_config, update_otp_config |

> GUIDE.md to get API specifications before generating the code.
>
> **GUIDE The directory name is given by the path given in the target module README "Bidemlist" column, and the interface is not translated directly into the puzzle path**. Most interface directory names are equivalent to interface names (e.g. `list_deals` `list-deals/`).

The inventory contains 8 interface directory names omitted `_a_`, which are read out directly:

| Interface Name | Actual GUIDE Contents |
|--------|-----------------|
| `request_a_token` / `revoke_a_token` | `request-token/` / `revoke-token/` |
| `create_a_connected_account` / `query_a_connected_account` | `create-connected-account/` / `query-connected-account/` |
| `upload_a_file` / `download_a_file` | `upload-file/` / `download-file/` |
| `create_a_confirmation_letter` / `query_a_confirmation_letter` | `create-confirmation-letter/` / `query-confirmation-letter/` |
