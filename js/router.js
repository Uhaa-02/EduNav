// ─── ROUTER ───
function showPage(name) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('page-' + name).classList.add('active');
  document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
  if (name === 'colleges')  { renderCollegesPage(); }
  if (name === 'compare')   { renderCompare(); }
  if (name === 'home')      { renderHome(); }
  if (name === 'predictor') { renderPredictorPage(); }
  window.scrollTo(0, 0);
}

function toggleMobileMenu() {
  document.getElementById('mobileMenu').classList.toggle('open');
}
