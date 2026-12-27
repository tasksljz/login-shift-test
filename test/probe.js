// 每 50 毫秒看一次页面的位置，变了就记下；另记提交、失去焦点、换页的时刻和每次触摸的坐标
(() => {
  const ask = new XMLHttpRequest();
  ask.open('GET', '/__variant', false);
  ask.send();
  globalThis.__waitForKeyboard = ask.responseText === 'B';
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
    new MutationObserver(() => { const name = page()?.localName ?? 'none'; if (name !== seen) { seen = name; send({ mark: `page:${name}` }); } }).observe(document.body, { childList: true });
  });
  addEventListener('touchstart', (e) => send({ touch: [Math.round(e.touches[0].clientX), Math.round(e.touches[0].clientY)], now: read() }), { capture: true, passive: true });
})();
