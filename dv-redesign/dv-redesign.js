// Step 1: recreate the Figma Document Verification look on the live page, at compact IQSandbox density.
// Paste into the console on /document-verification. Figma colors/radii/shadow; Inter; 4px-grid spacing.
(() => {
  const ID = 'dv-redesign-style';
  document.getElementById(ID)?.remove();
  if (!document.getElementById('dv-inter')) {
    const l = document.createElement('link');
    l.id = 'dv-inter'; l.rel = 'stylesheet';
    l.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap';
    document.head.appendChild(l);
  }
  const css = `
  :root{--dv-border:#e6e8f0;--dv-muted:#7e92a2;--dv-fg:#1f2937;--dv-primary:#0583d2;--dv-pill:#cef}
  body, .MuiTypography-root, .MuiTableCell-root, .MuiButton-root, .MuiInputBase-root{font-family:'Inter',sans-serif!important}
  /* cards: Figma radius + soft shadow, tighter padding */
  .document-verification-table-container{padding:16px!important;margin-top:12px!important;border-radius:20px!important;box-shadow:0 10px 60px #e2ecf980!important}
  /* table density (4px grid) */
  .leads-table-container table td{padding:8px 12px!important;font-size:13px!important;line-height:1.35!important}
  .leads-table-container table th{padding:8px 12px!important;font-size:13px!important;font-weight:500!important;color:var(--dv-muted)!important;white-space:nowrap}
  .leads-table-container table tbody td{border-bottom:1px solid var(--dv-border)!important}
  /* status pill: Figma light-blue pill, compact */
  .dv-box-design-dv-status{height:22px!important;min-width:0!important;padding:0 8px!important;border-radius:9999px!important;background:var(--dv-pill)!important;gap:2px}
  .dv-box-design-dv-status .dv-box-design-text{font-size:12px!important;font-weight:400!important;color:var(--dv-primary)!important}
  .dv-box-design-dv-status svg{width:14px!important;height:14px!important}
  /* summary card: remove fixed 140px heights, 24px numbers */
  .scoreboard-value-text{font-size:24px!important;line-height:32px!important;font-weight:600!important}
  .indicator-text-box p:not(.scoreboard-value-text){font-size:13px!important;line-height:18px!important;color:var(--dv-muted)!important}
  .score-board-card-content-inside{padding:0!important;height:auto!important}
  .score-board-card-content,.document-verification-list-wrapper,.campaign-quick-header-box{height:auto!important;min-height:0!important}
  .campaign-manager-dashboard-box{padding:12px 16px!important;height:auto!important;border-radius:20px!important}
  `;
  const st = document.createElement('style'); st.id = ID; st.textContent = css; document.head.appendChild(st);
})();
