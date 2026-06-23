// ─── COLLEGES PAGE ───
function renderCollegesPage() {
  document.getElementById('page-colleges').innerHTML = `
    <div class="list-topbar">
      <div class="list-topbar-inner">
        <div class="list-search-wrap">
          <span class="list-search-icon">🔍</span>
          <input id="listSearch" class="list-search-input" type="text" placeholder="Search colleges…" oninput="filterColleges()"/>
        </div>
        <button class="mobile-filter-btn" onclick="openFilterDrawer()">⚙ Filters</button>
      </div>
    </div>
    <div class="list-layout">
      <aside class="filters-sidebar">
        <div class="filter-card">
          <div class="filter-title">Stream</div>
          <div class="filter-group" id="streamFilters">
            <label><input type="checkbox" value="Engineering" onchange="filterColleges()"> Engineering</label>
            <label><input type="checkbox" value="Medical"     onchange="filterColleges()"> Medical</label>
            <label><input type="checkbox" value="Management"  onchange="filterColleges()"> Management</label>
            <label><input type="checkbox" value="Law"         onchange="filterColleges()"> Law</label>
            <label><input type="checkbox" value="Arts"        onchange="filterColleges()"> Arts & Science</label>
          </div>
        </div>
        <div class="filter-card">
          <div class="filter-title">Location</div>
          <div class="filter-group" id="locationFilters">
            <label><input type="checkbox" value="Delhi"     onchange="filterColleges()"> Delhi</label>
            <label><input type="checkbox" value="Mumbai"    onchange="filterColleges()"> Mumbai</label>
            <label><input type="checkbox" value="Bangalore" onchange="filterColleges()"> Bangalore</label>
            <label><input type="checkbox" value="Chennai"   onchange="filterColleges()"> Chennai</label>
            <label><input type="checkbox" value="Hyderabad" onchange="filterColleges()"> Hyderabad</label>
            <label><input type="checkbox" value="Kolkata"   onchange="filterColleges()"> Kolkata</label>
            <label><input type="checkbox" value="Pune"      onchange="filterColleges()"> Pune</label>
          </div>
        </div>
        <div class="filter-card">
          <div class="filter-title">Max Annual Fees</div>
          <div class="filter-group">
            <input type="range" id="feeRange" min="50000" max="2500000" step="50000" value="2500000" oninput="updateFeeRange(this.value)"/>
            <div class="filter-range-display">
              <span>₹50K</span>
              <span id="feeRangeDisplay">Any</span>
            </div>
          </div>
        </div>
        <div class="filter-card">
          <div class="filter-title">Rating</div>
          <div class="filter-group" id="ratingFilters">
            <label><input type="checkbox" value="4.5" onchange="filterColleges()"> 4.5+ ⭐</label>
            <label><input type="checkbox" value="4.0" onchange="filterColleges()"> 4.0+ ⭐</label>
            <label><input type="checkbox" value="3.5" onchange="filterColleges()"> 3.5+ ⭐</label>
          </div>
        </div>
        <button class="clear-filters-btn" onclick="clearFilters()">Clear All Filters</button>
      </aside>
      <main>
        <div class="sort-bar">
          <div class="sort-bar-left">Showing <strong id="resultCount">0</strong> colleges</div>
          <select class="sort-select" id="sortSelect" onchange="filterColleges()">
            <option value="rank">Sort by Ranking</option>
            <option value="rating">Sort by Rating</option>
            <option value="fee_asc">Fees: Low to High</option>
            <option value="fee_desc">Fees: High to Low</option>
          </select>
        </div>
        <div class="active-filters" id="activeFilters"></div>
        <div class="college-grid" id="collegeGrid"></div>
        <div class="pagination" id="pagination"></div>
      </main>
    </div>`;
  filterColleges();
}

// ─── COLLEGE CARD ───
function collegeCard(c) {
  const inCompare = State.compareList.some(x => x.id === c.id);
  const streamColors = { Engineering:'blue', Medical:'green', Management:'amber', Law:'red', Arts:'blue' };
  const col = streamColors[c.stream] || 'blue';
  return `
    <div class="college-card" onclick="openDetail(${c.id})">
      <div class="college-rank">
        <div class="college-rank-num">#${c.rank}</div>
        <div class="college-rank-label">NIRF</div>
      </div>
      <div>
        <div class="college-name">${c.name}</div>
        <div class="college-location">📍 ${c.location}</div>
        <div class="college-meta">
          <span class="tag tag--${col}">${c.stream}</span>
          <span class="tag tag--green">${c.type}</span>
          <span class="fee-pill">₹${(c.fees/100000).toFixed(1)}L/yr</span>
        </div>
      </div>
      <div class="college-actions" onclick="event.stopPropagation()">
        <div class="rating-pill">⭐ ${c.rating}</div>
        <button class="compare-toggle ${inCompare?'added':''}" onclick="toggleCompare(${c.id})">
          ${inCompare ? '✓ Added' : '+ Compare'}
        </button>
        <button class="view-btn" onclick="openDetail(${c.id})">View →</button>
      </div>
    </div>`;
}

// ─── RENDER ───
function renderColleges() {
  const grid = document.getElementById('collegeGrid');
  const cnt  = document.getElementById('resultCount');
  if (!grid) return;
  if (cnt) cnt.textContent = State.filteredColleges.length;

  if (!State.filteredColleges.length) {
    grid.innerHTML = `<div class="empty-state"><div class="empty-state-icon">🔍</div><h3>No colleges found</h3><p>Try adjusting your filters or search term.</p></div>`;
    document.getElementById('pagination').innerHTML = '';
    return;
  }

  const start = (State.currentPage - 1) * State.PAGE_SIZE;
  const slice = State.filteredColleges.slice(start, start + State.PAGE_SIZE);
  grid.innerHTML = slice.map(c => collegeCard(c)).join('');
  renderPagination();
}

function renderPagination() {
  const total = Math.ceil(State.filteredColleges.length / State.PAGE_SIZE);
  const pg = document.getElementById('pagination');
  if (!pg || total <= 1) { if (pg) pg.innerHTML = ''; return; }

  let html = `<button class="page-btn" onclick="goPage(${State.currentPage-1})" ${State.currentPage===1?'disabled':''}>‹</button>`;
  for (let i = 1; i <= total; i++) {
    if (i === 1 || i === total || Math.abs(i - State.currentPage) <= 1) {
      html += `<button class="page-btn ${i===State.currentPage?'active':''}" onclick="goPage(${i})">${i}</button>`;
    } else if (Math.abs(i - State.currentPage) === 2) {
      html += `<span style="padding:0 4px;color:var(--slate-mid)">…</span>`;
    }
  }
  html += `<button class="page-btn" onclick="goPage(${State.currentPage+1})" ${State.currentPage===total?'disabled':''}>›</button>`;
  pg.innerHTML = html;
}

function goPage(n) {
  const total = Math.ceil(State.filteredColleges.length / State.PAGE_SIZE);
  if (n < 1 || n > total) return;
  State.currentPage = n;
  renderColleges();
  document.querySelector('.list-layout main')?.scrollIntoView({ behavior:'smooth', block:'start' });
}
