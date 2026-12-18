// O blog vive em blog.shelflow.com.br. O endereço antigo (com dois f) redireciona
// de forma permanente, mantendo caminho e query string (UTMs). /admin e /api/auth
// ficam de fora para não quebrar o login do editor durante a troca.
const OLD_HOST = 'blog.shelfflow.com.br';
const NEW_ORIGIN = 'https://blog.shelflow.com.br';

export async function onRequest(context) {
  const url = new URL(context.request.url);
  if (url.hostname === OLD_HOST && !/^\/(?:admin|api\/auth)(?:\/|$)/.test(url.pathname)) {
    return Response.redirect(NEW_ORIGIN + url.pathname + url.search, 301);
  }
  return context.next();
}
