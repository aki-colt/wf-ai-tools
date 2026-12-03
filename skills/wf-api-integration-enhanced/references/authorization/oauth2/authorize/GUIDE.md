# Authorize integration guide

See [payloads.schema.json](payloads.schema.json) for the request (root) and response (`#/$defs/response`) fields and descriptions.

## Overview

Start OAuth authorization by redirecting the user's browser to WorldFirst. Keep client credentials out of the URL. After the user reviews and grants access, WorldFirst redirects to `redirectUri` with an authorization code (`authCode`).

> **[WARNING]** Only approved partners can use this endpoint. Contact WorldFirst for approval and a solution suited to your business.

## Official documentation

- [authorize official documentation](https://docs.worldfirst.com/wfdocs/api-sdk/authorize)

## Endpoint

`GET /api/open/v1/oauth/authorize`

## Request parameters

### Request example

```
https://{domain}/api/open/v1/oauth/authorize?clientId=3K5YHP442YBE9W0xxxx&redirectUri=https%3A%2F%2FredirectUri.com%2Fcallback&scope=payouts%3Awrite%20accounts%3Aread&state=a1b2c3d4e5f6&referenceAccountId=nc-test
```

## Response parameters

After the user has been authorized, WorldFirst redirects the user to your `redirectUri`, URL carries the following parameters:

### Response example

```
https://redirectUri.com/callback?authCode=SG_WDFTW3HK_2828881301697638178237324xxx&state=a1b2c3d4e5f6
```

## Error codes

This interface is reoriented for browsers, does not return standard JSON error code. When authorization fails, WorldFirst displays the error information directly on the authorized page.

## Integration

Construct HTTPS Authorisation URL by this page parameter, encode URL for each query parameter, redirect the user's browser to the `state` that is stored and verify the [In exchange for access tokens.](../request-token/GUIDE.md) contract. See [JSON Schema](payloads.schema.json) for authorization and callback query parameters.

## Implementation notes

- **Browserend Redirection**: This interface is not a standard API call, URL does not transmit client support (e.g. signature, Client-Id Header)
- **Open only to approved partners**: To contact WorldFirst for approval
- **State Parameters**: Unsuspectable random string must be used, recommending at least 32 characters to prevent CSRF attacks
- **redirectUri Match**: must be fully consistent with URI entered at OAuth application registration (including protocol, domain name, path)
- **Authorisation code value period**: 10 minutes, available only once, after expiry or use, to re-launch the authorization process
- **Scope Encoding**. Encode spaces in URL as `%20` instead of `+` so the value can be parsed reliably.
- **referenceAccountId**: The same WorldFirst account may authorize multiple platform shops through a different `referenceAccountId`
