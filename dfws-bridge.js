/**
 * dfws-bridge.js — DFWS-Core Integration Bridge for DFWVoid
 */

const CDN_BASE = (typeof window !== 'undefined' && window.__DFWS_CDN_BASE__)
  ? String(window.__DFWS_CDN_BASE__).replace(/\/+$/, '')
  : 'https://ui.dualsfwshield.be/DFWS-Core';

const [{ DFWSEngine }, { DFWSShell }] = await Promise.all([
  import(`${CDN_BASE}/js/dfws-engine.js`),
  import(`${CDN_BASE}/js/dfws-shell.js`)
]);

try {
  if (!localStorage.getItem('dfws_theme_v1_dfwvoid')) {
    const legacy = localStorage.getItem('dfws_theme_v1_void');
    if (legacy) localStorage.setItem('dfws_theme_v1_dfwvoid', legacy);
  }
} catch (_) {}

DFWSEngine.init({
  appId: 'dfwvoid',
  defaultStyle: 'neon',
  defaultPreset: 'cyberpunk',
  syncHubUrl: `${CDN_BASE}/sync-hub.html`
});

DFWSShell.init({
  appId: 'dfwvoid',
  registryUrl: `${CDN_BASE}/apps-registry.json`
});

DFWSEngine.registerGlassTargets([
  { selector: '.app-header', kind: 'topbar', depth: 11, strength: 56, chromaticAberration: 3, blur: 2.5, saturate: 1.78, brightness: 1.06 },
  { selector: '.panel', kind: 'floating', depth: 10, strength: 44, chromaticAberration: 2, blur: 2.5, saturate: 1.72, brightness: 1.05 }
]);

document.getElementById('btn-void-switcher')?.addEventListener('click', () => {
  DFWSShell.openAppSwitcher();
});

document.getElementById('btn-void-appearance')?.addEventListener('click', () => {
  const overlay = DFWSShell.openModal({
    title: 'Apparence & Thème DFWVoid',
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
