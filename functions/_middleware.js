export async function onRequest({ request, env, next }) {
  const url = new URL(request.url);
  const isIndex = url.pathname === '/' || url.pathname === '/index.html';
  if (request.method !== 'GET' || !isIndex) {
    return next();
  }

  const response = await env.ASSETS.fetch(request);
  if (!response.ok) {
    return response;
  }

  const body = (await response.text()).replaceAll('__SITE_ORIGIN__', url.origin);
  const headers = new Headers(response.headers);
  headers.delete('content-length');
  headers.delete('content-encoding');
  headers.delete('etag');
  headers.delete('last-modified');

  return new Response(body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}
