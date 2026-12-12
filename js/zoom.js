/* Rasmni kattalashtirib ko'rish.
   Savol rasmlari mayda bo'lgani uchun belgilarni ajratib bo'lmaydi —
   rasm bosilganda to'liq ekranda ochiladi: g'ildirak yoki ikki barmoq bilan
   kattalashtiriladi, sudrab suriladi. */
(function () {
'use strict';

var box = null, img = null, cap = null;
var scale = 1, tx = 0, ty = 0;
var MIN = 1, MAX = 6;
var drag = null, pinch = null;

function T(k) { return window.I18N ? I18N.t(k) : k; }

function build() {
  box = document.createElement('div');
  box.className = 'zoom';
  box.innerHTML =
    '<div class="zoom-bar">' +
      '<button class="zoom-btn" data-z="out" title="-">' + Ico.svg('minus', 20) + '</button>' +
      '<span class="zoom-pct">100%</span>' +
      '<button class="zoom-btn" data-z="in" title="+">' + Ico.svg('plus', 20) + '</button>' +
      '<button class="zoom-btn" data-z="reset">' + Ico.svg('reset', 19) + '</button>' +
      '<button class="zoom-btn close" data-z="close">' + Ico.svg('close', 20) + '</button>' +
    '</div>' +
    '<div class="zoom-stage"><img alt=""></div>' +
    '<div class="zoom-hint"></div>';
  document.body.appendChild(box);
  img = box.querySelector('img');
  cap = box.querySelector('.zoom-hint');

  box.addEventListener('click', function (e) {
    var b = e.target.closest('[data-z]');
    if (b) {
      var a = b.dataset.z;
      if (a === 'in') zoomBy(1.5);
      else if (a === 'out') zoomBy(1 / 1.5);
      else if (a === 'reset') set(1, 0, 0);
      else close();
      return;
    }
    if (e.target === box || e.target.classList.contains('zoom-stage')) close();
  });

  // g'ildirak bilan kattalashtirish
  box.addEventListener('wheel', function (e) {
    e.preventDefault();
    zoomBy(e.deltaY < 0 ? 1.18 : 1 / 1.18);
  }, { passive: false });

  // sichqoncha bilan surish
  img.addEventListener('mousedown', function (e) {
    e.preventDefault();
    drag = { x: e.clientX - tx, y: e.clientY - ty };
  });
  window.addEventListener('mousemove', function (e) {
    if (!drag) return;
    set(scale, e.clientX - drag.x, e.clientY - drag.y);
  });
  window.addEventListener('mouseup', function () { drag = null; });

  img.addEventListener('dblclick', function () { set(scale > 1.2 ? 1 : 2.5, 0, 0); });

  // telefonda: ikki barmoq bilan kattalashtirish, bir barmoq bilan surish
  img.addEventListener('touchstart', function (e) {
    if (e.touches.length === 2) {
      pinch = { d: dist(e.touches), s: scale };
    } else if (e.touches.length === 1) {
      drag = { x: e.touches[0].clientX - tx, y: e.touches[0].clientY - ty };
    }
  }, { passive: true });

  img.addEventListener('touchmove', function (e) {
    if (pinch && e.touches.length === 2) {
      e.preventDefault();
      set(pinch.s * (dist(e.touches) / pinch.d), tx, ty);
    } else if (drag && e.touches.length === 1) {
      e.preventDefault();
      set(scale, e.touches[0].clientX - drag.x, e.touches[0].clientY - drag.y);
    }
  }, { passive: false });

  img.addEventListener('touchend', function (e) {
    if (e.touches.length < 2) pinch = null;
    if (e.touches.length === 0) drag = null;
  }, { passive: true });

  document.addEventListener('keydown', function (e) {
    if (!box.classList.contains('on')) return;
    if (e.key === 'Escape') { e.preventDefault(); close(); }
    else if (e.key === '+' || e.key === '=') { e.preventDefault(); zoomBy(1.5); }
    else if (e.key === '-') { e.preventDefault(); zoomBy(1 / 1.5); }
    else if (e.key === '0') { e.preventDefault(); set(1, 0, 0); }
  }, true);
}

function dist(t) {
  return Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);
}
function zoomBy(k) { set(scale * k, tx * k, ty * k); }
function set(s, x, y) {
  scale = Math.max(MIN, Math.min(MAX, s));
  if (scale === 1) { x = 0; y = 0; }
  tx = x; ty = y;
  img.style.transform = 'translate(' + tx + 'px,' + ty + 'px) scale(' + scale + ')';
  img.style.cursor = scale > 1 ? 'grab' : 'zoom-in';
  box.querySelector('.zoom-pct').textContent = Math.round(scale * 100) + '%';
}

function open(src) {
  if (!box) build();
  img.src = src;
  set(1, 0, 0);
  cap.textContent = T('zoomHint');
  box.classList.add('on');
  document.body.classList.add('zoom-open');
}
function close() {
  box.classList.remove('on');
  document.body.classList.remove('zoom-open');
  img.src = '';
}

/* savol va tahlil rasmlariga bosilganda ochiladi */
document.addEventListener('click', function (e) {
  var t = e.target;
  if (t.tagName !== 'IMG') return;
  if (!t.closest('.qimg') && !t.closest('.rv')) return;
  e.preventDefault();
  open(t.currentSrc || t.src);
});

window.Zoom = { open: open, close: close };

})();
