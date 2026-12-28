/* Behaviour for the DMAL site: header, menus, search, image carousels, heading links. No dependencies. */
(function () {
  'use strict';
  var $ = function (name, el) { return (el || document).querySelector('[data-js="' + name + '"]'); };
  var $$ = function (sel, el) { return Array.prototype.slice.call((el || document).querySelectorAll(sel)); };
  var ROOT = new URL('../../', document.currentScript.src);
  var PAGES = ['home', 'members', 'research', 'projects', 'publications', 'gallery', 'courses', 'opening'];
  var pageUrl = function (p) { return new URL(p === 'home' ? './' : p + '/', ROOT).href; };

  /* ---------- Language: English by default, Korean for Korean browsers ---------- */
  var ko = /^ko/i.test(navigator.language);
  var KO = {
    'Back to site': '사이트로 돌아가기', 'Search': '검색', 'Search this site': '이 사이트 검색', 'Clear search': '검색어 지우기',
    'Embedded Files': '삽입된 파일', 'Show sidebar': '사이드바 표시', 'Close sidebar': '사이드바 닫기', 'Site home': '사이트 홈',
    'Expand/Collapse': '펼치기/접기', 'Open search bar': '검색창 열기', 'Copy heading link': '제목 링크 복사',
    'Image carousel': '이미지 캐러셀', 'Carousel image': '캐러셀 이미지', 'Previous': '이전', 'Next': '다음',
    'Site actions': '사이트 작업', 'More': '더보기', 'Skip to main content': '메인 콘텐츠로 건너뛰기',
    'Skip to navigation': '탐색으로 건너뛰기', 'Page updated': '페이지 업데이트 시간:', 'Results from this site': '이 사이트의 검색결과',
    'No results match your search': '검색어와 일치하는 결과가 없습니다.',
    'Check the spelling, or try a different search': '철자를 확인하거나 다른 검색어를 사용해 보세요.',
    'Last modified on ': '최종 수정일: ', 'Copied to clipboard': '클립보드에 복사되었습니다.', 'Close': '닫기'
  };
  var t = function (s) { return (ko && KO[s]) || s; };
  var fmtDate = function (iso) {
    var d = iso.split('-').map(Number);
    return ko ? d[0] + '. ' + d[1] + '. ' + d[2] + '.'
      : ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][d[1] - 1] + ' ' + d[2] + ', ' + d[0];
  };
  if (ko) {
    $$('[aria-label]').forEach(function (e) { e.setAttribute('aria-label', t(e.getAttribute('aria-label'))); });
    $$('[title]').forEach(function (e) { e.title = t(e.title); });
    $$('li[more-menu-item] > div a, .ndJi5d, .VfPpkd-vQzf8d, .HCIIgf, .iBkmkf > span:first-child').forEach(function (e) {
      if (!e.children.length) e.textContent = t(e.textContent.trim());
    });
    $$('[data-date]').forEach(function (e) { e.textContent = fmtDate(e.dataset.date); });
  }
  // role="button" elements respond to Enter and Space like real buttons
  document.addEventListener('keydown', function (e) {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[role="button"]:not(a)')) { e.preventDefault(); e.target.click(); }
  });

  /* ---------- Header colour and banner parallax ---------- */
  var theme = $('theme'), banner = $('banner');
  function onScroll() {
    var y = Math.max(0, window.scrollY);
    theme.classList.toggle('fOU46b', y <= 50);
    if (banner) banner.style.transform = 'translate3d(0px, ' + y / 2 + 'px, 0px)';
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile side menu ---------- */
  var burger = $('menu-button'), side = $('side-nav'), burgerIcon = $('menu-icon');
  function setSide(open) {
    if (open === (burger.getAttribute('aria-expanded') === 'true')) return;
    burger.setAttribute('aria-expanded', open);
    burger.title = t(open ? 'Close sidebar' : 'Show sidebar');
    burger.className = 'DXsoRd YTv4We ' + (open ? 'oNsfjf' : 'Mz8gvb YSH9J');
    burgerIcon.classList.toggle('o0iVae', open);
    if (open) { side.style.display = ''; void side.offsetWidth; }
    else setTimeout(function () { if (burger.getAttribute('aria-expanded') === 'false') side.style.display = 'none'; }, 500);
    side.classList.toggle('jsnVQ', open);
    theme.classList.toggle('WwqPKb', open);
    $('menu-shade').classList.toggle('XPSexb', open);
  }
  burger.addEventListener('click', function (e) { e.stopPropagation(); setSide(burger.getAttribute('aria-expanded') !== 'true'); });
  document.addEventListener('click', function (e) { if (!side.contains(e.target)) setSide(false); });

  /* ---------- Top menu: items that do not fit move under "More" ---------- */
  var nav = document.getElementById('WDxLfe'), more = nav.querySelector('li[more-menu-item]');
  var tops = $$(':scope > ul > li', nav).filter(function (li) { return li !== more; });
  var moreMenu = $('more-menu', more), moreHead = more.firstElementChild, moreLink = moreHead.querySelector('a');
  var subs = $$('li', moreMenu);
  function layoutNav() {
    setMore(false);
    var show = function (li, on) { li.classList.toggle('ZmrVpf', !on); li.setAttribute('aria-hidden', !on); };
    tops.forEach(function (li) { show(li, true); });
    more.style.display = ''; show(more, true);
    var w = tops.map(function (li) { return li.getBoundingClientRect().width; }), moreW = more.getBoundingClientRect().width;
    // the bar is a table that grows past its container when the menu is too wide
    var table = nav.parentElement, box = getComputedStyle(table.parentElement);
    var fit = table.parentElement.clientWidth - parseFloat(box.paddingLeft) - parseFloat(box.paddingRight);
    var room = nav.getBoundingClientRect().width - Math.max(0, table.getBoundingClientRect().width - fit), sum = w.reduce(function (a, b) { return a + b; }, 0), n = tops.length;
    if (sum > room) { while (n > 0 && sum + moreW > room) sum -= w[--n]; }
    tops.forEach(function (li, i) { show(li, i < n); show(subs[i], i >= n); });
    if (n === tops.length) { show(more, false); more.style.display = 'none'; }
    nav.style.visibility = 'visible';
  }
  function setMore(open) {
    moreHead.classList.toggle('FWGjId', open);
    moreLink.setAttribute('aria-expanded', open);
    moreMenu.classList.toggle('FWGjId', open);
    moreMenu.classList.toggle('jymhMd', open);
    moreMenu.style.display = open ? '' : 'none';
    if (!open) return;
    moreMenu.style.transform = '';
    var r = moreMenu.getBoundingClientRect(), over = r.right - (document.documentElement.clientWidth - 16);
    moreMenu.style.transform = 'translateX(' + -Math.max(0, over) + 'px)';
    moreMenu.style.maxHeight = window.innerHeight - r.top - 32 + 'px';
  }
  more.addEventListener('mouseenter', function () { setMore(true); });
  more.addEventListener('mouseleave', function () { setMore(false); });
  moreHead.addEventListener('click', function (e) { e.stopPropagation(); setMore(true); });
  moreLink.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setMore(moreLink.getAttribute('aria-expanded') !== 'true'); } });
  document.addEventListener('click', function (e) { if (!more.contains(e.target)) setMore(false); });
  layoutNav();
  window.addEventListener('resize', layoutNav);
  window.addEventListener('load', layoutNav);
  if (document.fonts) document.fonts.ready.then(layoutNav);

  /* ---------- Page information: small pill on wide screens, round button with a popup on phones ---------- */
  var infoBig = document.querySelector('.dZA9kd'), info = document.querySelector('.LqzjUe'), pop, lastY = window.scrollY;
  var phone = window.matchMedia('(max-width: 767px)');
  function layoutInfo(hidden) {
    infoBig.classList.toggle('ynRLnc', !phone.matches || hidden === true);
    info.classList.toggle('ynRLnc', phone.matches);
  }
  function closeInfo() { info.classList.remove('gFG57e'); if (pop) { pop.remove(); pop = null; } }
  layoutInfo();
  phone.addEventListener('change', function () { closeInfo(); layoutInfo(); });
  window.addEventListener('scroll', function () {
    var y = window.scrollY;
    if (y !== lastY) { layoutInfo(y > lastY); if (pop) closeInfo(); }
    lastY = y;
  }, { passive: true });
  infoBig.addEventListener('click', function (e) {
    e.stopPropagation();
    if (pop) return closeInfo();
    pop = document.createElement('div'); pop.className = 'lab-popup'; pop.setAttribute('role', 'status');
    pop.textContent = info.querySelector('.iBkmkf').textContent.trim();
    document.body.append(pop);
  });
  $('info-button', info).addEventListener('click', function (e) { e.stopPropagation(); info.classList.toggle('gFG57e'); });
  document.addEventListener('click', function (e) { if (!$('info-panel').contains(e.target)) closeInfo(); });

  /* ---------- Image carousels ---------- */
  $$('[data-js="carousel"]').forEach(function (c) {
    var imgs = $$('.nQBJnb', c), caps = $$('.yQHJof', c), dots = $$('.ZbQFKd', c), n = imgs.length, cur = 0, timer;
    var auto = c.dataset.autostart === 'true' && n > 1, loads = [];
    // Pictures are fetched only when needed; resolves once picture i can be drawn without a gap
    function load(i) {
      return loads[i] || (loads[i] = new Promise(function (done) {
        var m = /url\(["']?(.*?)["']?\)/.exec(getComputedStyle(imgs[i]).backgroundImage), pic = new Image();
        if (!m) return done();
        pic.onerror = done; pic.src = m[1];
        pic.decode().then(done, done);
      }));
    }
    imgs.forEach(function (e, k) { e.classList.add('lab-slide'); e.classList.toggle('lab-on', k === 0); });
    function show(i) {
      cur = (i + n) % n;
      var want = cur;
      load(want).then(function () {
        if (want !== cur) return;  // moved on while loading
        imgs[want].style.display = ''; void imgs[want].offsetWidth;
        imgs.forEach(function (e, k) { e.classList.toggle('lab-on', k === want); });
        load((want + 1) % n);
      });
      caps.forEach(function (e, k) { e.style.display = k === cur ? '' : 'none'; });
      var from = cur < 5 ? 0 : Math.max(0, Math.min(5 * Math.floor(cur / 5), n - 5));  // five full-size dots, the rest shrink
      dots.forEach(function (d, k) {
        var off = k < from ? from - k : k > from + 4 ? k - from - 4 : 0;
        d.className = 'ZbQFKd' + (k === cur ? ' CbiMKe' : '') + ['', ' qIwn1b', ' kshb5', ' iBBDgd'][Math.min(off, 3)];
      });
    }
    function go(step) { clearInterval(timer); show(cur + step); }
    $('prev', c).addEventListener('click', function () { go(-1); });
    $('next', c).addEventListener('click', function () { go(1); });
    c.addEventListener('keydown', function (e) { if (e.key === 'ArrowLeft') go(-1); if (e.key === 'ArrowRight') go(1); });
    var x0 = null;
    c.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    c.addEventListener('touchend', function (e) {
      var dx = e.changedTouches[0].clientX - x0;
      if (x0 !== null && Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
      x0 = null;
    });
    c.addEventListener('pointerenter', function () { load((cur + 1) % n); });
    if (auto) {
      load(1);
      timer = setInterval(function () { show(cur + 1); }, +c.dataset.transitionspeed || 5000);
    }
  });

  /* ---------- Heading links ---------- */
  var toast;
  function showToast(msg) {
    if (toast) toast.remove();
    toast = document.createElement('div'); toast.className = 'lab-toast'; toast.setAttribute('role', 'status');
    var s = document.createElement('span'), b = document.createElement('button');
    s.textContent = msg; b.textContent = '×'; b.setAttribute('aria-label', t('Close'));
    var mine = toast; b.onclick = function () { mine.remove(); };
    toast.append(s, b); document.body.append(toast);
    setTimeout(function () { mine.remove(); }, 5000);
  }
  $$('[data-js="copy-link"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      if (!navigator.clipboard) return;
      e.preventDefault();
      navigator.clipboard.writeText(a.href).then(function () { showToast(t('Copied to clipboard')); }, function () { location.hash = a.hash; });
    });
  });
  function focusOn(el) { if (el) { el.setAttribute('tabindex', '-1'); el.focus(); } }
  var sm = $('skip-main'), sn = $('skip-nav');
  if (sm) sm.addEventListener('click', function () { focusOn(document.querySelector('[role="main"]')); });
  if (sn) sn.addEventListener('click', function () { focusOn(nav); });

  /* ---------- Search: reads the site's own pages in the browser, so it never goes stale ---------- */
  var bar = $('search-bar'), overlay = $('search-overlay'), field = $('search-field'), input = $('search-input');
  var clear = $('search-clear'), page = $('page'), results, index;
  function setSearch(open) {
    bar.classList.toggle('upKXGe', open);
    overlay.classList.toggle('upKXGe', open && !results);
    if (open) input.focus(); else input.blur();
  }
  function syncField() { field.classList.toggle('CDELXb', !!input.value); clear.style.display = input.value ? '' : 'none'; }
  function closeResults() { if (results) { results.remove(); results = null; page.style.display = ''; onScroll(); layoutNav(); } }
  function closeSearch() {
    if (new URLSearchParams(location.search).has('q')) history.pushState(null, '', location.pathname);
    closeResults(); input.value = ''; syncField(); setSearch(false);
  }
  function loadIndex() {
    return index || (index = Promise.all(PAGES.map(function (p) {
      return fetch(pageUrl(p)).then(function (r) { return r.text(); }).then(function (h) {
        var d = new DOMParser().parseFromString(h, 'text/html'), up = d.querySelector('[data-date]');
        var blocks = $$('section h1, section h2, section h3, section p, section small, section .yQHJof', d).map(function (e) { return e.textContent.replace(/\s+/g, ' ').trim(); });
        return { title: p === 'home' ? 'Home' : d.title.split(' | ')[0], url: pageUrl(p), date: up ? up.dataset.date : '', blocks: blocks.filter(Boolean) };
      });
    })).catch(function (e) { index = null; throw e; }));
  }
  function find(pages, q) {
    var words = q.toLowerCase().split(/\s+/).filter(Boolean);
    return pages.map(function (p) {
      var all = (p.title + ' ' + p.blocks.join(' ')).toLowerCase(), score = 0;
      if (!words.every(function (w) { return all.indexOf(w) >= 0; })) return null;
      words.forEach(function (w) { score += all.split(w).length - 1 + (p.title.toLowerCase().indexOf(w) >= 0 ? 50 : 0); });
      var hits = p.blocks.filter(function (b) { b = b.toLowerCase(); return words.some(function (w) { return b.indexOf(w) >= 0; }); });
      return { page: p, score: score, hits: (hits.length ? hits : p.blocks).slice(0, 2), words: words };
    }).filter(Boolean).sort(function (a, b) { return b.score - a.score; });
  }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; }
  function snippet(box, hit, words, max) {
    var low = hit.toLowerCase(), at = Math.min.apply(null, words.map(function (w) { var i = low.indexOf(w); return i < 0 ? 1e9 : i; }));
    var from = at > max - 30 && at < 1e9 ? hit.indexOf(' ', at - 40) + 1 : 0, text = hit.slice(from, from + max);
    if (from + max < hit.length) text = text.replace(/\s\S*$/, '');
    var re = new RegExp('([\\p{L}\\p{N}]*(?:' + words.map(function (w) { return w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }).join('|') + ')[\\p{L}\\p{N}]*)', 'giu');
    text.split(re).forEach(function (part, i) { if (part) box.append(i % 2 ? el('b', '', part) : part); });
    box.append(' ... ');
  }
  function render(list) {
    closeResults();
    results = el('div'); results.append(el('div', 'oykKbf'));
    var wrap = el('div', 'i3uTwd'), card = el('div', 'DLXGJd'), rows = el('div', 'lZsZxe');
    card.append(el('div', 'x8xhwb', t('Results from this site')), rows); wrap.append(card); results.append(wrap);
    list.forEach(function (r) {
      var row = el('div', 'gtazFe'), a = el('div', 'n4tXt'), b = el('div', 'vH0yjd'), link = el('a', '', r.page.title), text = el('div', 'yDWqEe', '... '), mod = el('div', 'sVLFaf');
      link.href = r.page.url; r.hits.forEach(function (h) { snippet(text, h, r.words, 110); });
      if (r.page.date) mod.append(el('span', '', t('Last modified on ') + fmtDate(r.page.date)));
      b.append(link, text, mod); a.append(b); row.append(a); rows.append(row);
    });
    if (!list.length) {
      var none = el('div', 'Ge2BBc'), img = el('img');
      img.src = new URL('assets/img/no-results.png', ROOT).href; img.width = img.height = 200; img.alt = '';
      none.append(el('div', 'QNEVYe', t('No results match your search')), img, el('div', 'jnwyce', t('Check the spelling, or try a different search')));
      rows.append(none);
    }
    $('search-root').after(results); page.style.display = 'none'; window.scrollTo(0, 0); setSearch(true);
  }
  function search(q, push) {
    q = q.trim(); if (!q) return;
    input.value = q; syncField();
    if (push) history.pushState(null, '', location.pathname + '?q=' + encodeURIComponent(q));
    loadIndex().then(function (pages) { render(find(pages, q)); }, function () { render([]); });
  }
  $('search-open').addEventListener('click', function (e) { e.stopPropagation(); setSearch(true); });
  overlay.addEventListener('click', closeSearch);
  $$('[data-js="search-back"]').forEach(function (b) { b.addEventListener('click', closeSearch); });
  $('search-submit').addEventListener('click', function () { search(input.value, true); });
  clear.addEventListener('click', function () { input.value = ''; syncField(); input.focus(); });
  input.addEventListener('input', syncField);
  input.addEventListener('focus', function () { field.classList.add('u3bW4e'); });
  input.addEventListener('blur', function () { field.classList.remove('u3bW4e'); });
  input.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); search(input.value, true); } });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { setSide(false); setMore(false); closeInfo(); if (bar.classList.contains('upKXGe')) closeSearch(); } });
  function fromUrl() { var q = new URLSearchParams(location.search).get('q'); if (q) search(q, false); else if (results) { closeResults(); input.value = ''; syncField(); setSearch(false); } }
  window.addEventListener('popstate', fromUrl);
  fromUrl();
})();
