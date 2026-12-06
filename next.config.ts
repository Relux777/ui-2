import path from "node:path";
import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV !== "production";

// ─────────────────────────────────────────────────────────────
// CONTENT SECURITY POLICY
// ─────────────────────────────────────────────────────────────
//
// unsafe-inline нужен для встроенных скриптов темы и Next.js.
// В будущем можно перейти на nonce-based CSP.
//
// Внешние источники намеренно не разрешены.
// Если появятся внешние изображения, API или аналитика,
// добавляй только необходимые домены.

const csp = [
  "default-src 'self'",

  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,

  "style-src 'self' 'unsafe-inline'",

  "img-src 'self' data: blob:",

  "font-src 'self' data:",

  `connect-src 'self'${isDev ? " ws: wss:" : ""}`,

  "worker-src 'self' blob:",

  "manifest-src 'self'",

  "object-src 'none'",

  "base-uri 'self'",

  "form-action 'self'",

  "frame-ancestors 'none'",
].join("; ");

// ─────────────────────────────────────────────────────────────
// SECURITY HEADERS
// ─────────────────────────────────────────────────────────────

const securityHeaders = [
  {
    key: "Content-Security-Policy",
    value: csp,
  },
  {
    key: "X-Content-Type-Options",
    value: "nosniff",
  },
  {
    key: "X-Frame-Options",
    value: "DENY",
  },
  {
    key: "Referrer-Policy",
    value: "strict-origin-when-cross-origin",
  },
  {
    key: "Cross-Origin-Opener-Policy",
    value: "same-origin",
  },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), browsing-topics=()",
  },

  // HSTS исключительно для production.
  // includeSubDomains оставляй, пока все дочерние поддомены
  // этого хоста гарантированно работают через HTTPS.
  ...(isDev
    ? []
    : [
        {
          key: "Strict-Transport-Security",
          value: "max-age=31536000; includeSubDomains",
        },
      ]),
];

// ─────────────────────────────────────────────────────────────
// NEXT CONFIG
// ─────────────────────────────────────────────────────────────

const nextConfig: NextConfig = {
  // Next.js 16.
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,

  // Убираем X-Powered-By: Next.js.
  poweredByHeader: false,

  // HTTP-заголовки безопасности.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
    ];
  },

  // Sass.
  sassOptions: {
    loadPaths: [path.join(process.cwd(), "src/assets/scss")],
  },

  // SVGR / Turbopack.
  turbopack: {
    root: process.cwd(),
    rules: {
      "*.svg": {
        loaders: [
          {
            loader: "@svgr/webpack",
            options: {
              svgoConfig: {
                plugins: [
                  {
                    name: "preset-default",
                    params: {
                      overrides: {
                        removeViewBox: false,
                      },
                    },
                  },
                  "prefixIds",
                ],
              },
            },
          },
        ],
        as: "*.js",
      },
    },
  },
};

export default nextConfig;
