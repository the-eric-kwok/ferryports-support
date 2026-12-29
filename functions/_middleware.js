const latinAmerica = new Set([
  '419', 'ar', 'bo', 'br', 'bz', 'cl', 'co', 'cr', 'cu', 'do', 'ec', 'gt',
  'hn', 'mx', 'ni', 'pa', 'pe', 'pr', 'py', 'sv', 'uy', 've'
]);

function preferredLanguage(header) {
  let best;
  let priority = 0;
  for (const item of header.split(',')) {
    const match = item.trim().toLowerCase().match(/^(en|ja|ko|zh|de|es|ru|pt|vi)((?:-[a-z0-9]+)*)(?:\s*;\s*q=(0(?:\.\d{0,3})?|1(?:\.0{0,3})?))?$/);
    if (!match) continue;
    const [, language, suffix, weight = '1'] = match;
    if (Number(weight) <= priority) continue;
    priority = Number(weight);
    const tags = suffix.split('-').slice(1);
    const region = tags[0]?.length === 4 ? tags[1] : tags[0];
    if (language === 'pt') {
      best = 'pt-BR';
      continue;
    }
    if (language === 'es') {
      best = latinAmerica.has(region) ? 'es-419' : 'es';
      continue;
    }
    const traditional = tags[0] === 'hant' ||
      (tags[0] !== 'hans' && ['tw', 'hk', 'mo'].includes(region));
    best = language === 'zh' && traditional ? 'zh-Hant' : language;
  }
  return best;
}

export function onRequest({ request, next }) {
  const { pathname, search } = new URL(request.url);
  // A localized URL is an explicit choice and must remain stable for search and sharing.
  // Only the bare root negotiates language; App and ordinary deep links pass through.
  if (pathname !== '/') return next();
  const { headers } = request;
  const saved = headers.get('Cookie')?.match(/(?:^|;\s*)fp_lang=(en|zh|zh-Hant|ja|ko|de|es|es-419|ru|pt-BR|vi)(?:;|$)/)?.[1];
  const language = saved || preferredLanguage(headers.get('Accept-Language') || '');

  return new Response(null, {
    status: 302,
    headers: {
      Location: '/' + (language || 'en') + '/' + search,
      'Cache-Control': 'private, no-store',
      Vary: 'Accept-Language, Cookie'
    }
  });
}
