const authors = {
    AK: { name: 'Ayesha Khan', role: 'Design editor', color: '#f2b632' },
    BR: { name: 'Bilal Raza', role: 'Engineering writer', color: '#8fd3ff' },
    SM: { name: 'Sana Memon', role: 'Culture reporter', color: '#ffb4a2' },
    ZA: { name: 'Zain Ali', role: 'Craft columnist', color: '#a8e6b5' }
};
const cat = { Design: '--c-design', Tech: '--c-tech', Culture: '--c-culture', Craft: '--c-craft' };
const posts = [
    { t: 'The grid is not a cage: CSS Grid for editorial layouts', d: 'How named areas and fractional tracks let a page breathe like a magazine spread.', c: 'Design', a: 'AK', m: 7, tags: ['CSS', 'Layout'] },
    { t: 'Choosing a type scale that readers never notice', d: 'Ratios, line lengths and weights that make long articles easy to finish.', c: 'Design', a: 'AK', m: 6, tags: ['Typography', 'CSS'] },
    { t: 'Responsive cards without a single media query', d: 'Auto-fill, minmax and container-friendly sizing for cards that adapt on their own.', c: 'Tech', a: 'BR', m: 5, tags: ['CSS', 'Layout'] },
    { t: 'Why small publishers are winning the newsletter era', d: 'Direct relationships beat algorithms. Four independent writers explain how.', c: 'Culture', a: 'SM', m: 8, tags: ['Newsletters'] },
    { t: 'The case for slower websites that respect people', d: 'Performance budgets, honest loading states and fewer spinners.', c: 'Tech', a: 'BR', m: 4, tags: ['Performance', 'Layout'] },
    { t: 'A visit to the last hand-set print shop in town', d: 'Lead type, ink-stained hands and a stubborn belief in the printed page.', c: 'Craft', a: 'ZA', m: 10, tags: ['Typography', 'Print'] },
    { t: 'Writing headlines that earn the click honestly', d: 'Specific beats clever. Examples from newsrooms that got it right.', c: 'Culture', a: 'SM', m: 3, tags: ['Newsletters', 'Typography'] }
];
const $ = s => document.querySelector(s);
const allTags = ['All', ...new Set(posts.flatMap(p => p.tags))];
let active = 'All';

function avatar(k) { return `<span class="av" style="background:${authors[k].color}" title="${authors[k].name}">${k}</span>` }
function artStyle(c, i) {
    const v = `var(${cat[c]})`;
    const p = [`radial-gradient(circle at ${20 + i * 9 % 60}% 35%,rgba(255,255,255,.55) 0 18%,transparent 19%)`,
    `linear-gradient(${120 + i * 25}deg,${v},var(--surface))`];
    return p.join(',');
}
function art(c, i) {
    const s = {
        Design: '<rect x="60" y="50" width="150" height="150" rx="14" fill="#f2b632"/><circle cx="230" cy="120" r="75" fill="#0d6e5b" opacity=".85"/><path d="M250 40l70 120h-140z" fill="#15202b" opacity=".8"/>',
        Tech: '<rect x="70" y="40" width="260" height="160" rx="12" fill="#15202b"/><circle cx="90" cy="58" r="5" fill="#ff6b6b"/><circle cx="108" cy="58" r="5" fill="#f2b632"/><circle cx="126" cy="58" r="5" fill="#4fd1b2"/><rect x="92" y="88" width="120" height="10" rx="5" fill="#4fd1b2"/><rect x="112" y="112" width="170" height="10" rx="5" fill="#8fd3ff"/><rect x="112" y="136" width="100" height="10" rx="5" fill="#f2b632"/><rect x="92" y="160" width="140" height="10" rx="5" fill="#4fd1b2"/>',
        Culture: '<rect x="70" y="50" width="170" height="100" rx="16" fill="#fff"/><path d="M110 150v36l40-36z" fill="#fff"/><rect x="94" y="76" width="120" height="9" rx="4" fill="#15202b"/><rect x="94" y="98" width="90" height="9" rx="4" fill="#15202b" opacity=".5"/><circle cx="290" cy="170" r="40" fill="#ff8a65"/><rect x="262" y="70" width="90" height="56" rx="14" fill="#0d6e5b"/>',
        Craft: '<rect x="70" y="60" width="90" height="110" rx="8" fill="#15202b"/><text x="115" y="140" font-family="Georgia,serif" font-size="64" font-weight="700" fill="#f2b632" text-anchor="middle">A</text><rect x="180" y="60" width="90" height="110" rx="8" fill="#0d6e5b"/><text x="225" y="140" font-family="Georgia,serif" font-size="64" font-weight="700" fill="#fff" text-anchor="middle">a</text><rect x="290" y="90" width="50" height="80" rx="8" fill="#fff" opacity=".8"/>'
    };
    return `<svg viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="400" height="240" fill="var(${cat[c]})"/>${s[c]}</svg><img src="images/post-${i + 1}.jpg" alt="" loading="lazy" onerror="this.remove()">`;
}
function renderFilters() {
    $('#filters').innerHTML = allTags.map(t => `<button class="chip" type="button" aria-pressed="${t === active}" data-t="${t}">${t}</button>`).join('');
}
function renderGrid() {
    const list = posts.filter(p => active === 'All' || p.tags.includes(active));
    $('#grid').innerHTML = list.length ? list.map((p, i) => `
    <article class="card">
      <div class="art">${art(p.c, i)}<span class="badge">${p.c}</span></div>
      <div class="cbody">
        <div class="tags">${p.tags.map(t => `<span class="tag">#${t}</span>`).join('')}</div>
        <h3><a href="#">${p.t}</a></h3>
        <p>${p.d}</p>
        <div class="meta">
          <div class="byline">${avatar(p.a)}<span>${authors[p.a].name}</span></div>
          <span class="time">${p.m} min read</span>
        </div>
      </div>
    </article>`).join('') : `<div class="empty">No stories with this tag yet. Pick another tag.</div>`;
}
$('#filters').addEventListener('click', e => {
    const b = e.target.closest('.chip'); if (!b) return;
    active = b.dataset.t; renderFilters(); renderGrid();
});
$('#authors').innerHTML = Object.keys(authors).map(k => `<div class="byline">${avatar(k)}<span>${authors[k].name}<small>${authors[k].role}</small></span></div>`).join('');

$('#form').addEventListener('submit', e => {
    e.preventDefault();
    const v = $('#email').value.trim(), m = $('#msg');
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)) { m.textContent = 'Enter a valid email address, like you@example.com.'; return }
    m.textContent = 'Subscribed. Your first issue arrives this Friday.';
    $('#email').value = '';
});

const root = document.documentElement, tb = $('#theme');
function setTheme(t) { root.setAttribute('data-theme', t); tb.textContent = t === 'dark' ? 'Light mode' : 'Dark mode' }
tb.addEventListener('click', () => setTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'));
if (matchMedia('(prefers-color-scheme: dark)').matches) setTheme('dark');

renderFilters(); renderGrid();