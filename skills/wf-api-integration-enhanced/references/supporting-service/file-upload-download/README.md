# 文件上传/下载（File Upload/Download）模块

## 官方文档

- [WorldFirst 开发者文档 - File Upload/Download Overview](https://docs.worldfirst.com/wfdocs/api-sdk/file_upload_or_download_overview)
- [Upload a File](https://docs.worldfirst.com/wfdocs/api-sdk/upload_a_file) | [Download a File](https://docs.worldfirst.com/wfdocs/api-sdk/download_a_file)

## 接口列表

| 接口 | 目录 | 说明 | Endpoint |
|------|------|------|----------|
| 上传文件 | `upload-file/GUIDE.md` | 上传 base64 编码文件，获取文件 ID | `POST /api/open/v1/files/upload` |
| 下载文件 | `download-file/GUIDE.md` | 根据文件 ID 获取临时下载链接（有效期 1 小时） | `POST /api/open/v1/files/download` |

## 接入方式

按[通用接入指南](../../common/README.md)配置 HTTPS 和认证，从目标接口的 `GUIDE.md` 及同目录的 `payloads.schema.json` 获取请求和响应规则。

## 注意事项

### upload_a_file
- `fileContent` 为 base64 编码的文件内容，原始文件大小不超过 **7 MB**
- `fileName` 为原始文件名（含扩展名），长度不超过 256 字符
- 支持的扩展名：`pdf`、`jpg`、`jpeg`、`png`
- 文件名不允许包含以下字符：`, / : * ? " < > |`（逗号和竖线均为半角）
- 上传成功后返回 `id`，用于后续下载

### download_a_file
- `id` 为上传文件时返回的唯一文件标识符
- 下载链接 `downloadUrl` 有效期为 **1 小时**，过期后需重新调用接口获取
- `downloadUrl` 和 `downloadUrlExpiresAt` 仅在 `resultStatus` 为 `S` 时返回
