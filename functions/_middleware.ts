const BLOCKED_PATHS = [
  /^\/wrangler\.toml$/,
  /^\/functions(?:\/|$)/,
  /^\/src(?:\/|$)/,
  /^\/migrations(?:\/|$)/,
  /^\/\.git(?:\/|$)/,
  /^\/\.env$/,
  /^\/package\.json$/,
  /^\/node_modules(?:\/|$)/,
  /^\/wp-admin(?:\/|$)/,
  /^\/.*\.php$/,
];

export const onRequest: PagesFunction = async (context) => {
  const url = new URL(context.request.url);

  if (BLOCKED_PATHS.some((pattern) => pattern.test(url.pathname))) {
    return new Response('Not found', {
      status: 404,
      headers: {
        'content-type': 'text/plain; charset=utf-8',
        'x-robots-tag': 'noindex, nofollow',
        'x-content-type-options': 'nosniff',
      },
    });
  }

  return context.next();
};
