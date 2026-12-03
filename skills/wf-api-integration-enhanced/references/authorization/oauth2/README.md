# Delegation of authority (OAuth2) module

## Official documentation

- [WorldFirst Developer Document - OAuth2 Overview](https://docs.worldfirst.com/wfdocs/api-sdk/oauth2_overview)
- [authorize](https://docs.worldfirst.com/wfdocs/api-sdk/authorize) | [request_a_token](https://docs.worldfirst.com/wfdocs/api-sdk/request_a_token) | [revoke_a_token](https://docs.worldfirst.com/wfdocs/api-sdk/revoke_a_token)

## Endpoints

| Endpoint | Directory | Description | Endpoint |
|------|------|------|----------|
| Delegation of authority | `authorize/GUIDE.md` | Launch the OAuth authorization process, redirecting users to WorldFirst authorized pages (browser end redirection, non-standard API call) | `GET /api/open/v1/oauth/authorize` |
| Request a token. | `request-token/GUIDE.md` | Trade access tokens with authorization codes or refreshing tokens | `POST /api/open/v1/oauth/token` |
| Undo the medals. | `revoke-token/GUIDE.md` | Undo the issued access sign | `POST /api/open/v1/oauth/revoke` |

## Integration

Configure HTTPS and authentication using the [common integration guide](../../common/README.md). Read the endpoint's `GUIDE.md` and adjacent `payloads.schema.json` for request and response rules.

## Delegation of authority process

1. **Redirect** User to WorldFirst Authorized Page (constructed and encoded query parameters according to authorized guidelines)
2. After the user reviews and grants access, WorldFirst redirects to `redirectUri` with `authCode`, a single-use authorization code valid for 10 minutes.
3. **For the medals.**. Use `requestToken` to exchange the authorization code for the access token (`accessToken`).
4. **Use the token**: Carrying access tokens in follow-up API calls
5. **Refresh Decoration** (optional): Use a refresher to get a new access sign before it expires
6. **Undo the medals.**: Use `revokeToken` to revoke access sign when no longer required

## Hopes (scope of competence)

Permission range follows `resource:action` format, multiple privileges are separated by spaces. Permissions supported:

| Scope | Description |
|-------|------|
| `globalAccounts:read` | Read Global Account Information |
| `globalAccounts:write` | Create and manage global accounts |
| `balances:read` | Read Account Balances |
| `stores:read` | Read Shop Information |
| `payouts:read` | Read payment information |
| `payouts:write` | Create and manage payments |
| `beneficiaries:read` | Read beneficial information |
| `beneficiaries:write` | Create and manage beneficiary |
| `fx:read` | Read foreign exchange information |
| `fx:write` | Create and manage foreign exchange transactions |
| `accounts:read` | Read association account information |
| `statements:read` | Read State Information |
| `reports:read` | Read Report Information |
| `reports:write` | Create and manage reports |
| `files:read` | Read Uploaded Files |
| `files:write` | Upload and manage files |
| `tradeOrders:read` | Read Trade order Information |
| `tradeOrders:write` | Present and manage trade |
| `letters:read` | Read Confirmation |
| `letters:write` | Can not open message |
| `deposits:read` | Read Deposit Information |
| `deposits:write` | Create and manage deposits |

## Implementation notes

### authorize
- This interface is **Browserend Redirection**, not a standard API call, and does not transmit client support in URL
- Open only to approved partners, contact WorldFirst for approval
- `state` parameter is used to prevent CSRF attacks, and random non-suspect string with at least 32 characters is recommended
- `redirectUri` must match the URI entry for OAuth application
- Authorization code (`authCode`) value period 10 minutes, only once

### request_a_token
- `grantType` When it is `AUTHORIZATION_CODE`, it must be provided `code`
- `grantType` When it is `REFRESH_TOKEN`, it must be provided `refreshToken`
- Authorisation code value period 10 minutes, single time
- Refresh tokens to be reused in value period
- `expiresAt` and `refreshTokenExpiresAt` both in ISO 8601 format

### revoke_a_token
- Undo the token immediately and cannot be used for API call
- A scene where users disconnect account connections or no longer require access
- Undoing non-existent tokens returns `AUTHORIZATION_NOT_EXIST` error
