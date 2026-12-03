# Classic API routing

## Module index

| Module | Directory | What it covers | Official documentation |
| --- | --- | --- | --- |
| WorldFirst transfers | [transfer](transfer/) | Consult, create, query, and receive notifications for transfers between WorldFirst accounts | [Transfer funds](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_solution/transfer_funds) |
| Payouts | [payout](payout/) | Consult, create, query, and receive notifications for payouts to bank cards or e-wallets | [Create a payout](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_solution/create_payout) |
| Beneficiary management | [beneficiary](beneficiary/) | Query card templates, bind, edit, remove, and list beneficiaries, and receive binding results | [Beneficiary management](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_solution/beneficiary_management) |
| Account management | [account-management](account-management/) | Query account details, balances, FX quota, sub-accounts, and stores. Receive top-up and balance-change notifications. | [Account management](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_solution/account_management) |
| Statement management | [statement-management](statement-management/) | List account transactions and retrieve individual statement details | [Statement management](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_solution/statement_management) |
| Trade order management | [trade-order](trade-order/) | Upload trade orders for B2C FX conversion or B2B matching, then query or receive results | [Trade order management](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_solution/trade_order_management) |

## Quick decision tree

```text
Integrate with the WorldFirst Classic API
|
+-- Transfer between WorldFirst accounts
|   +-- Preview FX and fees: consultTransfer
|   +-- Create a transfer: createTransfer
|   +-- Query a transfer: inquiryTransfer
|   +-- Receive the transfer result: notifyTransfer
|
+-- Pay a third-party bank card or e-wallet
|   +-- Preview FX and fees: consultPayout
|   +-- Create a payout: createPayout
|   +-- Query a payout: inquiryPayout
|   +-- Receive the payout result: notifyPayout
|
+-- Manage beneficiaries
|   +-- Get required card fields: inquiryTemplate
|   +-- Bind a beneficiary: bindBeneficiary
|   +-- Remove, edit, or list a beneficiary: use the corresponding beneficiary endpoint
|   +-- Receive the binding result: notifyBindBeneficiary
|
+-- Manage accounts
|   +-- Query balances: inquiryBalance
|   +-- Query account details: inquiryAccount
|   +-- Query available FX quota: inquiryAvailableQuota
|   +-- Query main and sub-accounts: inquirySubuser
|   +-- Query stores and linked accounts: inquiryStore
|   +-- Receive top-up notifications: notifyVostro
|   +-- Receive balance changes: notifyBalanceChange
|
+-- Reconcile account transactions
|   +-- List statement entries: inquiryStatementList
|   +-- Query an individual entry: inquiryStatementDetail
|
+-- Manage trade orders
    +-- Submit a B2C or B2B trade order: submitTradeOrder
    +-- Query the processing result: inquiryTradeOrder
    +-- Receive asynchronous trade order notifications: notifyTradeOrder
```

## Scenario keywords

| Keywords | Module |
| --- | --- |
| Transfer, internal or inter-account transfer, transfer fee, transfer quote, transfer status, transfer notification, `consultTransfer`, `createTransfer`, `inquiryTransfer`, `notifyTransfer` | WorldFirst transfers |
| Payout, payroll, supplier payment, third-party or cross-border disbursement, batch payment, payout quote, payout fee, payout status, bank card, e-wallet, Alipay, `quoteId`, `consultPayout`, `createPayout`, `inquiryPayout`, `notifyPayout`, `ALIPAY_CN_DETAIL`, `REFERENCE_ALIPAY_CN` | Payouts |
| Beneficiary, payee, card template, bank fields, bind or remove a card, beneficiary callback, `inquiryTemplate`, `bindBeneficiary`, `editBeneficiary`, `removeBeneficiary`, `inquiryBeneficiaryList`, `notifyBindBeneficiary` | Beneficiary management |
| Account balance, available balance, currency balance, FX quota, sub-account, store, top-up, advance-payment callback, balance changes, `inquiryBalance`, `inquiryAccount`, `inquiryAvailableQuota`, `inquirySubuser`, `inquiryStore`, `notifyVostro`, `notifyBalanceChange` | Account management |
| Account statement, ledger entries, transaction details, reconciliation, `inquiryStatementList`, `inquiryStatementDetail` | Statement management |
| Trade order, FX conversion, B2B matching, upload, webhook, `PAY_INTO_CHINA`, `CREATE_B2B_ORDERS`, `submitTradeOrder`, `inquiryTradeOrder`, `notifyTradeOrder` | Trade order management |

## Clarify the user's intent

If the request is ambiguous, ask whether the user wants a transfer between WorldFirst accounts, a payout to a third party, beneficiary management, an account query, statement reconciliation, or trade order processing. Use the operation and its intended recipient or output to choose the module.

## Endpoint index

### WorldFirst Transfer

> 📄  [official documentation](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/transfer)

| Endpoint         | Directory                                                                                                                                                  | Description                                             | official documentation                                                                                                                                                                  |
| ------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Consultancy transfers     | [consult-transfer/](transfer/consult-transfer/)  | Fetch information such as exchange rate, feed before transfer                     | [📄](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/consult_transfer)          |
| Home-to-house transfers   | [create-transfer/](transfer/create-transfer/)    | Transfer between WorldFirst accounts                             | [📄](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/create_transfer)           |
| Query transfer results | [inquiry-transfer/](transfer/inquiry-transfer/)  | Query transfer results (PROCESSING status requires poll)            | [📄](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/inquiry_transfer)          |
| Notification of transfer results | [notify-transfer/](transfer/notify-transfer/)    | Webhook notification: Receive notification of transfer results sent by WorldFirst (WF  integrator) | [📄](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/notify_transfer)           |

Attention:
- Transfer to an aneurysm interface, `PROCESSING` status must poll
- `transferRequestId` is the idempotency key. Reusing ID with a different body returns `REPEAT_REQ_INCONSISTENT`.
- `businessSceneCode` Required `MULTI_ACCOUNT_TRANSFER`
- `notifyTransfer` is a callback notification interface (WF  integrator), returns SUCCESS after checking, business logic apace processing
- Webhook notification requires a successful response, otherwise WorldFirst will try again up to seven times

### Global distribution (payout)

> 📄  [official documentation](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/payout)

| Endpoint         | Directory                                                                                                                                           | Description                                     | official documentation                                                                                                                                                         |
| ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Counselling | [consult-payout/](payout/consult-payout/) | Consultancy fees, check card templates, get cross-currency FX quote | [📄](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/consult_payout)       |
| Create Payout     | [create-payout/](payout/create-payout/)   | Payout to bank card or e-wallet                   | [📄](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/create_payout)         |
| Query payout Results | [inquiry-payout/](payout/inquiry-payout/)  | Query                           | [📄](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/inquiry_payout)        |
| Payout result notification | [notify-payout/](payout/notify-payout/)    | Webhook notification: Received Payout result notification from WorldFirst (WF  integrator) | [📄](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/notify_payout)         |
Attention:
- Choose exactly one of the four supported receiving modes.
  - Card Details Mode (BANK_ACCOUNT_DETAIL) - Send Bankcard details directly
  - Card token mode (BENEFICIARY_TOKEN) - use bound token from beneficial
  - Alipay Account Details Mode (ALIPAY_CN_DETAIL) - Payout to Alipay Account, paymentMethodMetaData Pass Empty Object
  - Link Alipay Wallet Mode REFERENCE_ALIPAY_CN - Payout to associated Alipay Wallet, paymentMethodId Pass referenceCustomerId
- Cross-currence payout must be adjusted consultPayout to get quoteId
- `notifyPayout` is a callback notification interface (WF  integrator), returns SUCCESS after checking, business logic apace processing
- Webhook notification requires a successful response, otherwise WorldFirst will try again up to seven times
- For full nested object field definition see [references/payout/field-reference.md](payout/field-reference.md)

### Beneficiary management (beneficiary)

> 📄  [official documentation](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/beneficiary)

| Endpoint             | Directory                                                                                                                                                    | Description                                            | official documentation |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Query Card Template       | [inquiry-template/](beneficiary/inquiry-template/) | Query card template field requirements for the specified country/currency/account type      | [📄](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_solution/inquiry_beneficiary_template) |
| Tie it up, beneficiory.       | [bind/](beneficiary/bind/)                         | Tie payee to WF account, get beneficiaryToken     | [📄](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/bind_beneficiary) |
| Remove       | [remove/](beneficiary/remove/)                     | Remove bound                              | [📄](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/remove_beneficiary) |
| Edit beneficiary       | [edit/](beneficiary/edit/)                         | Modify beneficial nickname                                  | [📄](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/edit_beneficiary) |
| Query for beneficial list   | [inquiry-list/](beneficiary/inquiry-list/)         | Page Break Queries Bineficiary                          | [📄](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/inquiry_beneficiary) |
| Binding notification   | [notify-bind/](beneficiary/notify-bind/)           | Webhook notification: receive notification of binding results (WF  integrator) | [📄](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/notify_bind_beneficiary) |

### Account-management

> 📄  [official documentation](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/account)

| Endpoint           | Directory                                                                                                                                                                       | Description                                                 | official documentation                                                                                                                                                                                 |
| -------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Query account information   | [inquiry-account/](account-management/inquiry-account/)                   | Query WF account information (account type, account number, active status, currency etc.) | [📄](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/inquiry_account)                               |
| Query balance       | [inquiry-balance/](account-management/inquiry-balance/)                   | Query WF account balances, supporting filtering by currency and balance type          | [📄](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/inquiry_balance)                               |
| Query FX level   | [inquiry-available-quota/](account-management/inquiry-available-quota/)   | Search for declared FX level, supporting four cumulative approaches               | [📄](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/inquiry_available_quota)                       |
| Query Sub-account Information | [inquiry-subuser/](account-management/inquiry-subuser/)                   | Query WorldFirst Main Account and sub-account information, support page break               | [📄](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/inquiry_subuser)                               |
| Query store information   | [inquiry-store/](account-management/inquiry-store/)                       | Query store information and shop-associated account information, support page break             | [📄](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/inquiry_store)                                 |
| Fill Notification       | [notify-vostro/](account-management/notify-vostro/)                       | Receive multi-mile collection/arrival notifications (WF integrator)          | [📄](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/notify_vostro)                                 |
| Notification of changes in balance   | [notify-balance-change/](account-management/notify-balance-change/)       | Receive callback notifications of changes in the accounts of the millions of miles of exchange balances (WF  integrator)   | [📄](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/notify_balance_change)                         |

Attention:
- `notifyVostro` and `notifyBalanceChange` are webhook interfaces (WFintegrator), non-active calls for interfaces
- Webhook notification requires a successful response, otherwise WorldFirst will try again up to seven times
- `inquirySubuser` Only main account can be called, sub-account calls return `USER_ACCOUNT_NOT_PRIMARY`
- Balance `value` is an integer of minutes crisis units (e.g. USD 100.00  value= 10000)

### Statement management

> 📄  [official documentation](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/statement)

| Endpoint         | Directory                                                                                                                                                                           | Description                       | official documentation                                                                                                                                                                                 |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Query State Water Flows | [inquiry-statement-list/](statement-management/inquiry-statement-list/)     | Queries by page WF account transactions streaming   | [📄](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/inquiry_statement_list)                         |
| Query State Details | [inquiry-statement-detail/](statement-management/inquiry-statement-detail/) | Query details of the specified stateflow | [📄](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/inquiry_statement_detail)                       |

Attention:
- `pageSize` Fixed to 10, no caller changes allowed
- `pageNumber` Scope 1-50
- `inquiryStatementDetail` `accountingBizNo` must be obtained through `inquiryStatementList`

### Trade Information Management (trade-order)

> 📄  [official documentation](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/trade_order)

| Endpoint         | Directory                                                                                                                                                      | Description                                                   | official documentation                                                                                                                                                                             |
| ------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Submit transaction | [submit-trade-order/](trade-order/submit-trade-order/)  | Upload transaction order (B2C FX connection/ B2B order association)               | [📄](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/submit_trade_order)                       |
| Query order result | [inquiry-trade-order/](trade-order/inquiry-trade-order/) | Query upload results (PAY_INTO_CHINA only)                      | [📄](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/inquiry_trade_order)                      |
| Trade order notification | [notify-trade-order/](trade-order/notify-trade-order/)   | Processing WorldFirst asynchronous webhooks (only PAY_INTO_CHINA)              | [📄](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/notify_trade_order)                       |

Attention:
- sceneCode Decide to required field
- tradeOrders Maximum: B2C Up to 100 and B2B up to 10
- For full nested object field definition see [references/trade-order/field-reference.md](trade-order/field-reference.md)

---
