'use strict';

const site = {
  name: 'Momokoro Academy',
  official2: 'Momokoro Comprehensive School',
  motto: 'Strive for Excellence',
  motto2: 'Education For Excellence',
  founded: '2005',
  students: 'Over 800 students',
  levels: 'Pre-Primary · Primary · Junior School',
  phones: [
    '+254 724 614 748',
    '+254 722 263 884',
    '+254 724 826 539',
    '+254 728 428 598',
  ],
  email: 'info@momokoroacademy.sc.ke',
  address: 'Isebania Town, Bukira West Location, Kehancha Division, Kuria West Constituency, Migori County, Kenya',
  postal: 'P.O. Box 52, Isebania',
  gps: '-1.236446, 34.479456',
  map: 'https://www.google.com/maps?q=-1.236446%2C34.479456&output=embed',
  mapLink: 'https://www.google.com/maps/search/?api=1&query=-1.236446%2C34.479456',
  facebookPage: 'https://www.facebook.com/search/top?q=Momokoro%20Academy%20Isibania',
  facebookGroup: 'https://www.facebook.com/search/groups?q=Momokoro%20Academy%20Community%20Group',
  interview: '8:30 AM – 3:30 PM',
};

const nav = [
  ['/', 'Home'],
  ['/about.html', 'About & Leadership'],
  ['/academics.html', 'Academics'],
  ['/boarding-life.html', 'Boarding & Life'],
  ['/admissions-careers.html', 'Admissions & Careers'],
  ['/contact.html', 'Contact'],
];

function num(phone) { return phone.replace(/\s/g, ''); }
function wa(number, message) { return 'https://wa.me/' + num(number).replace('+', '') + '?text=' + encodeURIComponent(message); }

const iconPaths = {
  book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 5.5v15"/><path d="M9 7h7"/>',
  laptop: '<rect x="4" y="5" width="16" height="11" rx="1.5"/><path d="M2 19h20"/>',
  language: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3c3 3 3 15 0 18"/><path d="M12 3c-3 3-3 15 0 18"/>',
  people: '<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><circle cx="17" cy="9" r="2.5"/><path d="M16 20c0-2.5 1-4 3-4s2 1.5 2 4"/>',
  shield: '<path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z"/><path d="M9 12l2 2 4-4"/>',
  award: '<circle cx="12" cy="8" r="5"/><path d="M8.5 12 7 21l5-3 5 3-1.5-9"/>',
  trophy: '<path d="M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M7 6H4v2a4 4 0 0 0 3 3.9"/><path d="M17 6h3v2a4 4 0 0 1-3 3.9"/><path d="M12 14v4"/><path d="M9 20h6"/>',
  bed: '<path d="M3 18V8"/><path d="M3 12h18v6"/><path d="M21 18v-4a2 2 0 0 0-2-2H7"/><circle cx="7" cy="10" r="2"/>',
  meal: '<path d="M5 3v7a3 3 0 0 0 6 0V3"/><path d="M8 3v18"/><path d="M17 3v18"/><path d="M17 3c2.5 1.5 3 4 3 7h-3"/>',
  music: '<path d="M9 18V5l10-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="16" cy="16" r="3"/>',
  pin: '<path d="M12 21s7-6 7-11a7 7 0 1 0-14 0c0 5 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  phone: '<path d="M6 3h4l2 5-2.5 1.5a13 13 0 0 0 5 5L16 12l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 4 5a2 2 0 0 1 2-2z"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/><path d="M3 12h18"/>',
  file: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v5h4"/><path d="M9 13h6"/><path d="M9 17h6"/>',
  check: '<path d="M5 12l4 4L19 6"/>',
  arrow: '<path d="M5 12h14"/><path d="M13 6l6 6-6 6"/>',
};

function icon(name, className) {
  const cls = className || 'icon';
  return '<svg class="' + cls + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (iconPaths[name] || '') + '</svg>';
}

function topbar() {
  return [
    '<div class="topbar"><div class="container topbar__inner">',
    '  <a class="topbar__item" href="tel:' + num(site.phones[0]) + '">' + icon('phone') + '<span>' + site.phones[0] + '</span></a>',
    '  <a class="topbar__item" href="mailto:' + site.email + '">' + icon('mail') + '<span>' + site.email + '</span></a>',
    '</div></div>',
  ].join('\n');
}

function header() {
  const links = nav.map(([href, label]) => '      <a href="' + href + '">' + label + '</a>').join('\n');
  return [
    '<a class="skip-link" href="#main">Skip to content</a>',
    '<header class="site-header"><div class="container header__inner">',
    '  <a class="brand" href="/" aria-label="' + site.name + ' home">',
    '    <span class="brand__mark" aria-hidden="true">MA</span>',
    '    <span class="brand__text"><strong>' + site.name + '</strong><small>' + site.motto + '</small></span>',
    '  </a>',
    '  <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="site-nav"><span></span><span></span><span></span><span class="sr-only">Menu</span></button>',
    '  <nav class="site-nav" id="site-nav" aria-label="Main navigation">',
    links,
    '    <a class="nav-wa" href="' + wa(site.phones[0], 'Hello Momokoro Academy, I would like to enquire about admission.') + '" target="_blank" rel="noopener noreferrer">Enquire on WhatsApp</a>',
    '  </nav>',
    '</div></header>',
  ].join('\n');
}

function footer() {
  const links = nav.map(([href, label]) => '      <a href="' + href + '">' + label + '</a>').join('\n');
  const phones = site.phones.map(function (p) {
    return '      <a href="tel:' + num(p) + '">' + p + '</a>';
  }).join('\n');
  return [
    '<footer class="site-footer"><div class="container footer__grid">',
    '  <div><a class="footer-brand" href="/">' + site.name + '</a><p>' + site.motto2 + '</p><p class="footer__note">Established ' + site.founded + ' · ' + site.students + ' · Day & Boarding · Isebania, Migori County.</p></div>',
    '  <div><h2 class="footer__title">Explore</h2>' + links + '</div>',
    '  <div><h2 class="footer__title">Find us</h2><p>' + site.address + '</p><p>' + site.postal + '</p><p>GPS ' + site.gps + '</p><a href="' + site.mapLink + '" target="_blank" rel="noopener noreferrer">Open in Google Maps ' + icon('arrow', 'icon icon--inline') + '</a></div>',
    '  <div><h2 class="footer__title">Contact</h2>' + phones + '<a href="mailto:' + site.email + '">' + site.email + '</a><a href="' + site.facebookPage + '" target="_blank" rel="noopener noreferrer">Facebook page ' + icon('arrow', 'icon icon--inline') + '</a><a href="/admissions-careers.html">Admissions & careers ' + icon('arrow', 'icon icon--inline') + '</a></div>',
    '</div><div class="container footer__bottom">',
    '  <p>&copy; <span data-year>2026</span> ' + site.name + '. All rights reserved.</p>',
    '  <p class="footer__credit">Designed and developed by <a href="https://www.thomashondochacha.co.ke" target="_blank" rel="noopener noreferrer">Thomas Hondo Chacha</a></p>',
    '</div></footer>',
    '<a class="whatsapp-float" href="' + wa(site.phones[0], 'Hello Momokoro Academy, I would like to enquire about admission and boarding.') + '" target="_blank" rel="noopener noreferrer" aria-label="Chat with Momokoro Academy on WhatsApp">' + icon('phone') + '<span>Chat on WhatsApp</span></a>',
  ].join('\n');
}

function page(title, description, body) {
  return [
    '<!doctype html><html lang="en"><head>',
    '  <meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">',
    '  <title>' + title + ' | ' + site.name + '</title>',
    '  <meta name="description" content="' + description + '">',
    '  <meta name="theme-color" content="#10243b">',
    '  <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 64 64\'%3E%3Crect width=\'64\' height=\'64\' rx=\'14\' fill=\'%2310243b\'/%3E%3Cpath d=\'M18 46 32 16l14 30M24 36h16\' stroke=\'%23d8b46a\' stroke-width=\'4\' fill=\'none\' stroke-linecap=\'round\'/%3E%3C/svg%3E">',
    '  <link rel="stylesheet" href="/assets/css/site.css">',
    '  <script src="/assets/js/site.js" defer></script>',
    '</head><body>',
    topbar(),
    header(),
    '<main id="main">' + body + '</main>',
    footer(),
    '</body></html>',
  ].join('\n');
}

function resultCard(value, label) {
  return '<article class="result-card"><p class="result-card__value">' + value + '</p><p class="result-card__label">' + label + '</p></article>';
}

function featureCard(name, title, text) {
  return '<article class="feature-card">' + icon(name) + '<h3>' + title + '</h3><p>' + text + '</p></article>';
}

function leaderCard(initials, role, name) {
  return '<article class="leader-card"><div class="leader-card__avatar" aria-hidden="true">' + initials + '</div><p class="leader-card__role">' + role + '</p><h3>' + name + '</h3></article>';
}

function ctaBand() {
  return [
    '<section class="cta-band"><div class="container cta-band__inner"><div>',
    '  <p class="eyebrow eyebrow--light">Admissions & interviews</p>',
    '  <h2>' + site.motto + '</h2>',
    '  <p>Vacancies from Playgroup to Grade 8/9. On-campus interviews run ' + site.interview + '.</p>',
    '</div><div class="cta-band__actions">',
    '  <a class="btn btn--gold" href="' + wa(site.phones[0], 'Hello Momokoro Academy, I would like to enquire about admission and interview slots.') + '" target="_blank" rel="noopener noreferrer">Enquire on WhatsApp ' + icon('arrow', 'icon icon--inline') + '</a>',
    '  <a class="btn btn--ghost-light" href="/admissions-careers.html">Admissions & careers</a>',
    '</div></div></section>',
  ].join('\n');
}

module.exports = { site, nav, num, wa, icon, page, resultCard, featureCard, leaderCard, ctaBand };
