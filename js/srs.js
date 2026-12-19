/* Interval takrorlash (Leitner tizimi).
   Maqsad — tez yodlash: har bir savolni aynan unutish arafasida qaytarib ko'rsatish.

   Har savol uchun karta: [quti, muddat, xatolar]
     quti 0..5 — qanchalik mustahkam o'zlashtirilgani
     muddat    — qaysi kundan keyin qayta ko'rsatiladi (kun raqami)
     xatolar   — necha marta adashganingiz (qiyin savollarni ajratish uchun)

   To'g'ri javob — quti bir pog'ona oshadi, keyingi takror uzoqroqqa suriladi.
   Xato — quti nolga tushadi va savol o'sha kuniyoq qaytadan chiqadi. */
(function () {
'use strict';

/* qutilar bo'yicha takrorlash oralig'i (kunda) */
var INT = [0, 1, 3, 7, 16, 35];
var MAX_BOX = 5;                      // 5-quti = yodlangan hisoblanadi
var DAY = 86400000;

var S = null, saveFn = function () {};

/* Kun raqami mahalliy sana bo'yicha hisoblanadi.
   UTC ishlatilsa O'zbekistonda (UTC+5) yarim tundan oldingi sana olinib, bir kun yo'qoladi. */
function today() {
  var d = new Date();
  return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / DAY);
}
function dayFromISO(iso) {
  var p = String(iso).split('-');
  if (p.length !== 3) return 0;
  return Math.floor(Date.UTC(+p[0], +p[1] - 1, +p[2]) / DAY);
}

/* holatni ilovaning saqlash obyektiga bog'laymiz */
function init(state, save) {
  S = state;
  saveFn = save || function () {};
  if (!S.srs) {
    S.srs = { cards: {}, newPerDay: 30, examDate: 0, streak: 0, lastDay: 0, dayCount: 0, dayStamp: 0 };
  }
  var s = S.srs;
  if (!s.cards) s.cards = {};
  if (!s.newPerDay) s.newPerDay = 30;
  if (s.examDate == null) s.examDate = 0;

  // kun almashgan bo'lsa: kunlik hisobni nolla, ketma-ketlikni yangila
  var t = today();
  if (s.dayStamp !== t) {
    if (s.dayStamp === t - 1 && s.dayCount > 0) s.streak = (s.streak || 0) + 1;
    else if (s.dayStamp !== 0 && s.dayStamp < t - 1) s.streak = 0;
    s.dayStamp = t;
    s.dayCount = 0;
    saveFn();
  }
}

/* --- javobni qayd qilish ---
   Kartaning 4-maydoni — oxirgi o'zgarish vaqti (sekundlarda).
   Qurilmalar o'rtasida birlashtirishda qaysi yozuv yangiroq ekanini shu belgilaydi. */
function grade(qid, ok) {
  var s = S.srs, t = today();
  var c = s.cards[qid] || [0, 0, 0, 0];
  if (ok) {
    c[0] = Math.min(c[0] + 1, MAX_BOX);
    c[1] = t + INT[c[0]];
  } else {
    c[0] = 0;
    c[1] = t;                 // bugunoq qaytadan
    c[2] = (c[2] || 0) + 1;
  }
  c[3] = Math.floor(Date.now() / 1000);
  s.cards[qid] = c;
  s.dayCount = (s.dayCount || 0) + 1;
  if (s.streak === 0 && s.dayCount === 1) s.streak = 1;   // birinchi kun
  saveFn();
}

/* --- hisob-kitob --- */
function counts(all) {
  var s = S.srs, t = today();
  var due = 0, fresh = 0, learned = 0, seen = 0;
  for (var i = 0; i < all.length; i++) {
    var c = s.cards[all[i].id];
    if (!c) { fresh++; continue; }
    seen++;
    if (c[0] >= MAX_BOX && c[1] > t) learned++;
    if (c[1] <= t) due++;
  }
  return { due: due, fresh: fresh, learned: learned, seen: seen, total: all.length };
}

/* bugungi navbat: takror kerak bo'lganlar + kunlik yangi ulush.
   Qiyinlari (ko'p adashganlar) oldinga chiqadi. */
function queue(all) {
  var s = S.srs, t = today();
  var due = [], fresh = [];
  for (var i = 0; i < all.length; i++) {
    var q = all[i], c = s.cards[q.id];
    if (!c) fresh.push(q);
    else if (c[1] <= t) due.push(q);
  }
  due.sort(function (a, b) {
    var ca = s.cards[a.id], cb = s.cards[b.id];
    return (cb[2] || 0) - (ca[2] || 0) || ca[0] - cb[0];
  });
  var left = Math.max(0, (s.newPerDay || 30) - (s.dayCount || 0));
  // yangilarni aralashtiramiz — bir xil mavzu ketma-ket kelmasligi uchun
  for (var j = fresh.length - 1; j > 0; j--) {
    var k = Math.floor(Math.random() * (j + 1)), tmp = fresh[j];
    fresh[j] = fresh[k]; fresh[k] = tmp;
  }
  return due.concat(fresh.slice(0, left));
}

/* eng ko'p adashgan savollar */
function hardest(all, n) {
  var s = S.srs;
  return all.filter(function (q) { var c = s.cards[q.id]; return c && c[2] >= 2; })
            .sort(function (a, b) { return s.cards[b.id][2] - s.cards[a.id][2]; })
            .slice(0, n || 20);
}

/* imtihon sanasiga qarab kunlik reja */
function plan(all) {
  var s = S.srs, t = today();
  var c = counts(all);
  var r = { daysLeft: 0, needPerDay: 0, onTrack: true, hasDate: !!s.examDate };
  if (!s.examDate) return r;
  r.daysLeft = Math.max(0, s.examDate - t);
  var remaining = c.fresh;
  r.needPerDay = r.daysLeft > 0 ? Math.ceil(remaining / r.daysLeft) : remaining;
  r.onTrack = r.needPerDay <= (s.newPerDay || 30);
  return r;
}

function setExamDate(iso) {
  S.srs.examDate = iso ? dayFromISO(iso) : 0;
  saveFn();
}
function examDateISO() {
  var d = S.srs.examDate;
  if (!d) return '';
  return new Date(d * DAY).toISOString().slice(0, 10);
}
function setNewPerDay(n) { S.srs.newPerDay = Math.max(5, Math.min(200, n | 0)); saveFn(); }

function stats() {
  var s = S.srs;
  return { streak: s.streak || 0, dayCount: s.dayCount || 0, newPerDay: s.newPerDay || 30 };
}
/* savolning mustahkamlik darajasi 0..5 — rangli ko'rsatkich uchun */
function box(qid) { var c = S.srs.cards[qid]; return c ? c[0] : -1; }

window.SRS = {
  init: init, grade: grade, counts: counts, queue: queue, hardest: hardest,
  plan: plan, stats: stats, box: box, today: today,
  setExamDate: setExamDate, examDateISO: examDateISO, setNewPerDay: setNewPerDay,
  MAX_BOX: MAX_BOX
};

})();
