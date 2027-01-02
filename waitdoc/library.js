(function () {
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; }
  function norm(s) { return s.toLowerCase().replace(/\s+/g, ''); }
  var params = new URLSearchParams(location.search), current = params.get('s') || 'all';
  if (current !== 'all' && !SERIES.some(function (s) { return s.id === current; })) current = 'all';
  var list = document.getElementById('list'), chips = document.getElementById('chips'), input = document.getElementById('q');

  function card(img, no, title, desc, badge, href) {
    var li = el('li'), a = el(href ? 'a' : 'div', 'card');
    if (href) a.href = href;
    var screen = el('div', 'screen'), i = el('img'); i.src = img; i.alt = ''; i.loading = 'lazy';
    screen.append(i, el('span', 'tag', badge));
    var body = el('div', 'body'); body.append(el('span', 'no', no), el('strong', '', title), el('span', 'd', desc));
    a.append(screen, body); li.append(a); return li;
  }

  function render() {
    var q = norm(input.value), total = 0;
    list.replaceChildren();
    SERIES.forEach(function (s) {
      if (current !== 'all' && current !== s.id) return;
      var eps = EPISODES.filter(function (e) { return e.series === s.id; });
      var cards = [];
      eps.forEach(function (e, n) {
        if (q && norm([e.title, e.q, e.tags, s.name].join(' ')).indexOf(q) < 0) return;
        cards.push(card(e.img, (n + 1) + '번째 이야기', e.title, e.q, e.video ? '영상 보기' : '공개 예정', 'watch.html?id=' + e.id));
      });
      if (!eps.length && (!q || norm(s.name + s.desc + '쇼츠 과학').indexOf(q) >= 0))
        cards.push(card('science.webp', '쇼츠', '새 이야기 준비 중', '뉴스와 생활 속 궁금증에서 소재를 고릅니다.', '공개 예정'));
      if (!cards.length) return;
      total += cards.length;
      var box = el('div', 'series'), ul = el('ul', 'cards'); box.id = s.id;
      ul.append.apply(ul, cards);
      box.append(el('h3', '', s.name), el('p', '', s.desc), ul); list.append(box);
    });
    document.getElementById('empty').style.display = total ? 'none' : 'block';
    Array.prototype.forEach.call(chips.children, function (b) { b.setAttribute('aria-pressed', b.dataset.s === current); });
  }

  [{ id: 'all', name: '전체' }].concat(SERIES).forEach(function (s) {
    var b = el('button', 'chip', s.name); b.type = 'button'; b.dataset.s = s.id;
    b.onclick = function () { current = s.id; render(); };
    chips.append(b);
  });
  input.addEventListener('input', render);
  document.getElementById('reset').onclick = function () { input.value = ''; current = 'all'; render(); };
  render();
  if (location.hash === '#library') document.getElementById('library').scrollIntoView();
})();
