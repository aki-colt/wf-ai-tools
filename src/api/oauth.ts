import { httpsOrigin } from "./client.js";
import type { AuthorizeRequest } from "./contracts/enhanced/authorization/oauth2.js";

export type { AuthorizeRequest };

export function buildAuthorizationUrl(baseUrl: string | URL, request: AuthorizeRequest): URL {
  const url = new URL("/api/open/v1/oauth/authorize", httpsOrigin(baseUrl));
  const redirect = new URL(request.redirectUri);
  if (redirect.protocol !== "https:" || redirect.username || redirect.password || redirect.hash) {
    throw new TypeError("Expected an HTTPS OAuth redirect URI");
  }

  const { clientId, redirectUri, scope, state, referenceAccountId } = request;
  if (!clientId || !scope || !state || !referenceAccountId) {
    throw new TypeError("OAuth authorization requires a client ID, scope, state, and reference account ID");
  }
  url.search = new URLSearchParams({ clientId, redirectUri, scope, state, referenceAccountId })
    .toString().replaceAll("+", "%20");
  return url;
}
