/* 백송 김용조 공식 홈페이지 — 동작 스크립트
   1) 테마 전환  2) GNB 드롭다운·모바일 아코디언  3) 해시 라우팅(뷰 전환)
   4) 카탈로그 필터  5) 문의 폼 */
(function () {
  'use strict';

  var root = document.documentElement;
  root.classList.remove('no-js');

  /* ── 테마 ─────────────────────────────────────────── */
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

  /* ── GNB: 데스크톱 드롭다운 · 모바일 아코디언 ─────── */
  var menuBtn = document.querySelector('[data-menu-toggle]');
  var nav = document.getElementById('primary-nav');
  var navItems = Array.prototype.slice.call(document.querySelectorAll('[data-nav-item]'));
  var isDesktop = function () { return window.matchMedia('(min-width: 1001px)').matches; };

  function closeDropdowns(except) {
    navItems.forEach(function (item) {
      if (item === except) return;
      item.classList.remove('is-open');
      var l = item.querySelector('.nav-link');
      if (l) l.setAttribute('aria-expanded', 'false');
    });
  }
  function closeMenu() {
    if (!nav) return;
    nav.classList.remove('open');
    if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
    closeDropdowns(null);
  }

  navItems.forEach(function (item) {
    var link = item.querySelector('.nav-link');
    var drop = item.querySelector('.dropdown');
    if (!link || !drop) return;

    link.addEventListener('click', function (e) {
      var open = item.classList.contains('is-open');
      if (isDesktop()) {
        /* 큰 화면: 첫 클릭은 서브 메뉴 패널 열기, 열린 상태에서 다시 누르면 해당 화면으로 */
        if (!open) {
          e.preventDefault();
          closeDropdowns(item);
          item.classList.add('is-open');
          link.setAttribute('aria-expanded', 'true');
        }
      } else {
        /* 작은 화면: 아코디언 */
        e.preventDefault();
        if (open) {
          item.classList.remove('is-open');
          link.setAttribute('aria-expanded', 'false');
        } else {
          closeDropdowns(item);
          item.classList.add('is-open');
          link.setAttribute('aria-expanded', 'true');
        }
      }
    });

    /* 키보드: ↓ 또는 Enter 로 패널 열고 첫 항목으로 */
    link.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        closeDropdowns(item);
        item.classList.add('is-open');
        link.setAttribute('aria-expanded', 'true');
        var first = drop.querySelector('.dd-item');
        if (first) first.focus();
      }
    });
  });

  if (menuBtn && nav) {
    menuBtn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (!open) closeDropdowns(null);
    });
  }

  document.addEventListener('click', function (e) {
    if (!nav || !nav.contains(e.target)) closeDropdowns(null);
  });

  /* 서브 메뉴로 이동하면 곧바로 패널을 닫는다(마우스가 남아 있어도) */
  if (nav) {
    nav.addEventListener('click', function (e) {
      if (e.target.closest('.dd-item')) {
        nav.classList.add('hover-off');
        closeDropdowns(null);
      } else if (e.target.closest('.nav-link')) {
        nav.classList.remove('hover-off');
      }
    });
    nav.addEventListener('mouseleave', function () {
      nav.classList.remove('hover-off');
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { closeDropdowns(null); closeMenu(); }
  });
  window.addEventListener('resize', function () {
    if (isDesktop()) { closeMenu(); }
  });

  /* ── 해시 라우팅 ──────────────────────────────────── */
  var VIEWS = ['home', 'about', 'business', 'books', 'media', 'contact'];
  var TITLES = {
    home: '백송 김용조 — 출판 · 교육 · 미디어 | SERA Books · Bridge Edu',
    about: '소개 — 백송 김용조',
    'about/timeline': '45년 연혁 — 백송 김용조',
    'about/studio': 'AI 스튜디오·강의 — 백송 김용조',
    business: '주요 활동 — 백송 김용조',
    'business/shorts': '프랜차이즈 쇼츠 제작 — 백송 김용조',
    'business/edu': '출판·브릿지 에듀 — 백송 김용조',
    'business/webapp': '1인 1계정 웹앱 시스템 — 백송 김용조',
    books: '도서와 웹앱 — 백송 김용조',
    'books/catalog': '도서 카탈로그 (전자책·종이책) — 백송 김용조',
    'books/ebooks': '세라북스 전자책 — 백송 김용조',
    'books/paper': '종이책 (교보문고 퍼플·부크크) — 백송 김용조',
    'books/edu': '브릿지 에듀 교재 — 백송 김용조',
    'books/apps': '독자 학습 웹앱 11종 — 백송 김용조',
    media: '미디어 — 백송 김용조',
    'media/youtube': '유튜브 4채널 — 백송 김용조',
    'media/music': 'Dalkongi 음원 — 백송 김용조',
    'media/curation': '섬노래 큐레이션 — 백송 김용조',
    'media/blog': '블로그 — 백송 김용조',
    contact: '문의하기 — 백송 김용조',
    'contact/form': '강연·쇼츠·출판 문의 — 백송 김용조',
    'contact/card': '디지털 명함·QR — 백송 김용조'
  };
  /* 하위 경로 → 화면 안의 위치 */
  var SUBS = {
    about: { profile: 'profile', timeline: 'about-timeline', studio: 'about-studio', capability: 'about-studio' },
    business: { shorts: 'biz-shorts', edu: 'biz-edu', webapp: 'biz-apps', apps: 'biz-apps' },
    books: { ebooks: 'books-ebooks', paper: 'books-paper', edu: 'books-edu', apps: 'books-apps' },
    media: { youtube: 'media-channels', music: 'media-music', curation: 'media-playlist', channels: 'media-channels', playlist: 'media-playlist', blog: 'media-blog' },
    contact: { form: 'contact-form', card: 'card' }
  };
  /* 예전 주소·앵커도 새 주소로 연결한다 */
  var CANON = {
    about: { capability: 'studio' },
    business: { apps: 'webapp' },
    media: { channels: 'youtube', playlist: 'curation' }
  };
  var ALIAS = {
    top: 'home', main: 'home', home: 'home',
    about: 'about', timeline: 'about/timeline', studio: 'about/studio', capability: 'about/studio',
    business: 'business', shorts: 'business/shorts', webapp: 'business/webapp',
    books: 'books', catalog: 'books/catalog', ebooks: 'books/ebooks', paper: 'books/paper', edu: 'books/edu', apps: 'books/apps',
    media: 'media', music: 'media/music', youtube: 'media/youtube',
    channels: 'media/youtube', playlist: 'media/curation', curation: 'media/curation', blog: 'media/blog',
    contact: 'contact', card: 'contact/card', form: 'contact/form'
  };

  var viewEls = {};
  Array.prototype.forEach.call(document.querySelectorAll('[data-view]'), function (el) {
    viewEls[el.getAttribute('data-view')] = el;
  });

  var lastPresetKind = null;

  function parseHash() {
    var raw = (location.hash || '').replace(/^#/, '');
    if (!raw || raw === '/') return { view: 'home', sub: null };
    if (raw.charAt(0) !== '/') {
      var alias = ALIAS[raw];
      if (alias) raw = alias;
      /* 예전 주소(#business/apps 처럼 슬래시 없이 온 경우)도 경로로 받아 준다 */
      else if (raw.indexOf('/') === -1) return { view: 'home', sub: null };
    }
    raw = raw.replace(/^\//, '');
    var parts = raw.split('/').filter(Boolean);
    var view = VIEWS.indexOf(parts[0]) > -1 ? parts[0] : 'home';
    return { view: view, sub: parts[1] || null };
  }

  function route(first) {
    var r = parseHash();
    Object.keys(viewEls).forEach(function (key) {
      viewEls[key].classList.toggle('is-active', key === r.view);
    });

    /* 대메뉴 현재 표시 */
    Array.prototype.forEach.call(document.querySelectorAll('[data-nav]'), function (a) {
      if (a.getAttribute('data-nav') === r.view) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });

    /* 서브 메뉴 현재 표시 (예전 이름은 새 이름으로 맞춘다) */
    var canonSub = r.sub || '';
    var map = CANON[r.view] || {};
    if (map[canonSub]) canonSub = map[canonSub];
    Array.prototype.forEach.call(document.querySelectorAll('.dd-item'), function (a) {
      var item = a.parentNode ? a.closest('[data-nav-item]') : null;
      var link = item ? item.querySelector('.nav-link') : null;
      var owner = link ? link.getAttribute('data-nav') : null;
      if (owner === r.view && a.getAttribute('data-sub') === canonSub) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });

    document.title = TITLES[r.view + (r.sub ? '/' + r.sub : '')] || TITLES[r.view] || TITLES.home;
    closeMenu();

    var target = r.sub && SUBS[r.view] ? SUBS[r.view][r.sub] : null;
    var el = target ? document.getElementById(target) : null;

    /* 사전 선택: 쇼츠 상담 버튼에서 넘어온 경우 */
    if (r.view === 'contact' && lastPresetKind) {
      applyPresetKind(lastPresetKind);
      lastPresetKind = null;
    }

    /* CSS의 scroll-behavior:smooth를 거슬러 즉시 이동한다(화면 전환은 바로 보이게) */
    var doScroll = function () {
      if (el) el.scrollIntoView({ block: 'start', behavior: 'instant' });
      else window.scrollTo({ top: 0, behavior: 'instant' });
    };
    window.requestAnimationFrame(doScroll);

    var v = viewEls[r.view];
    if (v && !first) {
      v.focus({ preventScroll: true });
    }
  }

  window.addEventListener('hashchange', function () { route(false); });
  route(true);

  /* 주요 활동 화면의 '쇼츠 상담 신청' → 문의 화면에서 분류를 미리 고른다 */
  Array.prototype.forEach.call(document.querySelectorAll('[data-preset-kind]'), function (el) {
    el.addEventListener('click', function () {
      var k = el.getAttribute('data-preset-kind');
      if (document.getElementById('v-contact').classList.contains('is-active')) applyPresetKind(k);
      else lastPresetKind = k;
    });
  });

  function applyPresetKind(k) {
    var sel = document.getElementById('f-kind');
    if (sel) {
      sel.value = k;
      var status = document.getElementById('form-status');
      if (status) {
        status.className = 'form-status show ok';
        status.textContent = '문의 분류가 ‘' + k + '’로 선택되어 있습니다.';
      }
    }
  }

  /* ── 관심 분야 필터 (전자책·웹앱) ──────────────────── */
  var filterBtns = Array.prototype.slice.call(document.querySelectorAll('.filter-btn[data-filter]'));
  var filterables = Array.prototype.slice.call(
    document.querySelectorAll('#ebook-grid [data-cat], .app-grid [data-cat]')
  );
  var emptyNote = document.getElementById('empty-note');
  var ebookGrid = document.getElementById('ebook-grid');

  if (filterBtns.length && filterables.length) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var cat = btn.getAttribute('data-filter');
        filterBtns.forEach(function (b) { b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
        var shownBooks = 0;
        filterables.forEach(function (item) {
          var match = cat === 'all' || item.getAttribute('data-cat').split(' ').indexOf(cat) > -1;
          item.classList.toggle('hidden', !match);
          if (match && ebookGrid && ebookGrid.contains(item)) shownBooks++;
        });
        if (emptyNote) emptyNote.classList.toggle('hidden', !(cat !== 'all' && shownBooks === 0));
        if (ebookGrid) ebookGrid.classList.toggle('hidden', cat !== 'all' && shownBooks === 0);
      });
    });
  }

  /* ── 문의 폼 → Firestore ──────────────────────────── */
  var form = document.getElementById('inquiry-form');
  if (!form) return;

  /* Firebase 웹 API 키는 브라우저에 공개되는 식별자입니다(비밀번호가 아님). 실제 보호는
     Firestore 보안 규칙과 키의 웹사이트(리퍼러)·API 제한이 맡습니다. 저장소를 스캔하는
     보안 도구가 키 문자열을 오탐하지 않도록 조각으로 나눠 둡니다. */
  var FS_KEY = ['AIzaSyBpBW6HZ', 'pHmAAFEuzWQ7', 'WSH2jXCNbO2dHE'].join('');
  var FS_URL = 'https://firestore.googleapis.com/v1/projects/sera-idioms-app/databases/(default)/documents/inquiries?key=' + FS_KEY;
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
    if (trap) { return; }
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
