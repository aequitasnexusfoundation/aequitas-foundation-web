import { makeRouteHandler } from '@keystatic/next/route-handler';
import config from '@keystatic-config';

export const dynamic = 'force-dynamic';

let cachedHandler: ReturnType<typeof makeRouteHandler> | null = null;

function getHandler() {
  if (!cachedHandler) {
    cachedHandler = makeRouteHandler({ config });
  }
  return cachedHandler;
}

export async function GET(req: Request) {
  return getHandler().GET(req);
}

export async function POST(req: Request) {
  return getHandler().POST(req);
}
