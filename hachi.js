// Keep Gunpowder Chat's API configuration and messages in its own document.
// Only the online edition has this launcher. All Hachi logic runs in the frame.
(() => {
  if (window !== top || location.origin !== 'https://chat.hachile.org') return;
  const origin = 'https://site.hachile.org';
  const frame = document.createElement('iframe');
  frame.id = 'hachile-guide';
  frame.title = 'Hachi 站点助手';
  frame.src = origin + '/guide/';
  frame.referrerPolicy = 'no-referrer';
  if (window.LanguageModel) frame.allow = 'language-model';
  const viewport = window.visualViewport;
  let open = false;
  frame.hidden = true;

  function place() {
    const width = viewport?.width || innerWidth;
    const height = viewport?.height || innerHeight;
    const bottom = Math.max(0, innerHeight - height - (viewport?.offsetTop || 0));
    const gap = width < 560 ? 7 : 16;
    const lift = !open && width < 1050 ? Math.min(158, Math.max(0, height - 100)) : 0;
    const size = width < 560 ? 62 : 70;
    Object.assign(frame.style, {
      position: 'fixed', border: 'none', colorScheme: 'light dark', zIndex: '90',
      right: gap + 'px', bottom: (gap + bottom + lift) + 'px',
      width: (open ? Math.min(390, width - 2 * gap) : size) + 'px',
      height: (open ? Math.min(528, height - 2 * gap) : size) + 'px',
      boxShadow: open ? '0 12px 50px #0004' : 'none', borderRadius: open ? '21px' : '0'
    });
  }
  window.addEventListener('message', event => {
    if (event.origin !== origin || event.source !== frame.contentWindow) return;
    if (event.data === 'hachi:ready') {
      frame.contentWindow.postMessage({ type: 'hachi:page', lang: 'zh-CN', path: '/' }, origin);
      frame.hidden = false;
      open = false;
    } else if (event.data === 'hachi:open') open = true;
    else if (event.data === 'hachi:close') open = false;
    else return;
    place();
  });
  document.addEventListener('pointerdown', () => {
    if (open) frame.contentWindow.postMessage('hachi:minimize', origin);
  }, true);
  window.addEventListener('resize', place);
  viewport?.addEventListener('resize', place);
  document.body.append(frame);
})();
