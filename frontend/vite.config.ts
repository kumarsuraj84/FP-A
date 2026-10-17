// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - tanstackStart, viteReact, tailwindcss, tsConfigPaths, cloudflare (build-only),
//     componentTagger (dev-only), VITE_* env injection, @ path alias, React/TanStack dedupe,
//     error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... } }) if needed.
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

/**
 * DEV ONLY: `/creditors-api/*` is proxied to the read-only Creditors API. Finance routes (`/finance/`) get the Finance bearer token
 * added HERE, on the dev server, from the git-ignored `.secrets/cred_api.env` (or FPA_CRED_FINANCE_TOKEN). The token is never put in
 * the browser bundle and never logged. Set FPA_CRED_MASKED=1 to preview exactly what a non-Finance user would see (vendor_ref only).
 */
function financeToken(): string | undefined {
  if (process.env.FPA_CRED_MASKED === "1") return undefined;
  if (process.env.FPA_CRED_FINANCE_TOKEN) return process.env.FPA_CRED_FINANCE_TOKEN;
  const file = process.env.FPA_CRED_API_ENV ?? resolve(__dirname, "..", ".secrets", "cred_api.env");
  if (!existsSync(file)) return undefined;
  for (const line of readFileSync(file, "utf-8").split(/\r?\n/)) {
    const i = line.indexOf("=");
    if (i > 0 && line.slice(0, i).trim() === "finance_token") return line.slice(i + 1).trim() || undefined;
  }
  return undefined;
}

const target = process.env.FPA_CRED_API_PROXY ?? "http://127.0.0.1:8081";

export default defineConfig({
  vite: {
    server: {
      // reachable over the network by IP or host name (the Windows firewall decides who may connect)
      allowedHosts: true,
      proxy: {
        "/cash-api": {
          target,
          changeOrigin: false,
          rewrite: (path) => path.replace(/^\/cash-api/, "/api/v1/cash"),
          configure: (proxy) => {
            proxy.on("proxyReq", (proxyReq) => proxyReq.removeHeader("authorization")); // the Cash API has no Finance routes: nothing to add, nothing to forward
          },
        },
        "/pnl-api": {
          target,
          changeOrigin: false,
          rewrite: (path) => path.replace(/^\/pnl-api/, "/api/v1/pnl"),
          configure: (proxy) => {
            proxy.on("proxyReq", (proxyReq) => proxyReq.removeHeader("authorization")); // the P&L API has no Finance-only routes: nothing to add, nothing to forward
          },
        },
        "/mgmt-api": {
          target,
          changeOrigin: false,
          rewrite: (path) => path.replace(/^\/mgmt-api/, "/api/v1/mgmt"),
          configure: (proxy) => {
            proxy.on("proxyReq", (proxyReq) => proxyReq.removeHeader("authorization")); // the Management P&L API has no Finance-only routes: nothing to add, nothing to forward
          },
        },
        "/entry-api": {
          target,
          changeOrigin: false,
          rewrite: (path) => path.replace(/^\/entry-api/, "/api/v1/entries"),
          configure: (proxy) => {
            proxy.on("proxyReq", (proxyReq, req) => {
              proxyReq.removeHeader("authorization"); // never forward a browser-supplied credential
              const token = financeToken(); // narration and raw sub-ledger codes live behind the Finance routes only
              if (token && (req.url ?? "").includes("/finance/")) proxyReq.setHeader("Authorization", `Bearer ${token}`);
            });
          },
        },
        "/auth-api": {
          target,
          changeOrigin: false,
          rewrite: (path) => path.replace(/^\/auth-api/, "/api/v1/auth"), // identity: the session cookie and the X-FPA-Request header pass through untouched
        },
        "/adjustments-api": {
          target,
          changeOrigin: false,
          rewrite: (path) => path.replace(/^\/adjustments-api/, "/api/v1/adjustments"), // governed writes: the session cookie and the X-FPA-Request header pass through; no finance token is ever added
        },
        "/corrections-api": {
          target,
          changeOrigin: false,
          rewrite: (path) => path.replace(/^\/corrections-api/, "/api/v1/corrections"), // governed writes: the session cookie and the X-FPA-Request header pass through; no finance token is ever added
        },
        "/inbox-api": {
          target,
          changeOrigin: false,
          rewrite: (path) => path.replace(/^\/inbox-api/, "/api/v1/exceptions"), // governed writes: the session cookie and the X-FPA-Request header pass through; no finance token is ever added
        },
        "/close-api": {
          target,
          changeOrigin: false,
          rewrite: (path) => path.replace(/^\/close-api/, "/api/v1/close"), // month-end close: session cookie and X-FPA-Request header pass through; no finance token
        },
        "/mapping-api": {
          target,
          changeOrigin: false,
          rewrite: (path) => path.replace(/^\/mapping-api/, "/api/v1/mapping"), // governed mapping rules: session cookie and X-FPA-Request header pass through; no finance token
        },
        "/sourcefix-api": {
          target,
          changeOrigin: false,
          rewrite: (path) => path.replace(/^\/sourcefix-api/, "/api/v1/source-fixes"), // advisory queue: session cookie and X-FPA-Request header pass through; no finance token
        },
        "/related-api": {
          target,
          changeOrigin: false,
          rewrite: (path) => path.replace(/^\/related-api/, "/api/v1/related-party"),
          configure: (proxy) => {
            proxy.on("proxyReq", (proxyReq) => {
              proxyReq.removeHeader("authorization"); // never forward a browser-supplied credential
              const token = financeToken(); // party names and document codes: every Related Party route is Finance-only
              if (token) proxyReq.setHeader("Authorization", `Bearer ${token}`);
            });
          },
        },
        "/creditors-api": {
          target,
          changeOrigin: false,
          rewrite: (path) => path.replace(/^\/creditors-api/, "/api/v1/creditors"),
          configure: (proxy) => {
            proxy.on("proxyReq", (proxyReq, req) => {
              proxyReq.removeHeader("authorization"); // never forward a browser-supplied credential
              const token = financeToken();
              if (token && (req.url ?? "").includes("/finance/")) proxyReq.setHeader("Authorization", `Bearer ${token}`);
            });
          },
        },
      },
    },
  },
});
