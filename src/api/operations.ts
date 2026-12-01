import type * as ClassicAccountManagementInquiryAccount from "./contracts/classic/account-management/inquiry-account.js";
import type * as ClassicAccountManagementInquiryAvailableQuota from "./contracts/classic/account-management/inquiry-available-quota.js";
import type * as ClassicAccountManagementInquiryBalance from "./contracts/classic/account-management/inquiry-balance.js";
import type * as ClassicAccountManagementInquiryStore from "./contracts/classic/account-management/inquiry-store.js";
import type * as ClassicAccountManagementInquirySubuser from "./contracts/classic/account-management/inquiry-subuser.js";
import type * as ClassicAccountManagementNotifyBalanceChange from "./contracts/classic/account-management/notify-balance-change.js";
import type * as ClassicAccountManagementNotifyVostro from "./contracts/classic/account-management/notify-vostro.js";
import type * as ClassicBeneficiaryBind from "./contracts/classic/beneficiary/bind.js";
import type * as ClassicBeneficiaryEdit from "./contracts/classic/beneficiary/edit.js";
import type * as ClassicBeneficiaryInquiryList from "./contracts/classic/beneficiary/inquiry-list.js";
import type * as ClassicBeneficiaryInquiryTemplate from "./contracts/classic/beneficiary/inquiry-template.js";
import type * as ClassicBeneficiaryNotifyBind from "./contracts/classic/beneficiary/notify-bind.js";
import type * as ClassicBeneficiaryRemove from "./contracts/classic/beneficiary/remove.js";
import type * as ClassicPayoutConsultPayout from "./contracts/classic/payout/consult-payout.js";
import type * as ClassicPayoutCreatePayout from "./contracts/classic/payout/create-payout.js";
import type * as ClassicPayoutInquiryPayout from "./contracts/classic/payout/inquiry-payout.js";
import type * as ClassicPayoutNotifyPayout from "./contracts/classic/payout/notify-payout.js";
import type * as ClassicStatementManagementInquiryStatementDetail from "./contracts/classic/statement-management/inquiry-statement-detail.js";
import type * as ClassicStatementManagementInquiryStatementList from "./contracts/classic/statement-management/inquiry-statement-list.js";
import type * as ClassicTradeOrderInquiryTradeOrder from "./contracts/classic/trade-order/inquiry-trade-order.js";
import type * as ClassicTradeOrderNotifyTradeOrder from "./contracts/classic/trade-order/notify-trade-order.js";
import type * as ClassicTradeOrderSubmitTradeOrder from "./contracts/classic/trade-order/submit-trade-order.js";
import type * as ClassicTransferConsultTransfer from "./contracts/classic/transfer/consult-transfer.js";
import type * as ClassicTransferCreateTransfer from "./contracts/classic/transfer/create-transfer.js";
import type * as ClassicTransferInquiryTransfer from "./contracts/classic/transfer/inquiry-transfer.js";
import type * as ClassicTransferNotifyTransfer from "./contracts/classic/transfer/notify-transfer.js";
import type * as EnhancedAccountsBalance from "./contracts/enhanced/accounts/balance.js";
import type * as EnhancedAccountsGlobalAccounts from "./contracts/enhanced/accounts/global-accounts.js";
import type * as EnhancedAuthorizationOauth2 from "./contracts/enhanced/authorization/oauth2.js";
import type * as EnhancedConnectedConnectedAccounts from "./contracts/enhanced/connected/connected-accounts.js";
import type * as EnhancedForeignExchangeDeal from "./contracts/enhanced/foreign-exchange/deal.js";
import type * as EnhancedForeignExchangeQuote from "./contracts/enhanced/foreign-exchange/quote.js";
import type * as EnhancedForeignExchangeReference from "./contracts/enhanced/foreign-exchange/reference.js";
import type * as EnhancedForeignExchangeSettlement from "./contracts/enhanced/foreign-exchange/settlement.js";
import type * as EnhancedIssuingBudgets from "./contracts/enhanced/issuing/budgets.js";
import type * as EnhancedIssuingCardholders from "./contracts/enhanced/issuing/cardholders.js";
import type * as EnhancedIssuingCardsManagement from "./contracts/enhanced/issuing/cards-management.js";
import type * as EnhancedIssuingOtpManagement from "./contracts/enhanced/issuing/otp-management.js";
import type * as EnhancedIssuingTransactions from "./contracts/enhanced/issuing/transactions.js";
import type * as EnhancedPayoutsBatchPayouts from "./contracts/enhanced/payouts/batch-payouts.js";
import type * as EnhancedPayoutsBeneficiaries from "./contracts/enhanced/payouts/beneficiaries.js";
import type * as EnhancedPayoutsPayouts from "./contracts/enhanced/payouts/payouts.js";
import type * as EnhancedReceivingDeposits from "./contracts/enhanced/receiving/deposits.js";
import type * as EnhancedReportingDownloadReport from "./contracts/enhanced/reporting/download-report.js";
import type * as EnhancedReportingStatementReport from "./contracts/enhanced/reporting/statement-report.js";
import type * as EnhancedSupportingServiceConfirmationLetters from "./contracts/enhanced/supporting-service/confirmation-letters.js";
import type * as EnhancedSupportingServiceFile from "./contracts/enhanced/supporting-service/file.js";
import type * as EnhancedSupportingServiceRequestForInformation from "./contracts/enhanced/supporting-service/request-for-information.js";
import type * as EnhancedSupportingServiceTradeOrders from "./contracts/enhanced/supporting-service/tradeOrders.js";

export const apiOperations = Object.freeze({
  "classic/account-management/inquiry-account": "/amsin/api/v1/business/account/inquiryAccount",
  "classic/account-management/inquiry-available-quota": "/amsin/api/v1/business/account/inquiryAvailableQuota",
  "classic/account-management/inquiry-balance": "/amsin/api/v1/business/account/inquiryBalance",
  "classic/account-management/inquiry-store": "/amsin/api/v1/business/store/inquiryStore",
  "classic/account-management/inquiry-subuser": "/amsin/api/v1/business/user/inquirySubuser",
  "classic/beneficiary/bind": "/amsin/api/v1/business/account/bindBeneficiary",
  "classic/beneficiary/edit": "/amsin/api/v1/business/account/editBeneficiary",
  "classic/beneficiary/inquiry-list": "/amsin/api/v1/business/account/inquiryBeneficiaryList",
  "classic/beneficiary/inquiry-template": "/amsin/api/v1/business/account/inquiryBeneficiaryTemplate",
  "classic/beneficiary/remove": "/amsin/api/v1/business/account/removeBeneficiary",
  "classic/payout/consult-payout": "/amsin/api/v1/business/fund/consultPayout",
  "classic/payout/create-payout": "/amsin/api/v1/business/fund/createPayout",
  "classic/payout/inquiry-payout": "/amsin/api/v1/business/fund/inquiryPayout",
  "classic/statement-management/inquiry-statement-detail": "/amsin/api/v1/business/account/inquiryStatementDetail",
  "classic/statement-management/inquiry-statement-list": "/amsin/api/v1/business/account/inquiryStatementList",
  "classic/trade-order/inquiry-trade-order": "/amsin/api/v1/business/account/inquiryTradeOrder",
  "classic/trade-order/submit-trade-order": "/amsin/api/v1/business/account/submitTradeOrder",
  "classic/transfer/consult-transfer": "/amsin/api/v1/business/fund/consultTransfer",
  "classic/transfer/create-transfer": "/amsin/api/v1/business/fund/createTransfer",
  "classic/transfer/inquiry-transfer": "/amsin/api/v1/business/fund/inquiryTransfer",
  "enhanced/accounts/balance/list-balance-history": "/api/open/v1/balances/listHistory",
  "enhanced/accounts/balance/query-balance": "/api/open/v1/balances/query",
  "enhanced/accounts/global-accounts/close-a-global-account": "/api/open/v1/globalAccounts/close",
  "enhanced/accounts/global-accounts/create-a-global-account": "/api/open/v1/globalAccounts/create",
  "enhanced/accounts/global-accounts/list-global-accounts": "/api/open/v1/globalAccounts/list",
  "enhanced/accounts/global-accounts/query-a-global-account": "/api/open/v1/globalAccounts/query",
  "enhanced/accounts/global-accounts/update-a-global-account": "/api/open/v1/globalAccounts/update",
  "enhanced/authorization/oauth2/request-token": "/api/open/v1/oauth/token",
  "enhanced/authorization/oauth2/revoke-token": "/api/open/v1/oauth/revoke",
  "enhanced/connected/connected-accounts/create-connected-account": "/api/open/v1/accounts/create",
  "enhanced/connected/connected-accounts/list-connected-accounts": "/api/open/v1/accounts/list",
  "enhanced/connected/connected-accounts/query-connected-account": "/api/open/v1/accounts/query",
  "enhanced/foreign-exchange/deal/cancel-deal": "/api/open/v1/fx/deals/cancel",
  "enhanced/foreign-exchange/deal/create-deal": "/api/open/v1/fx/deals/create",
  "enhanced/foreign-exchange/deal/list-deals": "/api/open/v1/fx/deals/list",
  "enhanced/foreign-exchange/deal/list-margin-charge-records": "/api/open/v1/fx/deals/listMarginChargeRecords",
  "enhanced/foreign-exchange/deal/query-deal": "/api/open/v1/fx/deals/query",
  "enhanced/foreign-exchange/quote/create-quote": "/api/open/v1/fx/quotes/create",
  "enhanced/foreign-exchange/quote/query-rate-history": "/api/open/v1/fx/rates/queryHistory",
  "enhanced/foreign-exchange/quote/query-rates": "/api/open/v1/fx/rates/query",
  "enhanced/foreign-exchange/reference/query-calendar": "/api/open/v1/fx/references/queryCalendar",
  "enhanced/foreign-exchange/reference/query-supported-currencies": "/api/open/v1/fx/references/queryCurrencies",
  "enhanced/foreign-exchange/settlement/create-settlement": "/api/open/v1/fx/settlements/create",
  "enhanced/foreign-exchange/settlement/list-settlements": "/api/open/v1/fx/settlements/list",
  "enhanced/foreign-exchange/settlement/query-settlement": "/api/open/v1/fx/settlements/query",
  "enhanced/issuing/budgets/create-a-budget": "/api/open/v1/issuing/budgets/create",
  "enhanced/issuing/budgets/deposit-to-a-budget": "/api/open/v1/issuing/budgets/deposit",
  "enhanced/issuing/budgets/list-budgets": "/api/open/v1/issuing/budgets/list",
  "enhanced/issuing/budgets/list-daily-balances": "/api/open/v1/issuing/budgets/listDailyBalance",
  "enhanced/issuing/budgets/query-a-budget": "/api/open/v1/issuing/budgets/query",
  "enhanced/issuing/budgets/withdraw-from-a-budget": "/api/open/v1/issuing/budgets/withdraw",
  "enhanced/issuing/cardholders/create-a-cardholder": "/api/open/v1/issuing/cardholders/create",
  "enhanced/issuing/cardholders/delete-a-cardholder": "/api/open/v1/issuing/cardholders/delete",
  "enhanced/issuing/cardholders/list-cardholders": "/api/open/v1/issuing/cardholders/list",
  "enhanced/issuing/cardholders/query-a-cardholder": "/api/open/v1/issuing/cardholders/query",
  "enhanced/issuing/cards-management/create-a-card": "/api/open/v1/issuing/cards/create",
  "enhanced/issuing/cards-management/list-cards": "/api/open/v1/issuing/cards/list",
  "enhanced/issuing/cards-management/query-a-card": "/api/open/v1/issuing/cards/query",
  "enhanced/issuing/cards-management/query-card-sensitive-info": "/api/open/v1/issuing/cards/querySensitiveInfo",
  "enhanced/issuing/cards-management/update-a-card": "/api/open/v1/issuing/cards/update",
  "enhanced/issuing/otp-management/query-otp-config": "/api/open/v1/issuing/cards/queryOtpConfig",
  "enhanced/issuing/otp-management/update-otp-config": "/api/open/v1/issuing/cards/updateOtpConfig",
  "enhanced/issuing/transactions/list-card-transactions": "/api/open/v1/issuing/transactions/list",
  "enhanced/payouts/batch-payouts/add-items-to-a-batch-payout": "/api/open/v1/batchPayouts/addItems",
  "enhanced/payouts/batch-payouts/calculate-a-batch-payout": "/api/open/v1/batchPayouts/calculate",
  "enhanced/payouts/batch-payouts/cancel-a-batch-payout": "/api/open/v1/batchPayouts/cancel",
  "enhanced/payouts/batch-payouts/create-a-batch-payout": "/api/open/v1/batchPayouts/create",
  "enhanced/payouts/batch-payouts/delete-a-batch-payout": "/api/open/v1/batchPayouts/delete",
  "enhanced/payouts/batch-payouts/list-batch-payout-items": "/api/open/v1/batchPayouts/listItems",
  "enhanced/payouts/batch-payouts/query-a-batch-payout": "/api/open/v1/batchPayouts/query",
  "enhanced/payouts/batch-payouts/remove-items-from-a-batch-payout": "/api/open/v1/batchPayouts/removeItems",
  "enhanced/payouts/batch-payouts/submit-a-batch-payout": "/api/open/v1/batchPayouts/submit",
  "enhanced/payouts/beneficiaries/create-a-beneficiary": "/api/open/v1/beneficiaries/create",
  "enhanced/payouts/beneficiaries/delete-a-beneficiary": "/api/open/v1/beneficiaries/delete",
  "enhanced/payouts/beneficiaries/list-beneficiaries": "/api/open/v1/beneficiaries/list",
  "enhanced/payouts/beneficiaries/query-a-beneficiary": "/api/open/v1/beneficiaries/query",
  "enhanced/payouts/beneficiaries/query-beneficiary-template": "/api/open/v1/beneficiaries/queryTemplate",
  "enhanced/payouts/beneficiaries/update-a-beneficiary": "/api/open/v1/beneficiaries/update",
  "enhanced/payouts/beneficiaries/validate-a-beneficiary": "/api/open/v1/beneficiaries/validate",
  "enhanced/payouts/payouts/consult-a-payout": "/api/open/v1/payouts/consult",
  "enhanced/payouts/payouts/create-a-payout": "/api/open/v1/payouts/create",
  "enhanced/payouts/payouts/query-a-payout": "/api/open/v1/payouts/query",
  "enhanced/receiving/deposits/list-deposits": "/api/open/v1/deposits/list",
  "enhanced/receiving/deposits/query-deposit": "/api/open/v1/deposits/query",
  "enhanced/reporting/download-report/create-a-report": "/api/open/v1/reports/create",
  "enhanced/reporting/download-report/list-reports": "/api/open/v1/reports/list",
  "enhanced/reporting/download-report/query-a-report": "/api/open/v1/reports/query",
  "enhanced/reporting/statement-report/list-statements": "/api/open/v1/statements/list",
  "enhanced/reporting/statement-report/query-a-statement": "/api/open/v1/statements/query",
  "enhanced/supporting-service/confirmation-letters/create-confirmation-letter": "/api/open/v1/confirmationLetters/create",
  "enhanced/supporting-service/confirmation-letters/query-confirmation-letter": "/api/open/v1/confirmationLetters/query",
  "enhanced/supporting-service/file/download-file": "/api/open/v1/files/download",
  "enhanced/supporting-service/file/upload-file": "/api/open/v1/files/upload",
  "enhanced/supporting-service/request-for-information/list-rfis": "/api/open/v1/rfis/list",
  "enhanced/supporting-service/request-for-information/response-to-an-rfi": "/api/open/v1/rfis/respond",
  "enhanced/supporting-service/request-for-information/retrieve-an-rfi": "/api/open/v1/rfis/query",
  "enhanced/supporting-service/tradeOrders/query-quota": "/api/open/v1/tradeOrders/queryQuota",
  "enhanced/supporting-service/tradeOrders/query-trade-orders": "/api/open/v1/tradeOrders/query",
  "enhanced/supporting-service/tradeOrders/submit-trade-orders": "/api/open/v1/tradeOrders/submit",
} as const);

export const webhookOperations = Object.freeze([
  "classic/account-management/notify-balance-change",
  "classic/account-management/notify-vostro",
  "classic/beneficiary/notify-bind",
  "classic/payout/notify-payout",
  "classic/trade-order/notify-trade-order",
  "classic/transfer/notify-transfer",
] as const);

export type Operation = keyof typeof apiOperations;
export type WebhookOperation = typeof webhookOperations[number];

export interface OperationContracts {
  "classic/account-management/inquiry-account": { request: ClassicAccountManagementInquiryAccount.InquiryAccountRequest; response: ClassicAccountManagementInquiryAccount.InquiryAccountResponse };
  "classic/account-management/inquiry-available-quota": { request: ClassicAccountManagementInquiryAvailableQuota.InquiryAvailableQuotaRequest; response: ClassicAccountManagementInquiryAvailableQuota.InquiryAvailableQuotaResponse };
  "classic/account-management/inquiry-balance": { request: ClassicAccountManagementInquiryBalance.InquiryBalanceRequest; response: ClassicAccountManagementInquiryBalance.InquiryBalanceResponse };
  "classic/account-management/inquiry-store": { request: ClassicAccountManagementInquiryStore.InquiryStoreRequest; response: ClassicAccountManagementInquiryStore.InquiryStoreResponse };
  "classic/account-management/inquiry-subuser": { request: ClassicAccountManagementInquirySubuser.InquirySubuserRequest; response: ClassicAccountManagementInquirySubuser.InquirySubuserResponse };
  "classic/beneficiary/bind": { request: ClassicBeneficiaryBind.BindBeneficiaryRequest; response: ClassicBeneficiaryBind.BindBeneficiaryResponse };
  "classic/beneficiary/edit": { request: ClassicBeneficiaryEdit.EditBeneficiaryRequest; response: ClassicBeneficiaryEdit.EditBeneficiaryResponse };
  "classic/beneficiary/inquiry-list": { request: ClassicBeneficiaryInquiryList.InquiryBeneficiaryListRequest; response: ClassicBeneficiaryInquiryList.InquiryBeneficiaryListResponse };
  "classic/beneficiary/inquiry-template": { request: ClassicBeneficiaryInquiryTemplate.InquiryBeneficiaryTemplateRequest; response: ClassicBeneficiaryInquiryTemplate.InquiryBeneficiaryTemplateResponse };
  "classic/beneficiary/remove": { request: ClassicBeneficiaryRemove.RemoveBeneficiaryRequest; response: ClassicBeneficiaryRemove.RemoveBeneficiaryResponse };
  "classic/payout/consult-payout": { request: ClassicPayoutConsultPayout.ConsultPayoutRequest; response: ClassicPayoutConsultPayout.ConsultPayoutResponse };
  "classic/payout/create-payout": { request: ClassicPayoutCreatePayout.CreatePayoutRequest; response: ClassicPayoutCreatePayout.CreatePayoutResponse };
  "classic/payout/inquiry-payout": { request: ClassicPayoutInquiryPayout.InquiryPayoutRequest; response: ClassicPayoutInquiryPayout.InquiryPayoutResponse };
  "classic/statement-management/inquiry-statement-detail": { request: ClassicStatementManagementInquiryStatementDetail.InquiryStatementDetailRequest; response: ClassicStatementManagementInquiryStatementDetail.InquiryStatementDetailResponse };
  "classic/statement-management/inquiry-statement-list": { request: ClassicStatementManagementInquiryStatementList.InquiryStatementRequest; response: ClassicStatementManagementInquiryStatementList.InquiryStatementResponse };
  "classic/trade-order/inquiry-trade-order": { request: ClassicTradeOrderInquiryTradeOrder.InquiryTradeOrderRequest; response: ClassicTradeOrderInquiryTradeOrder.InquiryTradeOrderResponse };
  "classic/trade-order/submit-trade-order": { request: ClassicTradeOrderSubmitTradeOrder.SubmitTradeOrderRequest; response: ClassicTradeOrderSubmitTradeOrder.SubmitTradeOrderResponse };
  "classic/transfer/consult-transfer": { request: ClassicTransferConsultTransfer.ConsultTransferRequest; response: ClassicTransferConsultTransfer.ConsultTransferResponse };
  "classic/transfer/create-transfer": { request: ClassicTransferCreateTransfer.CreateTransferRequest; response: ClassicTransferCreateTransfer.CreateTransferResponse };
  "classic/transfer/inquiry-transfer": { request: ClassicTransferInquiryTransfer.InquiryTransferRequest; response: ClassicTransferInquiryTransfer.InquiryTransferResponse };
  "enhanced/accounts/balance/list-balance-history": { request: EnhancedAccountsBalance.ListBalanceHistoryRequest; response: EnhancedAccountsBalance.ListBalanceHistoryResponse };
  "enhanced/accounts/balance/query-balance": { request: EnhancedAccountsBalance.QueryBalanceRequest; response: EnhancedAccountsBalance.QueryBalanceResponse };
  "enhanced/accounts/global-accounts/close-a-global-account": { request: EnhancedAccountsGlobalAccounts.CloseGlobalAccountRequest; response: EnhancedAccountsGlobalAccounts.GlobalAccountResponse };
  "enhanced/accounts/global-accounts/create-a-global-account": { request: EnhancedAccountsGlobalAccounts.CreateGlobalAccountRequest; response: EnhancedAccountsGlobalAccounts.GlobalAccountResponse };
  "enhanced/accounts/global-accounts/list-global-accounts": { request: EnhancedAccountsGlobalAccounts.ListGlobalAccountsRequest; response: EnhancedAccountsGlobalAccounts.ListGlobalAccountsResponse };
  "enhanced/accounts/global-accounts/query-a-global-account": { request: EnhancedAccountsGlobalAccounts.QueryGlobalAccountRequest; response: EnhancedAccountsGlobalAccounts.GlobalAccountResponse };
  "enhanced/accounts/global-accounts/update-a-global-account": { request: EnhancedAccountsGlobalAccounts.UpdateGlobalAccountRequest; response: EnhancedAccountsGlobalAccounts.GlobalAccountResponse };
  "enhanced/authorization/oauth2/request-token": { request: EnhancedAuthorizationOauth2.RequestTokenRequest; response: EnhancedAuthorizationOauth2.RequestTokenResponse };
  "enhanced/authorization/oauth2/revoke-token": { request: EnhancedAuthorizationOauth2.RevokeTokenRequest; response: EnhancedAuthorizationOauth2.RevokeTokenResponse };
  "enhanced/connected/connected-accounts/create-connected-account": { request: EnhancedConnectedConnectedAccounts.CreateConnectedAccountRequest; response: EnhancedConnectedConnectedAccounts.CreateConnectedAccountResponse };
  "enhanced/connected/connected-accounts/list-connected-accounts": { request: EnhancedConnectedConnectedAccounts.ListConnectedAccountsRequest; response: EnhancedConnectedConnectedAccounts.ListConnectedAccountsResponse };
  "enhanced/connected/connected-accounts/query-connected-account": { request: EnhancedConnectedConnectedAccounts.QueryConnectedAccountRequest; response: EnhancedConnectedConnectedAccounts.QueryConnectedAccountResponse };
  "enhanced/foreign-exchange/deal/cancel-deal": { request: EnhancedForeignExchangeDeal.CancelDealRequest; response: EnhancedForeignExchangeDeal.CancelDealResponse };
  "enhanced/foreign-exchange/deal/create-deal": { request: EnhancedForeignExchangeDeal.CreateDealRequest; response: EnhancedForeignExchangeDeal.CreateDealResponse };
  "enhanced/foreign-exchange/deal/list-deals": { request: EnhancedForeignExchangeDeal.ListDealsRequest; response: EnhancedForeignExchangeDeal.ListDealsResponse };
  "enhanced/foreign-exchange/deal/list-margin-charge-records": { request: EnhancedForeignExchangeDeal.ListMarginChargeRecordsRequest; response: EnhancedForeignExchangeDeal.ListMarginChargeRecordsResponse };
  "enhanced/foreign-exchange/deal/query-deal": { request: EnhancedForeignExchangeDeal.QueryDealRequest; response: EnhancedForeignExchangeDeal.QueryDealResponse };
  "enhanced/foreign-exchange/quote/create-quote": { request: EnhancedForeignExchangeQuote.CreateQuoteRequest; response: EnhancedForeignExchangeQuote.CreateQuoteResponse };
  "enhanced/foreign-exchange/quote/query-rate-history": { request: EnhancedForeignExchangeQuote.QueryRateHistoryRequest; response: EnhancedForeignExchangeQuote.QueryRateHistoryResponse };
  "enhanced/foreign-exchange/quote/query-rates": { request: EnhancedForeignExchangeQuote.QueryRatesRequest; response: EnhancedForeignExchangeQuote.QueryRatesResponse };
  "enhanced/foreign-exchange/reference/query-calendar": { request: EnhancedForeignExchangeReference.QueryCalendarRequest; response: EnhancedForeignExchangeReference.QueryCalendarResponse };
  "enhanced/foreign-exchange/reference/query-supported-currencies": { request: EnhancedForeignExchangeReference.QuerySupportedCurrenciesRequest; response: EnhancedForeignExchangeReference.QuerySupportedCurrenciesResponse };
  "enhanced/foreign-exchange/settlement/create-settlement": { request: EnhancedForeignExchangeSettlement.CreateSettlementRequest; response: EnhancedForeignExchangeSettlement.CreateSettlementResponse };
  "enhanced/foreign-exchange/settlement/list-settlements": { request: EnhancedForeignExchangeSettlement.ListSettlementsRequest; response: EnhancedForeignExchangeSettlement.ListSettlementsResponse };
  "enhanced/foreign-exchange/settlement/query-settlement": { request: EnhancedForeignExchangeSettlement.QuerySettlementRequest; response: EnhancedForeignExchangeSettlement.QuerySettlementResponse };
  "enhanced/issuing/budgets/create-a-budget": { request: EnhancedIssuingBudgets.CreateBudgetRequest; response: EnhancedIssuingBudgets.CreateBudgetResponse };
  "enhanced/issuing/budgets/deposit-to-a-budget": { request: EnhancedIssuingBudgets.DepositToBudgetRequest; response: EnhancedIssuingBudgets.DepositToBudgetResponse };
  "enhanced/issuing/budgets/list-budgets": { request: EnhancedIssuingBudgets.ListBudgetsRequest; response: EnhancedIssuingBudgets.ListBudgetsResponse };
  "enhanced/issuing/budgets/list-daily-balances": { request: EnhancedIssuingBudgets.ListDailyBalancesRequest; response: EnhancedIssuingBudgets.ListDailyBalancesResponse };
  "enhanced/issuing/budgets/query-a-budget": { request: EnhancedIssuingBudgets.QueryBudgetRequest; response: EnhancedIssuingBudgets.QueryBudgetResponse };
  "enhanced/issuing/budgets/withdraw-from-a-budget": { request: EnhancedIssuingBudgets.WithdrawFromBudgetRequest; response: EnhancedIssuingBudgets.WithdrawFromBudgetResponse };
  "enhanced/issuing/cardholders/create-a-cardholder": { request: EnhancedIssuingCardholders.CreateCardholderRequest; response: EnhancedIssuingCardholders.CreateCardholderResponse };
  "enhanced/issuing/cardholders/delete-a-cardholder": { request: EnhancedIssuingCardholders.DeleteCardholderRequest; response: EnhancedIssuingCardholders.DeleteCardholderResponse };
  "enhanced/issuing/cardholders/list-cardholders": { request: EnhancedIssuingCardholders.ListCardholdersRequest; response: EnhancedIssuingCardholders.ListCardholdersResponse };
  "enhanced/issuing/cardholders/query-a-cardholder": { request: EnhancedIssuingCardholders.QueryCardholderRequest; response: EnhancedIssuingCardholders.QueryCardholderResponse };
  "enhanced/issuing/cards-management/create-a-card": { request: EnhancedIssuingCardsManagement.CreateCardRequest; response: EnhancedIssuingCardsManagement.CreateCardResponse };
  "enhanced/issuing/cards-management/list-cards": { request: EnhancedIssuingCardsManagement.ListCardsRequest; response: EnhancedIssuingCardsManagement.ListCardsResponse };
  "enhanced/issuing/cards-management/query-a-card": { request: EnhancedIssuingCardsManagement.QueryCardRequest; response: EnhancedIssuingCardsManagement.QueryCardResponse };
  "enhanced/issuing/cards-management/query-card-sensitive-info": { request: EnhancedIssuingCardsManagement.QueryCardSensitiveInfoRequest; response: EnhancedIssuingCardsManagement.QueryCardSensitiveInfoResponse };
  "enhanced/issuing/cards-management/update-a-card": { request: EnhancedIssuingCardsManagement.UpdateCardRequest; response: EnhancedIssuingCardsManagement.UpdateCardResponse };
  "enhanced/issuing/otp-management/query-otp-config": { request: EnhancedIssuingOtpManagement.QueryOtpConfigRequest; response: EnhancedIssuingOtpManagement.QueryOtpConfigResponse };
  "enhanced/issuing/otp-management/update-otp-config": { request: EnhancedIssuingOtpManagement.UpdateOtpConfigRequest; response: EnhancedIssuingOtpManagement.UpdateOtpConfigResponse };
  "enhanced/issuing/transactions/list-card-transactions": { request: EnhancedIssuingTransactions.ListCardTransactionsRequest; response: EnhancedIssuingTransactions.ListCardTransactionsResponse };
  "enhanced/payouts/batch-payouts/add-items-to-a-batch-payout": { request: EnhancedPayoutsBatchPayouts.AddItemsToBatchPayoutRequest; response: EnhancedPayoutsBatchPayouts.AddItemsToBatchPayoutResponse };
  "enhanced/payouts/batch-payouts/calculate-a-batch-payout": { request: EnhancedPayoutsBatchPayouts.CalculateBatchPayoutRequest; response: EnhancedPayoutsBatchPayouts.CalculateBatchPayoutResponse };
  "enhanced/payouts/batch-payouts/cancel-a-batch-payout": { request: EnhancedPayoutsBatchPayouts.CancelBatchPayoutRequest; response: EnhancedPayoutsBatchPayouts.CancelBatchPayoutResponse };
  "enhanced/payouts/batch-payouts/create-a-batch-payout": { request: EnhancedPayoutsBatchPayouts.CreateBatchPayoutRequest; response: EnhancedPayoutsBatchPayouts.CreateBatchPayoutResponse };
  "enhanced/payouts/batch-payouts/delete-a-batch-payout": { request: EnhancedPayoutsBatchPayouts.DeleteBatchPayoutRequest; response: EnhancedPayoutsBatchPayouts.DeleteBatchPayoutResponse };
  "enhanced/payouts/batch-payouts/list-batch-payout-items": { request: EnhancedPayoutsBatchPayouts.ListBatchPayoutItemsRequest; response: EnhancedPayoutsBatchPayouts.ListBatchPayoutItemsResponse };
  "enhanced/payouts/batch-payouts/query-a-batch-payout": { request: EnhancedPayoutsBatchPayouts.QueryBatchPayoutRequest; response: EnhancedPayoutsBatchPayouts.QueryBatchPayoutResponse };
  "enhanced/payouts/batch-payouts/remove-items-from-a-batch-payout": { request: EnhancedPayoutsBatchPayouts.RemoveItemsFromBatchPayoutRequest; response: EnhancedPayoutsBatchPayouts.RemoveItemsFromBatchPayoutResponse };
  "enhanced/payouts/batch-payouts/submit-a-batch-payout": { request: EnhancedPayoutsBatchPayouts.SubmitBatchPayoutRequest; response: EnhancedPayoutsBatchPayouts.SubmitBatchPayoutResponse };
  "enhanced/payouts/beneficiaries/create-a-beneficiary": { request: EnhancedPayoutsBeneficiaries.CreateBeneficiaryRequest; response: EnhancedPayoutsBeneficiaries.BeneficiaryResponse };
  "enhanced/payouts/beneficiaries/delete-a-beneficiary": { request: EnhancedPayoutsBeneficiaries.DeleteBeneficiaryRequest; response: EnhancedPayoutsBeneficiaries.BeneficiaryResponse };
  "enhanced/payouts/beneficiaries/list-beneficiaries": { request: EnhancedPayoutsBeneficiaries.ListBeneficiariesRequest; response: EnhancedPayoutsBeneficiaries.ListBeneficiariesResponse };
  "enhanced/payouts/beneficiaries/query-a-beneficiary": { request: EnhancedPayoutsBeneficiaries.QueryBeneficiaryRequest; response: EnhancedPayoutsBeneficiaries.BeneficiaryResponse };
  "enhanced/payouts/beneficiaries/query-beneficiary-template": { request: EnhancedPayoutsBeneficiaries.QueryBeneficiaryTemplateRequest; response: EnhancedPayoutsBeneficiaries.QueryBeneficiaryTemplateResponse };
  "enhanced/payouts/beneficiaries/update-a-beneficiary": { request: EnhancedPayoutsBeneficiaries.UpdateBeneficiaryRequest; response: EnhancedPayoutsBeneficiaries.BeneficiaryResponse };
  "enhanced/payouts/beneficiaries/validate-a-beneficiary": { request: EnhancedPayoutsBeneficiaries.ValidateBeneficiaryRequest; response: EnhancedPayoutsBeneficiaries.ValidateBeneficiaryResponse };
  "enhanced/payouts/payouts/consult-a-payout": { request: EnhancedPayoutsPayouts.ConsultPayoutRequest; response: EnhancedPayoutsPayouts.PayoutResponse };
  "enhanced/payouts/payouts/create-a-payout": { request: EnhancedPayoutsPayouts.CreatePayoutRequest; response: EnhancedPayoutsPayouts.PayoutResponse };
  "enhanced/payouts/payouts/query-a-payout": { request: EnhancedPayoutsPayouts.QueryPayoutRequest; response: EnhancedPayoutsPayouts.PayoutResponse };
  "enhanced/receiving/deposits/list-deposits": { request: EnhancedReceivingDeposits.ListDepositsRequest; response: EnhancedReceivingDeposits.ListDepositsResponse };
  "enhanced/receiving/deposits/query-deposit": { request: EnhancedReceivingDeposits.QueryDepositRequest; response: EnhancedReceivingDeposits.QueryDepositResponse };
  "enhanced/reporting/download-report/create-a-report": { request: EnhancedReportingDownloadReport.CreateReportRequest; response: EnhancedReportingDownloadReport.CreateReportResponse };
  "enhanced/reporting/download-report/list-reports": { request: EnhancedReportingDownloadReport.ListReportsRequest; response: EnhancedReportingDownloadReport.ListReportsResponse };
  "enhanced/reporting/download-report/query-a-report": { request: EnhancedReportingDownloadReport.QueryReportRequest; response: EnhancedReportingDownloadReport.QueryReportResponse };
  "enhanced/reporting/statement-report/list-statements": { request: EnhancedReportingStatementReport.ListStatementsRequest; response: EnhancedReportingStatementReport.ListStatementsResponse };
  "enhanced/reporting/statement-report/query-a-statement": { request: EnhancedReportingStatementReport.QueryStatementRequest; response: EnhancedReportingStatementReport.QueryStatementResponse };
  "enhanced/supporting-service/confirmation-letters/create-confirmation-letter": { request: EnhancedSupportingServiceConfirmationLetters.CreateConfirmationLetterRequest; response: EnhancedSupportingServiceConfirmationLetters.CreateConfirmationLetterResponse };
  "enhanced/supporting-service/confirmation-letters/query-confirmation-letter": { request: EnhancedSupportingServiceConfirmationLetters.QueryConfirmationLetterRequest; response: EnhancedSupportingServiceConfirmationLetters.QueryConfirmationLetterResponse };
  "enhanced/supporting-service/file/download-file": { request: EnhancedSupportingServiceFile.DownloadFileRequest; response: EnhancedSupportingServiceFile.DownloadFileResponse };
  "enhanced/supporting-service/file/upload-file": { request: EnhancedSupportingServiceFile.UploadFileRequest; response: EnhancedSupportingServiceFile.UploadFileResponse };
  "enhanced/supporting-service/request-for-information/list-rfis": { request: EnhancedSupportingServiceRequestForInformation.ListRfisRequest; response: EnhancedSupportingServiceRequestForInformation.ListRfisResponse };
  "enhanced/supporting-service/request-for-information/response-to-an-rfi": { request: EnhancedSupportingServiceRequestForInformation.RespondToRfiRequest; response: EnhancedSupportingServiceRequestForInformation.RespondToRfiResponse };
  "enhanced/supporting-service/request-for-information/retrieve-an-rfi": { request: EnhancedSupportingServiceRequestForInformation.RetrieveRfiRequest; response: EnhancedSupportingServiceRequestForInformation.RetrieveRfiResponse };
  "enhanced/supporting-service/tradeOrders/query-quota": { request: EnhancedSupportingServiceTradeOrders.QueryQuotaRequest; response: EnhancedSupportingServiceTradeOrders.QueryQuotaResponse };
  "enhanced/supporting-service/tradeOrders/query-trade-orders": { request: EnhancedSupportingServiceTradeOrders.QueryTradeOrdersRequest; response: EnhancedSupportingServiceTradeOrders.QueryTradeOrdersResponse };
  "enhanced/supporting-service/tradeOrders/submit-trade-orders": { request: EnhancedSupportingServiceTradeOrders.SubmitTradeOrdersRequest; response: EnhancedSupportingServiceTradeOrders.SubmitTradeOrdersResponse };
}

export interface WebhookContracts {
  "classic/account-management/notify-balance-change": { request: ClassicAccountManagementNotifyBalanceChange.NotifyBalanceChangeRequest; response: ClassicAccountManagementNotifyBalanceChange.NotifyBalanceChangeResponse };
  "classic/account-management/notify-vostro": { request: ClassicAccountManagementNotifyVostro.NotifyVostroRequest; response: ClassicAccountManagementNotifyVostro.NotifyVostroResponse };
  "classic/beneficiary/notify-bind": { request: ClassicBeneficiaryNotifyBind.NotifyBindBeneficiaryRequest; response: ClassicBeneficiaryNotifyBind.NotifyBindBeneficiaryResponse };
  "classic/payout/notify-payout": { request: ClassicPayoutNotifyPayout.NotifyPayoutRequest; response: ClassicPayoutNotifyPayout.NotifyPayoutResponse };
  "classic/trade-order/notify-trade-order": { request: ClassicTradeOrderNotifyTradeOrder.NotifyTradeOrderRequest; response: ClassicTradeOrderNotifyTradeOrder.NotifyTradeOrderResponse };
  "classic/transfer/notify-transfer": { request: ClassicTransferNotifyTransfer.NotifyTransferRequest; response: ClassicTransferNotifyTransfer.NotifyTransferResponse };
}

export type ApiRequest<K extends Operation> = OperationContracts[K]["request"];
export type ApiResponse<K extends Operation> = OperationContracts[K]["response"];
