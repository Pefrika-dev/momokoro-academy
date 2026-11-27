'use strict';

const L = require('./lib');
const site = L.site;
const icon = L.icon;
const wa = L.wa;
const num = L.num;
const featureCard = L.featureCard;
const leaderCard = L.leaderCard;
const ctaBand = L.ctaBand;

function pageHero(eyebrow, title, text) {
  return '<section class="page-hero"><div class="container page-hero__inner"><p class="eyebrow eyebrow--light">' + eyebrow + '</p><h1>' + title + '</h1><p>' + text + '</p></div></section>';
}

function phoneLinks() {
  return site.phones.map(function (p) {
    return '<a href="tel:' + num(p) + '">' + p + '</a>';
  }).join('<br>');
}

const about = [
  pageHero('About & Leadership', 'Education For Excellence since 2005', 'Momokoro Academy / Momokoro Comprehensive School — a private, mixed day and boarding school in Isebania, Migori County.'),
  '<section class="section"><div class="container split"><div>',
  '  <p class="eyebrow">Our story</p><h2>More than twenty years of schooling in Kuria West</h2>',
  '  <p class="lead">Founded in ' + site.founded + ', Momokoro Academy has grown to serve ' + site.students.toLowerCase() + ' across pre-primary, primary and junior school levels. It is a private, mixed school offering both day and boarding facilities.</p>',
  '  <p>Our motto is “' + site.motto + '” and our commitment is “' + site.motto2 + '”. The school follows the Kenyan Competency-Based Curriculum, enriched with compulsory French and Computer Studies for all learners from PP1 upward.</p>',
  '  <p>Our academic track record includes 13th nationally in the 2022 KCPE with a 395.1 mean score, and 2nd in Migori County in 2023 with a 385 mean mark.</p>',
  '</div><div class="quote-card"><p class="quote-card__mark" aria-hidden="true">“</p><blockquote>' + site.motto + '</blockquote><p>' + site.motto2 + '</p><div class="statement-card__rule"></div><p>' + site.students + ' · Day & Boarding · Established ' + site.founded + '</p></div></div></section>',
  '<section class="section section--tint"><div class="container"><div class="section-head"><div><p class="eyebrow">Leadership</p><h2>People responsible for the school</h2></div></div><div class="cards cards--three">',
  leaderCard('TW', 'Director', 'Tobias Werema Range'),
  leaderCard('TR', 'Head of Institution', 'Tr. Joel'),
  leaderCard('KG', 'Academics Chair', 'Kennedy Ganda'),
  '</div><p class="footer__note">Leadership names are shown as supplied. Portraits and full biographies can be added once the school provides approved photographs and profiles.</p></div></section>',
  '<section class="section"><div class="container"><div class="section-head"><div><p class="eyebrow">What defines us</p><h2>A structured, supportive school culture</h2></div></div><div class="cards cards--three">',
  featureCard('award', 'Results', '13th nationally in 2022 KCPE; 2nd in Migori County in 2023.'),
  featureCard('laptop', 'Computer Studies', 'Compulsory for all learners from PP1 upward.'),
  featureCard('language', 'French', 'A compulsory additional language from PP1 upward.'),
  featureCard('shield', 'Guidance & Counseling', 'A dedicated office tracking potential and supporting boarding learners.'),
  featureCard('people', 'Mixed community', 'Boys and girls learning together, day and boarding.'),
  featureCard('music', 'Co-curricular life', 'Scouts, Drama, Music and educational trips.'),
  '</div></div></section>',
  ctaBand(),
].join('\n');

const academics = [
  pageHero('Academics', 'CBC / CBE with French and Computer Studies', 'A complete pathway from Early Years to Junior School, with compulsory extras from PP1 upward.'),
  '<section class="section"><div class="container"><div class="section-head"><div><p class="eyebrow">Levels</p><h2>Three stages, one continuous pathway</h2></div></div>',
  '  <div class="tabs" data-tabs>',
  '    <div class="tabs__buttons" role="tablist" aria-label="Academic levels">',
  '      <button type="button" role="tab" aria-selected="true" aria-controls="tab-ecde" data-tab="tab-ecde">Early Years</button>',
  '      <button type="button" role="tab" aria-selected="false" aria-controls="tab-primary" data-tab="tab-primary">Primary</button>',
  '      <button type="button" role="tab" aria-selected="false" aria-controls="tab-jss" data-tab="tab-jss">Junior School</button>',
  '    </div>',
  '    <div class="tabs__panel" id="tab-ecde" role="tabpanel"><h3>Early Years (ECDE)</h3><p>Playgroup, PP1 and PP2. A nurturing start built around CBC / CBE foundations, with French and Computer Studies introduced from PP1 upward.</p></div>',
  '    <div class="tabs__panel" id="tab-primary" role="tabpanel" hidden><h3>Primary School</h3><p>Grades 1 to 6. Strong literacy, numeracy and practical competency learning, supported by compulsory French and Computer Studies.</p></div>',
  '    <div class="tabs__panel" id="tab-jss" role="tabpanel" hidden><h3>Junior School (JSS)</h3><p>Grades 7, 8 and 9. Continued CBC / CBE delivery with greater independence, subject breadth and preparation for the next stage.</p></div>',
  '  </div></div></section>',
  '<section class="section section--tint"><div class="container split"><div>',
  '  <p class="eyebrow">Compulsory extras</p><h2>French and Computer Studies for every learner</h2>',
  '  <p class="lead">From PP1 upward, French and Computer Studies are part of the school programme for all learners — not optional add-ons.</p>',
  '  <p>These additions sit alongside the Kenyan Competency-Based Curriculum, giving pupils early language exposure and practical digital confidence.</p>',
  '</div><div class="cards cards--stack">',
  featureCard('language', 'French', 'Compulsory from PP1 upward to widen communication and confidence.'),
  featureCard('laptop', 'Computer Studies', 'Compulsory from PP1 upward for early digital literacy.'),
  featureCard('book', 'CBC / CBE', 'The national competency-based framework across all levels.'),
  '</div></div></section>',
  '<section class="section"><div class="container"><div class="section-head"><div><p class="eyebrow">Exam honours</p><h2>Past national highlights</h2></div></div><div class="cards cards--three">',
  '  <article class="step-card"><span>2022</span><h3>13th nationally</h3><p>KCPE ranking with a 395.1 mean score.</p></article>',
  '  <article class="step-card"><span>2022</span><h3>26 above 400</h3><p>Candidates scored over 400 marks; top score 429.</p></article>',
  '  <article class="step-card"><span>2023</span><h3>2nd in Migori</h3><p>KCPE ranking with a 385 mean mark.</p></article>',
  '</div><p class="footer__note">These highlights are from the school profile supplied for this proposal. Official results documents can be linked here once provided.</p></div></section>',
  ctaBand(),
].join('\n');

const boarding = [
  pageHero('Boarding & Student Life', 'Care beyond the classroom', 'Structured boarding, meals, guidance, clubs and educational tours in Isebania.'),
  '<section class="section"><div class="container"><div class="section-head"><div><p class="eyebrow">Boarding</p><h2>Day and boarding, both done properly</h2></div></div><div class="cards cards--three">',
  featureCard('bed', 'Boarding facilities', 'A supervised boarding environment that supports study, rest and routine.'),
  featureCard('meal', 'Meals', 'Regular meals as part of the boarding and school-day experience.'),
  featureCard('shield', 'Pastoral support', 'Guidance and Counseling supports boarders as well as day learners.'),
  '</div></div></section>',
  '<section class="section section--tint"><div class="container split"><div>',
  '  <p class="eyebrow">Guidance & Counseling</p><h2>Tracking each learner’s potential</h2>',
  '  <p class="lead">A dedicated Guidance and Counseling office mentors students, tracks individual potential and gives particular support to boarding learners.</p>',
  '  <p>The aim is early encouragement, early correction where needed, and a steady relationship between the school, the learner and the family.</p>',
  '</div><div class="info-panel"><h3>How we support boarders</h3><p class="detail-row">' + icon('check') + '<span>Supervised boarding routine</span></p><p class="detail-row">' + icon('check') + '<span>Meals provided on campus</span></p><p class="detail-row">' + icon('check') + '<span>Counseling and mentorship access</span></p><p class="detail-row">' + icon('check') + '<span>Academic progress tracked by staff</span></p><a class="btn btn--primary" href="' + wa(site.phones[0], 'Hello Momokoro Academy, I would like to ask about boarding for my child.') + '" target="_blank" rel="noopener noreferrer">Ask about boarding ' + icon('arrow', 'icon icon--inline') + '</a></div></div></section>',
  '<section class="section"><div class="container"><div class="section-head"><div><p class="eyebrow">Clubs & experiences</p><h2>Active minds, active students</h2></div></div><div class="cards cards--three">',
  featureCard('shield', 'Scouts', 'Character, discipline and practical teamwork through Scouts.'),
  featureCard('music', 'Drama Club', 'Confidence, expression and creativity on stage.'),
  featureCard('music', 'Music Club', 'Musical talent developed through regular practice and performance.'),
  featureCard('pin', 'Educational tours', 'Field trips including excursions to Menengai Crater.'),
  featureCard('people', 'Peer learning', 'Students learn together across day and boarding communities.'),
  featureCard('award', 'Achievement culture', 'A school culture built around the motto “' + site.motto + '”.'),
  '</div></div></section>',
  ctaBand(),
].join('\n');

const admissions = [
  pageHero('Admissions & Careers', 'Join the Momokoro community', 'Vacancies from Playgroup to Grade 8/9. Interviews run ' + site.interview + '.'),
  '<section class="section"><div class="container"><div class="cards cards--three">',
  '  <article class="step-card"><span>1</span><h3>Enquire</h3><p>Call, WhatsApp or email the administration. Tell us your child’s name and proposed level.</p></article>',
  '  <article class="step-card"><span>2</span><h3>Interview</h3><p>On-campus admission interviews typically run ' + site.interview + '.</p></article>',
  '  <article class="step-card"><span>3</span><h3>Placement</h3><p>Receive guidance on the available class, day or boarding option and official requirements.</p></article>',
  '</div></div></section>',
  '<section class="section section--tint"><div class="container split"><div>',
  '  <p class="eyebrow">Admissions</p><h2>Vacancies & interview schedule</h2>',
  '  <p class="lead">Vacancies are open from Playgroup to Grade 8/9, subject to availability. Interviews are conducted on campus between ' + site.interview + '.</p>',
  '  <p class="detail-row">' + icon('check') + '<span>Pre-Primary: Playgroup, PP1, PP2</span></p>',
  '  <p class="detail-row">' + icon('check') + '<span>Primary: Grades 1–6</span></p>',
  '  <p class="detail-row">' + icon('check') + '<span>Junior School: Grades 7–9</span></p>',
  '  <p class="footer__note">Fee structures and admission forms will be linked here once the school provides the official files. You can request them using the buttons below.</p>',
  '  <div class="btn-row"><a class="btn btn--outline" href="' + wa(site.phones[0], 'Hello Momokoro Academy, please send me the official fee structure.') + '" target="_blank" rel="noopener noreferrer">Request fee structure</a><a class="btn btn--outline" href="' + wa(site.phones[0], 'Hello Momokoro Academy, please send me the official admission form.') + '" target="_blank" rel="noopener noreferrer">Request admission form</a></div>',
  '</div><div class="form-card"><h3>Admission enquiry</h3><p>We will open WhatsApp with your message ready to send.</p>',
  '  <form data-wa-form data-wa-number="' + num(site.phones[0]).replace('+', '') + '">',
  '    <label>Parent / guardian name<input name="Parent" required autocomplete="name"></label>',
  '    <label>Phone number<input name="Phone" type="tel" required autocomplete="tel"></label>',
  '    <label>Child’s name<input name="Child" required></label>',
  '    <label>Proposed level<select name="Level" required><option value="">Select one</option><option>Playgroup</option><option>PP1</option><option>PP2</option><option>Grade 1</option><option>Grade 2</option><option>Grade 3</option><option>Grade 4</option><option>Grade 5</option><option>Grade 6</option><option>Grade 7</option><option>Grade 8</option><option>Grade 9</option></select></label>',
  '    <label>Day or boarding?<select name="Mode" required><option value="">Select one</option><option>Day</option><option>Boarding</option></select></label>',
  '    <label>Message (optional)<textarea name="Message" rows="3"></textarea></label>',
  '    <button class="btn btn--primary" type="submit">Send enquiry on WhatsApp ' + icon('arrow', 'icon icon--inline') + '</button>',
  '    <p class="form-status" role="status" aria-live="polite"></p>',
  '  </form></div></div></section>',
  '<section class="section"><div class="container split"><div><p class="eyebrow">Careers</p><h2>Teacher recruitment notices</h2><p class="lead">The school shares teacher recruitment notices here when they are officially released.</p><p>There is no open position published on this proposal. To ask about future vacancies or to send an expression of interest, use the email or WhatsApp below.</p><p class="detail-row">' + icon('briefcase') + '<span><a href="mailto:' + site.email + '?subject=Expression%20of%20interest">Email an expression of interest</a></span></p></div><div class="notice-board"><h3>Vacancy notice board</h3><p class="notice-board__empty">No current opening published.</p><p class="footer__note">Official vacancies, application deadlines and required documents will be shown here when supplied by the school.</p><a class="btn btn--primary" href="' + wa(site.phones[2], 'Hello Momokoro Academy, I would like to ask about teaching vacancies.') + '" target="_blank" rel="noopener noreferrer">Ask about vacancies ' + icon('arrow', 'icon icon--inline') + '</a></div></div></section>',
  ctaBand(),
].join('\n');

const contact = [
  pageHero('Contact & Map', 'Visit Momokoro Academy', 'Isebania Town, Bukira West, Kuria West, Migori County — pinned to GPS ' + site.gps + '.'),
  '<section class="section"><div class="container split split--reverse"><div class="map-panel"><iframe title="Map pin for Momokoro Academy in Isebania, Kuria West" src="' + site.map + '" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div><div>',
  '  <p class="eyebrow">Reach us</p><h2>Four direct administration lines</h2>',
  '  <p class="detail-row">' + icon('pin') + '<span>' + site.address + '<br>' + site.postal + '<br>GPS ' + site.gps + '</span></p>',
  '  <p class="detail-row">' + icon('phone') + '<span>' + phoneLinks() + '</span></p>',
  '  <p class="detail-row">' + icon('mail') + '<span><a href="mailto:' + site.email + '">' + site.email + '</a></span></p>',
  '  <p class="detail-row">' + icon('clock') + '<span>Admission interviews: ' + site.interview + '</span></p>',
  '  <div class="phone-actions">',
  site.phones.map(function (p) { return '<a class="btn btn--outline" href="' + wa(p, 'Hello Momokoro Academy, I have a question.') + '" target="_blank" rel="noopener noreferrer">WhatsApp ' + p + '</a>'; }).join('\n  '),
  '</div>',
  '  <a class="btn btn--primary" href="' + site.mapLink + '" target="_blank" rel="noopener noreferrer">Open directions ' + icon('arrow', 'icon icon--inline') + '</a>',
  '  <a class="btn btn--outline" href="' + site.facebookPage + '" target="_blank" rel="noopener noreferrer">Find Facebook page ' + icon('arrow', 'icon icon--inline') + '</a>',
  '  <a class="btn btn--outline" href="' + site.facebookGroup + '" target="_blank" rel="noopener noreferrer">Find community group ' + icon('arrow', 'icon icon--inline') + '</a>',
  '</div></div></section>',
  '<section class="section section--tint"><div class="container split"><div><p class="eyebrow">Quick message</p><h2>Send an inquiry</h2><p class="lead">Fill the short form and we will open WhatsApp with your message ready.</p><p class="footer__note">This form does not store your details. It only prepares a message in WhatsApp.</p></div><div class="form-card">',
  '  <form data-wa-form data-wa-number="' + num(site.phones[3]).replace('+', '') + '">',
  '    <label>Your name<input name="Name" required autocomplete="name"></label>',
  '    <label>Phone number<input name="Phone" type="tel" required autocomplete="tel"></label>',
  '    <label>What would you like to know?<textarea name="Message" rows="4" required placeholder="e.g. admission, boarding, fees, careers, visiting"></textarea></label>',
  '    <button class="btn btn--primary" type="submit">Open WhatsApp ' + icon('arrow', 'icon icon--inline') + '</button>',
  '    <p class="form-status" role="status" aria-live="polite"></p>',
  '  </form></div></div></section>',
  ctaBand(),
].join('\n');

module.exports = { about, academics, boarding, admissions, contact };
