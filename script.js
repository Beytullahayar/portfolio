document.documentElement.classList.add('js');

// splash screen
const splash = document.getElementById('splash');
function hideSplash() { splash.classList.add('hide'); }
window.addEventListener('load', function () { setTimeout(hideSplash, 1300); });
setTimeout(hideSplash, 3000); // safety if load never fires

// light / dark theme
const root = document.documentElement;
const themeBtn = document.getElementById('theme');
let saved = null;
try { saved = localStorage.getItem('theme'); } catch (e) {}
if (saved === 'light') root.setAttribute('data-theme', 'light');

function syncIcon() {
  themeBtn.textContent = root.getAttribute('data-theme') === 'light' ? '☾' : '☀';
}
syncIcon();
themeBtn.addEventListener('click', function () {
  const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
  if (next === 'light') { root.setAttribute('data-theme', 'light'); }
  else { root.removeAttribute('data-theme'); }
  try { localStorage.setItem('theme', next); } catch (e) {}
  syncIcon();
});

// bilingual language switcher (EN / TR)
const translations = {
  en: {
    splash: 'Portfolio loading',
    nav_home: 'Home',
    nav_work: 'Work',
    nav_exp: 'Experience',
    nav_cv: 'Resume',
    nav_contact: 'Contact',
    hero_label: 'Frontend & Web Engineering · Remote',
    hero_sub: 'UI Engineer & Web Builder',
    hero_lead: "I'm Beytullah Ayar, a Web Design and Coding student at Bingöl University and frontend developer. I design, engineer, and deploy fast, luxury responsive websites, real-time web applications, and custom digital solutions for commercial businesses remotely.",
    btn_cv: 'Download CV',
    btn_projects: 'View projects',
    badge_chip: 'Luxury web & real-time systems · Remote',
    stat_projects: 'Live & Production Projects',
    stat_certs: 'Certifications',
    stat_client: 'Commercial Client',
    work_label: 'Selected works',
    work_title: 'Portfolio Showcase',
    work_desc: 'Explore my projects, certifications and technical skills.',
    tab_projects: 'Projects',
    tab_certs: 'Certificates',
    tab_stack: 'Tech Stack',
    p1_title: 'Yeşilçam Patisserie — Real-Time QR Table Ordering & POS System',
    p1_what: 'QR table ordering, live kitchen display, and waiter management system built for a 13-table patisserie in Den Haag, Netherlands.',
    p1_desc: 'Built a real-time hospitality workflow running in live production. Customers scan table-specific QR codes (13 tables) to browse the menu, place orders, call a waiter, or request the bill. Orders push instantly to the Kitchen Display with audio alerts and status tracking (Preparing / Ready), while waiters manage table statuses, service delivery, and daily product sales reports.',
    p1_foot: 'Live in Production · Den Haag, NL (Client System)',
    p2_title: 'Yeşilçam Patisserie — Multilingual Web Platform, Reservation & Baklava Order System',
    p2_what: 'Trilingual (TR / NL / EN) luxury commercial web application featuring dynamic Euro pricing, table reservations, and WhatsApp/Outlook order automation.',
    p2_desc: 'Designed and built a custom luxury web application for Yeşilçam Patisserie in Den Haag. Features instant TR/NL/EN language switching, live opening-hour status, an interactive Baklava & Dessert order calculator with automated Euro (€) pricing, a Breakfast & Table Reservation module, and one-click order/booking dispatch via WhatsApp and Outlook.',
    p2_foot: 'Live in Production · Den Haag, NL (Client Project)',
    p3_title: 'Yeşilçam Patisserie — Official Restaurant Website',
    p3_what: 'Fully responsive luxury business website with a dark glass-style design for a patisserie in Den Haag.',
    p3_desc: 'Built remotely for a client and in active use today. Handled the layout, frontend development, and deployment of the main restaurant website presenting the menu and brand online.',
    p4_title: 'Design Token MCP (Live Theme Engine)',
    p4_what: 'AI-integrated live theme engine powered by Model Context Protocol.',
    p4_desc: 'Built a modular Node.js Model Context Protocol (MCP) server connecting AI assistants (VS Code / Claude) directly to a live web preview to inspect, generate, and update design tokens (tokens.json & tokens.css) in real time.',
    p5_title: 'Aura Islam — Islamic Companion & Prayer Times Web App',
    p5_what: 'Mobile-first Islamic lifestyle web app featuring live prayer countdowns, Hijri calendar integration, Qibla finder, and Dhikr counter.',
    p5_desc: 'Designed and built a sleek, glassmorphic mobile-first web application displaying location-based daily prayer times, real-time countdown progress bars, dual Gregorian/Hijri dates, Qibla direction tools, and an interactive Dhikr counter.',
    p6_title: 'STORE.IO — Editorial E-Commerce Storefront',
    p6_what: 'Minimalist luxury e-commerce catalog featuring category filtering, persistent shopping cart, and clean editorial UI.',
    p6_desc: 'Developed a high-contrast e-commerce web storefront with dynamic category filtering (Electronics, Apparel, Software), interactive product catalog, cart state management, and responsive layout.',
    p7_title: 'Weather App — React & Vite Edition',
    p7_what: 'Modern weather dashboard with live data, a bilingual interface and a 5-day forecast.',
    p7_desc: 'Built with React and Vite. Displays live weather by city with feels-like temperature, humidity, wind and pressure metrics, a 5-day forecast and an EN/TR interface, deployed on GitHub Pages.',
    p8_title: 'Currency Converter',
    p8_what: 'Convert currencies with live daily exchange rates.',
    p8_desc: 'Fetches live exchange rates from a REST API and calculates conversions based on the entered amount and selected currencies, with input validation.',
    link_demo: 'Live demo',
    link_source: 'Source code',
    link_code: 'Code',
    c1_title: 'Official Business Opening & Trade Certificate (IT & Software)',
    c1_sub: 'T.C. Ministry of National Education · Jun 2025',
    c3_title: 'Anthropic Claude Course Completion',
    c3_sub: 'BTK Academy · Oct 2026',
    c4_title: 'ChatGPT Course Completion',
    c4_sub: 'BTK Academy · Oct 2026',
    c5_title: 'Gamma AI Course Completion',
    c5_sub: 'BTK Academy · Oct 2026',
    c6_title: 'Artificial Intelligence Applications Course Completion',
    c6_sub: 'BTK Academy · Dec 2026',
    stack_net: 'Network cabling',
    exp_label: 'Career path',
    exp_title: 'Experience and Education',
    e1_title: 'Freelance Web & Systems Developer',
    e1_desc: 'Sep 2026 – Present · Remote<br>Built and maintain a live real-time QR table ordering, kitchen display and POS system for a 13-table patisserie in Den Haag, along with a trilingual (TR / NL / EN) luxury reservation and order web platform.',
    e2_title: 'Bingöl University',
    e2_desc: 'Sep 2026 – Jun 2028<br>Associate degree, Web Design and Coding.',
    e3_title: 'Official Business Opening & Trade Certificate',
    e3_desc: 'Jun 2025<br>IT & Software, T.C. Ministry of National Education.',
    e4_title: 'IT Support / Help Desk Intern',
    e4_desc: 'Sep 2024 – Jun 2025 · Teknofix, Istanbul<br>Help desk and field support, hardware troubleshooting, network cabling, Windows support.',
    e5_title: 'Information Technologies – Software',
    e5_desc: 'Sep 2023 – Jun 2025<br>Şehit Yüzbaşı Yusuf Kenan Vocational and Technical Anatolian High School',
    cv_label: 'Resume',
    cv_title: 'Curriculum Vitae',
    btn_cv_pdf: 'Download CV (PDF)',
    contact_label: 'Contact',
    contact_title: "Let's talk",
    contact_desc: "Have a project in mind? Tell me what you need and let's build it.",
    form_title: 'Send a message',
    form_name: 'Your name',
    form_msg: 'Message',
    btn_mail: 'Send via Mail',
    btn_gmail: 'Send via Gmail',
    connect_title: 'Connect',
    insta_sub: '@beytullah.dev · Developer & digital studio',
    cv_sub: 'Download PDF'
  },
  tr: {
    splash: 'Portfolyo yükleniyor',
    nav_home: 'Ana Sayfa',
    nav_work: 'Projeler',
    nav_exp: 'Deneyim',
    nav_cv: 'Özgeçmiş',
    nav_contact: 'İletişim',
    hero_label: 'Frontend & Web Geliştirme · Remote',
    hero_sub: 'UI Mühendisi & Web Geliştirici',
    hero_lead: 'Ben Beytullah Ayar; Bingöl Üniversitesi Web Tasarımı ve Kodlama öğrencisi ve frontend geliştiricisiyim. Ticari işletmeler için uzaktan (remote) hızlı, lüks ve duyarlı web siteleri, gerçek zamanlı web uygulamaları ve özel dijital çözümler geliştiriyorum.',
    btn_cv: 'CV İndir',
    btn_projects: 'Projeleri gör',
    badge_chip: 'Lüks web & gerçek zamanlı sistemler · Remote',
    stat_projects: 'Canlı & Yayındaki Projeler',
    stat_certs: 'Sertifikalar',
    stat_client: 'Ticari Müşteri',
    work_label: 'Seçilmiş işler',
    work_title: 'Portfolyo Vitrini',
    work_desc: 'Projelerimi, sertifikalarımı ve teknik yetkinliklerimi inceleyin.',
    tab_projects: 'Projeler',
    tab_certs: 'Sertifikalar',
    tab_stack: 'Teknolojiler',
    p1_title: 'Yeşilçam Patisserie — Gerçek Zamanlı QR Masa Sipariş & POS Sistemi',
    p1_what: 'Den Haag (Hollanda) konumundaki 13 masalı bir pastane için geliştirilen QR masa sipariş, canlı mutfak ekranı ve garson yönetim sistemi.',
    p1_desc: 'Aktif olarak canlı üretimde çalışan gerçek zamanlı restoran iş akışı. Müşteriler masaya özel QR kodları (13 masa) okutarak menüyü inceler, sipariş verir, garson çağırır veya hesap ister. Siparişler sesli uyarı ve durum takibiyle (Hazırlanıyor / Hazır) anında Mutfak Ekranına düşer; garsonlar masa durumlarını ve günlük ürün satış raporlarını yönetir.',
    p1_foot: 'Canlı Kullanımda · Den Haag, NL (Müşteri Sistemi)',
    p2_title: 'Yeşilçam Patisserie — Çok Dilli Web Platformu, Rezervasyon & Baklava Sipariş Sistemi',
    p2_what: 'Dinamik Euro fiyatlandırma, masa rezervasyonu ve WhatsApp/Outlook sipariş otomasyonu sunan üç dilli (TR / NL / EN) lüks ticari web uygulaması.',
    p2_desc: 'Den Haag konumundaki Yeşilçam Patisserie için özel olarak tasarlanıp geliştirilen lüks web uygulaması. Anlık TR/NL/EN dil değişimi, canlı açık/kapalı saat durumu, otomatik Euro (€) fiyat hesaplamalı Baklava & Tatlı sipariş modülü, Kahvaltı & Masa Rezervasyonu ve tek tıkla WhatsApp/Outlook sipariş iletimi içerir.',
    p2_foot: 'Canlı Kullanımda · Den Haag, NL (Müşteri Projesi)',
    p3_title: 'Yeşilçam Patisserie — Resmi Restoran Web Sitesi',
    p3_what: 'Den Haag konumundaki pastane için koyu cam (glass) tasarımlı, tamamen duyarlı lüks kurumsal web sitesi.',
    p3_desc: 'Gerçek bir müşteri için uzaktan geliştirildi ve aktif olarak yayında. Menüyü ve markayı çevrimiçi sunan ana web sitesinin düzeni, frontend geliştirmesi ve yayına alınması süreçlerini yürüttüm.',
    p4_title: 'Design Token MCP (Canlı Tema Motoru)',
    p4_what: 'Model Context Protocol ile güçlendirilmiş yapay zeka entegreli canlı tema motoru.',
    p4_desc: 'Yapay zeka asistanlarını (VS Code / Claude) doğrudan canlı bir web önizlemesine bağlayarak tasarım tokenlarını (tokens.json ve tokens.css) gerçek zamanlı inceleyen, üreten ve güncelleyen modüler Node.js MCP sunucusu.',
    p5_title: 'Aura Islam — Namaz Vakitleri & Günlük Yaşam Web Uygulaması',
    p5_what: 'Canlı vakit geri sayımı, Hicri takvim entegrasyonu, kıble bulucu ve zikirmatik içeren mobil öncelikli web uygulaması.',
    p5_desc: 'Konuma dayalı günlük namaz vakitlerini, gerçek zamanlı geri sayım çubuklarını, Miladi/Hicri tarihleri, kıble yönü araçlarını ve etkileşimli zikirmatiği sunan cam (glassmorphic) tasarımlı mobil öncelikli web uygulaması.',
    p6_title: 'STORE.IO — Editoryal E-Ticaret Vitrini',
    p6_what: 'Kategori filtreleme, kalıcı alışveriş sepeti ve sade arayüz sunan minimalist lüks e-ticaret kataloğu.',
    p6_desc: 'Dinamik kategori filtreleme (Elektronik, Giyim, Yazılım), etkileşimli ürün kataloğu, sepet durum yönetimi ve duyarlı yerleşime sahip yüksek kontrastlı e-ticaret mağaza arayüzü.',
    p7_title: 'Hava Durumu Uygulaması — React & Vite Sürümü',
    p7_what: 'Canlı veriler, çift dilli arayüz ve 5 günlük tahmin sunan modern hava durumu paneli.',
    p7_desc: 'React ve Vite ile sıfırdan geliştirildi. Şehre göre anlık hava durumunu hissedilen sıcaklık, nem, rüzgar ve basınç verileriyle, 5 günlük tahmin ve EN/TR arayüzüyle sunar; GitHub Pages üzerinde yayındadır.',
    p8_title: 'Döviz Çevirici',
    p8_what: 'Güncel günlük kurlarla anlık döviz çevirme aracı.',
    p8_desc: 'REST API üzerinden canlı döviz kurlarını çeker; girilen tutar ve seçilen iki para birimine göre giriş doğrulaması yaparak hesaplama gerçekleştirir.',
    link_demo: 'Canlı demo',
    link_source: 'Kaynak kodu',
    link_code: 'Kod',
    c1_title: 'İş Yeri Açma ve Ustalık Belgesi (Bilişim Teknolojileri ve Yazılım)',
    c1_sub: 'T.C. Millî Eğitim Bakanlığı · Haz 2025',
    c3_title: 'Anthropic Claude Eğitimi Tamamlama Sertifikası',
    c3_sub: 'BTK Akademi · Eki 2026',
    c4_title: 'ChatGPT Eğitimi Tamamlama Sertifikası',
    c4_sub: 'BTK Akademi · Eki 2026',
    c5_title: 'Gamma AI Eğitimi Tamamlama Sertifikası',
    c5_sub: 'BTK Akademi · Eki 2026',
    c6_title: 'Yapay Zeka Uygulamaları Eğitimi Tamamlama Sertifikası',
    c6_sub: 'BTK Akademi · Ara 2026',
    stack_net: 'Ağ kablolama',
    exp_label: 'Kariyer yolu',
    exp_title: 'Deneyim ve Eğitim',
    e1_title: 'Serbest Web & Sistem Geliştirici',
    e1_desc: 'Eyl 2026 – Günümüz · Remote<br>Den Haag konumundaki 13 masalı bir pastane için canlı gerçek zamanlı QR masa sipariş, mutfak ekranı ve POS sistemi ile üç dilli (TR / NL / EN) lüks rezervasyon ve sipariş web platformunu geliştirdim ve sürdürüyorum.',
    e2_title: 'Bingöl Üniversitesi',
    e2_desc: 'Eyl 2026 – Haz 2028<br>Ön Lisans, Web Tasarımı ve Kodlama.',
    e3_title: 'İş Yeri Açma ve Ustalık Belgesi',
    e3_desc: 'Haz 2025<br>Bilişim Teknolojileri & Yazılım, T.C. Millî Eğitim Bakanlığı.',
    e4_title: 'BT Destek / Yardım Masası Stajyeri',
    e4_desc: 'Eyl 2024 – Haz 2025 · Teknofix, İstanbul<br>Yardım masası ve saha desteği, donanım sorun giderme, ağ kablolama, Windows desteği.',
    e5_title: 'Bilişim Teknolojileri – Yazılım',
    e5_desc: 'Eyl 2023 – Haz 2025<br>Şehit Yüzbaşı Yusuf Kenan Mesleki ve Teknik Anadolu Lisesi',
    cv_label: 'Özgeçmiş',
    cv_title: 'Curriculum Vitae / Özgeçmiş',
    btn_cv_pdf: 'CV İndir (PDF)',
    contact_label: 'İletişim',
    contact_title: 'İletişime geçin',
    contact_desc: 'Aklınızda bir proje mi var? İhtiyacınızı anlatın, birlikte inşa edelim.',
    form_title: 'Mesaj gönder',
    form_name: 'Adınız',
    form_msg: 'Mesajınız',
    btn_mail: 'Mail ile Gönder',
    btn_gmail: 'Gmail ile Gönder',
    connect_title: 'Bağlantılar',
    insta_sub: '@beytullah.dev · Geliştirici & dijital stüdyo',
    cv_sub: 'PDF İndir'
  }
};

const langToggleBtn = document.getElementById('lang-toggle');
const cvEn = document.getElementById('cv-en');
const cvTr = document.getElementById('cv-tr');
const cvDownloadLinks = document.querySelectorAll('.cv-download');
let currentLang = 'en';
try {
  const savedLang = localStorage.getItem('lang');
  if (savedLang === 'tr' || savedLang === 'en') currentLang = savedLang;
} catch (e) {}

function applyLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  const dict = translations[lang];

  document.querySelectorAll('[data-i18n]').forEach(function (el) {
    const key = el.dataset.i18n;
    if (dict[key]) el.innerHTML = dict[key];
  });

  if (langToggleBtn) langToggleBtn.textContent = lang === 'en' ? 'TR' : 'EN';
  if (cvEn && cvTr) {
    cvEn.style.display = lang === 'en' ? 'block' : 'none';
    cvTr.style.display = lang === 'tr' ? 'block' : 'none';
  }
  cvDownloadLinks.forEach(function (a) {
    a.setAttribute('href', lang === 'tr' ? 'Beytullah Ayar - Ozgecmis.pdf' : 'Beytullah Ayar - Curriculum Vitae.pdf');
  });

  try { localStorage.setItem('lang', lang); } catch (e) {}
}

applyLanguage(currentLang);
if (langToggleBtn) {
  langToggleBtn.addEventListener('click', function () {
    applyLanguage(currentLang === 'en' ? 'tr' : 'en');
  });
}

// showcase tabs
const tabButtons = document.querySelectorAll('.tabs button');
const panels = document.querySelectorAll('.panel');
tabButtons.forEach(function (btn) {
  btn.addEventListener('click', function () {
    tabButtons.forEach(function (b) { b.classList.remove('on'); });
    panels.forEach(function (p) { p.classList.remove('on'); });
    btn.classList.add('on');
    const shown = document.getElementById(btn.dataset.tab);
    shown.classList.add('on');
    stagger(shown);
  });
});

// contact form: split between Mail app (iCloud) and Gmail web
const mailForm = document.getElementById('mail-form');
const btnIcloud = document.getElementById('send-icloud');
const btnGmail = document.getElementById('send-gmail');

function openMailProvider(provider) {
  if (!mailForm || !mailForm.reportValidity()) return;
  const name = document.getElementById('f-name').value.trim();
  const msg = document.getElementById('f-msg').value.trim();
  const subject = encodeURIComponent((currentLang === 'tr' ? 'Portfolyo mesajı: ' : 'Portfolio message from ') + name);
  const body = encodeURIComponent(msg + '\n\n' + name);

  if (provider === 'gmail') {
    window.open('https://mail.google.com/mail/?view=cm&fs=1&to=beytullahayr12@gmail.com&su=' + subject + '&body=' + body, '_blank', 'noopener');
  } else {
    window.location.href = 'mailto:beytullah.devv@icloud.com?subject=' + subject + '&body=' + body;
  }
}

if (mailForm) {
  mailForm.addEventListener('submit', function (e) {
    e.preventDefault();
    openMailProvider('icloud');
  });
}
if (btnIcloud) {
  btnIcloud.addEventListener('click', function () { openMailProvider('icloud'); });
}
if (btnGmail) {
  btnGmail.addEventListener('click', function () { openMailProvider('gmail'); });
}

// fade sections in while scrolling
const observer = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(function (el) { observer.observe(el); });

// photos: use every photo that loads, show initials only if none of them do
const swing = document.getElementById('swing');
const avatar = document.getElementById('avatar');
const photoList = ['photos/profile.jpg', 'photos/profile2.jpg'];
let workingPhotos = [];
let photoIndex = 0;

function initialsFallback() {
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 110 110"><rect width="110" height="110" fill="#2a2a31"/>' +
    '<text x="55" y="68" font-size="40" font-weight="700" text-anchor="middle" fill="#f3f3f5" font-family="sans-serif">BA</text></svg>';
  avatar.src = 'data:image/svg+xml,' + encodeURIComponent(svg);
}

if (avatar) {
  const found = [];
  let pending = photoList.length;
  photoList.forEach(function (src, i) {
    const img = new Image();
    function done() {
      pending--;
      if (pending === 0) {
        workingPhotos = found.filter(Boolean);
        if (workingPhotos.length === 0) initialsFallback();
        else avatar.src = workingPhotos[0];
      }
    }
    img.onload = function () { found[i] = src; done(); };
    img.onerror = done;
    img.src = src;
  });
}

// hanging badge: drag it with the mouse or finger, it swings back like a real lanyard
if (swing) {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const wrap = swing.parentElement;
  let angle = 0;
  let vel = reduced ? 0 : 1.2;
  let hover = 0;
  let dragging = false, moved = 0, startX = 0, startY = 0;

  function pivot() {
    const r = wrap.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top };
  }

  function angleFromPointer(e) {
    const p = pivot();
    const dx = e.clientX - p.x;
    const dy = Math.max(e.clientY - p.y, 120);
    const a = -Math.atan(dx / dy) * 180 / Math.PI;
    return Math.max(-40, Math.min(40, a));
  }

  function tick() {
    if (!dragging) {
      vel += (hover - angle) * 0.02;
      vel *= reduced ? 0.9 : 0.975;
      angle += vel;
    }
    swing.style.transform = 'rotate(' + angle + 'deg)';
    requestAnimationFrame(tick);
  }

  function swapPhoto() {
    if (workingPhotos.length < 2) return;
    photoIndex = (photoIndex + 1) % workingPhotos.length;
    avatar.src = workingPhotos[photoIndex];
  }

  swing.addEventListener('pointerdown', function (e) {
    dragging = true;
    moved = 0;
    startX = e.clientX;
    startY = e.clientY;
    swing.classList.add('drag');
    swing.setPointerCapture(e.pointerId);
  });

  swing.addEventListener('pointermove', function (e) {
    if (!dragging) return;
    moved = Math.max(moved, Math.hypot(e.clientX - startX, e.clientY - startY));
    const target = angleFromPointer(e);
    vel = (target - angle) * 0.6;
    angle = target;
  });

  function release() {
    if (!dragging) return;
    dragging = false;
    swing.classList.remove('drag');
    if (moved < 6) swapPhoto();
  }
  swing.addEventListener('pointerup', release);
  swing.addEventListener('pointercancel', release);

  swing.addEventListener('pointerenter', function (e) {
    if (e.pointerType === 'mouse' && !dragging) vel += (Math.random() > 0.5 ? 1 : -1) * 2.5;
  });

  document.addEventListener('pointermove', function (e) {
    if (dragging || e.pointerType === 'touch') return;
    const p = pivot();
    hover = Math.max(-12, Math.min(12, -(e.clientX - p.x) / window.innerWidth * 24));
  });

  tick();
}

// certificates: click to enlarge, close with X, backdrop click or Esc
const lightbox = document.getElementById('lightbox');
if (lightbox) {
  const lbImg = lightbox.querySelector('img');
  function closeLb() { lightbox.classList.remove('open'); document.body.style.overflow = ''; }
  document.querySelectorAll('.cert').forEach(function (fig) {
    fig.addEventListener('click', function () {
      lbImg.src = fig.dataset.full;
      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });
  lightbox.addEventListener('click', function (e) {
    if (e.target === lightbox || e.target.id === 'lb-close') closeLb();
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeLb(); });
}

document.getElementById('year').textContent = new Date().getFullYear();

// page views: every menu link opens its own page with a transition
const viewNames = ['home', 'work', 'experience', 'resume', 'contact'];
const viewEls = Array.from(document.querySelectorAll('.view'));
const navLinks = document.querySelectorAll('.nav nav a');
const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let currentView = null, viewTimer = null;

function viewOf(el) { return el.dataset.view || el.id; }

function stagger(box) {
  box.querySelectorAll('.card, .cert, .tiles > div').forEach(function (el, i) {
    el.classList.remove('pop');
    void el.offsetWidth;
    el.style.setProperty('--i', i);
    el.classList.add('pop');
  });
}

function showView(name) {
  if (viewNames.indexOf(name) < 0) name = 'home';
  if (name === currentView) return;
  clearTimeout(viewTimer);
  const prev = viewEls.filter(function (el) { return viewOf(el) === currentView; });
  const next = viewEls.filter(function (el) { return viewOf(el) === name; });
  function enter() {
    viewEls.forEach(function (el) { el.classList.remove('active', 'leaving'); });
    next.forEach(function (el) { el.classList.add('active'); });
    currentView = name;
    window.scrollTo(0, 0);
    navLinks.forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === '#' + name); });
    if (name === 'work') stagger(document.querySelector('.panel.on'));
  }
  if (prev.length && !calm) {
    prev.forEach(function (el) { el.classList.add('leaving'); });
    viewTimer = setTimeout(enter, 250);
  } else { enter(); }
}

document.addEventListener('click', function (e) {
  const a = e.target.closest('a[href^="#"]');
  if (!a) return;
  const name = a.getAttribute('href').slice(1);
  if (viewNames.indexOf(name) < 0) return;
  e.preventDefault();
  if (location.hash.slice(1) !== name) location.hash = name; else showView(name);
});
window.addEventListener('hashchange', function () { showView(location.hash.slice(1)); });
showView(location.hash.slice(1));

// glow follows the mouse
document.addEventListener('pointermove', function (e) {
  root.style.setProperty('--mx', e.clientX + 'px');
  root.style.setProperty('--my', e.clientY + 'px');
});