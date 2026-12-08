/* 백송 김용조 공식 포털 — 동작 스크립트 */
(function () {
  'use strict';

  /* ── 테마 ─────────────────────────────────────────── */
  var root = document.documentElement;
  var STORE = 'kyj.theme';
  try {
    var saved = localStorage.getItem(STORE);
    if (saved === 'light' || saved === 'dark') root.setAttribute('data-theme', saved);
  } catch (e) {}

  var themeBtn = document.querySelector('[data-theme-toggle]');
  if (themeBtn) {
    var syncLabel = function () {
      var isDark = root.getAttribute('data-theme') === 'dark' ||
        (!root.getAttribute('data-theme') && window.matchMedia('(prefers-color-scheme: dark)').matches);
      themeBtn.setAttribute('aria-label', isDark ? '밝은 화면으로 보기' : '어두운 화면으로 보기');
      themeBtn.innerHTML = isDark
        ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.2 5.2l1.6 1.6M17.2 17.2l1.6 1.6M18.8 5.2l-1.6 1.6M6.8 17.2l-1.6 1.6"/></svg>'
        : '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/></svg>';
    };
    syncLabel();
    themeBtn.addEventListener('click', function () {
      var isDark = root.getAttribute('data-theme') === 'dark' ||
        (!root.getAttribute('data-theme') && window.matchMedia('(prefers-color-scheme: dark)').matches);
      var next = isDark ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem(STORE, next); } catch (e) {}
      syncLabel();
    });
  }

  /* ── 모바일 메뉴 ──────────────────────────────────── */
  var menuBtn = document.querySelector('[data-menu-toggle]');
  var nav = document.getElementById('primary-nav');
  if (menuBtn && nav) {
    menuBtn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        nav.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ── 관심 분야 필터 ───────────────────────────────── */
  var filterBtns = Array.prototype.slice.call(document.querySelectorAll('[data-filter]'));
  var filterables = Array.prototype.slice.call(document.querySelectorAll('[data-cat]'));
  if (filterBtns.length && filterables.length) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var cat = btn.getAttribute('data-filter');
        filterBtns.forEach(function (b) {
          b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
        });
        filterables.forEach(function (item) {
          var match = cat === 'all' || item.getAttribute('data-cat').split(' ').indexOf(cat) > -1;
          item.classList.toggle('hidden', !match);
        });
      });
    });
  }

  /* ── 문의 폼 → Firestore ──────────────────────────── */
  var form = document.getElementById('inquiry-form');
  if (!form) return;

  /* 쇼츠 상담 버튼: 분류를 미리 골라 둔다 */
  Array.prototype.forEach.call(document.querySelectorAll('[data-preset-kind]'), function (el) {
    el.addEventListener('click', function () {
      var k = el.getAttribute('data-preset-kind');
      if (form.kind) form.kind.value = k;
    });
  });

  var FS_URL = 'https://firestore.googleapis.com/v1/projects/sera-idioms-app/databases/(default)/documents/inquiries?key=AIzaSyBpBW6HZpHmAAFEuzWQ7WSH2jXCNbO2dHE';
  var statusEl = document.getElementById('form-status');
  var submitBtn = form.querySelector('button[type="submit"]');
  var MAIL = 'kyj5705@gmail.com';
  var KIND_OK = ['강연·교육', '쇼츠 제작', '도서·웹앱', '기타'];

  function say(kind, html) {
    if (!statusEl) return;
    statusEl.className = 'form-status show ' + kind;
    statusEl.innerHTML = html;
  }

  function mailtoLink(d) {
    var subject = '[홈페이지 문의] ' + d.kind + ' — ' + d.name;
    var body = '이름: ' + d.name + '\n연락처: ' + d.contact + '\n분류: ' + d.kind + '\n\n' + d.message;
    return 'mailto:' + MAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  }

  function tooSoon() {
    try {
      var last = Number(localStorage.getItem('kyj.lastSend') || 0);
      return Date.now() - last < 60000;
    } catch (e) { return false; }
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    var data = {
      name: form.name.value.trim(),
      contact: form.contact.value.trim(),
      kind: form.kind.value,
      message: form.message.value.trim()
    };
    var agree = form.agree.checked;
    var trap = form.website ? form.website.value : '';

    if (data.name.length < 1 || data.name.length > 40) {
      return say('err', '이름을 1~40자로 적어 주세요.');
    }
    if (data.contact.length < 4 || data.contact.length > 80) {
      return say('err', '연락받으실 이메일이나 전화번호를 적어 주세요.');
    }
    if (data.message.length < 5 || data.message.length > 2000) {
      return say('err', '문의 내용을 5자 이상, 2000자 이내로 적어 주세요.');
    }
    if (KIND_OK.indexOf(data.kind) === -1) {
      return say('err', '문의 분류를 골라 주세요.');
    }
    if (!agree) {
      return say('err', '개인정보 수집·이용에 동의해 주세요.');
    }
    if (trap) { return; } // 스팸 방지용 숨김칸
    if (tooSoon()) {
      return say('err', '방금 보내셨습니다. 1분 뒤에 다시 보내 주세요.');
    }

    submitBtn.disabled = true;
    say('ok', '보내는 중입니다…');

    var payload = {
      fields: {
        name: { stringValue: data.name },
        contact: { stringValue: data.contact },
        kind: { stringValue: data.kind },
        message: { stringValue: data.message },
        page: { stringValue: 'kyj5705.github.io' },
        status: { stringValue: 'new' },
        createdAt: { timestampValue: new Date().toISOString() }
      }
    };

    fetch(FS_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    }).then(function (res) {
      if (!res.ok) throw new Error('HTTP ' + res.status);
      try { localStorage.setItem('kyj.lastSend', String(Date.now())); } catch (e) {}
      form.reset();
      say('ok', '문의가 접수되었습니다. 확인 후 <strong>' + data.contact + '</strong> 으로 연락드리겠습니다.');
    }).catch(function () {
      say('err', '자동 접수가 되지 않았습니다. 아래 링크로 메일을 보내 주시면 바로 확인하겠습니다.<br>' +
        '<a class="tlink" style="margin-top:10px;display:inline-block" href="' + mailtoLink(data) + '">메일로 보내기 (' + MAIL + ')</a>');
    }).then(function () {
      submitBtn.disabled = false;
    });
  });
})();
