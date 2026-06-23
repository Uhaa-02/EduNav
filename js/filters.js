// ─── FILTERS ───

function getActiveStreams() {
  return [...document.querySelectorAll('#streamFilters input:checked')].map(i => i.value);
}
function getActiveLocations() {
  return [...document.querySelectorAll('#locationFilters input:checked')].map(i => i.value);
}
function getActiveRatings() {
  return [...document.querySelectorAll('#ratingFilters input:checked')].map(i => parseFloat(i.value));
}

function updateFeeRange(val) {
  State.maxFee = parseInt(val);
  const display = val >= 2500000 ? 'Any' : '₹' + (val / 100000).toFixed(1) + 'L';
  const el = document.getElementById('feeRangeDisplay');
  if (el) el.textContent = display;
  filterColleges();
}

function filterColleges() {
  const q       = (document.getElementById('listSearch')?.value || '').toLowerCase();
  const streams = getActiveStreams();
  const locs    = getActiveLocations();
  const ratings = getActiveRatings();
  const sortBy  = document.getElementById('sortSelect')?.value || 'rank';

  State.filteredColleges = COLLEGES.filter(c => {
    if (q && !c.name.toLowerCase().includes(q) && !c.location.toLowerCase().includes(q) && !c.stream.toLowerCase().includes(q)) return false;
    if (streams.length && !streams.includes(c.stream)) return false;
    if (locs.length && !locs.some(l => c.state.includes(l) || c.location.includes(l))) return false;
    if (c.fees > State.maxFee) return false;
    if (ratings.length && !ratings.some(r => c.rating >= r)) return false;
    return true;
  });

  State.filteredColleges.sort((a, b) => {
    if (sortBy === 'rank')     return a.rank - b.rank;
    if (sortBy === 'rating')   return b.rating - a.rating;
    if (sortBy === 'fee_asc')  return a.fees - b.fees;
    if (sortBy === 'fee_desc') return b.fees - a.fees;
    return 0;
  });

  State.currentPage = 1;
  renderColleges();
  renderActiveFilters(streams, locs);
}

function renderActiveFilters(streams, locs) {
  const cont = document.getElementById('activeFilters');
  if (!cont) return;
  cont.innerHTML = [...streams, ...locs].map(f =>
    `<span class="active-filter-chip">${f}
      <button onclick="removeFilter('${f}')" aria-label="Remove">×</button>
    </span>`
  ).join('');
}

function removeFilter(val) {
  document.querySelectorAll('#streamFilters input, #locationFilters input').forEach(i => {
    if (i.value === val) i.checked = false;
  });
  filterColleges();
}

function clearFilters() {
  document.querySelectorAll('#streamFilters input, #locationFilters input, #ratingFilters input')
    .forEach(i => i.checked = false);
  const range = document.getElementById('feeRange');
  if (range) range.value = 2500000;
  State.maxFee = 2500000;
  const display = document.getElementById('feeRangeDisplay');
  if (display) display.textContent = 'Any';
  const search = document.getElementById('listSearch');
  if (search) search.value = '';
  filterColleges();
}

// ─── MOBILE FILTER DRAWER ───
function openFilterDrawer() {
  const streams = ['Engineering', 'Medical', 'Management', 'Law', 'Arts'];
  const locs    = ['Delhi', 'Mumbai', 'Bangalore', 'Chennai', 'Hyderabad', 'Kolkata', 'Pune'];
  const activeStreams = getActiveStreams();
  const activeLocs   = getActiveLocations();

  const streamEl = document.getElementById('mobileStreamFilters');
  const locEl    = document.getElementById('mobileLocationFilters');

  if (streamEl) {
    streamEl.innerHTML = streams.map(s => {
      const active = activeStreams.includes(s);
      return `<button class="drawer-chip ${active ? 'active' : ''}" onclick="toggleMobileFilter(this, 'stream', '${s}')">${s}</button>`;
    }).join('');
  }

  if (locEl) {
    locEl.innerHTML = locs.map(l => {
      const active = activeLocs.includes(l);
      return `<button class="drawer-chip ${active ? 'active' : ''}" onclick="toggleMobileFilter(this, 'location', '${l}')">${l}</button>`;
    }).join('');
  }

  document.getElementById('filterDrawer').classList.add('open');
  document.getElementById('filterOverlay').classList.add('open');
}

function toggleMobileFilter(btn, type, val) {
  btn.classList.toggle('active');
  const selector = type === 'stream' ? '#streamFilters' : '#locationFilters';
  const cb = document.querySelector(`${selector} input[value="${val}"]`);
  if (cb) cb.checked = btn.classList.contains('active');
}

function closeFilterDrawer() {
  document.getElementById('filterDrawer').classList.remove('open');
  document.getElementById('filterOverlay').classList.remove('open');
}
