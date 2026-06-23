// ─── COMPARE ───

function toggleCompare(id) {
  const c = COLLEGES.find(x => x.id === id);
  if (!c) return;
  const idx = State.compareList.findIndex(x => x.id === id);
  if (idx > -1) {
    State.compareList.splice(idx, 1);
  } else {
    if (State.compareList.length >= 3) {
      alert('You can compare up to 3 colleges. Remove one first.');
      return;
    }
    State.compareList.push(c);
  }
  updateCompareUI();
  // re-render cards if on colleges page
  if (document.getElementById('page-colleges').classList.contains('active')) {
    renderColleges();
  }
}

function updateCompareUI() {
  const n   = State.compareList.length;
  const btn = document.getElementById('navCompareBtn');
  const cnt = document.getElementById('navCompareCnt');
  const toast    = document.getElementById('compareToast');
  const toastMsg = document.getElementById('toastMsg');

  if (btn) btn.classList.toggle('hidden', n === 0);
  if (cnt) cnt.textContent = n;

  if (n > 0) {
    toastMsg.textContent = n === 1 ? '1 college added to compare' : `${n} colleges added`;
    toast.classList.add('show');
  } else {
    toast.classList.remove('show');
  }
}

function clearCompare() {
  State.compareList = [];
  updateCompareUI();
  if (document.getElementById('page-colleges').classList.contains('active')) renderColleges();
  if (document.getElementById('page-compare').classList.contains('active'))  renderCompare();
}

function removeFromCompare(id) {
  State.compareList = State.compareList.filter(c => c.id !== id);
  updateCompareUI();
  renderCompare();
}

function renderCompare() {
  document.getElementById('page-compare').innerHTML = `
    <div class="compare-outer">
      <div class="compare-title-row">
        <h2>Compare Colleges</h2>
        <button class="compare-clear-btn" onclick="clearCompare()">Clear All</button>
      </div>
      <div class="compare-selector" id="compareSlots"></div>
      <div id="compareTable"></div>
    </div>`;

  renderCompareSlots();

  if (State.compareList.length < 2) {
    document.getElementById('compareTable').innerHTML = `
      <div class="compare-empty">
        <div class="compare-empty-icon">⚖️</div>
        <div class="compare-empty-title">Add at least 2 colleges to compare</div>
        <p style="font-size:14px;color:var(--text-secondary);margin-top:8px;">Browse colleges and click "+ Compare" to add them here.</p>
        <button class="compare-browse-btn" onclick="showPage('colleges')">Browse Colleges</button>
      </div>`;
    return;
  }

  const attrs = [
    { label: 'Location',      key: 'location' },
    { label: 'Type',          key: 'type' },
    { label: 'Stream',        key: 'stream' },
    { label: 'Established',   key: 'established' },
    { label: 'Annual Fees',   key: 'fees',         format: v => `₹${(v/100000).toFixed(1)}L`, best: 'min' },
    { label: 'Rating',        key: 'rating',       format: v => `⭐ ${v}`,                    best: 'max' },
    { label: 'NIRF Rank',     key: 'nirf',         format: v => `#${v}`,                      best: 'min' },
    { label: 'Placement %',   key: 'placementPct', format: v => `${v}%`,                      best: 'max' },
    { label: 'Avg Package',   key: 'avgPackage',   format: v => `₹${v}L`,                     best: 'max' },
    { label: 'Top Recruiter', key: 'topRecruiter' },
  ];

  const headers = `<tr>
    <th></th>
    ${State.compareList.map(c => `
      <td style="padding:0">
        <div class="compare-college-header">
          <div class="compare-college-name">${c.short}</div>
          <div class="compare-college-loc">📍 ${c.location}</div>
          <button class="compare-remove-btn" onclick="removeFromCompare(${c.id})">✕ Remove</button>
        </div>
      </td>`).join('')}
  </tr>`;

  const rows = attrs.map(attr => {
    const vals = State.compareList.map(c => c[attr.key]);
    let bestIdx = -1;
    if (attr.best) {
      const nums = vals.map(v => parseFloat(v));
      bestIdx = attr.best === 'max' ? nums.indexOf(Math.max(...nums)) : nums.indexOf(Math.min(...nums));
    }
    return `<tr>
      <th>${attr.label}</th>
      ${vals.map((v, i) => {
        const disp = attr.format ? attr.format(v) : v;
        return `<td class="${i === bestIdx ? 'compare-best' : ''}">${disp}${i === bestIdx ? ' ✓' : ''}</td>`;
      }).join('')}
    </tr>`;
  }).join('');

  document.getElementById('compareTable').innerHTML = `
    <div class="compare-table-wrap">
      <table class="compare-table">${headers}${rows}</table>
    </div>`;
}

function renderCompareSlots() {
  const cont = document.getElementById('compareSlots');
  if (!cont) return;
  let html = '';
  for (let i = 0; i < 3; i++) {
    if (i < State.compareList.length) {
      const c = State.compareList[i];
      html += `
        <div class="compare-slot filled">
          <div class="compare-slot-name">${c.short}</div>
          <div class="compare-slot-loc">${c.location}</div>
          <button class="compare-slot-remove" onclick="removeFromCompare(${c.id})">✕ Remove</button>
        </div>`;
    } else {
      html += `
        <div class="compare-slot" onclick="showPage('colleges')">
          <span class="compare-slot-plus">+</span>
          <span class="compare-slot-placeholder">Add a college</span>
        </div>`;
    }
  }
  cont.innerHTML = html;
}
