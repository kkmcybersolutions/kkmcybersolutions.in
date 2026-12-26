/* Shared header, footer, card rendering and interactions. Content lives in config.js */
(function () {
  'use strict';
  var S = window.SITE, C = S.company;
  var root = document.body.getAttribute('data-root') || '';
  var page = document.body.getAttribute('data-page') || '';
  var esc = function (v) { return String(v).replace(/[&<>"']/g, function (c) {
    return { '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]; }); };
  var url = function (p) { return /^(https?:|mailto:|#)/.test(p) ? p : root + p; };
  var icon = function (c) { return '<i class="' + c + '" aria-hidden="true"></i>'; };
  var list = function (a) { return '<ul class="ticks">' + a.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>'; };
  var chips = function (a) { return '<p class="chips">' + a.map(function (x) { return '<span>' + esc(x) + '</span>'; }).join('') + '</p>'; };
  var brand = '<a class="brand" href="' + url('index.html') + '"><img src="' + url(C.logo) + '" alt="" width="60" height="60"><span>KKM <b>CYBER SOLUTIONS</b></span></a>';

  /* ---- Header ---- */
  var header = document.getElementById('site-header');
  header.innerHTML = '<div class="container bar">' + brand +
    '<button class="menu-btn" aria-expanded="false" aria-controls="menu" aria-label="Open menu"><span aria-hidden="true">&#9776;</span></button>' +
    '<nav id="menu" aria-label="Main"><ul>' + S.nav.map(function (n) {
      var active = n[1] === page + '.html';
      return '<li><a href="' + url(n[1]) + '"' + (active ? ' aria-current="page"' : '') + '>' + n[0] + '</a></li>';
    }).join('') + '</ul></nav></div>';
  var btn = header.querySelector('.menu-btn'), menu = header.querySelector('nav');
  function setMenu(open) {
    menu.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', open);
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  btn.addEventListener('click', function () { setMenu(!menu.classList.contains('open')); });
  menu.addEventListener('click', function (e) { if (e.target.tagName === 'A') setMenu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });

  /* ---- Footer ---- */
  var links = function (a) { return '<ul>' + a.map(function (n) { return '<li><a href="' + url(n[1]) + '">' + esc(n[0]) + '</a></li>'; }).join('') + '</ul>'; };
  var social = S.social.map(function (s) {
    return s.url
      ? '<a href="' + esc(s.url) + '" target="_blank" rel="noopener noreferrer" aria-label="' + s.name + '">' + icon(s.icon) + '</a>'
      : '<span title="' + s.name + ' - coming soon" role="img" aria-label="' + s.name + ' coming soon">' + icon(s.icon) + '</span>';
  }).join('');
  document.getElementById('site-footer').innerHTML = '<div class="container foot">' +
    '<div>' + brand + '<p>' + esc(C.intro) + '</p><p><a href="mailto:' + C.email + '">' + C.email + '</a></p><div class="social">' + social + '</div></div>' +
    '<div><h2>Quick Links</h2>' + links(S.nav) + '</div>' +
    '<div><h2>Services</h2>' + links(S.services.slice(0, 6).map(function (s) { return [s.title, s.link]; }).concat([['All services', 'services.html']])) + '</div>' +
    '<div><h2>Products</h2>' + links(S.products.map(function (p) { return [p.name, 'products.html#' + p.id]; })) + '</div></div>' +
    '<div class="container legal"><span>Copyright &copy; ' + C.year + ' ' + C.name + '.</span><span>' +
    '<a href="' + url('privacy-policy.html') + '">Privacy Policy</a> <a href="' + url('terms.html') + '">Terms and Conditions</a> <a href="' + url('disclaimer.html') + '">Disclaimer</a></span></div>';
  if ([].some.call(document.querySelectorAll('[data-email]'), Boolean)) {
    document.querySelectorAll('[data-email]').forEach(function (a) { a.href = 'mailto:' + C.email; a.textContent = C.email; });
  }

  /* ---- Cards: any element with data-render="..." is filled from config.js ---- */
  var render = {
    services: function (el) {
      var n = +el.getAttribute('data-limit') || S.services.length;
      var only = (el.getAttribute('data-ids') || '').split(',').filter(Boolean);
      return S.services.filter(function (s) { return !only.length || only.indexOf(s.id) > -1; }).slice(0, n).map(function (s) {
        return '<article class="card reveal"><span class="ico">' + icon(s.icon) + '</span><h3>' + esc(s.title) + '</h3><p>' + esc(s.text) + '</p>' +
          '<a class="more" href="' + url(s.link) + '" aria-label="Learn more about ' + esc(s.title) + '">Learn More ' + icon('fa-solid fa-arrow-right') + '</a></article>';
      }).join('');
    },
    serviceDetails: function () {
      return S.services.map(function (s) {
        return '<article class="card reveal" id="' + s.id + '"><h3>' + icon(s.icon) + ' ' + esc(s.title) + '</h3><p>' + esc(s.text) + '</p>' + list(s.points) +
          '<a class="more" href="' + url('contact.html') + '?topic=' + encodeURIComponent(s.title) + '">Enquire ' + icon('fa-solid fa-arrow-right') + '</a></article>';
      }).join('');
    },
    products: function () {
      return S.products.map(function (p) {
        return '<article class="card product reveal"><img src="' + url(p.logo) + '" alt="' + esc(p.name) + ' logo placeholder" width="72" height="72" loading="lazy">' +
          '<span class="status ' + p.status.toLowerCase().replace(/ /g, '-') + '">' + p.status + '</span><h3>' + esc(p.name) + '</h3><p>' + esc(p.text) + '</p>' + chips(p.platforms) +
          '<a class="btn ghost" href="' + url('products.html#' + p.id) + '">Learn More</a></article>';
      }).join('');
    },
    productDetails: function () {
      return S.products.map(function (p) {
        return '<article class="card reveal" id="' + p.id + '"><span class="status ' + p.status.toLowerCase().replace(/ /g, '-') + '">' + p.status + '</span><h3>' + esc(p.name) + '</h3><p>' + esc(p.details) + '</p>' +
          '<p><strong>Platforms:</strong> ' + esc(p.platforms.join(', ')) + '</p><a class="more" href="' + url('contact.html') + '?topic=' + encodeURIComponent(p.name) + '">Ask about this product ' + icon('fa-solid fa-arrow-right') + '</a></article>';
      }).join('');
    },
    projects: function () {
      return S.projects.map(function (p) {
        var base = url('' + p.image);
        return '<article class="card project reveal" data-category="' + esc(p.category) + '"><img src="' + base + '-800.webp" srcset="' + base + '-400.webp 400w, ' + base + '-800.webp 800w" sizes="(max-width:700px) 90vw, 380px" alt="Illustration for ' + esc(p.title) + '" width="800" height="500" loading="lazy">' +
          '<p class="chips"><span>' + esc(p.category) + '</span><span>' + esc(p.stage) + '</span></p><h3>' + esc(p.title) + '</h3><p>' + esc(p.text) + '</p></article>';
      }).join('');
    },
    filters: function () {
      var cats = ['All'].concat(S.projects.map(function (p) { return p.category; }).filter(function (c, i, a) { return a.indexOf(c) === i; }));
      return cats.map(function (c, i) { return '<button type="button" data-filter="' + esc(c) + '" aria-pressed="' + (i === 0) + '">' + esc(c) + '</button>'; }).join('');
    },
    training: function () {
      return S.training.map(function (t) {
        return '<article class="card reveal"><span class="ico">' + icon(t[0]) + '</span><h3>' + t[1] + '</h3><p>' + t[2] + '</p><a class="more" href="' + url('contact.html') + '?topic=' + encodeURIComponent('Training: ' + t[1]) + '">Enquire ' + icon('fa-solid fa-arrow-right') + '</a></article>';
      }).join('');
    },
    divisions: function () {
      return S.divisions.map(function (d) {
        return '<article class="card reveal"><span class="ico">' + icon(d.icon) + '</span><h3>' + esc(d.name) + '</h3><p>' + esc(d.text) + '</p>' + list(d.items) + '<a class="more" href="' + url(d.link) + '">Explore ' + icon('fa-solid fa-arrow-right') + '</a></article>';
      }).join('');
    },
    social: function () { return social; }
  };
  document.querySelectorAll('[data-render]').forEach(function (el) { el.innerHTML = render[el.getAttribute('data-render')](el); });

  /* Jump to #anchor after cards have been created */
  if (location.hash.length > 1) {
    var target = document.getElementById(location.hash.slice(1));
    if (target) target.scrollIntoView();
  }

  /* ---- Project filter ---- */
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-filter]');
    if (!b) return;
    var f = b.getAttribute('data-filter');
    document.querySelectorAll('[data-filter]').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
    document.querySelectorAll('.project').forEach(function (p) { p.hidden = f !== 'All' && p.getAttribute('data-category') !== f; });
  });

  /* ---- Scroll reveal ---- */
  var els = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { threshold: 0.05 });
    els.forEach(function (el) { io.observe(el); });
  } else els.forEach(function (el) { el.classList.add('in'); });

  /* ---- Contact form: opens the visitor's email app (no server involved) ----
     To use a form service later, see README.md "Connecting a form service". */
  var form = document.getElementById('contact-form');
  if (form) {
    var topic = new URLSearchParams(location.search).get('topic');
    if (topic) form.elements.subject.value = topic.slice(0, 120);
    var status = document.getElementById('form-status');
    var body = function () {
      var f = form.elements;
      return 'Name: ' + f.name.value + '\nEmail: ' + f.email.value + '\nPhone: ' + (f.phone.value || '-') +
        '\nEnquiry type: ' + f.type.value + '\n\n' + f.message.value;
    };
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      location.href = 'mailto:' + C.email + '?subject=' + encodeURIComponent('[Website] ' + form.elements.subject.value) + '&body=' + encodeURIComponent(body());
      status.textContent = 'Your email app should now open. Your message is NOT sent until you press Send there.';
    });
    document.getElementById('copy-msg').addEventListener('click', function () {
      if (!form.reportValidity()) return;
      var text = 'To: ' + C.email + '\nSubject: ' + form.elements.subject.value + '\n\n' + body();
      var fail = function () { status.textContent = 'Copy failed. Please email ' + C.email + ' directly.'; };
      if (!navigator.clipboard) return fail();
      navigator.clipboard.writeText(text).then(function () { status.textContent = 'Copied. Paste it into any email or webmail and send it.'; }, fail);
    });
  }
})();
