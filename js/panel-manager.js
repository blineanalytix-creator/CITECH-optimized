/**
 * CITECH - Panel Manager
 * Version: 1.0
 * Description: Manages content panels including fullscreen functionality
 */

class PanelManager {
    constructor() {
        this.panels = document.querySelectorAll('.content-panel');
        this.tabs = document.querySelectorAll('.tab-item');
        this.quantumEffect = null;
        this.neuralNetwork = null;
        
        this.init();
    }

    init() {
        this.setupPanelCloseButtons();
        this.setupTabNavigation();
        this.setupKeyboardNavigation();
    }

    setupPanelCloseButtons() {
        document.querySelectorAll('.panel-close').forEach(btn => {
            btn.addEventListener('click', () => {
                this.closePanel(btn.parentElement);
            });
        });
    }

    setupTabNavigation() {
        this.tabs.forEach(tab => {
            tab.addEventListener('click', (e) => {
                const panelName = tab.dataset.panel;
                const orbElement = document.querySelector(`.interaction-point[data-panel="${panelName}"]`);
                
                if (orbElement && this.quantumEffect) {
                    // Trigger quantum collapse for this orb
                    this.quantumEffect.triggerQuantumCollapse(orbElement, panelName, this.neuralNetwork);
                    
                    // Update tabs
                    this.tabs.forEach(t => t.classList.remove('active'));
                    tab.classList.add('active');
                    
                    // Mark as learned and update progress
                    if (!orbElement.classList.contains('learned')) {
                        orbElement.classList.add('learned');
                        if (window.aiSystem) {
                            window.aiSystem.updateProgress();
                        }
                    }
                }
            });
            
            // Add hover effect
            if (window.customCursor) {
                window.customCursor.addHoverToElement(tab);
            }
        });
    }

    setupKeyboardNavigation() {
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Tab') {
                const accessTabs = document.querySelector('.access-tabs');
                if (accessTabs) {
                    accessTabs.style.animation = 'none';
                    accessTabs.style.opacity = '1';
                }
            }
            
            if (e.key === 'Escape') {
                this.closeAllPanels();
            }
        });
    }

    closePanel(panelElement) {
        panelElement.classList.remove('quantum-formed');
        panelElement.classList.remove('fullscreen');
        
        // Reset quantum nodes
        if (this.quantumEffect) {
            this.quantumEffect.resetQuantumNodes(this.neuralNetwork);
        }
        
        // Reset active tab
        this.tabs.forEach(t => t.classList.remove('active'));
    }

    closeAllPanels() {
        this.panels.forEach(panel => {
            this.closePanel(panel);
        });
    }

    // Set references to other systems
    setQuantumEffect(quantumEffect) {
        this.quantumEffect = quantumEffect;
    }

    setNeuralNetwork(neuralNetwork) {
        this.neuralNetwork = neuralNetwork;
    }
}

/**
 * Expand Panel to Fullscreen
 * This function is called directly from onclick in HTML
 */
function expandPanel(button) {
    const panel = button.closest('.content-panel');
    
    if (panel) {
        panel.classList.toggle('fullscreen');
        
        // Update button text
        if (panel.classList.contains('fullscreen')) {
            button.innerHTML = `
                <span class="expand-button-title">${button.querySelector('.expand-button-title').textContent}</span>
                <span>Weniger anzeigen ←</span>
            `;
        } else {
            button.innerHTML = `
                <span class="expand-button-title">${button.querySelector('.expand-button-title').textContent}</span>
                <span>Mehr erfahren →</span>
            `;
        }
        
        // Animate transition
        panel.style.transition = 'all 0.5s cubic-bezier(0.23, 1, 0.32, 1)';
    }
}

// Make expandPanel globally available
window.expandPanel = expandPanel;

// Export PanelManager
window.PanelManager = PanelManager;