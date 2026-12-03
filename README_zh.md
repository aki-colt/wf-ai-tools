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

为 AI 编码助手提供万里汇（WorldFirst，下称 WF）接口指引、JSON Schema、认证和 Webhook 处理规则。Agent 优先使用用户指定的语言，否则根据目标工程选择语言，并复用工程现有的库实现 HTTPS 调用。

本仓库包含**三个技能**：两个按 API 版本区分的代码生成技能，以及一个从创建应用到生产上线的端到端集成流水线技能。

## 该选哪个技能

- 想在自己的 AI 助手里（不使用 Developer Harness 控制台）通过 worldfirst CLI 走完创建应用 → 集成 → 验收 → 上线的全流程：用 [WF API Integration Pipeline](#wf-api-integration-pipeline)。
- 只需要为指定接口生成集成代码：按下表选择。

| | **WorldFirst Classic API** | **WorldFirst Enhanced API** |
|---|---|---|
| 目录 | [`wf-api-integration-classic/`](skills/wf-api-integration-classic/) | [`wf-api-integration-enhanced/`](skills/wf-api-integration-enhanced/) |
| 接口前缀 | `/amsin/api/v1/business/*` | `/api/open/v1/*`（Enhanced API） |
| 支持语言 | 任意支持 HTTPS 的语言 | 任意支持 HTTPS 的语言 |
| 模块 / 接口 | 6 / 26 | 23 / 80 |
| 技能入口 | [SKILL.md](skills/wf-api-integration-classic/SKILL.md) | [SKILL.md](skills/wf-api-integration-enhanced/SKILL.md) |

> 不确定自己走哪个前缀？查一下 WF 开户材料里的 endpoint 与凭证。

---

## WorldFirst Classic API

面向 `/amsin/api/v1/business/*` 的资金与账户能力。

| 业务域 | 模块 | 接口数 | 能力 |
|---|---|---|---|
| 资金划转 | [转账](skills/wf-api-integration-classic/references/transfer/README.md) | 4 | 汇率手续费咨询、WF 账户间划转、结果查询、结果通知 |
| 付款 | [全球分发](skills/wf-api-integration-classic/references/payout/README.md) | 4 | 代发咨询、付款到银行卡/电子钱包、结果查询、结果通知 |
| 收款人 | [收款人管理](skills/wf-api-integration-classic/references/beneficiary/README.md) | 6 | 卡模板查询、绑定/删除/编辑、列表查询、绑定结果通知 |
| 账户 | [账户管理](skills/wf-api-integration-classic/references/account-management/README.md) | 7 | 账户信息、余额、结汇额度、子账号、店铺，及充值与余额变动通知 |
| 账单与报告 | [账单管理](skills/wf-api-integration-classic/references/statement-management/README.md) | 2 | 交易流水列表与详情 |
| 贸易单证 | [交易信息管理](skills/wf-api-integration-classic/references/trade-order/README.md) | 3 | 上传交易订单（B2C 结汇 / B2B 关联）、结果查询、异步通知 |

接口级参数、示例与错误码见各模块下 `<接口>/GUIDE.md`；模块级流程、枚举与注意事项见模块 `README.md`。

---

## WorldFirst Enhanced API

面向 Enhanced API（`/api/open/v1/*`），提供逐接口指引、请求和响应 Schema，以及 API Key 与 RSA 认证规则。

| 业务域 | 模块 | 接口数 | 能力 |
|---|---|---|---|
| 授权 | [OAuth 2.0](skills/wf-api-integration-enhanced/references/authorization/oauth2/README.md) | 3 | 发起授权、换取访问令牌、撤销令牌 |
| 账户 | [余额](skills/wf-api-integration-enhanced/references/accounts/balance/README.md) | 2 | 查询账户余额、余额变动历史 |
| 账户 | [全球收款账户](skills/wf-api-integration-enhanced/references/accounts/global-accounts/README.md) | 5 | 开通、查询、更新、关闭全球收款账户，及列表分页 |
| 平台 | [二级商户管理](skills/wf-api-integration-enhanced/references/connected/connected-accounts/README.md) | 3 | 创建关联账户（二级商户入驻）、查询详情、列表查询 |
| 收款 | [存款](skills/wf-api-integration-enhanced/references/receiving/deposits/README.md) | 2 | 存款记录列表与单笔详情 |
| 账单与报告 | [账务账单](skills/wf-api-integration-enhanced/references/reporting/statement-report/README.md) | 2 | 对账单列表与单笔详情 |
| 收款人 | [收款人管理](skills/wf-api-integration-enhanced/references/payouts/beneficiaries/README.md) | 7 | 卡模板查询、创建/查询/列表/更新/删除收款人、信息校验 |
| 付款 | [单笔付款](skills/wf-api-integration-enhanced/references/payouts/payouts/README.md) | 3 | 代发咨询、发起代发、结果查询 |
| 外汇 | [外汇报价](skills/wf-api-integration-enhanced/references/foreign-exchange/quote/README.md) | 3 | 实时汇率、历史汇率、创建绑定报价 |
| 外汇 | [外汇交易](skills/wf-api-integration-enhanced/references/foreign-exchange/deal/README.md) | 5 | 创建/查询/取消交易、交易列表、保证金追缴记录 |
| 外汇 | [外汇交割](skills/wf-api-integration-enhanced/references/foreign-exchange/settlement/README.md) | 3 | 创建结算、查询结算、结算列表 |
| 外汇 | [外汇参考数据](skills/wf-api-integration-enhanced/references/foreign-exchange/reference/README.md) | 2 | 交易日历、支持的币种对查询 |
| 发卡 | [持卡人管理](skills/wf-api-integration-enhanced/references/issuing/cardholders/README.md) | 4 | 持卡人注册与 KYC 审核、查询、列表、删除 |
| 发卡 | [额度管理](skills/wf-api-integration-enhanced/references/issuing/budget/README.md) | 6 | 预算账户创建/查询/列表、入金、出金、每日余额 |
| 发卡 | [OTP 配置管理](skills/wf-api-integration-enhanced/references/issuing/otp-management/README.md) | 2 | 查询、更新 3DS OTP 是否通过 API 投递 |
| 支撑服务 | [文件上传/下载](skills/wf-api-integration-enhanced/references/supporting-service/file-upload-download/README.md) | 2 | base64 上传文件、获取临时下载链接 |
| 支撑服务 | [确认函](skills/wf-api-integration-enhanced/references/supporting-service/confirmation-letters/README.md) | 2 | 创建确认函下载任务、查询任务状态与链接 |
| 贸易单证 | [贸易订单](skills/wf-api-integration-enhanced/references/supporting-service/trade-orders/README.md) | 3 | 提交贸易订单批次、查询处理状态、查询可用结算额度 |
| 付款 | [批量付款](skills/wf-api-integration-enhanced/references/payouts/batch-payouts/README.md) | 9 | 批量付款 |
| 发卡 | [卡片管理](skills/wf-api-integration-enhanced/references/issuing/cards-management/README.md) | 5 | 卡片管理 |
| 发卡 | [账单管理](skills/wf-api-integration-enhanced/references/issuing/transactions/README.md) | 1 | 查询卡交易记录 |
| 账单与报告 | [报表下载](skills/wf-api-integration-enhanced/references/reporting/download-report/README.md) | 3 | 报表下载 |
| 支撑服务 | [补充资料 RFI](skills/wf-api-integration-enhanced/references/supporting-service/request-for-information/README.md) | 3 | 补充资料 RFI |

[模块与接口索引](skills/wf-api-integration-enhanced/references/routing.md#module-and-endpoint-index)列出可用接口。[快速决策树](skills/wf-api-integration-enhanced/references/routing.md#quick-decision-tree)将业务场景映射到模块，各模块的 `README.md` 列出对应的接口指引。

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

npm 安装器需要 Node.js 22.18 或更新版本。包发布后，在目标工程执行对应的一行命令。

```bash
# 给 Codex 安装全部三个 Skill
npx --yes wf-ai-tools install

# 只给 Claude Code 安装 Enhanced Skill
npx --yes wf-ai-tools install wf-api-integration-enhanced --dir .claude/skills
```

默认安装到当前工程的 `.agents/skills`。通过 `--dir` 指定其他 Agent 的项目 Skill 目录，省略 Skill 名称可安装全部。使用 `npx --yes wf-ai-tools list` 查看名称。安装器兼容旧名称，并保留目标目录中已有的不同内容。

发布到 npm 前，可以使用 `npm pack` 生成的本地安装包，也可以将参数换成已托管的 `.tgz` 发布资产 URL。

```bash
npx --yes --package=./wf-ai-tools-0.1.0.tgz worldfirst-skills install wf-api-integration-enhanced --dir .claude/skills
```

向 Agent 描述要接入的接口。JSON Schema 提供字段结构和释义，接口指南保留调用方式、认证、示例及场景规则。Agent 根据这些信息用目标工程的语言实现请求。[TypeScript RSA 参考示例](examples/rsa.ts) 展示请求签名、响应原文验签和 Webhook 应答签名。

- [Classic API 接入](skills/wf-api-integration-classic/references/common/README.md)
- [Enhanced API 接入](skills/wf-api-integration-enhanced/references/common/README.md)

## 仓库结构

```text
skills/       Classic、Enhanced 与端到端流水线 Skill
examples/     TypeScript RSA 签名与验签参考示例
src/skills/   Skill 目录与安装逻辑
src/cli.ts    npm 命令入口
test/         离线测试
```

## 共同底座

两个 API 版本的 RSA256 方案均使用 `SHA256withRSA`、PKCS#8 私钥、X.509 万里汇公钥，签名头格式为 `algorithm=RSA256, keyVersion=2, signature=<urlEncodedBase64>`。解析响应或异步通知前，使用原始字节验签。

适用于任何生成代码的安全底线：

- **密钥不入代码** — 通过文件路径、环境变量或密钥管理服务加载，`.pem` 文件不得提交版本库。
- **写操作幂等** — 资金类操作携带唯一请求 ID；用同一 ID 且参数完全一致重试必须安全。
- **结果不可假定** — 最终状态以查询接口或异步通知为准；结果未知时先查证，禁止换新 ID 重复发起。
- **环境隔离** — 沙箱与生产使用不同 clientId 与密钥对；仅走 HTTPS；密钥与完整响应体不得出现在日志中。

## 注意事项

- 生成代码是起点而非终点：业务逻辑、金额与币种精度、状态流转需自行复核。
- 若技能文档与 WF 线上文档不一致，以线上文档为准，并反馈以便修正技能内容。
- 新增模块或接口放在所属技能的 `references/` 下，并同步更新路由文档、接口指引与 JSON Schema。

## 许可

维护者可运行 `npm ci`、`npm test` 与 `npm pack --dry-run`，检查类型、接口契约、安装和发布内容。

[MIT-0](LICENSE)
