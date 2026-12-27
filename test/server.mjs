// 替身服务：只回放登录用到的几个接口的固定应答，不含任何真实后端。邮箱和密码随便填，都会登录成功。
// A = 原样，B = 换页前先等软键盘收起，C、D = 换页后用两种办法让系统的滚动位置重新对上（见 probe.js）。
// E = 原页面只把 html、body 的高度从 100svh 改成 100%。P、Q、R、T = 不用框架的极简页面（见 plain.mjs）。由测试程序经 /__next 轮流切换。
import { createServer } from 'node:http';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { plain, script } from './plain.mjs';

// META=default 时给每一页（含装到主屏幕的那一页）加上状态栏样式标签：装的时候就要有才起作用（WebKit 316008）
const META = process.env.META ? `<meta name="apple-mobile-web-app-status-bar-style" content="${process.env.META}">` : '';

const SITE = join(import.meta.dirname, '..', 'site');
const read = (name) => readFileSync(join(SITE, name));
const index = JSON.parse(read('index.json')); // 地址 → { file, type, headers }
const PROBE = readFileSync(join(import.meta.dirname, 'probe.js'));

export function start({ port = 8790, delay = 0, each = 25, minutes = 40, variants = ['A', 'B'] } = {}) {
  const rounds = [];
  const tally = new Map();
  let round = null;
  let until = 0;
  let signedIn = false;
  let opened = false;
  const body = (req) => new Promise((ok) => { const b = []; req.on('data', (d) => b.push(d)).on('end', () => ok(Buffer.concat(b).toString())); });
  const server = createServer(async (req, res) => {
    const { pathname, searchParams } = new URL(req.url, 'http://x');
    if (pathname === '/__probe.js') return void res.writeHead(200, { 'content-type': 'text/javascript', 'cache-control': 'no-store' }).end(PROBE);
    if (pathname.startsWith('/__plain-')) return void res.writeHead(200, { 'content-type': 'text/javascript', 'cache-control': 'no-store' }).end(script(pathname[9]));
    if (pathname === '/__variant') return void res.writeHead(200, { 'cache-control': 'no-store' }).end(round?.variant ?? 'A');
    if (pathname === '/__next') {
      until ||= Date.now() + minutes * 60_000;
      if (Date.now() > until || variants.every((v) => tally.get(v) >= each)) return void res.end('stop');
      round = { variant: variants[rounds.length % variants.length], touch: null, native: null, last: null, log: [] };
      rounds.push(round);
      signedIn = false;
      return void res.end(round.variant);
    }
    if (pathname === '/__submit') return void res.end(process.env.SUBMIT || 'return');
    if (pathname === '/__steps') return void res.end(process.env.STEPS || 'no');
    if (pathname === '/__step') { const l = round.last ?? {}; (round.steps ??= []).push(`${searchParams.get('v')}[${l.scrollY},${l.vvOffsetTop},${l.innerHeight},${l.docHeight}]`); return void res.end(); }
    if (pathname === '/__native') {
      round.native = JSON.parse(searchParams.get('v'));
      tally.set(round.variant, (tally.get(round.variant) ?? 0) + 1);
      return void res.end();
    }
    if (pathname === '/__probe') {
      const p = JSON.parse(await body(req));
      if (round) {
        round.log.push(p);
        if (p.touch) round.touch = p;
        else if (p.now) round.last = p.now;
      }
      return void res.end();
    }
    if (pathname === '/pages/page-login.js') opened = true;
    if (delay) await new Promise((ok) => setTimeout(ok, delay));
    if (req.method === 'POST' && pathname === '/api/v1/auth/session') { await body(req); signedIn = true; }
    if (pathname === '/' && round && 'PQRT'.includes(round.variant)) return void res.writeHead(200, { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' }).end(plain(round.variant).replace('<head>', `<head>${META}`));
    const hit = index[`${signedIn ? 'in' : 'out'} ${req.method} ${pathname}`] ?? index[`any ${req.method} ${pathname}`];
    if (!hit || !existsSync(join(SITE, hit.file))) {
      if (!pathname.startsWith('/api/')) console.log(`MISSING ${req.method} ${pathname}`);
      const json = pathname.startsWith('/api/');
      return void res.writeHead(json ? 200 : 404, { 'content-type': 'application/json' }).end(json ? '{"code":0,"message":"ok","data":null}' : '');
    }
    res.writeHead(200, hit.headers);
    if (pathname === '/api/v1/auth/events') { res.write(read(hit.file)); const t = setInterval(() => res.write(': ping\n\n'), 15_000); res.on('close', () => clearInterval(t)); return; }
    if (META && String(hit.headers['content-type']).includes('text/html')) return void res.end(read(hit.file).toString().replace('<head>', `<head>${META}`));
    res.end(read(hit.file));
  });
  return new Promise((ok) => { server.listen(port, '127.0.0.1', () => ok({ rounds, server, seen: () => opened })); });
}
if (process.argv.includes('--serve')) { await start({ delay: Number(process.env.DELAY ?? 0) }); console.log('READY'); }
