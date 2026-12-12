import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

const read = name => readFileSync(new URL(name, import.meta.url));
const source = name => read(name).toString('utf8').replaceAll('\r\n', '\n');
const digest = text => "'sha256-" + createHash('sha256').update(text).digest('base64') + "'";
const image = name => {
  const type = name.endsWith('.svg') ? 'svg+xml' : 'webp';
  return 'data:image/' + type + ';base64,' + read(name).toString('base64');
};

// Only use the static source files. The download never contains a live session.
const css = source('style.css')
  .replace('twilight.webp', image('twilight.webp'))
  .replace('mobile.webp', image('mobile.webp'));
const js = source('app.js');
const standalone = source('index.html')
  .replace('  <script defer src="hachi.js"></script>\n', '')
  .replace(' frame-src https://site.hachile.org/guide/;', '')
  .replace("style-src 'self'; script-src 'self'", 'style-src ' + digest(css) + '; script-src ' + digest(js))
  .replaceAll('powder.svg', image('powder.svg'))
  .replace('<link rel="stylesheet" href="style.css">', () => '<style>' + css + '</style>')
  .replace('  <script src="app.js" defer></script>\n', '')
  .replace('</body>', () => '<script>' + js + '</script>\n</body>');
writeFileSync(new URL('gunpowder-chat.html', import.meta.url), standalone);
