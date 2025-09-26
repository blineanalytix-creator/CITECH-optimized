/**
 * CITECH - Interaction Override
 * Override the interactionData for 8 interaction points
 */

// Override the interactionData in main.js
document.addEventListener('DOMContentLoaded', function() {
  if (window.aiSystem) {
    window.aiSystem.interactionData = [
      { label: 'Module', panel: 'module' },
      { label: 'Compliance', panel: 'compliance' },
      { label: 'Tools', panel: 'tools' },
      { label: 'Methodik', panel: 'methodik' },
      { label: 'Förderung', panel: 'foerderung' },
      { label: 'Team', panel: 'team' },
      { label: 'Termine', panel: 'termine' },
      { label: 'Kontakt', panel: 'kontakt' }
    ];
  }
});