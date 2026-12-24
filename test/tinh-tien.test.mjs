// Kiểm tra phần tính tiền của src/app.js: điện, doanh thu năm, các lần thu, lưu trú.
//   node --test "test/*.test.mjs"
// app.js chạy trong một "trình duyệt giả" tối thiểu; mọi hàm được gọi thật, không chép lại công thức.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

const src = readFileSync(new URL('../src/app.js', import.meta.url), 'utf8');

function app(today = '2026-12-24') {
  const el = () => ({innerHTML: '', textContent: '', hidden: false, dataset: {}, className: '', style: {}, classList: {toggle() {}}, querySelector: () => null, querySelectorAll: () => [], getAttribute: () => 'x', setAttribute() {}});
  const els = {'inv-img': null};
  const store = new Map();
  const RealDate = Date;
  const now = new RealDate(today + 'T10:00:00').getTime();
  class FakeDate extends RealDate {constructor(...a) {a.length ? super(...a) : super(now)} static now() {return now}}
  const ctx = {
    console, Date: FakeDate, Intl, TextEncoder, URL, Blob, crypto: globalThis.crypto,
    setTimeout: () => 0, clearTimeout() {}, requestAnimationFrame: () => 0, cancelAnimationFrame() {}, scrollTo() {},
    navigator: {}, addEventListener() {},
    localStorage: {getItem: k => store.has(k) ? store.get(k) : null, setItem: (k, v) => store.set(k, String(v)), removeItem: k => store.delete(k)},
    document: {getElementById: id => id in els ? els[id] : (els[id] = el()), querySelector: () => null, querySelectorAll: () => [], addEventListener() {}, createElement: el, body: el(), head: el(), activeElement: null, visibilityState: 'visible'},
  };
  ctx.window = ctx;
  vm.createContext(ctx);
  vm.runInContext(src, ctx);
  const run = code => vm.runInContext(code, ctx);
  run('S.props={};S.bills={};S.settings={alertDays:30,activePid:null};touch()');
  // Một khu trọ thật, một phòng có người thuê, hóa đơn tháng cho trước.
  run(`function mk(prices={},people=2,rent=2000000){const p=normProp(newProp('Khu thử','Địa chỉ'));Object.assign(p.prices,{city:0,well:0,trash:0,wifi:0},prices);
    const r=newRoom(101,1,rent);r.tenant=normTenant({id:'t1',name:'Người thuê',moveIn:'2026-01-01',people,e0:0,w0:0,c0:0});p.rooms=[r];S.props[p.id]=p;S.settings.activePid=p.id;touch();return p}
  function bill(p,month,e0,e1){createRows(p.id,month);const [k,r]=rowsSorted(p.id,month)[0];r.e0=e0;r.e1=e1;touch();return{k,r,c:rowCalc(p.id,month,k)}}`);
  return run;
}
const elec = 'x.c.items.find(i=>i.k==="elec").amount';

test('giá bậc 2 gồm thuế, làm tròn xuống', () => {
  const run = app();
  assert.equal(run('elecB2(elecTariff("2026-12"))'), 2472); // 2.289 × 1,08 = 2.472,12
  assert.equal(run('elecB2(elecTariff("2026-10"))'), 2570); // biểu 6 bậc cũ: 2.380 × 1,08 = 2.570,4
});

test('khu mới tính điện theo giá bậc 2', () => {
  const run = app();
  assert.equal(run(`{const x=bill(mk(),'2026-12',100,200);${elec}}`), 247200);
});

test('bậc thang chia định mức theo số người', () => {
  const run = app();
  // 4 người = 1 định mức, 250 kWh: 100×1901 + 100×2289 + 50×2894 = 563.700; ×1,08
  assert.equal(run('elecTier(250,4,elecTariff("2026-12")).amount'), Math.round(563700 * 1.08));
  // 2 người = 0,5 định mức, 100 kWh: 50×1901 + 50×2289 = 209.500; ×1,08
  assert.equal(run('elecTier(100,2,elecTariff("2026-12")).amount'), 226260);
  // 1 người, 1.000 kWh: chạm bậc cuối. 25,25,50,75,825 kWh
  assert.equal(run('elecTier(1000,1,elecTariff("2026-12")).amount'), Math.round((25 * 1901 + 25 * 2289 + 50 * 2894 + 75 * 3456 + 825 * 3844) * 1.08));
  assert.equal(run('elecTier(0,1,elecTariff("2026-12")).amount'), 0);
  assert.equal(run(`{const x=bill(mk({elecMode:'tier'},2),'2026-12',0,100);${elec}}`), 226260);
});

test('dữ liệu cũ (giá tự nhập) giữ nguyên số tiền và bị cảnh báo khi vượt', () => {
  const run = app();
  assert.equal(run(`{const p=mk({elec:3800});delete p.prices.elecMode;const x=bill(p,'2026-12',0,100);delete x.r.prices.elecMode;touch();x.c=rowCalc(p.id,'2026-12',x.k);${elec}}`), 380000);
  assert.equal(run('propElecOver(P()).cap'), 2472);
  assert.equal(run("elecCheck(P().id,'2026-12').rows.length"), 1);
  assert.equal(run('P().prices.elec=2400;propElecOver(P())'), null);
});

test('hóa đơn đã tạo không đổi khi biểu giá đổi, chỉ đổi khi bấm Tính lại', () => {
  const run = app();
  run(`var p=mk();var x=bill(p,'2026-12',0,100);S.settings.elecTariff={from:'2026-12',vat:10,tiers:[[100,1901],[200,2289],[400,2894],[700,3456],[null,3844]]};touch()`);
  assert.equal(run("rowCalc(p.id,'2026-12',x.k).items.find(i=>i.k==='elec').amount"), 247200);
  run("recalcRow(p.id,'2026-12',x.k);touch()");
  assert.equal(run("rowCalc(p.id,'2026-12',x.k).items.find(i=>i.k==='elec').amount"), 251700); // 2.289 × 1,10 = 2.517,9
});

test('phòng kinh doanh dùng giá điện riêng, không bị cảnh báo', () => {
  const run = app();
  assert.equal(run(`{const p=mk();p.rooms[0].biz=true;p.rooms[0].elec=3500;const x=bill(p,'2026-12',0,10);${elec}}`), 35000);
  assert.equal(run("elecCheck(P().id,'2026-12').rows.length"), 0);
});

test('các lần thu cộng lại thành số đã thu, nợ chuyển kỳ vẫn đúng', () => {
  const run = app();
  run("var p=mk();var x=bill(p,'2026-11',0,100)");
  const total = run('x.c.total');
  assert.equal(total, 2000000 + 247200);
  run("addPay(p.id,'2026-11',x.k,{amount:1000000,method:'cash',at:'2026-12-01'});addPay(p.id,'2026-11',x.k,{amount:500000,method:'bank',at:'2026-12-03'});touch()");
  assert.equal(run('x.r.paid'), 1500000);
  assert.equal(run('x.r.paidAt'), '2026-12-03');
  assert.equal(run("rowCalc(p.id,'2026-11',x.k).status"), 'partial');
  assert.equal(run("payStats(p.id,'2026-11').cash"), 1000000);
  run("var y=bill(p,'2026-12',100,100)");
  assert.equal(run("y.c.items.find(i=>i.k==='carry').amount"), total - 1500000);
});

test('hóa đơn cũ chỉ có số đã thu: giữ lại khi ghi thêm lần thu', () => {
  const run = app();
  run("var p=mk();var x=bill(p,'2026-12',0,100);x.r.paid=700000;x.r.paidAt='2026-12-02';delete x.r.pays;touch();addPay(p.id,'2026-12',x.k,{amount:300000,method:'bank'})");
  assert.equal(run('x.r.paid'), 1000000);
  assert.equal(run('paysOf(x.r).length'), 2);
});

test('doanh thu năm: tách điện nước thu hộ, không cộng nợ chuyển kỳ hai lần', () => {
  const run = app();
  run("var p=mk({trash:30000});bill(p,'2026-11',0,100);bill(p,'2026-12',100,200);var R=yearRevenue(2026)");
  assert.equal(run('R.core'), 2 * 2030000);
  assert.equal(run('R.util'), 2 * 247200);
  assert.equal(run("rowCalc(p.id,'2026-12',rowsSorted(p.id,'2026-12')[0][0]).items.some(i=>i.k==='carry')"), true);
  assert.equal(run('taxState(R)'), 'ok');
});

test('ngưỡng 1 tỷ đồng và ước tính thuế', () => {
  const run = app();
  run("var p=mk({},2,600000000);bill(p,'2026-11',0,0);bill(p,'2026-12',0,0);var R=yearRevenue(2026)");
  assert.equal(run('taxState(R)'), 'over');
  assert.deepEqual({...run('taxAmounts(R)')}, {gtgt: 60000000, tncn: 10000000});
});

test('nhắc thông báo doanh thu từ 15/12 đến hết tháng 2', () => {
  assert.equal(app('2026-12-24')('taxDueYear()'), 2026);
  assert.equal(app('2027-01-20')('taxDueYear()'), 2026);
  assert.equal(app('2027-03-05')('taxDueYear()'), null);
  assert.equal(app('2026-07-01')('taxDueYear()'), null);
  assert.equal(app()('taxDeadline(2026)'), '2027-01-31');
});

test('trạng thái lưu trú, tạm trú', () => {
  const run = app();
  const k = o => run(`resState(${JSON.stringify(o)}).k`);
  assert.equal(k({}), 'none');
  assert.equal(k({lt: '2026-12-24'}), 'lt');
  assert.equal(k({tt: '2026-12-01'}), 'ok');
  assert.equal(k({tt: '2025-01-01', end: '2027-01-10'}), 'soon');
  assert.equal(k({tt: '2024-01-01', end: '2026-12-01'}), 'expired');
});

test('sửa người thuê không làm mất thông tin lưu trú', () => {
  const run = app();
  run("var p=mk();var t=p.rooms[0].tenant;t.res={tt:'2026-01-10',lt:'',end:''};t.members=[{name:'B',res:{lt:'2026-01-02'}}];ui.sheets=[{type:'room',params:{rid:p.rooms[0].id}},{sid:'s',type:'tenantForm',params:{rid:p.rooms[0].id,edit:1},draft:clone(t)}];A.saveTenant()");
  assert.equal(run('p.rooms[0].tenant.res.tt'), '2026-01-10');
  assert.equal(run('p.rooms[0].tenant.members[0].res.lt'), '2026-01-02');
});

test('mã PIN: băm khớp với đúng mã, khác mã thì khác', async () => {
  const run = app();
  const a = await run("pinHash('1234','muoi')"), b = await run("pinHash('1234','muoi')"), c = await run("pinHash('1235','muoi')");
  assert.equal(a, b);
  assert.notEqual(a, c);
  assert.equal(a.length, 64);
});

test('báo các tháng app chưa có hóa đơn và cộng số nhập tay', () => {
  const run = app();
  run("var p=mk();bill(p,'2026-11',0,0);bill(p,'2026-12',0,0);var R=yearRevenue(2026)");
  assert.deepEqual([...run('R.gaps')], [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
  assert.equal(run('R.est'), 24000000);
  run("S.settings.tax={other:{2026:20000000}};touch();R=yearRevenue(2026)");
  assert.equal(run('R.core'), 24000000);
  assert.equal(run('R.est'), null);
});
