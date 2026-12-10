import { makeRouteHandler } from '@keystatic/next/route-handler';
import config from '@keystatic-config';

export const dynamic = 'force-dynamic';

const ALLOWED_HOST_SUFFIXES = [
  'aequitasnexus.foundation',
  '.aequitasnexus.foundation',
  '.run.app',
];
const ALLOWED_LOCAL_HOSTS = new Set(['localhost:3000', '127.0.0.1:3000']);

let cachedHandler: ReturnType<typeof makeRouteHandler> | null = null;

function getHandler() {
  if (!cachedHandler) {
    cachedHandler = makeRouteHandler({ config });
  }
  return cachedHandler;
}

function isAllowedHost(host: string): boolean {
  const normalized = host.toLowerCase().trim();
  if (ALLOWED_LOCAL_HOSTS.has(normalized)) {
    return true;
  }
  return ALLOWED_HOST_SUFFIXES.some(
    (suffix) => normalized === suffix || normalized.endsWith(suffix),
  );
}

/**
 * Next.js standalone on Cloud Run binds to 0.0.0.0:8080, which causes req.url
 * to report 0.0.0.0:8080 instead of the public domain. Rewrite the Request URL
 * using trusted forwarded headers so Keystatic computes the exact OAuth callback URI.
 */
function rewriteRequestForProxy(req: Request): Request {
  const forwardedHost =
    req.headers.get('x-forwarded-host')?.split(',')[0]?.trim() ||
    req.headers.get('host')?.trim();

  if (!forwardedHost || !isAllowedHost(forwardedHost)) {
    return req;
  }

  const forwardedProto =
    req.headers.get('x-forwarded-proto')?.split(',')[0]?.trim() || 'https';
  const proto = forwardedProto === 'http' && ALLOWED_LOCAL_HOSTS.has(forwardedHost)
    ? 'http'
    : 'https';

  const currentUrl = new URL(req.url);
  const rewrittenUrl = new URL(
    `${currentUrl.pathname}${currentUrl.search}`,
    `${proto}://${forwardedHost}`,
  );

  return new Request(rewrittenUrl.toString(), {
    method: req.method,
    headers: req.headers,
    body: req.method === 'GET' || req.method === 'HEAD' ? undefined : req.body,
    // @ts-expect-error Node fetch requires duplex for streamed request bodies
    duplex: req.method === 'GET' || req.method === 'HEAD' ? undefined : 'half',
  });
}

export async function GET(req: Request) {
  return getHandler().GET(rewriteRequestForProxy(req));
}

export async function POST(req: Request) {
  return getHandler().POST(rewriteRequestForProxy(req));
}
