(() => {
  const CLASS = 'sketch-mode';
  let isEnabled = true;
  let classObserver = null;

  // ── Font ──────────────────────────────────────────────────────────────────
  function injectFont() {
    if (document.getElementById('sketch-font')) return;
    const link = document.createElement('link');
    link.id = 'sketch-font';
    link.rel = 'stylesheet';
    link.href = 'https://fonts.googleapis.com/css2?family=Caveat:wght@400;600;700&display=swap';
    (document.head || document.documentElement).appendChild(link);
  }

  // ── SVG filters ───────────────────────────────────────────────────────────
  function injectSVGFilters() {
    if (document.getElementById('sketch-svg-filters')) return;
    const target = document.body || document.documentElement;
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.id = 'sketch-svg-filters';
    svg.setAttribute('style', 'position:absolute;width:0;height:0;overflow:hidden;pointer-events:none');
    svg.innerHTML = `
      <defs>
        <filter id="sketch-photo" color-interpolation-filters="sRGB">
          <feColorMatrix type="saturate" values="0.65" result="desat"/>
          <feComponentTransfer in="desat">
            <feFuncR type="linear" slope="1.08" intercept="-0.02"/>
            <feFuncG type="linear" slope="1.08" intercept="-0.02"/>
            <feFuncB type="linear" slope="1.08" intercept="-0.02"/>
          </feComponentTransfer>
        </filter>
      </defs>`;
    target.appendChild(svg);
  }

  // ── Apply/remove class on <html> ──────────────────────────────────────────
  function applyClass(enabled) {
    document.documentElement.classList.toggle(CLASS, enabled);
  }

  // ── MutationObserver: Twitter's React must not strip our class ────────────
  function watchClass() {
    if (classObserver) return;
    classObserver = new MutationObserver(() => {
      if (isEnabled && !document.documentElement.classList.contains(CLASS)) {
        document.documentElement.classList.add(CLASS);
      }
    });
    classObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class', 'style'],
    });
  }

  // ── Boot ──────────────────────────────────────────────────────────────────
  async function init() {
    injectFont();

    const { sketchEnabled = true } = await chrome.storage.sync.get('sketchEnabled');
    isEnabled = sketchEnabled;
    applyClass(isEnabled);
    watchClass();

    // SVG filters need body — retry if not ready yet
    if (document.body) {
      injectSVGFilters();
    } else {
      document.addEventListener('DOMContentLoaded', injectSVGFilters);
    }
  }

  init();

  // ── Listen for popup toggle ───────────────────────────────────────────────
  chrome.runtime.onMessage.addListener((msg) => {
    if (msg.type === 'sketch-toggle') {
      isEnabled = msg.enabled;
      applyClass(isEnabled);
    }
  });
})();
