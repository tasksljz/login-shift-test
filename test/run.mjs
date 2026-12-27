// 在 iOS 模拟器的主屏幕应用里反复登录，用键盘的换行键提交，A、B 两种换页方式轮流来。只在 macOS 上运行。
// 环境变量：DELAY 每个应答多等多少毫秒，EACH 每种方式登录几次，MINUTES 最多跑多久。
import { execFileSync, spawn } from 'node:child_process';
import { start } from './server.mjs';

const { DELAY = 0, EACH = 25, MINUTES = 40, VARIANTS = 'A,B' } = process.env;
const run = (cmd, args) => new Promise((ok) => { spawn(cmd, args, { cwd: import.meta.dirname, stdio: ['ignore', 'inherit', 'inherit'] }).on('exit', ok); });
const { rounds, seen } = await start({ delay: Number(DELAY), each: Number(EACH), minutes: Number(MINUTES), variants: VARIANTS.split(',') });
const { devices } = JSON.parse(execFileSync('xcrun', ['simctl', 'list', 'devices', 'available', '-j'], { encoding: 'utf8' }));
const phones = Object.entries(devices).filter(([k]) => k.includes('.iOS-')).flatMap(([k, l]) => l.filter((d) => /^iPhone \d+$/.test(d.name)).map((d) => ({ ...d, runtime: k })));
phones.sort((a, b) => b.runtime.localeCompare(a.runtime, 'en', { numeric: true }) || b.name.localeCompare(a.name, 'en', { numeric: true }));
const { udid, name, runtime } = phones[0];
console.log(`DEVICE ${name} ${runtime.split('.').at(-1)} DELAY ${DELAY}`);
execFileSync('defaults', ['write', 'com.apple.iphonesimulator', 'ConnectHardwareKeyboard', '-bool', 'false']);
await run('xcodegen', ['generate', '--quiet']);
const common = ['-project', 'Phone.xcodeproj', '-scheme', 'Phone', '-destination', `id=${udid}`, '-derivedDataPath', 'build'];
let bad = await run('xcodebuild', ['build-for-testing', ...common, '-quiet']);
if (!bad) {
  await run('xcrun', ['simctl', 'boot', udid]);
  execFileSync('xcrun', ['simctl', 'bootstatus', udid], { stdio: 'ignore' });
  await run('xcrun', ['simctl', 'spawn', udid, 'defaults', 'write', 'com.apple.keyboard.preferences', 'DidShowContinuousPathIntroduction', '-bool', 'true']);
  // 刚启动的模拟器第一次打开 Safari 很慢，先打开一次，等页面真的来要文件
  await run('xcrun', ['simctl', 'openurl', udid, 'http://127.0.0.1:8790/']);
  for (let i = 0; i < 180 && !seen(); i += 1) await new Promise((ok) => setTimeout(ok, 1000));
  console.log(`WARM ${seen()}`);
  bad = await run('xcodebuild', ['test-without-building', ...common, '-resultBundlePath', 'result.xcresult']);
  await run('xcrun', ['xcresulttool', 'export', 'attachments', '--path', 'result.xcresult', '--output-path', 'shots']);
}
const done = rounds.filter((r) => r.native);
rounds.forEach((r, i) => {
  const at = (m) => r.log.find((l) => l.mark === m)?.at;
  const enter = r.log.findLast((l) => l.mark === 'enter')?.at;
  const after = r.log.filter((l) => l.now && !l.touch && l.at >= enter).map((l) => [l.at - enter, l.now.page?.slice(5), l.now.scrollY, l.now.innerHeight, l.now.vvHeight, l.now.vvOffsetTop, l.now.top].join('/'));
  console.log(`ROUND ${i + 1} ${r.variant} native=${JSON.stringify(r.native)} touch=${r.touch?.touch} removed=${at('page:none') - enter} main=${at('page:page-main') - enter} last=${JSON.stringify(r.last)} nudge=${r.log.filter((l) => /^nudge/.test(l.mark)).map((l) => l.mark.slice(6))} after=${after.join(' ')}`);
});
// 正常时的位置取多数：文字的纵坐标、网页收到的触摸坐标
const usual = (list) => { const n = {}; for (const v of list) n[v] = (n[v] ?? 0) + 1; return Number(Object.entries(n).sort((a, b) => b[1] - a[1])[0]?.[0]); };
rounds.forEach((r, i) => console.log(`UNITS ${i + 1} ${r.variant} ${r.native?.textY} open=${JSON.stringify(r.log.find((l) => l.units)?.units)} end=${JSON.stringify(r.touch?.units)}`));
rounds.forEach((r, i) => r.steps && console.log(`STEPS ${i + 1} ${r.variant} ${r.steps.join(' ')}`));
const textY = 140; // 没有错位时说明文字的纵坐标
console.log(`USUAL textY=${textY} touchY=${usual(done.filter((r) => r.touch).map((r) => r.touch.touch[1]))}`);
for (const v of VARIANTS.split(',')) {
  const mine = done.filter((r) => r.variant === v);
  const count = (f) => mine.filter(f).length;
  console.log(`RESULT ${v} delay=${DELAY} logins=${mine.length} scrollbar100=${count((r) => r.native.bar.includes('100%'))} textMoved=${count((r) => Math.abs(r.native.textY - textY) > 5)} touchMoved=${count((r) => r.touch && Math.abs(r.touch.touch[1] - 30) > 10)} noTouch=${count((r) => !r.touch)} pageMoved=${count((r) => r.last && (r.last.scrollY || r.last.vvOffsetTop || r.last.top))}`);
}
process.exit(bad ? 1 : 0);
