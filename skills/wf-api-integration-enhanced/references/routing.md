# Enhanced API 模块路由

## 快速决策树

决策树分为两层：**业务级**（用户想做什么）→ **模块级**（路由到哪个模块），模块内再根据具体操作路由到接口。Agent 先做模块级判断，读取模块 README 后再做接口级细分。

```
用户咨询 WF API 对接
        |
        +-- OAuth 授权或令牌管理？ --> 授权模块（authorization/oauth2）
        |       |
        |       +-- 发起 OAuth 授权流程（浏览器重定向）？ --> authorize
        |       +-- 使用授权码或刷新令牌换取访问令牌？ --> request_a_token
        |       +-- 撤销访问令牌？ --> revoke_a_token
        |
        +-- 批量代发？ --> Batch Payouts（payouts/batch-payouts）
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
        +-- 卡片管理？ --> Cards Management（issuing/cards-management）
        |       |
        |       +-- create_a_card
        |       +-- query_a_card
        |       +-- list_cards
        |       +-- query_card_sensitive_info
        |       +-- update_a_card
        |
        +-- 卡交易记录？ --> Transactions（issuing/transactions）
        |       |
        |       +-- list_card_transactions
        |
        +-- 报表下载？ --> Download Report（reporting/download-report）
        |       |
        |       +-- create_a_report
        |       +-- query_a_report
        |       +-- list_reports
        |
        +-- 补充资料 RFI？ --> Request for Information（supporting-service/request-for-information）
        |       |
        |       +-- retrieve_an_rfi
        |       +-- response_to_an_rfi
        |       +-- list_rfis
        |
        +-- 查询账户余额或余额变动历史？ --> 余额模块（accounts/balance）
        |       |
        |       +-- 查询当前账户余额？ --> query_balance
        |       +-- 查询余额变动历史记录？ --> list_balance_history
        |
        +-- 管理全球收款账户？ --> 全球收款账户模块（accounts/global-accounts）
        |       |
        |       +-- 开通新的全球收款账户？ --> create_a_global_account
        |       +-- 查询某个全球账户详情？ --> query_a_global_account
        |       +-- 列出所有全球账户？ --> list_global_accounts
        |       +-- 更新全球账户信息？ --> update_a_global_account
        |       +-- 关闭全球账户？ --> close_a_global_account
        |
        +-- 查询存款记录？ --> 存款模块（receiving/deposits）
        |       |
        |       +-- 查询单笔存款详情？ --> query_deposit
        |       +-- 分页查询存款列表？ --> list_deposits
        |
        +-- 查询对账单或交易记录？ --> 账务账单模块（reporting/statement-report）
        |       |
        |       +-- 分页查询对账单列表？ --> list_statements
        |       +-- 查询单笔对账单详情？ --> query_a_statement
        |
        +-- 管理关联账户？ --> 二级商户管理模块（connected/connected-accounts）
        |       |
        |       +-- 创建关联账户？ --> create_a_connected_account
        |       +-- 查询关联账户详情？ --> query_a_connected_account
        |       +-- 查询关联账户列表？ --> list_connected_accounts
        |
        +-- 查询汇率或创建报价？ --> 外汇报价模块（foreign-exchange/quote）
        |       |
        |       +-- 批量查询实时汇率？ --> query_rates
        |       +-- 查询历史汇率？ --> query_rate_history
        |       +-- 创建绑定报价？ --> create_quote
        |
        +-- 管理外汇交易？ --> 外汇交易模块（foreign-exchange/deal）
        |       |
        |       +-- 创建交易？ --> create_deal
        |       +-- 查询交易详情？ --> query_deal
        |       +-- 取消交易？ --> cancel_deal
        |       +-- 分页查询交易列表？ --> list_deals
        |       +-- 查询保证金追缴记录？ --> list_margin_charge_records
        |
        +-- 管理外汇结算？ --> 外汇交割模块（foreign-exchange/settlement）
        |       |
        |       +-- 创建结算？ --> create_settlement
        |       +-- 查询结算详情？ --> query_settlement
        |       +-- 分页查询结算列表？ --> list_settlements
        |
        +-- 查询外汇参考数据（交易日历等）？ --> 外汇参考数据模块（foreign-exchange/reference）
        |       |
        |       +-- 查询交易日历（可用交易日/结算日）？ --> query_calendar
        |       +-- 查询支持的货币对？ --> query_supported_currencies
        |
        +-- 上传或下载文件（开户/KYC 材料等）？ --> 文件模块（supporting-service/file-upload-download）
        |       |
        |       +-- 上传文件（base64 编码）？ --> upload_a_file
        |       +-- 获取文件临时下载链接？ --> download_a_file
        |
        +-- 创建或查询确认函下载任务？ --> 确认函模块（supporting-service/confirmation-letters）
        |       |
        |       +-- 创建确认函下载任务（交易证明函/账户验证函）？ --> create_a_confirmation_letter
        |       +-- 查询确认函任务状态和下载链接？ --> query_a_confirmation_letter
        |
        +-- 提交或查询贸易订单？ --> 贸易订单模块（supporting-service/trade-orders）
        |       |
        |       +-- 提交一批贸易订单？ --> submit_trade_orders
        |       +-- 查询贸易订单批次处理状态？ --> query_trade_orders
        |       +-- 查询可用结算额度？ --> query_quota
        |
        +-- 管理发卡持卡人？ --> 发卡模块（issuing/cardholders）
        |       |
        |       +-- 注册持卡人并提交 KYC 材料？ --> create_a_cardholder
        |       +-- 查询持卡人详情与审核状态？ --> query_a_cardholder
        |       +-- 分页查询持卡人列表？ --> list_cardholders
        |       +-- 删除持卡人？ --> delete_a_cardholder
        |
        +-- 管理发卡预算账户？ --> 额度管理模块（issuing/budget）
        |       |
        |       +-- 创建预算账户？ --> create_a_budget
        |       +-- 查询预算账户详情与多币种余额？ --> query_a_budget
        |       +-- 列出全部预算账户？ --> list_budgets
        |       +-- 预算账户入金（余额账户 → 预算账户）？ --> deposit_to_a_budget
        |       +-- 预算账户出金（预算账户 → 余额账户）？ --> withdraw_from_a_budget
        |       +-- 查询日终余额与当日资金流水？ --> list_daily_balances
        |
        +-- 管理卡片 3DS OTP 通知配置？ --> OTP 配置管理模块（issuing/otp-management）
        |       |
        |       +-- 查询 OTP 是否通过 API 投递？ --> query_otp_config
        |       +-- 开启/关闭 OTP API 通知投递？ --> update_otp_config
        |
        +-- 管理收款人或发起代发？ --> Payouts 分类
                |
                +-- 注册/管理收款人？ --> 收款人模块（payouts/beneficiaries）
                |       |
                |       +-- 查询字段模板？ --> query_beneficiary_template
                |       +-- 创建收款人？ --> create_a_beneficiary
                |       +-- 查询收款人详情？ --> query_a_beneficiary
                |       +-- 列表查询收款人？ --> list_beneficiaries
                |       +-- 更新收款人？ --> update_a_beneficiary
                |       +-- 删除收款人？ --> delete_a_beneficiary
                |       +-- 校验收款人信息？ --> validate_a_beneficiary
                |
                +-- 发起或查询代发？ --> 单笔付款模块（payouts/payouts）
                        |
                        +-- 咨询代发费用和汇率？ --> consult_a_payout
                        +-- 发起代发？ --> create_a_payout
                        +-- 查询代发状态？ --> query_a_payout
```

## 场景关键词匹配

关键词匹配为**模块级路由**，Agent 匹配到模块后，读取模块 README 进一步确定具体接口。优先匹配具体业务词：批量代发优先于单笔代发，卡交易优先于普通“交易/对账单”，报表下载优先于通用文件下载；RFI 补件优先于开户/KYC。若仍有歧义，按用户实际操作细分，不按泛化词命中第一个模块：

| 关键词 | 路由模块 |
|--------|----------|
| 批量代发、batch payout、batchPayouts、批次付款、批量付款、薪资发放、批次审批、create_a_batch_payout、add_items_to_a_batch_payout、remove_items_from_a_batch_payout、list_batch_payout_items、calculate_a_batch_payout、submit_a_batch_payout、query_a_batch_payout、delete_a_batch_payout、cancel_a_batch_payout | 批量付款（payouts/batch-payouts） |
| 卡片管理、cards management、创建卡片、开卡、冻结卡、解冻卡、取消卡、卡限额、卡敏感信息、CVV、create_a_card、query_a_card、list_cards、query_card_sensitive_info、update_a_card | 卡片管理（issuing/cards-management） |
| 卡交易、card transaction、卡交易记录、卡支付、卡退款、账单类型、CARD_PAYMENT、CARD_REFUND、list_card_transactions | 账单管理（issuing/transactions） |
| 报表下载、download report、导出报表、创建报表、报表任务、CSV 报表、PDF 报表、XLSX 报表、create_a_report、query_a_report、list_reports | 报表下载（reporting/download-report） |
| RFI、request for information、补充资料、补充材料、合规问答、回答问题、KYC 补件、CDD 补件、retrieve_an_rfi、response_to_an_rfi、list_rfis | 补充资料 RFI（supporting-service/request-for-information） |
| OAuth、授权、authorize、request_a_token、revoke_a_token、access token、refresh token、授权码、令牌、撤销令牌、OAuth2、scope、权限范围、authCode、回调授权 | 授权（authorization/oauth2） |
| 余额、账户余额、balance、查余额、query_balance、账户可用余额、币种余额、余额查询、余额变动、余额历史、balance history、list_balance_history、动账记录、余额流水 | 余额（accounts/balance） |
| 全球账户、global account、create_a_global_account、query_a_global_account、list_global_accounts、update_a_global_account、close_a_global_account、开立账户、关闭账户、收款账户、全球收款 | 全球收款账户（accounts/global-accounts） |
| 存款、deposit、query_deposit、list_deposits、收款记录、入账记录、存款详情、存款列表、退款存款、deposit status | 存款（receiving/deposits） |
| 收款人、beneficiary、create_a_beneficiary、query_a_beneficiary、list_beneficiaries、update_a_beneficiary、delete_a_beneficiary、validate_a_beneficiary、query_beneficiary_template、绑定收款人、删除收款人、收款人列表、收款人模板 | 收款人（payouts/beneficiaries） |
| 代发、payout、consult_a_payout、create_a_payout、query_a_payout、发起代发、代发查询、代发咨询、跨币种代发、汇率报价、payout status | 单笔付款（payouts/payouts） |
| 关联账户、connected account、create_a_connected_account、query_a_connected_account、list_connected_accounts、创建关联账户、查询关联账户、关联账户列表、商户入驻、KYC、KYB、referenceAccountId | 二级商户管理（connected/connected-accounts） |
| 对账单、statement、list_statements、query_a_statement、交易记录、账单查询、对账记录、statement report、交易流水、资金流水、reconciliation | 账务账单（reporting/statement-report） |
| 汇率、exchange rate、query_rates、query_rate_history、create_quote、实时汇率、历史汇率、报价、FX quote、currency pair、货币对、spot deal、forward deal、即期、远期、外汇 | 外汇报价（foreign-exchange/quote） |
| 交易、deal、create_deal、query_deal、cancel_deal、list_deals、list_margin_charge_records、外汇交易、创建交易、查询交易、取消交易、deal status、交易状态、PROCESSING、SUCCESS、CANCELLED、FAILED、保证金、margin、保证金追缴、margin charge、保证金冻结、保证金释放、MarginScene、MarginChargeStatus、初始保证金、追加保证金、强平、CLOSED_OUT、交易列表、分页查询交易、交易对账 | 外汇交易（foreign-exchange/deal） |
| 结算、settlement、create_settlement、query_settlement、list_settlements、创建结算、查询结算、结算状态、settlement status、PROCESSING、SUCCESS、FAILED、SPOT、FORWARD、UNFUNDED_SPOT、结算列表、分页查询结算、交割核对 | 外汇交割（foreign-exchange/settlement） |
| 交易日历、trading calendar、query_calendar、queryCalendar、可用日期、availableDates、交易日、结算日、DEAL_CALENDAR、SETTLEMENT_CALENDAR、calendarType、参考数据、reference、query_supported_currencies、支持币种、支持的货币对、supported currencies、币种支持 | 外汇参考数据（foreign-exchange/reference） |
| 文件上传、文件下载、upload_a_file、download_a_file、upload file、download file、base64 文件、fileContent、fileName、fileId、下载链接、downloadUrl、KYC 材料、开户附件、supporting file | 文件（supporting-service/file-upload-download） |
| 确认函、confirmation letter、create_a_confirmation_letter、query_a_confirmation_letter、交易证明函、账户验证函、STATEMENT_DETAIL_LETTER、ACCOUNT_VERIFICATION_LETTER、statementId、globalAccountId、electronicallySigned、下载任务、task status、PROCESSING、SUCCESS、FAIL、downloadUrl、failureCode | 确认函（supporting-service/confirmation-letters） |
| 贸易订单、trade order、submit_trade_orders、query_trade_orders、query_quota、提交贸易订单、查询贸易订单、贸易订单批次、可用结算额度、available settlement quota、B2B 贸易、B2C 贸易、额度累积、quotaAccumulation、sceneCode、tradeCategory、GOODS、SERVICE、referenceOrderNo、batchRequestId | 贸易订单（supporting-service/trade-orders） |
| 持卡人、cardholder、create_a_cardholder、query_a_cardholder、list_cardholders、delete_a_cardholder、注册持卡人、创建持卡人、查询持卡人、删除持卡人、发卡、issuing、KYC 审核、审核状态、CardholderType、CardholderStatus、INDIVIDUAL、EMPLOYEE、SHAREHOLDER、PENDING、ACTIVE、FAILED、身份证明文件、证件材料 | 发卡持卡人（issuing/cardholders） |
| 预算账户、budget、budget account、create_a_budget、query_a_budget、list_budgets、deposit_to_a_budget、withdraw_from_a_budget、list_daily_balances、发卡预算、创建预算、预算充值、预算提现、入金、出金、划拨资金、预算余额、多币种余额、balanceAmounts、balanceType、NORMAL_BALANCE、SAME_NAME_TOP_UP_BALANCE、日终余额、每日余额、daily balance、endOfDayBalance、资金流水、31 天、游标分页 | 额度管理（issuing/budget） |
| OTP、otp、3DS、验证码、一次性密码、query_otp_config、update_otp_config、otpApiNotifyPreference、OtpApiNotifyPreference、ON、OFF、OTP 通知、OTP 配置、验证码投递、验证码接收、API 投递、发卡配置 | OTP 配置管理（issuing/otp-management） |

## 模块与接口索引

Agent 通过 `references/` 目录结构发现可用模块和接口。每个接口的完整 API 规格（endpoint、请求参数、响应参数、错误码、示例 JSON）位于对应的 GUIDE.md 中。

| 模块 | 目录 | 接口 |
|------|------|------|
| 批量付款 | [payouts/batch-payouts](payouts/batch-payouts/README.md) | create_a_batch_payout, add_items_to_a_batch_payout, remove_items_from_a_batch_payout, list_batch_payout_items, calculate_a_batch_payout, submit_a_batch_payout, query_a_batch_payout, delete_a_batch_payout, cancel_a_batch_payout |
| 卡片管理 | [issuing/cards-management](issuing/cards-management/README.md) | create_a_card, query_a_card, list_cards, query_card_sensitive_info, update_a_card |
| 账单管理 | [issuing/transactions](issuing/transactions/README.md) | list_card_transactions |
| 报表下载 | [reporting/download-report](reporting/download-report/README.md) | create_a_report, query_a_report, list_reports |
| 补充资料 RFI | [supporting-service/request-for-information](supporting-service/request-for-information/README.md) | retrieve_an_rfi, response_to_an_rfi, list_rfis |
| 授权 | [authorization/oauth2](authorization/oauth2/README.md) | authorize, request_a_token, revoke_a_token |
| 余额 | [accounts/balance](accounts/balance/README.md) | query_balance, list_balance_history |
| 全球收款账户 | [accounts/global-accounts](accounts/global-accounts/README.md) | create_a_global_account, query_a_global_account, list_global_accounts, update_a_global_account, close_a_global_account |
| 二级商户管理 | [connected/connected-accounts](connected/connected-accounts/README.md) | create_a_connected_account, query_a_connected_account, list_connected_accounts |
| 存款 | [receiving/deposits](receiving/deposits/README.md) | query_deposit, list_deposits |
| 收款人 | [payouts/beneficiaries](payouts/beneficiaries/README.md) | query_beneficiary_template, create_a_beneficiary, query_a_beneficiary, list_beneficiaries, update_a_beneficiary, delete_a_beneficiary, validate_a_beneficiary |
| 单笔付款 | [payouts/payouts](payouts/payouts/README.md) | consult_a_payout, create_a_payout, query_a_payout |
| 账务账单 | [reporting/statement-report](reporting/statement-report/README.md) | list_statements, query_a_statement |
| 外汇报价 | [foreign-exchange/quote](foreign-exchange/quote/README.md) | query_rates, query_rate_history, create_quote |
| 外汇交易 | [foreign-exchange/deal](foreign-exchange/deal/README.md) | create_deal, query_deal, cancel_deal, list_deals, list_margin_charge_records |
| 外汇交割 | [foreign-exchange/settlement](foreign-exchange/settlement/README.md) | create_settlement, query_settlement, list_settlements |
| 外汇参考数据 | [foreign-exchange/reference](foreign-exchange/reference/README.md) | query_calendar, query_supported_currencies |
| 文件上传/下载 | [supporting-service/file-upload-download](supporting-service/file-upload-download/README.md) | upload_a_file, download_a_file |
| 确认函 | [supporting-service/confirmation-letters](supporting-service/confirmation-letters/README.md) | create_a_confirmation_letter, query_a_confirmation_letter |
| 贸易订单 | [supporting-service/trade-orders](supporting-service/trade-orders/README.md) | submit_trade_orders, query_trade_orders, query_quota |
| 发卡持卡人 | [issuing/cardholders](issuing/cardholders/README.md) | create_a_cardholder, query_a_cardholder, list_cardholders, delete_a_cardholder |
| 额度管理 | [issuing/budget](issuing/budget/README.md) | create_a_budget, query_a_budget, list_budgets, deposit_to_a_budget, withdraw_from_a_budget, list_daily_balances |
| OTP 配置管理 | [issuing/otp-management](issuing/otp-management/README.md) | query_otp_config, update_otp_config |

> Agent 在生成代码前，必须读取目标接口的 GUIDE.md 获取 API 规格。
>
> **GUIDE 所在目录名以目标模块 README「接口列表」列给出的路径为准，不要由接口名直译拼路径**。多数接口目录名等于接口名（如 `list_deals` → `list-deals/`）。

存量有 8 个接口目录名省略了 `_a_`，直译会读空：

| 接口名 | 实际 GUIDE 目录 |
|--------|-----------------|
| `request_a_token` / `revoke_a_token` | `request-token/` / `revoke-token/` |
| `create_a_connected_account` / `query_a_connected_account` | `create-connected-account/` / `query-connected-account/` |
| `upload_a_file` / `download_a_file` | `upload-file/` / `download-file/` |
| `create_a_confirmation_letter` / `query_a_confirmation_letter` | `create-confirmation-letter/` / `query-confirmation-letter/` |
