function preferredLanguage(header) {
  let best;
  let priority = 0;
  for (const item of header.split(',')) {
    const match = item.trim().toLowerCase().match(/^(en|ja|ko|zh)((?:-[a-z0-9]+)*)(?:\s*;\s*q=(0(?:\.\d{0,3})?|1(?:\.0{0,3})?))?$/);
    if (!match) continue;
    const [, language, suffix, weight = '1'] = match;
    if (Number(weight) <= priority) continue;
    priority = Number(weight);
    const tags = suffix.split('-');
    const traditional = tags.includes('hant') ||
      (!tags.includes('hans') && ['tw', 'hk', 'mo'].some(region => tags.includes(region)));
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
  const saved = headers.get('Cookie')?.match(/(?:^|;\s*)fp_lang=(en|zh|zh-Hant|ko|ja)(?:;|$)/)?.[1];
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
