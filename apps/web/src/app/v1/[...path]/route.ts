import { NextResponse, type NextRequest } from 'next/server';

/** Future RxOrbit API. Empty until an operator sets both. Never a borrowed production host. */
const UPSTREAM = process.env.API_PROXY_ORIGIN ?? '';
const UPSTREAM_ORIGIN = process.env.API_PROXY_WEB_ORIGIN ?? '';

async function forward(req: NextRequest, path: string[]) {
  if (process.env.NODE_ENV === 'production') return new Response(null, { status: 404 });
  if (!UPSTREAM || !UPSTREAM_ORIGIN) return new Response(null, { status: 404 });
  const target = new URL(`/v1/${path.join('/')}`, UPSTREAM);
  target.search = req.nextUrl.search;
  const headers = new Headers();
  for (const name of ['cookie', 'content-type', 'authorization', 'accept']) {
    const value = req.headers.get(name);
    if (value) headers.set(name, value);
  }
  headers.set('origin', UPSTREAM_ORIGIN);
  const res = await fetch(target, {
    method: req.method,
    headers,
    body: req.method === 'GET' || req.method === 'HEAD' ? undefined : await req.arrayBuffer(),
    redirect: 'manual',
  });
  const out = new Headers();
  res.headers.forEach((value, key) => {
    const name = key.toLowerCase();
    if (name === 'set-cookie' || name === 'content-encoding' || name === 'content-length') return;
    out.append(key, value);
  });
  const response = new NextResponse(res.body, { status: res.status, headers: out });
  for (const cookie of res.headers.getSetCookie())
    response.headers.append('set-cookie', localCookie(cookie));
  return response;
}

/** Drop Domain so a local preview can store the session cookie. Keep Secure. */
function localCookie(cookie: string) {
  return cookie.replace(/;\s*Domain=[^;]*/i, '');
}

type Ctx = { params: Promise<{ path: string[] }> };

export const GET = (req: NextRequest, ctx: Ctx) => ctx.params.then((p) => forward(req, p.path));
export const POST = (req: NextRequest, ctx: Ctx) => ctx.params.then((p) => forward(req, p.path));
export const PUT = (req: NextRequest, ctx: Ctx) => ctx.params.then((p) => forward(req, p.path));
export const PATCH = (req: NextRequest, ctx: Ctx) => ctx.params.then((p) => forward(req, p.path));
export const DELETE = (req: NextRequest, ctx: Ctx) => ctx.params.then((p) => forward(req, p.path));
