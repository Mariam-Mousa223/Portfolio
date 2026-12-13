const G = 'https://mariam-mousa223.github.io/';
const P = [
['JobSphere','React job portal with state-based navigation, simulated data loading, search and filters.',['React','JavaScript'],'jobsphere',G+'ELITE-Task5/'],
['Firebase Web App','Sign in / sign up, protected dashboard and task CRUD synced with Firestore.',['Firebase Auth','Firestore','JavaScript'],'firebase-app',G+'Firebase-Web-App/'],
['Velora Fashion Store','WordPress e-commerce store with custom branding, WhatsApp ordering and an SEO blog.',['WordPress','E-commerce','SEO'],'velora','https://fashionstore1903.wordpress.com',1],
['Bookmark Hub','Bookmark manager with tags, search, filters and keyboard shortcuts.',['JavaScript','DOM'],'bookmark-hub',G+'BookMark/'],
['Sales Analytics Dashboard','Dashboard showing sales metrics and a revenue breakdown.',['HTML5','CSS3'],'dashboard',G+'Sales-Analytics-Dashboard/'],
['Ras El Hekma Tourism Website','Multi-page responsive tourism website with custom navigation.',['HTML5','CSS3','Responsive'],'ras-el-hekma',G+'Ras-El-Hekma-Project./'],
['Daily Task Manager','Add and track pending and completed daily tasks.',['JavaScript','DOM'],'task-manager',G+'Daily-Task-Manager/'],
['Login & Authentication UI','Login and register forms with smooth tab switching.',['HTML5','CSS3','JavaScript'],'login-ui',G+'Login-Authentication-UI/'],
['Temperature Converter','Instant conversion between Celsius, Fahrenheit and Kelvin.',['JavaScript'],'temperature',G+'Temperature-Converter/'],
['Content Idea Manager','Add, edit and delete content ideas with type and status tags, saved in localStorage.',['JavaScript','localStorage'],'content-idea-manager',G+'Content-Idea-Manager/'],
['Mood Journal','Daily mood log with notes, filters and localStorage persistence.',['JavaScript','localStorage'],'mood-journal',G+'Mood-Journal/'],
['Breathing Exercise Timer','Guided breathing cycles with animation and custom durations.',['JavaScript','CSS3'],'breathing-timer',G+'Breathing-Timer/'],
['SecureShield','Dark landing page for a cybersecurity agency with an audit request form.',['Landing page','CSS3'],'secureshield',G+'Landing-Page/'],
['NovaStyle Product Page','Responsive e-commerce product page with pricing and ratings.',['HTML5','CSS3'],'novastyle',G+'Product-Page/'],
['EdTech Landing Page','Landing page for an education platform with hero and calls to action.',['HTML5','CSS3'],'edtech',G+'EdTech-Landing-Page/'],
['Interactive Calculator','Dark-themed calculator with JavaScript logic.',['JavaScript','CSS3'],'calculator',G+'Calculator-Project/'],
['Dr. Ahmed Zewail Tribute Page','A tribute page about the achievements of Dr. Ahmed Zewail.',['HTML5','CSS3'],'tribute',G+'Tribute-Page/'],
['Personal Portfolio (first version)','My first portfolio, built from scratch with HTML5 and CSS3.',['HTML5','CSS3'],'portfolio',G+'Portfolio/']
];
const SHOW = 6, grid = document.getElementById('grid'), more = document.getElementById('more');
const esc = s => s.replace(/&/g,'&amp;');
grid.innerHTML = P.map(([t,d,tags,img,live,noCode],i) => {
  const repo = noCode ? '' : `<a href="${live.replace('mariam-mousa223.github.io/','github.com/Mariam-Mousa223/').replace('https://mariam','https://mariam')}" target="_blank" rel="noopener">Code</a>`;
  return `<article class="proj"${i>=SHOW?' hidden':''}>
    <img src="images/projects/${img}.jpg" alt="${esc(t)} preview" loading="lazy">
    <div><h3>${esc(t)}</h3><p>${esc(d)}</p>
    <p class="chips">${tags.map(x=>`<span>${esc(x)}</span>`).join('')}</p>
    <p class="links"><a href="${live}" target="_blank" rel="noopener">Live demo</a>${repo}</p></div></article>`;
}).join('');
let open = false;
more.addEventListener('click', () => {
  open = !open;
  grid.querySelectorAll('.proj').forEach((el,i) => { if (i >= SHOW) el.hidden = !open; });
  more.textContent = open ? 'Show fewer projects' : 'Show more projects';
});
const root = document.documentElement, tbtn = document.getElementById('theme');
const setTheme = t => { root.dataset.theme = t; tbtn.textContent = t === 'dark' ? '🌙' : '☀️'; };
let saved = null; try { saved = localStorage.getItem('theme'); } catch (e) {}
setTheme(saved || 'dark');
tbtn.addEventListener('click', () => {
  const t = root.dataset.theme === 'dark' ? 'light' : 'dark';
  setTheme(t); try { localStorage.setItem('theme', t); } catch (e) {}
});
const menu = document.getElementById('menu'), burger = document.getElementById('burger');
burger.addEventListener('click', () => burger.setAttribute('aria-expanded', menu.classList.toggle('open')));
menu.addEventListener('click', e => { if (e.target.tagName === 'A') { menu.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); } });
