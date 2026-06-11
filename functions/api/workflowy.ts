// Cloudflare Pages Function - proxies requests to Workflowy API.
// Does not store API keys or Workflowy data.
interface Env {}

const MAX_REQUEST_BYTES = 16_384;
const ALLOWED_HOSTS = new Set([
  'workflowy-year-in-review.pages.dev',
  'localhost',
  '127.0.0.1',
]);

function isAllowedOrigin(origin: string | null) {
  if (!origin) return false;

  try {
    const url = new URL(origin);
    return (
      ALLOWED_HOSTS.has(url.hostname) ||
      url.hostname.endsWith('.workflowy-year-in-review.pages.dev')
    );
  } catch {
    return false;
  }
}

function corsHeaders(origin: string | null) {
  if (!isAllowedOrigin(origin)) return {};

  return {
    'Access-Control-Allow-Origin': origin!,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'content-type',
    'Vary': 'Origin',
  };
}

function json(data: unknown, status = 200, origin: string | null = null) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      ...corsHeaders(origin),
    },
  });
}

function requestBodyTooLarge(request: Request) {
  const contentLength = Number(request.headers.get('content-length') || '0');
  return Number.isFinite(contentLength) && contentLength > MAX_REQUEST_BYTES;
}

export const onRequestOptions: PagesFunction<Env> = async (context) => {
  const origin = context.request.headers.get('origin');
  if (!isAllowedOrigin(origin)) return new Response(null, { status: 403 });
  return new Response(null, { status: 204, headers: corsHeaders(origin) });
};

export const onRequestPost: PagesFunction<Env> = async (context) => {
  const origin = context.request.headers.get('origin');

  if (!isAllowedOrigin(origin)) {
    return json({ error: 'Origin not allowed' }, 403, origin);
  }

  if (requestBodyTooLarge(context.request)) {
    return json({ error: 'Request is too large' }, 413, origin);
  }

  try {
    const { apiKey } = await context.request.json() as { apiKey?: string };

    if (!apiKey || typeof apiKey !== 'string') {
      return json({ error: 'API key is required' }, 400, origin);
    }

    const response = await fetch('https://workflowy.com/api/v1/nodes-export', {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${apiKey.trim()}`,
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      return json({
        error: response.status === 401 ? 'Invalid API key' : 'Failed to fetch data',
      }, response.status, origin);
    }

    return new Response(response.body, {
      status: 200,
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'no-store',
        ...corsHeaders(origin),
      },
    });
  } catch {
    return json({ error: 'Server error' }, 500, origin);
  }
};
