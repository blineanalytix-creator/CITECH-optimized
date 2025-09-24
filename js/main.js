/**
 * CITECH - Main Application Logic
 * Version: 1.0
 * Description: Initializes and coordinates all systems
 */

class AISystem {
    constructor() {
        this.understanding = 0;
        this.evolutionStage = 0;
        this.discovered = 0;
        
        this.evolutionStages = [
            'Bewusstsein: Erwachend',
            'Bewusstsein: Lernend',
            'Bewusstsein: Verstehend',
            'Bewusstsein: Verbunden'
        ];
        
        this.greetings = [
            'Willkommen.',
            'Wir lernen.',
            'Wir verstehen.',
            'Wir sind verbunden.'
        ];
        
        this.states = [
            'Wir sind CITECH',
            'Wir formen Experten',
            'Wir teilen Wissen',
            'Gemeinsam zur Excellence'
        ];
        
        this.hintMessages = [
            "Entdecken Sie unsere Welt",
            "Klicken Sie die leuchtenden Punkte",
            "6 Module warten auf Sie", 
            "Fast vollständig erkundet",
            "Sie verstehen uns",
            "Wir sind bereit für Sie"
        ];
        
        this.interactionData = [
            { label: 'Module', panel: 'module' },
            { label: 'Methodik', panel: 'methodik' },
            { label: 'Förderung', panel: 'foerderung' },
            { label: 'Kontakt', panel: 'kontakt' },
            { label: 'Team', panel: 'team' },
            { label: 'Start', panel: 'start' }
        ];
        
        // System references
        this.neuralNetwork = null;
        this.quantumEffect = null;
        this.panelManager = null;
    }

    init() {
        // Make body visible
        document.body.classList.add('visible');
        
        // Initialize all systems
        this.initializeSystems();
        
        // Start main animation sequence
        this.startAnimationSequence();
        
        // Setup interaction handlers
        this.setupInteractionHandlers();
    }

    initializeSystems() {
        // Initialize Neural Network
        this.neuralNetwork = new NeuralNetwork();
        
        // Initialize Quantum Effects
        this.quantumEffect = new QuantumEffect();
        
        // Initialize Panel Manager
        this.panelManager = new PanelManager();
        this.panelManager.setQuantumEffect(this.quantumEffect);
        this.panelManager.setNeuralNetwork(this.neuralNetwork);
    }

    startAnimationSequence() {
        // Text slide animation after 2 seconds
        setTimeout(() => {
            const aiText = document.getElementById('aiText');
            if (aiText) {
                aiText.classList.add('slide-up');
            }
            
            // After text slides, show network
            setTimeout(() => {
                if (this.neuralNetwork) {
                    this.neuralNetwork.revealNetwork();
                }
                
                if (this.quantumEffect) {
                    this.quantumEffect.showQuantumNodes();
                }
                
                // Show interaction points
                const interactionContainer = document.getElementById('interactionContainer');
                if (interactionContainer) {
                    setTimeout(() => {
                        interactionContainer.classList.add('visible');
                        this.createInteractionPoints();
                        this.discoverPoints();

                        const skipBtn = document.getElementById('skipMainAnimation');
                         if (skipBtn) {
                            skipBtn.classList.add('hidden');
                         }   
                    }, 2000);
                }
            }, 1500);
        }, 3000);
    }

    createInteractionPoints() {
        const interactionContainer = document.getElementById('interactionContainer');
        const selectedNodeIndices = [10, 25, 40, 55, 65, 35];
        
        this.interactionData.forEach((data, index) => {
            if (index < selectedNodeIndices.length && this.neuralNetwork) {
                const nodePosition = this.neuralNetwork.getNodePosition(selectedNodeIndices[index]);
                
                if (nodePosition) {
                    const point = document.createElement('div');
                    point.className = 'interaction-point';
                    point.setAttribute('data-label', data.label);
                    point.setAttribute('data-panel', data.panel);
                    point.style.left = nodePosition.x + 'px';
                    point.style.top = nodePosition.y + 'px';
                    interactionContainer.appendChild(point);
                    
                    // Add hover effect
                    if (window.customCursor) {
                        window.customCursor.addHoverToElement(point);
                    }
                }
            }
        });
    }

    discoverPoints() {
        const points = document.querySelectorAll('.interaction-point');
        points.forEach((point, i) => {
            setTimeout(() => {
                point.classList.add('discovered');
                this.discovered++;
                this.updateProgress();
            }, i * 600);
        });
    }

    setupInteractionHandlers() {
        // Click handler for interaction points
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('interaction-point')) {
                const panelName = e.target.dataset.panel;
                
                // Trigger quantum collapse
                this.quantumEffect.triggerQuantumCollapse(
                    e.target, 
                    panelName, 
                    this.neuralNetwork
                );
                
                // Update tabs
                const tabs = document.querySelectorAll('.tab-item');
                tabs.forEach(t => {
                    if (t.dataset.panel === panelName) {
                        t.classList.add('active');
                    } else {
                        t.classList.remove('active');
                    }
                });
                
                // Mark as learned
                if (!e.target.classList.contains('learned')) {
                    e.target.classList.add('learned');
                    this.updateProgress();
                }
            }
        });
    }

    updateProgress() {
        this.understanding = Math.min(100, this.understanding + (100/6));
        
        // Update hint message
        const messageIndex = Math.floor((this.understanding / 100) * (this.hintMessages.length - 1));
        const hintMessage = document.getElementById('hintMessage');
        if (hintMessage) {
            hintMessage.textContent = this.hintMessages[messageIndex];
        }
        
        // Update hint animation
        const hint = document.querySelector('.interaction-hint');
        if (hint) {
            hint.classList.add('updated');
            setTimeout(() => hint.classList.remove('updated'), 500);
        }
        
        // Check evolution stages
        if (this.understanding >= 25 && this.evolutionStage === 0) {
            this.evolutionStage++;
            this.updateEvolution();
        } else if (this.understanding >= 50 && this.evolutionStage === 1) {
            this.evolutionStage++;
            this.updateEvolution();
        } else if (this.understanding >= 75 && this.evolutionStage === 2) {
            this.evolutionStage++;
            this.updateEvolution();
        } else if (this.understanding >= 100 && this.evolutionStage === 3) {
            setTimeout(() => {
                const greeting = document.getElementById('greeting');
                const state = document.getElementById('state');
                const hintMessage = document.getElementById('hintMessage');
                
                if (greeting) greeting.textContent = 'Willkommen im Team.';
                if (state) state.textContent = 'Lassen Sie uns beginnen.';
                if (hintMessage) hintMessage.textContent = 'Vereinbaren Sie einen Termin mit uns';
            }, 1000);
        }
    }

    updateEvolution() {
        const evolution = document.getElementById('evolution');
        const greeting = document.getElementById('greeting');
        const state = document.getElementById('state');
        
        if (evolution) evolution.textContent = this.evolutionStages[this.evolutionStage];
        if (greeting) greeting.textContent = this.greetings[this.evolutionStage];
        if (state) state.textContent = this.states[this.evolutionStage];
        
        // Pulse random nodes
        if (this.neuralNetwork) {
            this.neuralNetwork.pulseRandomNodes(5);
        }
    }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    // Initialize AI System
    window.aiSystem = new AISystem();
    window.aiSystem.init();
});