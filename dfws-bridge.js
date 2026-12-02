/**
 * dfws-bridge.js — DFWS-Core Integration Bridge for VOID (File Manipulator)
 */

const CDN_BASE = (typeof window !== 'undefined' && window.__DFWS_CDN_BASE__)
  ? String(window.__DFWS_CDN_BASE__).replace(/\/+$/, '')
  : 'https://ui.dualsfwshield.be/DFWS-Core';

const [{ DFWSEngine }, { DFWSShell }] = await Promise.all([
  import(`${CDN_BASE}/js/dfws-engine.js`),
  import(`${CDN_BASE}/js/dfws-shell.js`)
]);

DFWSEngine.init({
  appId: 'void',
  defaultStyle: 'neon',
  defaultPreset: 'cyberpunk',
  syncHubUrl: `${CDN_BASE}/sync-hub.html`
});

DFWSShell.init({
  appId: 'void',
  registryUrl: `${CDN_BASE}/apps-registry.json`
});

document.getElementById('btn-void-switcher')?.addEventListener('click', () => {
  DFWSShell.openAppSwitcher();
});

document.getElementById('btn-void-appearance')?.addEventListener('click', () => {
  const overlay = DFWSShell.openModal({
    title: 'Apparence & Thème DFWS',
    content: '<div id="void-dfws-panel"></div>',
    footer: '<button type="button" class="dfws-btn dfws-btn--primary dfws-btn--sm" data-dfws-modal-close>Fermer</button>',
    size: 'lg'
  });
  const mount = overlay?.querySelector('#void-dfws-panel');
  if (mount) {
    DFWSEngine.renderSettingsPanel(mount, {
      onToast: (msg, type) => DFWSShell.toast(msg, { type })
    });
  }
});
