(function () {
  function $(id) { return document.getElementById(id); }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; }
  function find(id) { return EPISODES.filter(function (e) { return e.id === id; })[0]; }
  function videoId(url) { var m = url.match(/(?:v=|youtu\.be\/|shorts\/|embed\/)([\w-]{11})/); return m ? m[1] : ''; }
  var ep = find(new URLSearchParams(location.search).get('id'));
  if (!ep) return;
  var series = SERIES.filter(function (s) { return s.id === ep.series; })[0];
  var same = EPISODES.filter(function (e) { return e.series === ep.series; }), n = same.indexOf(ep);

  document.title = ep.title + ' — Wait Doc 웨잇닥';
  $('title').textContent = ep.title;
  $('q').textContent = ep.q;
  $('crumb').textContent = series.name + ' ' + (n + 1) + '번째';
  $('crumb').href = './?s=' + series.id + '#library';
  $('ep').hidden = false;

  var id = videoId(ep.video);
  if (id) {
    var f = el('iframe'); f.src = 'https://www.youtube-nocookie.com/embed/' + id; f.title = ep.title; f.allowFullscreen = true;
    $('screen').append(f);
    var a = el('a', '', '유튜브에서 보기'); a.href = ep.video; a.target = '_blank'; a.rel = 'noopener'; $('state').append(a);
  } else {
    var i = el('img'); i.src = ep.img; i.alt = ''; $('screen').append(i, el('span', 'tag', '공개 예정'));
    $('state').textContent = '아직 공개 전입니다. 영상이 올라오면 이 자리에서 볼 수 있습니다.';
  }
  if (ep.summary) $('summary').textContent = ep.summary;
  if (ep.sources.length) {
    var ul = el('ul');
    ep.sources.forEach(function (s) { var li = el('li'), a = el('a', '', s[0]); a.href = s[1]; a.target = '_blank'; a.rel = 'noopener'; li.append(a); ul.append(li); });
    $('sources').replaceChildren(ul);
  }

  function link(e, label, cls, none) {
    if (!e) { var s = el('span', cls); s.append(el('small', '', label), none); return s; }
    var a = el('a', cls); a.href = 'watch.html?id=' + e.id; a.append(el('small', '', label), e.title); return a;
  }
  $('nav').append(link(same[n - 1], '← 이전 편', 'prev', '첫 이야기입니다'), link(same[n + 1], '다음 편 →', 'next', '다음 편 준비 중'));

  ep.related.map(find).filter(Boolean).forEach(function (r) {
    var li = el('li'), name = SERIES.filter(function (s) { return s.id === r.series; })[0].name;
    li.append(link(r, name, '')); $('rel').append(li);
  });
  $('relbox').hidden = !$('rel').children.length;
})();
