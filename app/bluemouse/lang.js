// As línguas da app. Escolhe a do browser (inglês, se não houver tradução); o seletor troca. Sem cookies nem armazenamento.
// Português e inglês estão no HTML (data-l). Nas outras, os textos em inglês são trocados pelos de i18n.js.
(function () {
  var root = document.documentElement;
  var COLUMN = { es: 1, fr: 2, de: 3, it: 4, 'pt-BR': 5 };
  var asked = new URLSearchParams(location.search).get('lang');
  var items = [];

  function pick(tag) {
    tag = (tag || '').toLowerCase();
    if (tag.indexOf('pt-br') === 0) return 'pt-BR';
    var l = tag.split('-')[0];
    return l === 'pt' || l === 'en' || COLUMN[l] ? l : '';
  }
  function plain(s) { return s.trim().replace(/\u2011/g, '-').replace(/\u2019/g, "'"); }

  function set(lang) {
    root.lang = lang;
    items.forEach(function (i) {
      i.el.innerHTML = COLUMN[lang] ? i.row[COLUMN[lang]].replace(/Wi-Fi/g, 'Wi\u2011Fi') : i.html;
    });
    document.querySelectorAll('a[data-keep]').forEach(function (a) { a.search = '?lang=' + lang; });
  }

  document.addEventListener('DOMContentLoaded', function () {
    var rows = {};
    TEXTS.forEach(function (r) { rows[r[0]] = r; });
    document.querySelectorAll('[data-l=en], [data-l=en] *, h3:not([data-l]), .links a[href="#download"]').forEach(function (el) {
      var row = rows[plain(el.innerHTML)];
      if (row) items.push({ el: el, html: el.innerHTML, row: row });
    });
    var select = document.getElementById('lang');
    select.value = pick(asked) || pick(navigator.language) || 'en';
    set(select.value);
    select.onchange = function () {
      set(select.value);
      // Para a língua se manter ao recarregar ou ao copiar o endereço.
      try { history.replaceState(null, '', '?lang=' + select.value + location.hash); } catch (e) {}
    };
  });
})();
