# Classic API 模块路由

## 模块索引


| 模块         | 模块目录                                                        | 模块说明                                                     | 官方文档                                                                                             | 语言支持           |
| ----------- |----------------------------------------------------------------|-----------------------------------------------------------|----------------------------------------------------------------------------------------------------| ------------------ |
| 万里汇转账   | [references/transfer/](transfer/)                   | 在 WF 账户之间划转资金（咨询/发起/查询/结果通知）                | [📄 官方文档](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_solution/transfer_funds)           | TypeScript  |
| 全球分发     | [references/payout/](payout/)                       | 代发到第三方银行卡或电子钱包（咨询/发起/查询/结果通知）            | [📄 官方文档](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_solution/create_payout)             | TypeScript  |
| 收款人管理   | [references/beneficiary/](beneficiary/)             | 卡模版查询、绑定/删除/编辑/查询收款人、绑定结果通知                | [📄 官方文档](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_solution/beneficiary_management)        | TypeScript  |
| 账户管理     | [references/account-management/](account-management/)     | 查询账户信息/余额/结汇额度/子账号/店铺，接收充值/余额变动通知       | [📄 官方文档](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_solution/account_management)            | TypeScript  |
| 账单管理     | [references/statement-management/](statement-management/) | 查询账户交易流水列表及流水详情                                 | [📄 官方文档](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_solution/statement_management)          | TypeScript |
| 交易信息管理 | [references/trade-order/](trade-order/)             | 上传交易订单（B2C 结汇 / B2B 订单关联）、查询结果、处理异步通知     | [📄 官方文档](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_solution/trade_order_management)        | TypeScript  |

## 快速决策树

```
用户咨询 WF API 对接
        |
        +-- 在 WF 账户之间划转资金？ --> 万里汇转账
        |       |
        |       +-- 需要提前获取汇率/手续费？ --> 咨询转账（consultTransfer）
        |       +-- 发起转账？ --> 户到户转账（createTransfer）
        |       +-- 查询转账结果？ --> 查询转账结果（inquiryTransfer）
        |       +-- 接收转账结果回调？ --> 转账结果通知（notifyTransfer）
        |
        +-- 付款到第三方银行卡或电子钱包（发工资、供应商付款、支付宝代发）？ --> 全球分发（代发）
        |       |
        |       +-- 需要提前获取汇率/报价？ --> 咨询代发汇率（consultPayout）
        |       +-- 发起代发？ --> 创建代发（createPayout）
        |       +-- 查询代发结果？ --> 查询代发结果（inquiryPayout）
        |       +-- 接收代发结果回调？ --> 代发结果通知（notifyPayout）
        |
        +-- 管理收款人银行卡（增删改查、卡模版）？ --> 收款人管理
        |       |
        |       +-- 查看卡模版字段要求？ --> 查询卡模版（inquiryTemplate）
        |       +-- 绑定收款人？ --> 绑定收款人（bindBeneficiary）
        |       +-- 删除/编辑/查询收款人？ --> 对应接口
        |       +-- 接收绑卡结果回调？ --> 绑定收款人通知（notifyBindBeneficiary）
        |
        +-- 账户相关查询？ --> 账户管理
        |       |
        |       +-- 查看账户有多少钱？ --> 查询余额（inquiryBalance）
        |       +-- 查看账户基本信息？ --> 查询账户信息（inquiryAccount）
        |       +-- 查看可申报结汇额度？ --> 查询结汇额度（inquiryAvailableQuota）
        |       +-- 查看主/子账号信息？ --> 查询子账号（inquirySubuser）
        |       +-- 查看店铺及关联账号？ --> 查询店铺信息（inquiryStore）
        |       +-- 接收充值/垫付回调？ --> 充值通知（notifyVostro）
        |       +-- 接收余额变动回调？ --> 余额变动通知（notifyBalanceChange）
        |
        +-- 查看账户交易流水或对账？ --> 账单管理
        |       |
        |       +-- 查询流水列表？ --> 查询账单流水（inquiryStatementList）
        |       +-- 查询流水详情？ --> 查询账单详情（inquiryStatementDetail）
        |
        +-- 上传交易订单（跨境结汇 / B2B 订单关联）？ --> 交易信息管理
                |
                +-- 上传交易订单？ --> 提交交易订单（submitTradeOrder）
                +-- 查询上传结果？ --> 查询订单结果（inquiryTradeOrder）
                +-- 接收异步通知？ --> 订单回调通知（notifyTradeOrder）
```

## 场景关键词匹配


| 关键词                                                                                                                                                                                                                    | 路由模块         |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------- |
| 转账、汇款、WF账户转账、内部转账、账户间转账、户到户、transfer、consultTransfer、createTransfer、inquiryTransfer、notifyTransfer、转账汇率、转账手续费、转账咨询、发起转账、转账状态、转账结果、转账通知、转账回调            | 万里汇转账       |
| 代发、payout、发工资、付款到银行卡、付款到第三方、全球分发、跨境代发、批量付款、代发汇率、代发报价、quoteId、consultPayout、createPayout、inquiryPayout、notifyPayout、代发状态、代发结果、代发通知、代发回调、电子钱包、支付宝代发、ALIPAY_CN_DETAIL、REFERENCE_ALIPAY_CN、代发到支付宝               | 全球分发（代发） |
| 收款人、beneficiary、银行卡管理、绑卡、收款方、收款账户、卡模版、银行卡字段、inquiryTemplate、bindBeneficiary、editBeneficiary、removeBeneficiary、inquiryBeneficiaryList、notifyBindBeneficiary、添加收款人、删除收款人、修改收款人、收款人列表、绑定收款人通知、绑卡回调 | 收款人管理       |
| 余额、账户余额、balance、查余额、inquiryBalance、账户可用余额、币种余额、账户信息、inquiryAccount、结汇额度、inquiryAvailableQuota、子账号、inquirySubuser、店铺信息、inquiryStore、充值通知、notifyVostro、余额变动、notifyBalanceChange、垫付回调、动账通知 | 账户管理         |
| 账单、流水、交易记录、statement、对账、账户流水、inquiryStatementList、inquiryStatementDetail、流水列表、流水详情、账单详情                                                                                               | 账单查询         |
| 交易订单、trade order、结汇、B2B订单、订单上传、PAY_INTO_CHINA、CREATE_B2B_ORDERS、submitTradeOrder、inquiryTradeOrder、notifyTradeOrder、订单回调、异步通知、webhook                                                     | 交易订单管理     |

## 澄清话术

当用户描述模糊时：

```
请确认您需要对接的万里汇（WorldFirst）业务模块：

1. 万里汇转账
   在 WF 账户之间划转资金，支持转账前汇率咨询、发起转账、查询转账结果、接收转账结果回调通知
   适用：WF 账户间资金划转

2. 全球分发（代发）
   代发资金到第三方银行卡，支持跨币种汇率咨询、发起代发、查询代发结果、接收代发结果回调通知
   适用：发工资、供应商付款、跨境分发等场景

3. 收款人管理
   管理代发目标银行卡，支持卡模版查询、绑定/编辑/删除/查询收款人、接收绑定结果回调通知
   适用：维护代发收款方的银行卡信息

4. 账户管理
   查询 WF 账户信息、余额、结汇额度、子账号、店铺信息，接收充值/余额变动回调通知
   适用：账户信息查询、余额监控、充值垫付通知处理

5. 账单查询
   查询账户交易流水列表及流水详情
   适用：对账、交易记录查询

6. 交易订单管理
   上传交易订单、查询处理结果、处理异步回调通知
   适用：跨境电商 B2C 结汇、B2B 订单关联

请告诉我您需要对接哪个模块？
```

## 模块接口详情

### 万里汇转账（transfer）

> 📄 [官方文档](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/transfer)

| 接口         | 目录                                                                                                                                                  | 说明                                             | 官方文档                                                                                                                                                                  |
| ------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 咨询转账     | [consult-transfer/](transfer/consult-transfer/)  | 转账前获取汇率、手续费等信息                     | [📄](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/consult_transfer)          |
| 户到户转账   | [create-transfer/](transfer/create-transfer/)    | 在万里汇账户之间转账                             | [📄](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/create_transfer)           |
| 查询转账结果 | [inquiry-transfer/](transfer/inquiry-transfer/)  | 查询转账结果（PROCESSING 状态需轮询）            | [📄](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/inquiry_transfer)          |
| 转账结果通知 | [notify-transfer/](transfer/notify-transfer/)    | 回调通知：接收万里汇推送的转账结果通知（WF → 集成商） | [📄](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/notify_transfer)           |

注意事项：
- 转账为异步接口，`PROCESSING` 状态必须轮询
- `transferRequestId` 是幂等键，相同 ID + 不同 body → `REPEAT_REQ_INCONSISTENT`
- `businessSceneCode` 在主/子账号余额互转时必填 `MULTI_ACCOUNT_TRANSFER`
- `notifyTransfer` 是回调通知接口（WF → 集成商），需验签后返回 SUCCESS，业务逻辑异步处理
- 回调通知需返回成功响应，否则万里汇将重试最多 7 次

### 全球分发（payout）

> 📄 [官方文档](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/payout)

| 接口         | 目录                                                                                                                                           | 说明                                     | 官方文档                                                                                                                                                         |
| ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 咨询代发汇率 | [consult-payout/](payout/consult-payout/) | 咨询费用、校验卡模版、获取跨币种汇率报价 | [📄](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/consult_payout)       |
| 创建代发     | [create-payout/](payout/create-payout/)   | 代发到银行卡或电子钱包                   | [📄](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/create_payout)         |
| 查询代发结果 | [inquiry-payout/](payout/inquiry-payout/)  | 查询代发单状态                           | [📄](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/inquiry_payout)        |
| 代发结果通知 | [notify-payout/](payout/notify-payout/)    | 回调通知：接收万里汇推送的代发结果通知（WF → 集成商） | [📄](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/notify_payout)         |
注意事项：
- 支持四种收款模式（互斥）：
  - 卡详情模式（BANK_ACCOUNT_DETAIL）— 直接传银行卡详情
  - 卡 token 模式（BENEFICIARY_TOKEN）— 使用已绑定收款人的 token
  - 支付宝账户详情模式（ALIPAY_CN_DETAIL）— 代发到支付宝账户，paymentMethodMetaData 传空对象
  - 关联支付宝钱包模式（REFERENCE_ALIPAY_CN）— 代发到关联的支付宝钱包，paymentMethodId 传 referenceCustomerId
- 跨币种代发必须先调 consultPayout 获取 quoteId
- `notifyPayout` 是回调通知接口（WF → 集成商），需验签后返回 SUCCESS，业务逻辑异步处理
- 回调通知需返回成功响应，否则万里汇将重试最多 7 次
- 完整嵌套对象字段定义见 [references/payout/field-reference.md](payout/field-reference.md)

### 收款人管理（beneficiary）

> 📄 [官方文档](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/beneficiary)

| 接口             | 目录                                                                                                                                                    | 说明                                            | 官方文档                                                                                                                                                                     | 语言支持     |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------ |
| 查询卡模版       | [inquiry-template/](beneficiary/inquiry-template/) | 查询指定国家/币种/账户类型的卡模版字段要求      | [📄](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/inquiry_template)                 | TypeScript |
| 绑定收款人       | [bind/](beneficiary/bind/)                         | 绑定收款人到 WF 账户，获取 beneficiaryToken     | [📄](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/bind_beneficiary)                 | TypeScript |
| 删除收款人       | [remove/](beneficiary/remove/)                     | 删除已绑定的收款人                              | [📄](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/remove_beneficiary)               | TypeScript |
| 编辑收款人       | [edit/](beneficiary/edit/)                         | 修改收款人昵称                                  | [📄](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/edit_beneficiary)                  | TypeScript |
| 查询收款人列表   | [inquiry-list/](beneficiary/inquiry-list/)         | 分页查询已绑定的收款人                          | [📄](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/inquiry_beneficiary_list)         | TypeScript |
| 绑定收款人通知   | [notify-bind/](beneficiary/notify-bind/)           | 回调通知：接收收款人绑定结果通知（WF → 集成商） | [📄](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/notify_bind_beneficiary)          | TypeScript |

### 账户管理（account-management）

> 📄 [官方文档](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/account)

| 接口           | 目录                                                                                                                                                                       | 说明                                                 | 官方文档                                                                                                                                                                                 |
| -------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 查询账户信息   | [inquiry-account/](account-management/inquiry-account/)                   | 查询 WF 账户信息（账户类型、账号、激活状态、币种等） | [📄](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/inquiry_account)                               |
| 查询余额       | [inquiry-balance/](account-management/inquiry-balance/)                   | 查询 WF 账户余额，支持按币种和余额类型过滤          | [📄](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/inquiry_balance)                               |
| 查询结汇额度   | [inquiry-available-quota/](account-management/inquiry-available-quota/)   | 查询可申报的结汇额度，支持四种累计方式               | [📄](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/inquiry_available_quota)                       |
| 查询子账号信息 | [inquiry-subuser/](account-management/inquiry-subuser/)                   | 查询万里汇主账号及子账号信息，支持分页               | [📄](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/inquiry_subuser)                               |
| 查询店铺信息   | [inquiry-store/](account-management/inquiry-store/)                       | 查询店铺信息及店铺关联账号信息，支持分页             | [📄](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/inquiry_store)                                 |
| 充值通知       | [notify-vostro/](account-management/notify-vostro/)                       | 接收万里汇充值/垫付回调通知（WF → 集成商）          | [📄](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/notify_vostro)                                 |
| 余额变动通知   | [notify-balance-change/](account-management/notify-balance-change/)       | 接收万里汇余额账户动账变动回调通知（WF → 集成商）   | [📄](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/notify_balance_change)                         |

注意事项：
- `notifyVostro` 和 `notifyBalanceChange` 是回调通知接口（WF → 集成商），非主动调用接口
- 回调通知需返回成功响应，否则万里汇将重试最多 7 次
- `inquirySubuser` 仅主账号可调用，子账号调用返回 `USER_ACCOUNT_NOT_PRIMARY`
- 余额 `value` 为最小货币单位的整数（如 USD 100.00 → value = 10000）

### 账单管理（statement-management）

> 📄 [官方文档](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/statement)

| 接口         | 目录                                                                                                                                                                           | 说明                       | 官方文档                                                                                                                                                                                 |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 查询账单流水 | [inquiry-statement-list/](statement-management/inquiry-statement-list/)     | 分页查询 WF 账户交易流水   | [📄](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/inquiry_statement_list)                         |
| 查询账单详情 | [inquiry-statement-detail/](statement-management/inquiry-statement-detail/) | 查询指定账单流水的详细信息 | [📄](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/inquiry_statement_detail)                       |

注意事项：
- `pageSize` 固定为 10，不允许调用方修改
- `pageNumber` 范围 1-50
- `inquiryStatementDetail` 的 `accountingBizNo` 必须通过 `inquiryStatementList` 获取

### 交易信息管理（trade-order）

> 📄 [官方文档](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/trade_order)

| 接口         | 目录                                                                                                                                                      | 说明                                                   | 官方文档                                                                                                                                                                             |
| ------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 提交交易订单 | [submit-trade-order/](trade-order/submit-trade-order/)  | 上传交易订单（B2C 结汇 / B2B 订单关联）               | [📄](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/submit_trade_order)                       |
| 查询订单结果 | [inquiry-trade-order/](trade-order/inquiry-trade-order/) | 查询上传结果（仅 PAY_INTO_CHINA）                      | [📄](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/inquiry_trade_order)                      |
| 订单回调通知 | [notify-trade-order/](trade-order/notify-trade-order/)   | 处理 WF 异步回调通知（仅 PAY_INTO_CHINA）              | [📄](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/notify_trade_order)                       |

注意事项：
- sceneCode 决定必填字段集合
- tradeOrders 上限：B2C 最多 100 笔，B2B 最多 10 笔
- 完整嵌套对象字段定义见 [references/trade-order/field-reference.md](trade-order/field-reference.md)

---
