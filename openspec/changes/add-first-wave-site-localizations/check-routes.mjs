import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve(process.argv[2] || '.');
const read = file => readFileSync(resolve(root, file), 'utf8');
const source = read('functions/_middleware.js');
const { onRequest } = await import('data:text/javascript,' + encodeURIComponent(source));
const languages = ['en', 'zh', 'zh-Hant', 'ja', 'ko', 'de', 'es', 'es-419', 'ru', 'pt-BR', 'vi'];
const articles = ['', 'support', 'privacy', 'frp', 'frp-nas', 'ssh-nas', 'ssh-jump'];
const origin = 'https://ferryports.erickk.app';

function redirect(path, accept, cookie = '', site = 'none') {
  const request = new Request(origin + path, {
    headers: { 'Accept-Language': accept, Cookie: cookie, 'Sec-Fetch-Site': site }
  });
  return onRequest({ request, next: () => null })?.headers.get('Location');
}

for (const [accept, language] of [
  ['fr-FR, de-AT;q=0.9, ko;q=0.1', 'de'], ['zh-Hans-HK', 'zh'], ['zh-MO', 'zh-Hant'],
  ['es', 'es'], ['es-ES', 'es'], ['es-MX', 'es-419'], ['es-AR', 'es-419'], ['es-CO', 'es-419'],
  ['es-419', 'es-419'], ['pt', 'pt-BR'], ['pt-PT', 'pt-BR'], ['ru-KZ', 'ru'], ['vi-VN', 'vi'],
  ['es-MX;q=0, es;q=0.5', 'es'], ['fr', 'en'], ['ja, ko', 'ja']
]) {
  assert.equal(redirect('/?x=1', accept), '/' + language + '/?x=1', accept);
}

const routes = JSON.parse(read('_routes.json'));
assert.deepEqual(new Set(routes.include), new Set(['/', ...languages.map(lang => '/' + lang + '/*')]));
const sitemap = new Set([...read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]));
assert.equal(sitemap.size, languages.length * articles.length);
for (const lang of languages) {
  const other = lang === 'ko' ? 'en' : 'ko';
  assert.equal(redirect('/?x=1', other, 'fp_lang=' + lang), '/' + lang + '/?x=1');
  for (const article of articles) {
    const path = '/' + lang + '/' + article;
    const html = read(path.slice(1) + (article ? '' : 'index') + '.html');
    assert.ok(sitemap.has(origin + path), path);
    assert.ok(html.includes('<html lang="' + (lang === 'zh' ? 'zh-Hans' : lang) + '">'), path);
    assert.equal(html.match(/rel="alternate"/g)?.length, languages.length + 1, path);
    assert.equal(html.match(/<a [^>]*hreflang=/g)?.length, languages.length - 1, path);
    assert.equal(redirect(path + '?source=app', other, 'fp_lang=' + other), undefined);
    assert.equal(redirect(path, other, '', 'same-origin'), undefined);
    assert.equal(redirect(path + '?protocol=ssh', other, 'fp_lang=' + other), undefined);
    assert.equal(redirect(path, other), undefined);
    if (article === 'frp') {
      assert.ok(html.includes('href="ssh-nas"') && html.includes('href="ssh-jump"'), path);
    }
    if (['frp', 'ssh-nas', 'ssh-jump'].includes(article)) {
      assert.ok(html.includes('https://apps.apple.com/'), path);
    }
  }
}
assert.equal(redirect('/es-419/support.html?protocol=ssh', 'pt-BR'), undefined);
assert.equal(redirect('/unknown/support', 'vi'), undefined);
assert.equal(redirect('/?a=1', 'es-CO', 'fp_lang=bad'), '/es-419/?a=1');
console.log('11 套语言、77 个页面及偏好路由检查通过');
