// ─── PREDICTOR PAGE ───

function renderPredictorPage() {
  document.getElementById('page-predictor').innerHTML = `
    <div class="predictor-outer">
      <div class="predictor-card">
        <h2 class="predictor-title">🎯 College Predictor</h2>
        <p class="predictor-sub">Enter your exam and rank to discover colleges where you have a strong chance of admission.</p>
        <div class="form-grid">
          <div class="form-group">
            <label>Exam</label>
            <select class="form-input form-select" id="predExam">
              <option value="">Select exam…</option>
              <option value="JEE Main">JEE Main</option>
              <option value="JEE Advanced">JEE Advanced</option>
              <option value="NEET">NEET</option>
              <option value="CAT">CAT</option>
              <option value="CLAT">CLAT</option>
              <option value="GATE">GATE</option>
            </select>
          </div>
          <div class="form-group">
            <label>Your Rank</label>
            <input class="form-input" id="predRank" type="number" placeholder="e.g. 5000" min="1"/>
          </div>
          <div class="form-group">
            <label>Category</label>
            <select class="form-input form-select" id="predCategory">
              <option value="General">General</option>
              <option value="OBC">OBC</option>
              <option value="SC">SC</option>
              <option value="ST">ST</option>
            </select>
          </div>
          <div class="form-group">
            <label>Preferred Location</label>
            <select class="form-input form-select" id="predLocation">
              <option value="">Any location</option>
              <option value="Delhi">Delhi</option>
              <option value="Mumbai">Mumbai</option>
              <option value="Bangalore">Bangalore</option>
              <option value="Chennai">Chennai</option>
              <option value="Hyderabad">Hyderabad</option>
            </select>
          </div>
        </div>
        <button class="predict-btn" onclick="runPredictor()">Find My Colleges →</button>
        <div class="predictor-results" id="predictorResults"></div>
      </div>
    </div>`;
}

function runPredictor() {
  const exam     = document.getElementById('predExam').value;
  const rank     = parseInt(document.getElementById('predRank').value);
  const location = document.getElementById('predLocation').value;
  const resultsDiv = document.getElementById('predictorResults');

  if (!exam) {
    resultsDiv.innerHTML = `<div class="predictor-error">Please select an exam.</div>`;
    return;
  }
  if (!rank || rank < 1) {
    resultsDiv.innerHTML = `<div class="predictor-error">Please enter a valid rank.</div>`;
    return;
  }

  resultsDiv.innerHTML = `<div class="predictor-loading">🔍 Analysing your profile…</div>`;

  setTimeout(() => {
    const pool  = PREDICTOR_DATA[exam] || [];
    const isCAT = exam === 'CAT';

    let results = pool.map(entry => {
      const college = COLLEGES.find(c => c.id === entry.id);
      if (!college) return null;
      if (location && !college.state.includes(location) && !college.location.includes(location)) return null;

      let chance, chanceClass;
      if (isCAT) {
        const diff = rank - entry.threshold;
        if (diff >= 3)       { chance = 90; chanceClass = 'high'; }
        else if (diff >= 0)  { chance = 70; chanceClass = 'medium'; }
        else if (diff >= -5) { chance = 40; chanceClass = 'medium'; }
        else                 { chance = 15; chanceClass = 'low'; }
      } else {
        const ratio = entry.threshold / rank;
        if (ratio >= 1.5)    { chance = 90; chanceClass = 'high'; }
        else if (ratio >= 0.8){ chance = 65; chanceClass = 'medium'; }
        else if (ratio >= 0.5){ chance = 35; chanceClass = 'medium'; }
        else                  { chance = 12; chanceClass = 'low'; }
      }
      return { college, chance, chanceClass };
    }).filter(Boolean);

    results.sort((a, b) => b.chance - a.chance);

    // fallback if nothing matched
    if (!results.length) {
      results = COLLEGES.filter(c => c.stream !== 'Medical').slice(0, 4).map(c => ({
        college: c,
        chance: Math.floor(Math.random() * 30 + 10),
        chanceClass: 'low',
      }));
    }

    const chanceLabel = { high: 'HIGH', medium: 'GOOD', low: 'LOW' };

    resultsDiv.innerHTML = `
      <h3 class="predictor-results-title">${results.length} colleges found for your profile</h3>
      ${results.map(r => `
        <div class="result-card" onclick="openDetail(${r.college.id})">
          <div class="chance-circle ${r.chanceClass}">
            <span class="chance-pct">${r.chance}%</span>
            <span class="chance-label">${chanceLabel[r.chanceClass]}</span>
          </div>
          <div>
            <div class="result-name">${r.college.name}</div>
            <div class="result-detail">
              <span>📍 ${r.college.location}</span>
              <span>⭐ ${r.college.rating}</span>
              <span>💰 ₹${(r.college.fees / 100000).toFixed(1)}L/yr</span>
            </div>
          </div>
          <div class="result-arrow">View →</div>
        </div>`).join('')}`;
  }, 900);
}
