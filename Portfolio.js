(function () {
  'use strict';
  var G = 'https://mariam-mousa223.github.io/';
  var GH = 'https://github.com/Mariam-Mousa223/';

  // [title, description, tags, image, live URL, repo name (null = no public code), filter categories, featured]
  var P = [
    ['JobSphere - Job Portal Web App', 'A multi-page React web app with state-based navigation, simulated data loading with loading and error states, search and filters, and dynamic job listings.', ['React.js', 'State Management', 'JavaScript'], 'jobsphere', G + 'ELITE-Task5/', 'ELITE-Task5', ['react', 'js'], 1],
    ['Firebase Web App', 'Multi-page dynamic app with Sign In / Sign Up through Firebase, protected dashboard routes and task CRUD synced with Firestore.', ['HTML5', 'CSS3', 'JavaScript', 'Firebase Auth', 'Firestore'], 'firebase-app', G + 'Firebase-Web-App/', 'Firebase-Web-App', ['firebase', 'js'], 1],
    ['Velora Fashion Store', "WordPress e-commerce platform for women's fashion with custom branding, shop pages with WhatsApp ordering, an About page, a contact form and an SEO-optimised blog.", ['WordPress', 'E-commerce', 'Branding & Logo', 'SEO'], 'velora', 'https://fashionstore1903.wordpress.com', null, ['wordpress'], 1],
    ['Bookmark Hub', 'Smart bookmark manager with keyboard shortcuts (Ctrl+Enter to save, Esc to cancel, / to search), custom tags, search and filters.', ['HTML5', 'CSS3', 'JavaScript', 'DOM'], 'bookmark-hub', G + 'BookMark/', 'BookMark', ['js'], 1],
    ['Sales Analytics Dashboard', 'Interactive dashboard showing sales dataset metrics, a revenue breakdown and Pandas integration.', ['HTML5', 'CSS3', 'Data Analytics'], 'dashboard', G + 'Sales-Analytics-Dashboard/', 'Sales-Analytics-Dashboard', ['html'], 1],
    ['Ras El Hekma Tourism Website', 'Multi-page responsive website recreating the Ras El Hekma platform, with modern layouts, custom navigation and structured content sections.', ['HTML5', 'CSS3', 'Flexbox', 'Responsive'], 'ras-el-hekma', G + 'Ras-El-Hekma-Project./', 'Ras-El-Hekma-Project.', ['html'], 1],
    ['Daily Task Manager', 'Responsive web app for adding and tracking pending and completed daily tasks in real time.', ['JavaScript', 'CSS3', 'DOM'], 'task-manager', G + 'Daily-Task-Manager/', 'Daily-Task-Manager', ['js']],
    ['Login & Authentication UI', 'Clean authentication interface with smooth tab switching between Login and Register forms.', ['HTML5', 'CSS3', 'JavaScript'], 'login-ui', G + 'Login-Authentication-UI/', 'Login-Authentication-UI', ['js', 'html']],
    ['Temperature Converter', 'Dynamic utility for instant conversion between Celsius, Fahrenheit and Kelvin.', ['JavaScript', 'CSS3'], 'temperature', G + 'Temperature-Converter/', 'Temperature-Converter', ['js']],
    ['Content Idea Manager', 'Add, edit and delete content ideas with type tags (Video, Blog, Post), status tracking (Draft, Published, Archived) and localStorage sync.', ['HTML5', 'CSS3', 'JavaScript', 'localStorage'], 'content-idea-manager', G + 'Content-Idea-Manager/', 'Content-Idea-Manager', ['js']],
    ['Mood Journal', 'Daily mood tracker: log entries (scale 1-5 with notes), edit or delete past entries, filter by mood and persist data in localStorage.', ['HTML5', 'CSS3', 'JavaScript', 'localStorage'], 'mood-journal', G + 'Mood-Journal/', 'Mood-Journal', ['js']],
    ['Breathing Exercise Timer', 'Interactive timer guiding breathing cycles (inhale, hold, exhale) with animations, custom durations and spacebar controls.', ['HTML5', 'CSS3', 'JavaScript', 'State Logic'], 'breathing-timer', G + 'Breathing-Timer/', 'Breathing-Timer', ['js']],
    ['SecureShield - Cybersecurity Landing Page', 'Sleek dark-themed landing page for a cybersecurity agency, with a consultation audit form.', ['HTML5', 'CSS3', 'Landing page'], 'secureshield', G + 'Landing-Page/', 'Landing-Page', ['html']],
    ['NovaStyle - Product Page', 'Clean, modern e-commerce product page with custom styling, pricing, ratings and a responsive layout.', ['HTML5', 'CSS3', 'E-commerce'], 'novastyle', G + 'Product-Page/', 'Product-Page', ['html']],
    ['EdTech Landing Page', 'Responsive landing page for an education platform with a modern hero section, clean navigation and calls to action.', ['HTML5', 'CSS3', 'Responsive'], 'edtech', G + 'EdTech-Landing-Page/', 'EdTech-Landing-Page', ['html']],
    ['Interactive Calculator', 'Dark-themed web calculator built with JavaScript logic for instant mathematical operations.', ['HTML5', 'CSS3', 'JavaScript'], 'calculator', G + 'Calculator-Project/', 'Calculator-Project', ['js']],
    ['Dr. Ahmed Zewail Tribute Page', 'A respectful tribute page highlighting the achievements and legacy of Dr. Ahmed Zewail.', ['HTML5', 'CSS3'], 'tribute', G + 'Tribute-Page/', 'Tribute-Page', ['html']],
    ['Personal Portfolio (first version)', 'My first portfolio, built from scratch with HTML5 and CSS3 to showcase skills and projects.', ['HTML5', 'CSS3', 'Responsive'], 'portfolio', G + 'Portfolio/', 'Portfolio', ['html']]
  ];

  var FILTERS = [['all', 'All'], ['react', 'React'], ['js', 'JavaScript'], ['firebase', 'Firebase'], ['wordpress', 'WordPress'], ['html', 'HTML & CSS']];
  var SHOW = 6;

  var grid = document.getElementById('grid');
  var more = document.getElementById('more');
  var filtersEl = document.getElementById('filters');
  var countEl = document.getElementById('count');
  var state = { cat: 'all', expanded: false };

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  var ARROW = '<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9"/></svg>';

  function card(p, n) {
    var live = '<a href="' + esc(p[4]) + '" target="_blank" rel="noopener">Live demo ' + ARROW + '</a>';
    var code = p[5] ? '<a href="' + GH + esc(p[5]) + '" target="_blank" rel="noopener">Code</a>' : '';
    var num = (n < 9 ? '0' : '') + (n + 1);
    return '<article class="proj" style="animation-delay:' + ((n % SHOW) * 60) + 'ms">' +
      '<a class="thumb" href="' + esc(p[4]) + '" target="_blank" rel="noopener" aria-label="Open ' + esc(p[0]) + '">' +
      '<span class="idx">' + num + '</span>' + (p[7] ? '<span class="badge">FEATURED</span>' : '') +
      '<img src="images/projects/' + esc(p[3]) + '.jpg" alt="' + esc(p[0]) + ' preview" loading="lazy" width="640" height="400" onerror="this.style.display=\'none\'">' +
      '</a><div class="body"><h3>' + esc(p[0]) + '</h3><p class="desc">' + esc(p[1]) + '</p>' +
      '<p class="chips">' + p[2].map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('') + '</p>' +
      '<p class="links">' + live + code + '</p></div></article>';
  }

  function render() {
    var list = P.filter(function (p) { return state.cat === 'all' || p[6].indexOf(state.cat) > -1; });
    var visible = state.expanded ? list : list.slice(0, SHOW);
    grid.innerHTML = visible.map(function (p, i) { return card(p, P.indexOf(p)); }).join('');
    countEl.textContent = 'Showing ' + visible.length + ' of ' + list.length + ' projects';
    var canToggle = list.length > SHOW;
    more.hidden = !canToggle;
    more.textContent = state.expanded ? 'Show fewer projects' : 'Show more projects (' + (list.length - SHOW) + ')';
    more.setAttribute('aria-expanded', String(state.expanded));
    bindSpot();
  }

  filtersEl.innerHTML = FILTERS.map(function (f) {
    return '<button type="button" role="tab" data-cat="' + f[0] + '" class="' + (f[0] === 'all' ? 'on' : '') + '" aria-selected="' + (f[0] === 'all') + '">' + f[1] + '</button>';
  }).join('');
  filtersEl.addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (!b) return;
    state.cat = b.dataset.cat;
    state.expanded = false;
    filtersEl.querySelectorAll('button').forEach(function (x) {
      var on = x === b;
      x.classList.toggle('on', on);
      x.setAttribute('aria-selected', String(on));
    });
    render();
  });
  more.addEventListener('click', function () {
    state.expanded = !state.expanded;
    render();
    if (!state.expanded) document.getElementById('projects').scrollIntoView({ behavior: 'smooth' });
  });

  // mouse-follow glow on glass cards
  function bindSpot() {
    document.querySelectorAll('.spot,.proj').forEach(function (el) {
      if (el._spot) return;
      el._spot = true;
      el.addEventListener('pointermove', function (e) {
        var r = el.getBoundingClientRect();
        el.style.setProperty('--mx', (e.clientX - r.left) + 'px');
        el.style.setProperty('--my', (e.clientY - r.top) + 'px');
      });
    });
  }

  // theme
  var root = document.documentElement, tbtn = document.getElementById('theme');
  function setTheme(t) { root.dataset.theme = t; tbtn.textContent = t === 'dark' ? '🌙' : '☀️'; }
  setTheme(root.dataset.theme === 'light' ? 'light' : 'dark');
  tbtn.addEventListener('click', function () {
    var t = root.dataset.theme === 'dark' ? 'light' : 'dark';
    setTheme(t);
    try { localStorage.setItem('theme', t); } catch (e) {}
  });

  // mobile menu
  var menu = document.getElementById('menu'), burger = document.getElementById('burger');
  burger.addEventListener('click', function () { burger.setAttribute('aria-expanded', String(menu.classList.toggle('open'))); });
  menu.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') { menu.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); }
  });

  // reveal on scroll + counters
  function count(el) {
    var end = +el.dataset.count, suffix = el.dataset.suffix || '', plain = el.dataset.plain;
    var t0 = performance.now(), dur = 1300;
    (function step(t) {
      var k = Math.min((t - t0) / dur, 1), v = Math.round(end * (1 - Math.pow(1 - k, 3)));
      el.textContent = (plain ? v : v) + suffix;
      if (k < 1) requestAnimationFrame(step);
    })(t0);
  }
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add('in');
        e.target.querySelectorAll('[data-count]').forEach(count);
        io.unobserve(e.target);
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });
  } else {
    document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('in'); });
  }

  // active nav link
  var links = [].slice.call(document.querySelectorAll('#menu a'));
  var secs = links.map(function (a) { return document.querySelector(a.getAttribute('href')); });
  window.addEventListener('scroll', function () {
    var y = window.scrollY + 140, cur = -1;
    secs.forEach(function (s, i) { if (s && s.offsetTop <= y) cur = i; });
    links.forEach(function (a, i) { a.classList.toggle('active', i === cur); });
  }, { passive: true });

  render();
  bindSpot();
})();
