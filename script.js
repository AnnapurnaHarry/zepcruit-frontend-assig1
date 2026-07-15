const candidates = [
  {
    id: 1, name: "Tanishka Makode", role: "Product Designer", loc: "Pune, India", exp: "2+ Years",
    tags: ["Figma","Research","Wireframing","B2C"],
    desc: "Passionate UX designer with 2+ years of experience crafting user-centered digital products. Skilled in design systems, prototyping, and cross-functional collaboration.",
    why: [ {t:"Location match (Pune)", pos:true}, {t:"Experience match (2+ yrs)", pos:true}, {t:"B2C experience", pos:true}, {t:"Figma expertise", pos:true}, {t:"No design degree", pos:false} ],
    exp2: [{role:"Product Designer", sub:"Zepcruit.ai · 1 yr 2 mos"},{role:"UX Intern", sub:"FreshCommerce · 8 mos"}]
  },
  {
    id: 2, name: "Rhea Kulkarni", role: "UX Designer", loc: "Mumbai, India", exp: "3 Years",
    tags: ["Prototyping","User Research","B2C"],
    desc: "UX designer focused on research-driven design for consumer apps. Enjoys turning messy problems into clean, testable flows.",
    why: [ {t:"Location match (Mumbai)", pos:true}, {t:"Experience match (3 yrs)", pos:true}, {t:"B. Des degree", pos:true}, {t:"B2C experience", pos:true} ],
    exp2: [{role:"UX Designer", sub:"Swiggy · 1 yr 6 mos"},{role:"Design Intern", sub:"Zomato · 6 mos"}]
  },
  {
    id: 3, name: "Aarav Shah", role: "Product Designer", loc: "Pune, India", exp: "2 Years",
    tags: ["Wireframing","Figma","Collaboration"],
    desc: "Detail-oriented designer with a background in engineering. Bridges design and dev with strong wireframing and system-thinking skills.",
    why: [ {t:"Location match (Pune)", pos:true}, {t:"B. E degree", pos:true}, {t:"Figma expertise", pos:true}, {t:"Limited B2C exposure", pos:false} ],
    exp2: [{role:"Associate Product Designer", sub:"Razorpay · 2 yrs"}]
  },
  {
    id: 4, name: "Simran Kaur", role: "UX Designer", loc: "Mumbai, India", exp: "2.5 Years",
    tags: ["User Research","B2C","Design Systems"],
    desc: "Champions accessible, research-backed design. Has led end-to-end design for two consumer app launches.",
    why: [ {t:"Location match (Mumbai)", pos:true}, {t:"Experience match", pos:true}, {t:"B2C experience", pos:true}, {t:"Design systems expertise", pos:true} ],
    exp2: [{role:"UX Designer", sub:"Meesho · 1 yr 8 mos"},{role:"Design Intern", sub:"Nykaa · 5 mos"}]
  }
];

const savedIds = new Set();
let activeId = null;

function runSearch(){
  const btn = document.getElementById('searchBtn');
  const loader = document.getElementById('loaderWrap');
  const results = document.getElementById('resultsSection');

  btn.classList.add('loading');
  btn.disabled = true;
  loader.classList.add('show');
  results.classList.remove('show');
  closeSidebar();

  setTimeout(() => {
    loader.classList.remove('show');
    btn.classList.remove('loading');
    btn.disabled = false;
    renderCards();
    results.classList.add('show');
    results.scrollIntoView({behavior:'smooth', block:'start'});
  }, 2200);
}

function initials(name){
  return name.split(' ').map(w=>w[0]).slice(0,2).join('').toUpperCase();
}

function renderCards(){
  const list = document.getElementById('cardList');
  list.innerHTML = candidates.map(c => `
    <div class="candidate-card ${activeId===c.id?'active':''}" data-id="${c.id}">
      <div class="avatar-lg">${initials(c.name)}</div>
      <div class="card-main">
        <div class="card-top">
          <div>
            <div class="card-name">${c.name}</div>
            <div class="card-role">${c.role}</div>
            <div class="card-meta">📍 ${c.loc} &nbsp;·&nbsp; ⏱ ${c.exp}</div>
          </div>
          <div class="badges">
            <span class="badge-pill badge-fit">Best Fit</span>
            <span class="badge-pill badge-years">${c.exp}</span>
          </div>
        </div>
        <div class="tags">${c.tags.map(t=>`<span class="tag">${t}</span>`).join('')}</div>
        <p class="card-desc">${c.desc} <span class="more">Read more</span></p>
        <div class="card-actions">
          <button class="save-btn ${savedIds.has(c.id)?'saved':''}" data-save-id="${c.id}">
            ${savedIds.has(c.id) ? '✓ Saved' : 'Save'}
          </button>
        </div>
      </div>
    </div>
  `).join('');

  list.querySelectorAll('.candidate-card').forEach(card => {
    card.addEventListener('click', () => openSidebar(Number(card.dataset.id)));
  });
  list.querySelectorAll('.save-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleSave(Number(btn.dataset.saveId));
    });
  });
  list.querySelectorAll('.more').forEach(el => {
    el.addEventListener('click', (e) => e.stopPropagation());
  });
}

function toggleSave(id){
  if(savedIds.has(id)) savedIds.delete(id); else savedIds.add(id);
  document.getElementById('savedCount').textContent = savedIds.size;
  renderCards();
}

function openSidebar(id){
  activeId = id;
  const c = candidates.find(x=>x.id===id);
  const sidebar = document.getElementById('sidebar');
  const inner = document.getElementById('sidebarInner');

  inner.innerHTML = `
    <div class="sidebar-top">
      <div>
        <div class="avatar-lg">${initials(c.name)}</div>
        <div class="sidebar-name">${c.name}</div>
        <div class="sidebar-role">${c.role}</div>
        <div class="sidebar-loc">📍 ${c.loc}</div>
      </div>
      <button class="sidebar-close" id="sidebarCloseBtn">✕</button>
    </div>

    <div class="sidebar-section">
      <h4>Contact Details</h4>
      <div class="contact-row">📞 +91 98••• •••••</div>
      <div class="contact-row">✉️ ${c.name.split(' ')[0].toLowerCase()}••••@email.com</div>
      <div class="contact-row">🔗 linkedin.com/in/••••••••</div>
      <button class="unlock-btn">Unlock Contact</button>
    </div>

    <div class="sidebar-section">
      <h4>About</h4>
      <p class="about-text">${c.desc}</p>
    </div>

    <div class="sidebar-section">
      <h4>Why Match?</h4>
      <ul style="list-style:none;padding:0;margin:0;display:flex;flex-direction:column;gap:6px;">
        ${c.why.map(w=>`<li class="${w.pos?'pos':'neg'}" style="font-size:12.5px;color:var(--ink-soft);">${w.t}</li>`).join('')}
      </ul>
    </div>

    <div class="sidebar-section">
      <h4>Experience</h4>
      ${c.exp2.map(e=>`
        <div class="exp-item">
          <div class="exp-dot"></div>
          <div>
            <div class="exp-role">${e.role}</div>
            <div class="exp-sub">${e.sub}</div>
          </div>
        </div>
      `).join('')}
    </div>
  `;

  sidebar.classList.add('open');
  document.getElementById('sidebarCloseBtn').addEventListener('click', closeSidebar);
  renderCards();
}

function closeSidebar(){
  activeId = null;
  document.getElementById('sidebar').classList.remove('open');
  renderCards();
}

document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('searchBtn').addEventListener('click', runSearch);
});