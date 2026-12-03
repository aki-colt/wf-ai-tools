# File Upload/ Download (File Upload/Download) Module

## Official documentation

- [WorldFirst Developer Document - File Upload/Download Overview](https://docs.worldfirst.com/wfdocs/api-sdk/file_upload_or_download_overview)
- [Upload a File](https://docs.worldfirst.com/wfdocs/api-sdk/upload_a_file) | [Download a File](https://docs.worldfirst.com/wfdocs/api-sdk/download_a_file)

## Endpoints

| Endpoint | Directory | Description | Endpoint |
|------|------|------|----------|
| Upload File | `upload-file/GUIDE.md` | Upload Base64 encoding file, fetch file ID | `POST /api/open/v1/files/upload` |
| Download File | `download-file/GUIDE.md` | Fetch temporary download links according to file ID (1 hour value period) | `POST /api/open/v1/files/download` |

## Integration

Configure HTTPS and authentication using the [common integration guide](../../common/README.md). Read the endpoint's `GUIDE.md` and adjacent `payloads.schema.json` for request and response rules.

## Implementation notes

### upload_a_file
- `fileContent` The file content for base64 code, the original file size does not exceed **7 MB**
- `fileName` is the original filename (including extension) and does not exceed 256 characters in length
- Supported extensions: `pdf`, `jpg`, `jpeg`, `png`
- Filenames are not allowed to contain the following characters: `, / : * ? " < > |` (c commas and vertical lines are half angles)
- Returns `id` after uploading successfully for follow-up download

### download_a_file
- `id` is the only file identifier returned on uploading file
- Download link `downloadUrl` value period is **1 Hour**, and after expiry the interface will have to be re-called
- `downloadUrl` and `downloadUrlExpiresAt` return only when `resultStatus` is `S`
