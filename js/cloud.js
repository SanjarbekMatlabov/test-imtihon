/* Hisob va qurilmalararo sinxronizatsiya.

   Supabase ning REST interfeysi bilan to'g'ridan-to'g'ri ishlaydi — hech qanday
   tashqi kutubxona yuklanmaydi, shuning uchun oflayn rejim ham buzilmaydi.

   Eng muhim qismi — birlashtirish. Ikki qurilmada turli progress bo'lsa,
   biri ikkinchisini o'chirib yubormasligi kerak: har bir savol bo'yicha
   qaysi yozuv yangiroq bo'lsa, o'sha olinadi. Sanoqlar esa maksimum bo'yicha. */
(function () {
'use strict';

var CFG = window.CLOUD_CONFIG || { url: '', anonKey: '' };
var KEY = 'yhq_b_auth_v1';
var S = null, saveLocal = function () {}, onChange = function () {};

var auth = null;      // { token, refresh, uid, email, exp }
var busy = false;
var lastErr = '';
var lastSync = 0;
var dirty = false;
var timer = null;

/* Supabase sozlamalar sahifasidan URL ba'zan "/rest/v1" bilan ko'chiriladi.
   Faqat loyiha manzili kerak, qolganini o'zimiz qo'shamiz. */
function baseUrl() {
  return String(CFG.url || '')
    .trim()
    .replace(/\/+$/, '')
    .replace(/\/(rest|auth)\/v1$/i, '');
}
function enabled() { return !!(baseUrl() && CFG.anonKey); }
function signedIn() { return !!(auth && auth.token); }
function email() { return auth ? auth.email : ''; }
function status() {
  return { enabled: enabled(), signedIn: signedIn(), email: email(),
           busy: busy, error: lastErr, lastSync: lastSync, dirty: dirty,
           needConfirm: needConfirm };
}

/* --- saqlangan sessiya --- */
function loadAuth() {
  try { auth = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { auth = null; }
}
function storeAuth(a) {
  auth = a;
  try {
    if (a) localStorage.setItem(KEY, JSON.stringify(a));
    else localStorage.removeItem(KEY);
  } catch (e) {}
}

/* --- so'rov yuborish --- */
function api(path, opts) {
  opts = opts || {};
  var h = { 'apikey': CFG.anonKey, 'Content-Type': 'application/json' };
  if (opts.auth && auth) h['Authorization'] = 'Bearer ' + auth.token;
  if (opts.headers) for (var k in opts.headers) h[k] = opts.headers[k];
  return fetch(baseUrl() + path, {
    method: opts.method || 'GET',
    headers: h,
    body: opts.body ? JSON.stringify(opts.body) : undefined
  }).then(function (r) {
    return r.text().then(function (t) {
      var j = null;
      try { j = t ? JSON.parse(t) : null; } catch (e) {}
      if (!r.ok) {
        var msg = (j && (j.msg || j.message || j.error_description || j.error)) || ('HTTP ' + r.status);
        throw new Error(msg);
      }
      return j;
    });
  });
}

function setSession(d) {
  storeAuth({
    token: d.access_token,
    refresh: d.refresh_token,
    uid: d.user && d.user.id,
    email: d.user && d.user.email,
    exp: Date.now() + (d.expires_in || 3600) * 1000
  });
}

/* token muddati tugagan bo'lsa yangilaymiz */
function ensureToken() {
  if (!auth) return Promise.reject(new Error('no-session'));
  if (auth.exp && Date.now() < auth.exp - 60000) return Promise.resolve();
  return api('/auth/v1/token?grant_type=refresh_token', {
    method: 'POST', body: { refresh_token: auth.refresh }
  }).then(setSession);
}

/* --- hisob amallari --- */
var needConfirm = false;     // pochtani tasdiqlash kutilmoqda

function signUp(mail, pass) {
  busy = true; lastErr = ''; needConfirm = false; onChange();
  return api('/auth/v1/signup', { method: 'POST', body: { email: mail, password: pass } })
    .then(function (d) {
      if (d && d.access_token) { setSession(d); return sync(); }
      // token kelmadi — loyihada pochta tasdiqlash yoqilgan
      needConfirm = true;
    })
    .catch(fail).then(done);
}

function signIn(mail, pass) {
  busy = true; lastErr = ''; needConfirm = false; onChange();
  return api('/auth/v1/token?grant_type=password', {
    method: 'POST', body: { email: mail, password: pass }
  }).then(function (d) { setSession(d); return sync(); })
    .catch(fail).then(done);
}

function signOut() {
  storeAuth(null);
  lastErr = ''; lastSync = 0;
  onChange();
}

function fail(e) {
  lastErr = String(e && e.message || e);
  if (/no-session|JWT|token/i.test(lastErr)) storeAuth(null);
}
function done() { busy = false; onChange(); return status(); }

/* --- birlashtirish ---
   Qoida: har bir savol bo'yicha yangiroq yozuv yutadi, sanoqlar maksimum bo'yicha.
   Shunda ikki qurilma bir-birining progressini o'chirmaydi. */
function mergeStates(a, b) {
  if (!a) return b;
  if (!b) return a;
  var newer = (b.ts || 0) > (a.ts || 0) ? b : a;   // umumiy sozlamalar uchun
  var older = newer === b ? a : b;

  var out = JSON.parse(JSON.stringify(newer));
  out.srs = out.srs || {};
  var ca = (a.srs && a.srs.cards) || {}, cb = (b.srs && b.srs.cards) || {};
  var cards = {}, solved = {}, mistakes = {};
  var ids = {}, id;
  for (id in ca) ids[id] = 1;
  for (id in cb) ids[id] = 1;

  for (id in ids) {
    var x = ca[id], y = cb[id];
    var pick, src;
    if (!x) { pick = y; src = b; }
    else if (!y) { pick = x; src = a; }
    else if ((y[3] || 0) >= (x[3] || 0)) { pick = y; src = b; }
    else { pick = x; src = a; }
    cards[id] = pick;
    // o'sha savolning yechilgan/xato holati ham shu manbadan olinadi
    if (src.solved && src.solved[id]) solved[id] = 1;
    if (src.mistakes && src.mistakes[id]) mistakes[id] = src.mistakes[id];
  }

  // kartasi yo'q, lekin belgilangan savollar (eski versiyadan qolgani)
  [a, b].forEach(function (s) {
    if (!s.solved) return;
    for (var k in s.solved) if (!ids[k]) solved[k] = 1;
  });
  [a, b].forEach(function (s) {
    if (!s.mistakes) return;
    for (var k in s.mistakes) if (!ids[k]) mistakes[k] = Math.max(mistakes[k] || 0, s.mistakes[k]);
  });

  out.srs.cards = cards;
  out.solved = solved;
  out.mistakes = mistakes;

  // sanoqlar: ikkalasining kattasi
  out.exams  = Math.max(a.exams  || 0, b.exams  || 0);
  out.passed = Math.max(a.passed || 0, b.passed || 0);
  out.marathon = Math.max(a.marathon || 0, b.marathon || 0);

  out.tickets = {};
  [a.tickets || {}, b.tickets || {}].forEach(function (t) {
    for (var k in t) out.tickets[k] = Math.max(out.tickets[k] || 0, t[k]);
  });
  out.pos = {};
  [older.pos || {}, newer.pos || {}].forEach(function (p) {
    for (var k in p) out.pos[k] = p[k];       // yangirog'i ustiga yozadi
  });

  var sa = a.srs || {}, sb = b.srs || {};
  out.srs.streak = Math.max(sa.streak || 0, sb.streak || 0);
  out.srs.newPerDay = (newer.srs && newer.srs.newPerDay) || 30;
  out.srs.examDate = (newer.srs && newer.srs.examDate) || 0;
  // kunlik hisob: bir xil kun bo'lsa kattasi, aks holda yangirog'iniki
  var da = sa.dayStamp || 0, db = sb.dayStamp || 0;
  if (da === db) { out.srs.dayStamp = da; out.srs.dayCount = Math.max(sa.dayCount || 0, sb.dayCount || 0); }
  else if (db > da) { out.srs.dayStamp = db; out.srs.dayCount = sb.dayCount || 0; }
  else { out.srs.dayStamp = da; out.srs.dayCount = sa.dayCount || 0; }

  out.ts = Math.max(a.ts || 0, b.ts || 0);
  return out;
}

/* --- serverdan olish va yuborish --- */
function pull() {
  return api('/rest/v1/progress?select=data&user_id=eq.' + encodeURIComponent(auth.uid), { auth: true })
    .then(function (rows) { return (rows && rows[0] && rows[0].data) || null; });
}
function push(state) {
  return api('/rest/v1/progress', {
    method: 'POST', auth: true,
    headers: { 'Prefer': 'resolution=merge-duplicates,return=minimal' },
    body: [{ user_id: auth.uid, data: state, updated_at: new Date().toISOString() }]
  });
}

/* to'liq sinxronizatsiya: olish → birlashtirish → saqlash → yuborish */
function sync() {
  if (!signedIn()) return Promise.resolve(status());
  busy = true; lastErr = ''; onChange();
  return ensureToken()
    .then(pull)
    .then(function (remote) {
      var merged = mergeStates(remote, snapshot());
      applyState(merged);
      return push(merged);
    })
    .then(function () { lastSync = Date.now(); dirty = false; })
    .catch(fail).then(done);
}

/* --- ilova holati bilan bog'lanish --- */
function snapshot() {
  var s = JSON.parse(JSON.stringify(S));
  s.ts = S.ts || 0;
  return s;
}
function applyState(st) {
  for (var k in st) if (k !== 'lang' && k !== 'theme') S[k] = st[k];
  saveLocal();
}

/* o'zgarish bo'ldi — biroz kutib, keyin yuboramiz (har javobda emas) */
function touch() {
  if (!S) return;                      // Cloud.init dan oldin chaqirilsa — e'tiborsiz
  S.ts = Math.floor(Date.now() / 1000);
  dirty = true;
  if (!signedIn()) return;
  clearTimeout(timer);
  timer = setTimeout(function () { sync(); }, 8000);
}

function init(state, save, notify) {
  S = state;
  saveLocal = save || function () {};
  onChange = notify || function () {};
  if (!S.ts) S.ts = 0;
  if (!enabled()) return;
  loadAuth();
  if (signedIn()) sync();
  // sahifa yopilayotganda yoki fonga o'tganda kechiktirmay yuboramiz
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'hidden' && dirty && signedIn()) {
      clearTimeout(timer); sync();
    }
  });
  window.addEventListener('online', function () { if (dirty && signedIn()) sync(); });
}

window.Cloud = {
  init: init, status: status, signUp: signUp, signIn: signIn, signOut: signOut,
  sync: sync, touch: touch, enabled: enabled, signedIn: signedIn,
  mergeStates: mergeStates          // sinov uchun ochiq
};

})();
