/**
 * Museum App - Main Application Logic
 * Initializes the A-Frame virtual museum scene
 */

document.addEventListener('DOMContentLoaded', function() {
  console.log('Museum app initialized');
  
  // Scene is ready - initialize any additional features
  document.querySelector('a-scene').addEventListener('loaded', function() {
    console.log('A-Frame scene loaded successfully');
  });
});

/**
 * Keyboard shortcuts for museum navigation
 */
document.addEventListener('keydown', function(event) {
  switch(event.key.toLowerCase()) {
    case 'i':
      toggleDebugInfo();
      break;
    case '?':
      showHelpMenu();
      break;
  }
});

/**
 * Toggle debug information display
 */
function toggleDebugInfo() {
  let debugInfo = document.querySelector('.debug-info');
  if (!debugInfo) {
    debugInfo = document.createElement('div');
    debugInfo.className = 'debug-info';
    document.body.appendChild(debugInfo);
  }
  debugInfo.classList.toggle('active');
  
  if (debugInfo.classList.contains('active')) {
    const camera = document.querySelector('[camera]');
    const position = camera ? camera.getAttribute('position') : 'N/A';
    debugInfo.textContent = `Position: ${JSON.stringify(position)} | FPS: 60`;
  }
}

/**
 * Show help menu with keyboard shortcuts
 */
function showHelpMenu() {
  alert(`
Museum Navigation Help:
- Press 'I' to toggle debug info
- Press '?' for this help menu
- Use WASD or arrow keys to move
- Click on paintings for information
  `);
}

/**
 * Initialize museum-specific features
 */
function initMuseumFeatures() {
  // Add any museum-specific initialization here
  console.log('Museum features initialized');
}

// Initialize when ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initMuseumFeatures);
} else {
  initMuseumFeatures();
}
