// ─── DETAIL PAGE ───

function openDetail(id) {
  const c = COLLEGES.find(x => x.id === id);
  if (!c) return;

  const reviews = [
    { name: 'Rahul S.',  course: c.courses[0], rating: 5, text: 'Excellent faculty and world-class infrastructure. The peer group you get here is unmatched — everyone is incredibly driven and talented.', year: '2023' },
    { name: 'Priya M.',  course: c.courses[0], rating: 4, text: 'Great placement record and industry connections. The workload is intense but absolutely worth it for the career opportunities that open up.', year: '2022' },
    { name: 'Arjun K.',  course: c.courses.length > 1 ? c.courses[1] : c.courses[0], rating: 5, text: 'The research opportunities and lab facilities here are incredible. I got to work on cutting-edge projects from my very first semester.', year: '2023' },
  ];

  document.getElementById('page-detail').innerHTML = `
    <div class="detail-hero">
      <div class="detail-inner">
        <button class="detail-back" onclick="showPage('colleges')">← Back to results</button>
        <div class="detail-header">
          <div class="detail-logo">${c.short.charAt(0)}${c.short.split(' ').pop().charAt(0)}</div>
          <div>
            <h1 class="detail-college-name">${c.name}</h1>
            <div class="detail-meta">
              <span>📍 ${c.location}</span>
              <span>🏫 Est. ${c.established}</span>
              <span>🏛 ${c.type}</span>
              <span class="tag" style="color:#A5B4FC;background:rgba(165,180,252,.1);border:1px solid rgba(165,180,252,.2);">${c.stream}</span>
            </div>
          </div>
          <div class="detail-rating-big">
            <div class="detail-rating-num">${c.rating}</div>
            <div style="color:var(--amber);margin:4px 0;">★★★★★</div>
            <div class="detail-rating-sub">Overall Rating</div>
          </div>
        </div>
        <div class="detail-tabs">
          <button class="detail-tab active" onclick="switchTab(this,'tab-overview')">Overview</button>
          <button class="detail-tab" onclick="switchTab(this,'tab-courses')">Courses</button>
          <button class="detail-tab" onclick="switchTab(this,'tab-placements')">Placements</button>
          <button class="detail-tab" onclick="switchTab(this,'tab-reviews')">Reviews</button>
        </div>
      </div>
    </div>

    <div class="detail-body">
      <div class="detail-grid">
        <div>
          <!-- OVERVIEW -->
          <div id="tab-overview">
            <div class="section-card">
              <h3>About ${c.short}</h3>
              <p style="font-size:14px;color:var(--text-secondary);line-height:1.7;">
                ${c.name} is one of India's premier ${c.stream.toLowerCase()} institutions, established in ${c.established}.
                Known for its rigorous academics, distinguished faculty, and strong industry connections, it consistently
                ranks among the top colleges in the NIRF rankings (Rank #${c.nirf}). With a vibrant campus culture and
                extensive alumni network spanning global organisations, it offers an unparalleled education experience.
              </p>
            </div>
            <div class="section-card">
              <h3>Key Information</h3>
              <div class="info-row"><span class="label">Location</span><span class="value">${c.location}</span></div>
              <div class="info-row"><span class="label">Established</span><span class="value">${c.established}</span></div>
              <div class="info-row"><span class="label">Type</span><span class="value">${c.type} Institution</span></div>
              <div class="info-row"><span class="label">NIRF Rank</span><span class="value">#${c.nirf} (${c.stream})</span></div>
              <div class="info-row"><span class="label">Annual Fees</span><span class="value">₹${(c.fees/100000).toFixed(1)} Lakhs</span></div>
              <div class="info-row"><span class="label">Rating</span><span class="value">⭐ ${c.rating} / 5.0</span></div>
            </div>
          </div>

          <!-- COURSES -->
          <div id="tab-courses" class="hidden">
            <div class="section-card">
              <h3>Programmes Offered</h3>
              ${c.courses.map((course, i) => `
                <div class="course-item">
                  <div class="course-name">${course}</div>
                  <div class="course-meta">
                    <span>⏱ ${course.includes('PhD') ? '3–5 years' : course.includes('M.') || course.includes('MBA') || course.includes('PGDM') ? '2 years' : '4 years'}</span>
                    <span>💰 ₹${((c.fees * (0.8 + i * 0.1)) / 100000).toFixed(1)}L/yr</span>
                    <span>🎓 ${course.includes('PhD') ? 'Research' : 'Full-time'}</span>
                  </div>
                </div>`).join('')}
            </div>
          </div>

          <!-- PLACEMENTS -->
          <div id="tab-placements" class="hidden">
            <div class="section-card">
              <h3>Placement Statistics</h3>
              <div class="placement-grid">
                <div class="placement-stat"><div class="placement-stat-num">${c.placementPct}%</div><div class="placement-stat-label">Placement Rate</div></div>
                <div class="placement-stat"><div class="placement-stat-num">₹${c.avgPackage}L</div><div class="placement-stat-label">Avg. Package</div></div>
                <div class="placement-stat"><div class="placement-stat-num">₹${Math.round(c.avgPackage * 2.8)}L</div><div class="placement-stat-label">Highest Package</div></div>
              </div>
              <div style="margin-top:16px;">
                <div class="info-row"><span class="label">Top Recruiters</span><span class="value">${c.topRecruiter}</span></div>
                <div class="info-row"><span class="label">Median Package</span><span class="value">₹${Math.round(c.avgPackage * 0.85)}L</span></div>
                <div class="info-row"><span class="label">International Offers</span><span class="value">${Math.round(c.placementPct * 0.12)}%</span></div>
              </div>
            </div>
          </div>

          <!-- REVIEWS -->
          <div id="tab-reviews" class="hidden">
            <div class="section-card">
              <h3>Student Reviews</h3>
              ${reviews.map(r => `
                <div class="review-item">
                  <div class="review-header">
                    <div class="review-avatar">${r.name.charAt(0)}</div>
                    <div>
                      <div class="review-author">${r.name}</div>
                      <div class="review-course">${r.course} · Batch ${r.year}</div>
                    </div>
                    <div class="review-stars">${'★'.repeat(r.rating)}${'☆'.repeat(5 - r.rating)}</div>
                  </div>
                  <p class="review-text">${r.text}</p>
                </div>`).join('')}
            </div>
          </div>
        </div>

        <!-- SIDEBAR -->
        <div>
          <div class="detail-sidebar-card">
            <h3 style="font-family:'Fraunces',serif;font-size:18px;font-weight:600;color:var(--navy);margin-bottom:16px;">Quick Stats</h3>
            <div class="detail-sidebar-stats">
              <div class="detail-sidebar-stat">
                <div class="detail-sidebar-stat-num" style="color:var(--indigo);">${c.placementPct}%</div>
                <div class="detail-sidebar-stat-label">Placements</div>
              </div>
              <div class="detail-sidebar-stat">
                <div class="detail-sidebar-stat-num" style="color:var(--success);">₹${c.avgPackage}L</div>
                <div class="detail-sidebar-stat-label">Avg Package</div>
              </div>
            </div>
            <button class="detail-add-compare-btn" onclick="toggleCompare(${c.id})">+ Add to Compare</button>
            <button class="detail-back-list-btn" onclick="showPage('colleges')">← Back to List</button>
          </div>
        </div>
      </div>
    </div>`;

  showPage('detail');
}

function switchTab(btn, tabId) {
  const page = document.getElementById('page-detail');
  page.querySelectorAll('.detail-tab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
  page.querySelectorAll('[id^="tab-"]').forEach(t => t.classList.add('hidden'));
  page.querySelector('#' + tabId)?.classList.remove('hidden');
}
