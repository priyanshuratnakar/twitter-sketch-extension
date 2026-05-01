const toggle = document.getElementById('toggle');
const status = document.getElementById('status');

function setStatus(enabled) {
  status.textContent = enabled ? 'Sketch mode is on ✓' : 'Sketch mode is off';
  status.className = 'status ' + (enabled ? 'on' : 'off');
}

// Load saved state
chrome.storage.sync.get({ sketchEnabled: true }, ({ sketchEnabled }) => {
  toggle.checked = sketchEnabled;
  setStatus(sketchEnabled);
});

// On toggle
toggle.addEventListener('change', () => {
  const enabled = toggle.checked;
  chrome.storage.sync.set({ sketchEnabled: enabled });
  setStatus(enabled);

  // Tell the active Twitter/X tab
  chrome.tabs.query({ active: true, currentWindow: true }, ([tab]) => {
    if (tab) {
      chrome.tabs.sendMessage(tab.id, { type: 'sketch-toggle', enabled });
    }
  });
});
