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
  const { pathname, search, searchParams } = new URL(request.url);
  const { headers } = request;
  const page = pathname.match(/^\/(en|zh|zh-Hant|ko|ja)\/(?:(index|support|privacy|frp|frp-nas|ssh-nas|ssh-jump)(?:\.html)?\/?)?$/);
  if (pathname !== '/' && !page) return next();

  // Keep internal navigation usable even if the browser blocks preference cookies.
  if (page && (searchParams.get('source') === 'app' || headers.get('Sec-Fetch-Site') === 'same-origin')) return next();
  const saved = headers.get('Cookie')?.match(/(?:^|;\s*)fp_lang=(en|zh|zh-Hant|ko|ja)(?:;|$)/)?.[1];
  const language = saved || preferredLanguage(headers.get('Accept-Language') || '');
  if (page && (!language || page[1] === language)) return next();

  const article = page?.[2] === 'index' ? '' : page?.[2] || '';
  return new Response(null, {
    status: 302,
    headers: {
      Location: '/' + (language || 'en') + '/' + article + search,
      'Cache-Control': 'private, no-store',
      Vary: 'Accept-Language, Cookie'
    }
  });
}
