// 每 50 毫秒看一次页面的位置，变了就记下；另记提交、失去焦点、换页的时刻和每次触摸的坐标
(() => {
  const ask = new XMLHttpRequest();
  ask.open('GET', '/__variant', false);
  ask.send();
  globalThis.__waitForKeyboard = ask.responseText === 'B';
  const frame = () => new Promise((ok) => requestAnimationFrame(() => ok()));
  // 网页以为在顶部、系统的滚动位置却没回来时，再写一次 0 没有变化、传不过去：先挪 1 像素（C），或先把页面撑高再挪（D）
  const nudge = async () => {
    const root = document.documentElement;
    if (ask.responseText === 'D') { root.style.minHeight = '200vh'; root.style.overflow = 'visible'; await frame(); }
    scrollTo(0, 1);
    await frame();
    await frame();
    send({ mark: `nudge:${scrollY}` });
    if (ask.responseText === 'D') { root.style.minHeight = ''; root.style.overflow = ''; }
    scrollTo(0, 0);
  };
  // E：原页面只改一处，html 和 body 的高度不用 100svh、改用 100%
  if (ask.responseText === 'E') {
    const css = document.createElement('style');
    css.textContent = 'html, body { height: 100% !important; }';
    document.documentElement.append(css);
  }
  const units = () => Object.fromEntries(['100%', '100vh', '100svh', '100dvh', '100lvh'].map((h) => {
    const box = document.createElement('div');
    box.style.cssText = `position:fixed;top:0;visibility:hidden;height:${h}`;
    document.body.append(box);
    const { height } = box.getBoundingClientRect();
    box.remove();
    return [h, Math.round(height)];
  }));
  const send = (o) => { const x = new XMLHttpRequest(); x.open('POST', '/__probe'); x.send(JSON.stringify({ at: Math.round(performance.now()), ...o })); };
  const page = () => document.querySelector('page-login, page-main');
  const read = () => {
    const v = visualViewport;
    return { page: page()?.localName ?? null, scrollY: Math.round(scrollY), innerHeight, vvHeight: Math.round(v.height), vvOffsetTop: Math.round(v.offsetTop), vvPageTop: Math.round(v.pageTop), top: Math.round(page()?.getBoundingClientRect().top ?? -1), docHeight: document.documentElement.scrollHeight };
  };
  let last = '';
  const look = () => { const now = JSON.stringify(read()); if (now !== last) { last = now; send({ now: JSON.parse(now) }); } };
  setInterval(look, 50);
  addEventListener('keydown', (e) => { if (e.key === 'Enter') send({ mark: 'enter' }); }, true);
  addEventListener('focusout', () => send({ mark: 'blur' }), true);
  addEventListener('DOMContentLoaded', () => {
    let seen = page()?.localName;
    send({ units: { ...units(), screen: screen.height, body: Math.round(document.body.getBoundingClientRect().height) } });
    new MutationObserver(() => { const name = page()?.localName ?? 'none'; if (name !== seen) { seen = name; send({ mark: `page:${name}` }); if (name === 'page-main' && 'CD'.includes(ask.responseText)) for (const ms of [600, 1200]) setTimeout(nudge, ms); } }).observe(document.body, { childList: true });
  });
  addEventListener('touchstart', (e) => send({ touch: [Math.round(e.touches[0].clientX), Math.round(e.touches[0].clientY)], now: read(), units: { ...units(), screen: screen.height, body: Math.round(document.body.getBoundingClientRect().height) } }), { capture: true, passive: true });
})();
