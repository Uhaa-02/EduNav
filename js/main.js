// ─── MAIN — app boot ───
document.addEventListener('DOMContentLoaded', () => {
  // inject drawer chip styles (tiny, no extra file needed)
  const style = document.createElement('style');
  style.textContent = `
    .drawer-chip {
      padding: 6px 14px; border-radius: 20px; font-size: 13px; font-weight: 500;
      cursor: pointer; border: 1.5px solid var(--slate-border);
      background: white; color: var(--text-secondary); transition: all .15s;
    }
    .drawer-chip.active {
      border-color: var(--indigo); background: var(--indigo-pale); color: var(--indigo);
    }
  `;
  document.head.appendChild(style);

  // render the home page first
  renderHome();
});
