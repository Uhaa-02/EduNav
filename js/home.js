// ─── HOME PAGE ───
function renderHome() {
  document.getElementById('page-home').innerHTML = `
    <div class="hero">
      <div class="hero-inner">
        <div class="hero-eyebrow">🎓 India's Smartest College Finder</div>
        <h1 class="hero-headline">Find the college<br/>that's <em>right for you</em></h1>
        <p class="hero-sub">Search, compare, and predict your admission chances across thousands of colleges — all in one place.</p>
        <div class="search-wrap">
          <div class="search-bar">
            <span class="search-icon">🔍</span>
            <input class="search-input" id="heroSearch" type="text" placeholder="Search colleges, courses, or locations…" onkeydown="handleHeroSearch(event)"/>
            <button class="search-btn" onclick="doHeroSearch()">Search</button>
          </div>
          <div class="search-tags">
            <span class="search-tag" onclick="quickSearch('IIT')">🏛 IITs</span>
            <span class="search-tag" onclick="quickSearch('NIT')">🏫 NITs</span>
            <span class="search-tag" onclick="quickSearch('MBA')">💼 MBA</span>
            <span class="search-tag" onclick="quickSearch('Medical')">⚕️ Medical</span>
            <span class="search-tag" onclick="quickSearch('Engineering')">⚙️ Engineering</span>
            <span class="search-tag" onclick="quickSearch('Law')">⚖️ Law</span>
          </div>
        </div>
        <div class="hero-stats">
          <div><div class="hero-stat-num">12,400+</div><div class="hero-stat-label">Colleges listed</div></div>
          <div><div class="hero-stat-num">3.2M+</div><div class="hero-stat-label">Students helped</div></div>
          <div><div class="hero-stat-num">850+</div><div class="hero-stat-label">Courses covered</div></div>
        </div>
      </div>
    </div>
    <div class="quick-actions">
      <h2>Quick Actions</h2>
      <div class="quick-grid">
        <div class="quick-card" onclick="showPage('colleges')">
          <div class="quick-card-icon">🏫</div>
          <div class="quick-card-title">Browse Colleges</div>
          <div class="quick-card-desc">Filter by location, fees, rating & more</div>
        </div>
        <div class="quick-card" onclick="showPage('predictor')">
          <div class="quick-card-icon">🎯</div>
          <div class="quick-card-title">Predict Admission</div>
          <div class="quick-card-desc">Enter your rank and find your chances</div>
        </div>
        <div class="quick-card" onclick="showPage('compare')">
          <div class="quick-card-icon">⚖️</div>
          <div class="quick-card-title">Compare Colleges</div>
          <div class="quick-card-desc">Side-by-side fee, placement & rating view</div>
        </div>
      </div>
    </div>`;
}

function handleHeroSearch(e) { if (e.key === 'Enter') doHeroSearch(); }

function doHeroSearch() {
  const q = document.getElementById('heroSearch')?.value || '';
  if (q) document.getElementById('listSearch') && (document.getElementById('listSearch').value = q);
  showPage('colleges');
  if (q) { document.getElementById('listSearch').value = q; filterColleges(); }
}

function quickSearch(q) {
  showPage('colleges');
  setTimeout(() => {
    const input = document.getElementById('listSearch');
    if (input) { input.value = q; filterColleges(); }
  }, 50);
}
