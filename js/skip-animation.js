/**
 * CITECH - Skip Animation Functions
 * Extracted from index-hybrid.html inline script
 */

// Skip Main Animation Function
function skipMainAnimation() {
  // Skip Button ausblenden
  const skipBtn = document.getElementById("skipMainAnimation");
  if (skipBtn) {
    skipBtn.classList.add("hidden");
  }

  // Text sofort nach oben verschieben
  const aiText = document.getElementById("aiText");
  if (aiText) {
    aiText.classList.add("slide-up");
  }

  // Neural Network sofort zeigen
  if (window.aiSystem && window.aiSystem.neuralNetwork) {
    window.aiSystem.neuralNetwork.revealNetwork();
  }

  // Quantum Nodes sofort zeigen
  if (window.aiSystem && window.aiSystem.quantumEffect) {
    window.aiSystem.quantumEffect.showQuantumNodes();
  }

  // Interaction Points sofort zeigen
  const interactionContainer = document.getElementById("interactionContainer");
  if (interactionContainer) {
    interactionContainer.classList.add("visible");

    // Create interaction points if not already created
    if (window.aiSystem && interactionContainer.children.length === 0) {
      window.aiSystem.createInteractionPoints();
      window.aiSystem.discoverPoints();
    }
  }

  // Tabs sofort zeigen
  const tabs = document.getElementById("accessTabs");
  if (tabs) {
    tabs.style.animation = "none";
    tabs.style.opacity = "1";
  }

  // Legal Footer sofort zeigen
  const footer = document.getElementById("legalFooter");
  if (footer) {
    footer.style.animation = "none";
    footer.style.opacity = "1";
  }

  // Evolution auf "Verstehend" setzen
  if (window.aiSystem) {
    window.aiSystem.understanding = 100;
    window.aiSystem.evolutionStage = 2;
    window.aiSystem.updateEvolution();
  }

  // Buttons sofort sichtbar machen
  document.body.classList.add('buttons-visible');
}

// Timer für Button-Sichtbarkeit nach Animation
setTimeout(function() {
  document.body.classList.add('buttons-visible');
}, 5800);

// Backup-Timer falls der erste nicht funktioniert
document.addEventListener('DOMContentLoaded', function() {
  setTimeout(function() {
    document.body.classList.add('buttons-visible');
    console.log('Buttons sollten jetzt sichtbar sein');
  }, 5000);
});