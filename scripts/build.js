'use strict';

const fs = require('node:fs');
const path = require('node:path');
const L = require('./lib');

const ROOT = path.join(__dirname, '..');
const site = L.site;
const icon = L.icon;
const wa = L.wa;
const resultCard = L.resultCard;
const featureCard = L.featureCard;
const leaderCard = L.leaderCard;
const ctaBand = L.ctaBand;

const home = [
  '<section class="hero"><div class="container hero__inner"><div class="hero__content">',
  '  <p class="eyebrow eyebrow--light">Established ' + site.founded + ' · Isebania, Migori County</p>',
  '  <h1>' + site.motto + '</h1>',
  '  <p class="hero__lead">' + site.name + ' — also known as ' + site.official2 + ' — is a private, mixed, day and boarding school serving ' + site.students.toLowerCase() + ' across pre-primary, primary and junior school levels.</p>',
  '  <p class="hero__sub">' + site.motto2 + '</p>',
  '  <div class="hero__actions">',
  '    <a class="btn btn--gold" href="' + wa(site.phones[0], 'Hello Momokoro Academy, I would like to enquire about admission and boarding.') + '" target="_blank" rel="noopener noreferrer">Enquire on WhatsApp ' + icon('arrow', 'icon icon--inline') + '</a>',
  '    <a class="btn btn--ghost-light" href="/admissions-careers.html">Book an interview</a>',
  '  </div></div>',
  '  <aside class="hero-card" aria-label="Quick school facts">',
  '    <p class="hero-card__eyebrow"><span class="dot" aria-hidden="true"></span>School profile</p>',
  '    <p class="hero-card__big">' + site.founded + '</p>',
  '    <p class="hero-card__label">Founded · over two decades of education</p><div class="hero-card__rule"></div>',
  '    <p class="hero-card__row">' + icon('people') + ' ' + site.students + '</p>',
  '    <p class="hero-card__row">' + icon('book') + ' CBC / CBE · French · Computer Studies</p>',
  '    <p class="hero-card__row">' + icon('bed') + ' Day & Boarding facilities</p>',
  '    <p class="hero-card__row">' + icon('clock') + ' Interviews ' + site.interview + '</p>',
  '    <a class="hero-card__link" href="/about.html">About Momokoro ' + icon('arrow', 'icon icon--inline') + '</a>',
  '  </aside></div></section>',
  '<section class="results-bar" aria-label="Exam highlights"><div class="container results-bar__head"><p class="eyebrow eyebrow--light">Results & track record</p><p>Verified highlights supplied in the school profile</p></div><div class="container results-bar__grid">',
  resultCard('13th', 'Nationally · 2022 KCPE'),
  resultCard('395.1', 'Mean score · 2022 KCPE'),
  resultCard('26', 'Candidates above 400 marks · 2022'),
  resultCard('429', 'Top score · 2022 KCPE'),
  resultCard('2nd', 'Migori County · 2023 KCPE'),
  '</div><div class="container results-bar__foot"><p>2022: 26 candidates scored over 400 marks. 2023: 385 mean mark, ranked 2nd in Migori County.</p></div></section>',
  '<section class="quick-links"><div class="container quick-links__grid">',
  '  <a href="/boarding-life.html">' + icon('bed') + '<span><strong>Day & Boarding</strong><small>Secure boarding care, meals and guidance</small></span>' + icon('arrow', 'icon icon--inline') + '</a>',
  '  <a href="/academics.html">' + icon('book') + '<span><strong>Academics</strong><small>ECDE, Primary and Junior School</small></span>' + icon('arrow', 'icon icon--inline') + '</a>',
  '  <a href="/admissions-careers.html">' + icon('file') + '<span><strong>Admissions</strong><small>Interviews ' + site.interview + '</small></span>' + icon('arrow', 'icon icon--inline') + '</a>',
  '</div></section>',
  '<section class="section"><div class="container split"><div>',
  '  <p class="eyebrow">Welcome to Momokoro</p><h2>An established school with a clear culture of excellence</h2>',
  '  <p class="lead">Founded in ' + site.founded + ', ' + site.name + ' has grown into a ' + site.students.toLowerCase() + ' community in Isebania, Kuria West. We offer both day and boarding education for boys and girls from pre-primary through junior school.</p>',
  '  <p>Our motto, “' + site.motto + '”, is reflected in focused classrooms, compulsory French and Computer Studies from PP1 upward, and a strong guidance and counselling programme that supports every learner — including our boarding students.</p>',
  '  <a class="link-arrow" href="/about.html">Our story & leadership ' + icon('arrow', 'icon icon--inline') + '</a>',
  '</div><div class="statement-card">',
  '  <p class="statement-card__quote">“' + site.motto + '”</p>',
  '  <p class="statement-card__sub">' + site.motto2 + '</p><div class="statement-card__rule"></div>',
  '  <p>Private · Mixed · Day & Boarding<br>Pre-Primary · Primary · Junior School</p>',
  '  <a class="btn btn--outline" href="/boarding-life.html">Explore boarding & life</a>',
  '</div></div></section>',
  '<section class="section section--tint"><div class="container"><div class="section-head"><div><p class="eyebrow">Leadership</p><h2>The team guiding Momokoro</h2></div><a class="link-arrow" href="/about.html">Full profiles ' + icon('arrow', 'icon icon--inline') + '</a></div><div class="cards cards--three">',
  leaderCard('TW', 'Director', 'Tobias Werema Range'),
  leaderCard('TR', 'Head of Institution', 'Tr. Joel'),
  leaderCard('KG', 'Academics Chair', 'Kennedy Ganda'),
  '</div></div></section>',
  '<section class="section"><div class="container"><div class="section-head"><div><p class="eyebrow">Why Momokoro</p><h2>Structure, support and stronger outcomes</h2></div></div><div class="cards cards--three">',
  featureCard('award', 'Exam track record', '13th nationally in 2022 KCPE with a 395.1 mean score, and 2nd in Migori County in 2023.'),
  featureCard('book', 'CBC / CBE plus extras', 'Competency-Based Curriculum enriched with compulsory French and Computer Studies from PP1 upward.'),
  featureCard('people', 'Guidance & Counseling', 'A dedicated office mentors students, tracks individual potential and supports boarding learners.'),
  featureCard('bed', 'Day & Boarding', 'Structured boarding care with meals and a supervised environment for learning and rest.'),
  featureCard('music', 'Clubs & Societies', 'Scouts, Drama Club, Music Club and educational field trips such as excursions to Menengai Crater.'),
  featureCard('shield', 'Focused classrooms', 'Well-ventilated, structured classrooms and adequate learning facilities designed for academic focus.'),
  '</div></div></section>',
  ctaBand(),
  '<section class="interview-banner"><div class="container interview-banner__inner"><div><p class="eyebrow eyebrow--light">Admission interviews</p><h2>Visit the campus any school day</h2><p>Interviews typically run ' + site.interview + '. Vacancies are open from Playgroup to Grade 8/9, subject to availability.</p></div><div class="cta-band__actions"><a class="btn btn--gold" href="' + wa(site.phones[1], 'Hello Momokoro Academy, I would like to book an admission interview.') + '" target="_blank" rel="noopener noreferrer">Book by WhatsApp ' + icon('arrow', 'icon icon--inline') + '</a><a class="btn btn--ghost-light" href="tel:' + L.num(site.phones[1]) + '">Call ' + site.phones[1] + '</a></div></div></section>',
  '<section class="section section--tint"><div class="container split split--reverse"><div class="map-panel"><iframe title="Map showing Momokoro Academy in Isebania, Kuria West" src="' + site.map + '" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div><div>',
  '  <p class="eyebrow">Find us</p><h2>Isebania, Bukira West</h2><p>' + site.address + '</p>',
  '  <p class="detail-row">' + icon('pin') + '<span>GPS ' + site.gps + '<br>' + site.postal + '</span></p>',
  '  <p class="detail-row">' + icon('phone') + '<span>' + site.phones.map(function (p) { return '<a href="tel:' + L.num(p) + '">' + p + '</a>'; }).join('<br>') + '</span></p>',
  '  <p class="detail-row">' + icon('mail') + '<span><a href="mailto:' + site.email + '">' + site.email + '</a></span></p>',
  '  <a class="btn btn--primary" href="' + site.mapLink + '" target="_blank" rel="noopener noreferrer">Open directions ' + icon('arrow', 'icon icon--inline') + '</a>',
  '</div></div></section>',
].join('\n');

const inner = require('./build-inner');

const pages = [
  ['index.html', 'Private day & boarding school in Isebania, Migori County', 'Momokoro Academy — established 2005, Strive for Excellence. CBC/CBE, French, Computer Studies, boarding and 2022 KCPE 13th nationally.', home],
  ['about.html', 'About & Leadership', 'Momokoro Academy history since 2005, leadership profiles and our Education For Excellence commitment in Isebania, Migori County.', inner.about],
  ['academics.html', 'Academics', 'Pre-Primary, Primary and Junior School at Momokoro Academy: CBC/CBE, compulsory French and Computer Studies, and past exam honours.', inner.academics],
  ['boarding-life.html', 'Boarding & Life', 'Boarding care, meals, Guidance & Counseling, Scouts, Drama, Music and educational tours at Momokoro Academy, Isebania.', inner.boarding],
  ['admissions-careers.html', 'Admissions & Careers', 'Admission interviews 8:30 AM – 3:30 PM, vacancies from Playgroup to Grade 8/9, and teacher career notices at Momokoro Academy.', inner.admissions],
  ['contact.html', 'Contact & Map', 'Contact Momokoro Academy in Isebania, Bukira West. GPS -1.236446, 34.479456, four admin lines, email and an accurate map.', inner.contact],
];

for (const [file, title, description, body] of pages) {
  fs.writeFileSync(path.join(ROOT, file), L.page(title, description, body) + '\n');
  console.log('wrote ' + file);
}
