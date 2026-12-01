# 收款人（Beneficiaries）模块

## 官方文档

- [WorldFirst 开发者文档 - Beneficiaries](https://docs.worldfirst.com/wfdocs/api-sdk/beneficiaries_overview)

## 接口列表

| 接口 | 目录 | 说明 | Endpoint |
|------|------|------|----------|
| 查询字段模板 | `query-beneficiary-template/GUIDE.md` | 查询指定地区/币种/账户类型的收款人字段模板 | `POST /api/open/v1/beneficiaries/queryTemplate` |
| 创建收款人 | `create-a-beneficiary/GUIDE.md` | 注册新的收款人（银行账户或数字钱包） | `POST /api/open/v1/beneficiaries/create` |
| 查询收款人 | `query-a-beneficiary/GUIDE.md` | 根据 ID 查询收款人详情 | `POST /api/open/v1/beneficiaries/query` |
| 列表查询 | `list-beneficiaries/GUIDE.md` | 分页查询收款人列表 | `POST /api/open/v1/beneficiaries/list` |
| 更新收款人 | `update-a-beneficiary/GUIDE.md` | 更新已激活收款人信息 | `POST /api/open/v1/beneficiaries/update` |
| 删除收款人 | `delete-a-beneficiary/GUIDE.md` | 永久删除收款人 | `POST /api/open/v1/beneficiaries/delete` |
| 校验收款人 | `validate-a-beneficiary/GUIDE.md` | 预校验收款人信息（不实际创建） | `POST /api/open/v1/beneficiaries/validate` |

## 接入方式

按[通用接入指南](../../common/README.md)配置 HTTPS 和认证，从目标接口的 `GUIDE.md` 及同目录的 `payloads.schema.json` 获取请求和响应规则。

## 对接流程

### 推荐接入顺序

1. 查询字段模板 → 了解需要的字段
2. 创建收款人 → 获取 beneficiaryId
3. 查询收款人 → 确认收款人状态（需达到 ACTIVE）
4. 列表查询 → 管理已创建的收款人
5. 更新/删除/校验 → 按需操作

## 注意事项

- 创建收款人后状态为 `PROCESSING`，需通过风控审核后变为 `ACTIVE` 才可用于代发
- `accountType` 决定需要提供 `bankDetails`（BANK_ACCOUNT）还是 `walletDetails`（DIGITAL_WALLET）
- 删除操作不可逆，删除后的 ID 不可在代发请求中复用
- 仅 `ACTIVE` 状态的收款人可更新
- 建议先调用 `validate` 接口校验信息完整性，再调用 `create` 实际创建

## 枚举参考

### BeneficiaryStatus

| 值 | 说明 |
|----|------|
| `PROCESSING` | 创建中，等待风控审核 |
| `ACTIVE` | 已激活，可用于代发 |
| `REJECTED` | 审核拒绝，检查 failureReason 后重新创建 |
| `DELETED` | 已删除，ID 不可复用 |

### AccountType

| 值 | 说明 |
|----|------|
| `BANK_ACCOUNT` | 银行账户，需提供 bankDetails |
| `DIGITAL_WALLET` | 数字钱包，需提供 walletDetails |

### EntityType

| 值 | 说明 |
|----|------|
| `COMPANY` | 企业 |
| `PERSONAL` | 个人 |

### RelationType

| 值 | 说明 |
|----|------|
| `SAME_NAME` | 同名账户 |
| `THIRD_PARTY` | 第三方 |
| `RELATED_MERCHANT` | 关联商户 |
