<p align="center">
  <img alt="WF API 集成技能" src="resources/logos/wf-api-skill-logo.svg" width="80" height="80">
</p>

<p align="center">
  <a href="https://github.com/trending">
    <img src="https://img.shields.io/badge/WorldFirst-API%20%E9%9B%86%E6%88%90-blue?style=for-the-badge&logo=data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJ3aGl0ZSI+PHBhdGggZD0iTTEyIDJMMyA3djEwbDkgNSA5LTVWN2wtOS01eiIvPjwvc3ZnPg=="/>
  </a>
</p>

[![License: MIT-0](https://img.shields.io/badge/License-MIT--0-blue.svg)](LICENSE)
[![技能数量](https://img.shields.io/badge/%E6%8A%80%E8%83%BD-3%20%E4%B8%AA-green)](#%E8%AF%A5%E9%80%89%E5%93%AA%E4%B8%AA%E6%8A%80%E8%83%BD)
[![接口数量](https://img.shields.io/badge/%E6%8E%A5%E5%8F%A3-106%20%E4%B8%AA-orange)](#%E8%AF%A5%E9%80%89%E5%93%AA%E4%B8%AA%E6%8A%80%E8%83%BD)

🌐 **语言 / Language:** [English](README.md) | [中文](README_zh.md)

# WorldFirst API 集成技能

把万里汇（WorldFirst，下称 WF）API 的集成知识——接口规格、RSA256 加验签、请求响应模型、生产级代码模板——打包成 AI 编码助手可读的技能，用自然语言描述需求即可生成可用的集成代码。

本仓库包含**三个技能**：两个按 API 版本区分的代码生成技能，以及一个从创建应用到生产上线的端到端集成流水线技能。

## 该选哪个技能

- 想在自己的 AI 助手里（不使用 Developer Harness 控制台）通过 worldfirst CLI 走完创建应用 → 集成 → 验收 → 上线的全流程：用 [WF API Integration Pipeline](#wf-api-integration-pipeline)。
- 只需要为指定接口生成集成代码：按下表选择。

| | **WF API Integration** | **WF API Integration Upgrade** |
|---|---|---|
| 目录 | [`wf-api-integration/`](skills/wf-api-integration/) | [`wf-api-integration-upgrade/`](skills/wf-api-integration-upgrade/) |
| 接口前缀 | `/amsin/api/v1/business/*` | `/api/open/v1/*`（Enhanced API） |
| 支持语言 | TypeScript | TypeScript |
| 模块 / 接口 | 6 / 26 | 23 / 80 |
| 额外覆盖 | 转账、代发及异步通知 | 外汇交易、发卡、OAuth 授权、文件、确认函 |
| 技能入口 | [SKILL.md](skills/wf-api-integration/SKILL.md) | [SKILL.md](skills/wf-api-integration-upgrade/SKILL.md) |

> 不确定自己走哪个前缀？查一下 WF 开户材料里的 endpoint 与凭证。

---

## WF API Integration

面向 `/amsin/api/v1/business/*` 的资金与账户能力。

| 业务域 | 模块 | 接口数 | 能力 |
|---|---|---|---|
| 资金划转 | [转账](skills/wf-api-integration/references/transfer/README.md) | 4 | 汇率手续费咨询、WF 账户间划转、结果查询、结果通知 |
| 付款 | [全球分发](skills/wf-api-integration/references/payout/README.md) | 4 | 代发咨询、付款到银行卡/电子钱包、结果查询、结果通知 |
| 收款人 | [收款人管理](skills/wf-api-integration/references/beneficiary/README.md) | 6 | 卡模板查询、绑定/删除/编辑、列表查询、绑定结果通知 |
| 账户 | [账户管理](skills/wf-api-integration/references/account-management/README.md) | 7 | 账户信息、余额、结汇额度、子账号、店铺，及充值与余额变动通知 |
| 账单与报告 | [账单管理](skills/wf-api-integration/references/statement-management/README.md) | 2 | 交易流水列表与详情 |
| 贸易单证 | [交易信息管理](skills/wf-api-integration/references/trade-order/README.md) | 3 | 上传交易订单（B2C 结汇 / B2B 关联）、结果查询、异步通知 |

接口级参数、示例与错误码见各模块下 `<接口>/GUIDE.md`；模块级流程、枚举与注意事项见模块 `README.md`。

---

## WF API Integration Upgrade

面向新版 Enhanced API（`/api/open/v1/*`），提供 TypeScript 客户端、请求响应类型与逐接口指引。

| 业务域 | 模块 | 接口数 | 能力 |
|---|---|---|---|
| 授权 | [oauth2](skills/wf-api-integration-upgrade/references/authorization/oauth2/README.md) | 3 | 发起授权、换取访问令牌、撤销令牌 |
| 账户 | [balance](skills/wf-api-integration-upgrade/references/accounts/balance/README.md) | 2 | 查询账户余额、余额变动历史 |
| 账户 | [global-accounts](skills/wf-api-integration-upgrade/references/accounts/global-accounts/README.md) | 5 | 开通、查询、更新、关闭全球收款账户，及列表分页 |
| 关联账户 | [connected-accounts](skills/wf-api-integration-upgrade/references/connected/connected-accounts/README.md) | 3 | 创建关联账户（二级商户入驻）、查询详情、列表查询 |
| 收款 | [deposits](skills/wf-api-integration-upgrade/references/receiving/deposits/README.md) | 2 | 存款记录列表与单笔详情 |
| 账单与报告 | [statement-report](skills/wf-api-integration-upgrade/references/reporting/statement-report/README.md) | 2 | 对账单列表与单笔详情 |
| 收款人 | [beneficiaries](skills/wf-api-integration-upgrade/references/payouts/beneficiaries/README.md) | 7 | 卡模板查询、创建/查询/列表/更新/删除收款人、信息校验 |
| 付款 | [payouts](skills/wf-api-integration-upgrade/references/payouts/payouts/README.md) | 3 | 代发咨询、发起代发、结果查询 |
| 外汇 | [quote](skills/wf-api-integration-upgrade/references/foreign-exchange/quote/README.md) | 3 | 实时汇率、历史汇率、创建绑定报价 |
| 外汇 | [deal](skills/wf-api-integration-upgrade/references/foreign-exchange/deal/README.md) | 5 | 创建/查询/取消交易、交易列表、保证金追缴记录 |
| 外汇 | [settlement](skills/wf-api-integration-upgrade/references/foreign-exchange/settlement/README.md) | 3 | 创建结算、查询结算、结算列表 |
| 外汇 | [reference](skills/wf-api-integration-upgrade/references/foreign-exchange/reference/README.md) | 2 | 交易日历、支持的币种对查询 |
| 发卡 | [cardholders](skills/wf-api-integration-upgrade/references/issuing/cardholders/README.md) | 4 | 持卡人注册与 KYC 审核、查询、列表、删除 |
| 发卡 | [budgets](skills/wf-api-integration-upgrade/references/issuing/budgets/README.md) | 6 | 预算账户创建/查询/列表、入金、出金、每日余额 |
| 发卡 | [otp-management](skills/wf-api-integration-upgrade/references/issuing/otp-management/README.md) | 2 | 查询、更新 3DS OTP 是否通过 API 投递 |
| 支撑服务 | [file](skills/wf-api-integration-upgrade/references/supporting-service/file/README.md) | 2 | base64 上传文件、获取临时下载链接 |
| 支撑服务 | [confirmation-letters](skills/wf-api-integration-upgrade/references/supporting-service/confirmation-letters/README.md) | 2 | 创建确认函下载任务、查询任务状态与链接 |
| 贸易单证 | [tradeOrders](skills/wf-api-integration-upgrade/references/supporting-service/tradeOrders/README.md) | 3 | 提交贸易订单批次、查询处理状态、查询可用结算额度 |
| payouts | [batch-payouts](skills/wf-api-integration-upgrade/references/payouts/batch-payouts/README.md) | 9 | 批量代发 |
| issuing | [cards-management](skills/wf-api-integration-upgrade/references/issuing/cards-management/README.md) | 5 | 卡片管理 |
| issuing | [transactions](skills/wf-api-integration-upgrade/references/issuing/transactions/README.md) | 1 | 卡交易记录 |
| reporting | [download-report](skills/wf-api-integration-upgrade/references/reporting/download-report/README.md) | 3 | 报表下载 |
| supporting-service | [request-for-information](skills/wf-api-integration-upgrade/references/supporting-service/request-for-information/README.md) | 3 | 补充资料 RFI |

[模块与接口索引](skills/wf-api-integration-upgrade/references/routing.md#模块与接口索引)列出可用接口。[快速决策树](skills/wf-api-integration-upgrade/references/routing.md#快速决策树)将业务场景映射到模块，各模块的 `README.md` 列出对应的接口指引。

---

## WF API Integration Pipeline

把 Developer Harness（本地 Web 控制台）的整条集成流水线做成一个技能：客户在自己的 AI 编程助手（Claude Code、Codex、Cursor、Qoder 等）里对话，AI 依据技能编排流程、调用 `worldfirst` CLI 完成真实操作，达到与 Harness 相同的集成效果。仅支持 V2（Enhanced，`/api/open/v1/*`）应用。

| 阶段 | 节点 | 主要 CLI 命令 |
|---|---|---|
| 应用创建 | 基础信息（API 选型 → 服务协议签约 → 创建应用）、Webhook 订阅、安全设置 | `app catalog`、`contract`、`app create`、`webhooks`、`app set-key` / `set-ip-whitelist` |
| 应用集成 | 工程设置（Git 准备、环境识别）、系分设计、编码 | `app overview`，接口定义从官方文档实时获取 |
| 集成测试 | 集成用例规划（服务端必过用例 1:1）、执行集成用例 | `acceptance cases/start/detail/cancel`、`logs api` |
| 应用发布 | 提交发布（KYB L3 → Go-Live 审批 → 上线）、生产配置 | `whoami --verify`、`app approval`、`app prod-config` |

- **入口**：[SKILL.md](skills/wf-api-integration-pipeline/SKILL.md) 负责总览、启动与续跑、交互约定、安全红线；[references/nodes/](skills/wf-api-integration-pipeline/references/nodes/) 下 10 个节点文件与 Harness 节点一一对应；[cli.md](skills/wf-api-integration-pipeline/references/cli.md) 是命令速查与错误码处置，[state.md](skills/wf-api-integration-pipeline/references/state.md) 定义进度文件与续跑规则。
- **前置条件**：已安装 worldfirst CLI 并完成 `worldfirst login`。用下方 npm 命令安装流水线 Skill。
- **进度续跑**：进度保存在客户工程的 `.worldfirst/pipeline-state.json`（自动写入 `.git/info/exclude`，不进版本库、不含任何密钥），每次续跑先用服务端事实校准。
- **密钥安全**：AI 不执行任何会输出密钥明文的命令（如 `app api-key info/reveal`），由客户在自己的终端查看；私钥只留在客户本地。

维护说明：节点规则与 Harness 各节点 skill 对应——`wf-api-intent-recognition`（基础信息）、`wf-webhook-setting`、`wf-security-setting`、`wf-dev-setting`、`wf-sys-analysis`、`wf-coding`、`wf-integration-case`、执行集成用例（Harness 前端面板）、`wf-release-submit`、`wf-prod-config`。修改任一节点规则时，同步更新对应的节点文件与 `version`。

---

## 快速开始

需要 Node.js 22.18 或更新版本。npm 包发布后，在目标工程目录执行：

```bash
npm exec --package=wf-ai-tools -- worldfirst-skills list
npm exec --package=wf-ai-tools -- worldfirst-skills install
```

默认安装到当前工程的 `.agents/skills`。可用 `install wf-api-integration-upgrade` 只安装 Enhanced Skill，或在命令末尾加 `--dir .claude/skills` 指定安装目录。目标已有不同内容时安装会停止，保留已有文件。

在 TypeScript 项目中使用客户端时，运行 `npm install wf-ai-tools`，再按对应的接入指南选择环境与认证方式，并核对目标接口的请求、响应和错误码。

- [Classic API TypeScript 接入](skills/wf-api-integration/references/common/README.md)
- [Enhanced API TypeScript 接入](skills/wf-api-integration-upgrade/references/common/README.md)

## 仓库结构

```text
skills/       Classic、Enhanced 与端到端流水线 Skill
src/api/      TypeScript 客户端、端点、类型与通知处理
src/skills/   Skill 目录与安装逻辑
src/cli.ts    npm 命令入口
test/         离线测试
```

## 共同底座

两个技能使用同一套 RSA256 方案 —— `SHA256withRSA`、PKCS#8 私钥、X.509 WF 公钥、签名头 `algorithm=RSA256, keyVersion=2, signature=<urlEncodedBase64>`。TypeScript 客户端在解析前验证 RSA 响应签名。异步通知需在处理前验签。

适用于任何生成代码的安全底线：

- **密钥不入代码** — 通过文件路径、环境变量或密钥管理服务加载，`.pem` 文件不得提交版本库。
- **写操作幂等** — 资金类操作携带唯一请求 ID；用同一 ID 且参数完全一致重试必须安全。
- **结果不可假定** — 最终状态以查询接口或异步通知为准；结果未知时先查证，禁止换新 ID 重复发起。
- **环境隔离** — 沙箱与生产使用不同 clientId 与密钥对；仅走 HTTPS；密钥与完整响应体不得出现在日志中。

## 注意事项

- 生成代码是起点而非终点：业务逻辑、金额与币种精度、状态流转需自行复核。
- 若技能文档与 WF 线上文档不一致，以线上文档为准，并反馈以便修正技能内容。
- 新增模块或接口放在所属技能的 `references/` 下，记得同步更新路由文档、端点注册表与 TypeScript 类型。

## 许可

维护者可运行 `npm ci`、`npm test` 与 `npm pack --dry-run`，检查类型、接口契约、安装和发布内容。

[MIT-0](LICENSE)
