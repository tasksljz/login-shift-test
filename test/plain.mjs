// 不用框架的极简页面：一个登录表单，按换行键后换成主界面。逐项对照是哪一条让页面错位。
//   P = html、body 高 100svh，换页后有滚动就滚回 0（和原页面的做法一样）
//   Q = 同 P，高度改成 100%
//   R = 同 P，不滚回 0
//   T = 同 P，不换页：登录表单留着、藏起来，只是收起键盘
export function plain(kind) {
  const height = kind === 'Q' ? '100%' : '100svh';
  return `<!doctype html>
<html lang="zh"><head><meta charset="utf-8"><title>Minimal</title>
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover">
<meta name="apple-mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="Minimal">
<link rel="manifest" href="/manifest.webmanifest">
<script src="/__probe.js"></script>
<style>
html, body { height: ${height}; overflow: hidden; overscroll-behavior: none; margin: 0; background: #f4f4f4; font: 16px sans-serif; }
page-login { display: block; padding: 230px 20px 0; }
page-login input { display: block; box-sizing: border-box; width: 100%; height: 42px; margin-bottom: 40px; font-size: 16px; }
page-main { position: absolute; inset: 0; }
page-main header { position: fixed; top: 0; left: 0; right: 0; height: 60px; background: #ccc; }
page-main p { margin: 78px 20px 0; line-height: 20px; }
</style></head>
<body><page-login><form><input type="email" aria-label="email"><input type="password" aria-label="password"></form></page-login>
<script src="/__plain-${kind}.js"></script></body></html>`;
}
export function script(kind) {
  return `document.querySelector('form').addEventListener('submit', (e) => e.preventDefault());
addEventListener('keydown', (e) => {
  if (e.key !== 'Enter') return;
  e.preventDefault();
  const login = document.querySelector('page-login');
  document.activeElement.blur();
  setTimeout(() => {
    ${kind === 'T' ? "login.style.visibility = 'hidden';" : 'login.remove();'}
    setTimeout(() => {
      const main = document.createElement('page-main');
      main.innerHTML = '<header>顶栏</header><p>没有可用的功能</p>';
      document.body.append(main);
      ${kind === 'R' ? '' : `const reset = () => requestAnimationFrame(() => {
        const v = visualViewport;
        if (!scrollY && Math.abs(v.offsetTop) <= 0.5) return;
        if (v.height < innerHeight - 120) return;
        scrollTo(0, 0);
      });
      addEventListener('scroll', reset);
      v = visualViewport; v.addEventListener('resize', reset); v.addEventListener('scroll', reset);
      reset();`}
    }, 150);
  }, 60);
});
let v;`;
}
