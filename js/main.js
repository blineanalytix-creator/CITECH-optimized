/**
 * CITECH - Main Application Logic
 * Version: 1.1
 * Description: Initializes and coordinates all systems with session memory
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
            'Wilkommen im Team.'
        ];
        
        this.states = [
            'Wir sind CITECH',
            'Wir formen Experten',
            'Wir teilen Wissen',
            'Lassen Sie uns beginnen.'
        ];
        
        this.hintMessages = [
            "Entdecken Sie unsere Welt",
            "Klicken Sie die leuchtenden Punkte",
            "3 Module warten auf Sie", 
            "Fast vollständig erkundet",
            "Sie verstehen uns",
            "Wir sind bereit für Sie"
        ];
        
        this.interactionData = [
            { label: 'Schulung', panel: 'module' },
            { label: 'Regeltreue', panel: 'Regeltreue' },
            { label: 'Tools', panel: 'tools' },
            { label: 'Methodik', panel: 'methodik' },
            { label: 'Förderung', panel: 'foerderung' },
            { label: 'Über uns', panel: 'team' },
            { label: 'Termine', panel: 'termine' },
            { label: 'Kontakt', panel: 'kontakt' }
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
        
        // Check if animation was already seen in this session
        if (sessionStorage.getItem('main-animation-seen')) {
            // Skip directly to end state
            this.skipToEndState();
        } else {
            // Start main animation sequence
            this.startAnimationSequence();
            // Mark animation as seen
            sessionStorage.setItem('main-animation-seen', 'true');
        }
        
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
                // WICHTIG: Wir setzen NICHT transform initial, da CSS das schon macht!
                // Nur will-change für Performance
                aiText.style.willChange = 'transform';
                
                // Double requestAnimationFrame für smooth start
                requestAnimationFrame(() => {
                    requestAnimationFrame(() => {
                        // Einfach die Klasse hinzufügen - CSS kümmert sich um den Rest
                        aiText.classList.add('slide-up');
                        
                        // Clean up nach Animation (1.5s transition time)
                        setTimeout(() => {
                            aiText.style.willChange = 'auto';
                        }, 1500);
                    });
                });
            }
            
            // After text slides, show network
            setTimeout(() => {
                if (this.neuralNetwork) {
                    // Optional: Network GPU-Optimierung
                    const networkContainer = document.querySelector('.neural-network');
                    if (networkContainer) {
                        networkContainer.style.transform = 'translateZ(0)';
                    }
                    this.neuralNetwork.revealNetwork();
                }
                
                if (this.quantumEffect) {
                    // Optional: Quantum nodes GPU-Optimierung
                    const quantumContainer = document.getElementById('quantumNodesContainer');
                    if (quantumContainer) {
                        quantumContainer.style.willChange = 'transform';
                    }
                    this.quantumEffect.showQuantumNodes();
                }
                
                // Show interaction points
                const interactionContainer = document.getElementById('interactionContainer');
                const quantumContainer = document.getElementById('quantumNodesContainer');  // ✅ NEU
                if (interactionContainer) {
                    setTimeout(() => {
                        // GPU-Layer für interaction points
                        interactionContainer.style.transform = 'translateZ(0)';
                        interactionContainer.classList.add('visible');
                        
                        this.createInteractionPoints();
                        this.discoverPoints();

                        const skipBtn = document.getElementById('skipMainAnimation');
                        if (skipBtn) {
                            skipBtn.classList.add('hidden');
                        }
                        
                        // Clean up will-change nach allen Animationen
                        setTimeout(() => {
                            if (quantumContainer) {
                                quantumContainer.style.willChange = 'auto';
                            }
                            interactionContainer.style.willChange = 'auto';
                        }, 2000);
                    }, 2000);
                }
            }, 1500);
        }, 3000); // Zurück auf 3000ms für besseres Timing
    }

    skipToEndState() {
        // Text direkt nach oben
        const aiText = document.getElementById('aiText');
        if (aiText) {
            aiText.classList.add('slide-up');
        }
        
        // Neural Network sofort sichtbar ohne Animation
        if (this.neuralNetwork) {
            // Direkt alle Paths und Nodes sichtbar machen
            const paths = document.querySelectorAll('.neural-path');
            const nodes = document.querySelectorAll('.neural-node');
            
            paths.forEach(path => {
                path.style.animation = 'none';
                path.style.opacity = '1';
                path.style.strokeDashoffset = '0';
            });
            
            nodes.forEach(node => {
                node.style.animation = 'none';
                node.style.opacity = '1';
            });
            
            // Start ambient animations
            this.neuralNetwork.startAmbientAnimations();
        }
        
        // Quantum Nodes sofort sichtbar
        if (this.quantumEffect) {
            const quantumNodes = document.querySelectorAll('.quantum-node');
            quantumNodes.forEach(node => {
                node.classList.add('visible');
            });
        }
        
        // Interaction Points sofort sichtbar und discovered
        const interactionContainer = document.getElementById('interactionContainer');
        if (interactionContainer) {
            interactionContainer.classList.add('visible');
            
            // Create points if not already created
            if (interactionContainer.children.length === 0) {
                this.createInteractionPoints();
            }
            
            // Alle Punkte sofort als discovered markieren
            setTimeout(() => {
                const points = document.querySelectorAll('.interaction-point');
                points.forEach(point => {
                    point.classList.add('discovered');
                });
                this.discovered = points.length;
            }, 100);
        }
        
        // Skip Button verstecken
        const skipBtn = document.getElementById('skipMainAnimation');
        if (skipBtn) {
            skipBtn.style.display = 'none';
        }
        
        // Tabs und Footer sofort zeigen ohne Animation
        const tabs = document.getElementById('accessTabs');
        const footer = document.getElementById('legalFooter');
        
        if (tabs) {
            tabs.style.animation = 'none';
            tabs.style.opacity = '1';
        }
        
        if (footer) {
            footer.style.animation = 'none';
            footer.style.opacity = '1';
        }
        
        // Evolution direkt auf "Verstehend" setzen
        this.understanding =100;
        this.evolutionStage = 3;
        this.updateEvolution();
        
        // Logo sofort zeigen
        const logo = document.getElementById('logo');
        if (logo) {
            logo.style.animation = 'none';
            logo.style.opacity = '1';
        }
        
        // Nav hint sofort zeigen und wieder ausblenden
        const navHint = document.querySelector('.nav-hint');
        if (navHint) {
            navHint.style.animation = 'none';
            navHint.style.opacity = '0';
        }
    }

createInteractionPoints() {
    const interactionContainer = document.getElementById('interactionContainer');
    const aiCore = document.getElementById('aiCore');
    const rect = aiCore ? aiCore.getBoundingClientRect() : { width: 500, height: 500 };
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const positions = [
        { radius: 0, angle: 0 },         // Orb 1: Module (ZENTRUM)
        { radius: 228, angle: 0 },       // Orb 2: Compliance
        { radius: 228, angle: 0.897 },   // Orb 3: Tools
        { radius: 228, angle: 1.795 },   // Orb 4: Methodik
        { radius: 228, angle: 2.692 },   // Orb 5: Förderung
        { radius: 228, angle: 3.590 },   // Orb 6: Team
        { radius: 228, angle: 4.487 },   // Orb 7: Termine
        { radius: 228, angle: 5.385 }    // Orb 8: Kontakt
    ];
    
    this.interactionData.forEach((data, index) => {
        const pos = positions[index] || { radius: 150, angle: index };
        
        const x = centerX + Math.cos(pos.angle) * pos.radius;
        const y = centerY + Math.sin(pos.angle) * pos.radius;
        
        const point = document.createElement('div');
        point.className = 'interaction-point';
        point.setAttribute('data-label', data.label);
        point.setAttribute('data-panel', data.panel);
        point.style.left = x + 'px';
        point.style.top = y + 'px';
        interactionContainer.appendChild(point);
        
        if (window.customCursor) {
            window.customCursor.addHoverToElement(point);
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
        this.understanding = Math.min(100, this.understanding + (100/8));
        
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

// Also make the skipMainAnimation function available globally (for the button)
window.skipMainAnimation = function() {
    // Skip Button ausblenden
    const skipBtn = document.getElementById('skipMainAnimation');
    if (skipBtn) {
        skipBtn.classList.add('hidden');
    }

    // Text sofort nach oben verschieben
    const aiText = document.getElementById('aiText');
    if (aiText) {
        aiText.classList.add('slide-up');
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
    const interactionContainer = document.getElementById('interactionContainer');
    if (interactionContainer) {
        interactionContainer.classList.add('visible');

        // Create interaction points if not already created
        if (window.aiSystem && interactionContainer.children.length === 0) {
            window.aiSystem.createInteractionPoints();
            window.aiSystem.discoverPoints();
        }
    }

    // Tabs sofort zeigen
    const tabs = document.getElementById('accessTabs');
    if (tabs) {
        tabs.style.animation = 'none';
        tabs.style.opacity = '1';
    }

    // Legal Footer sofort zeigen
    const footer = document.getElementById('legalFooter');
    if (footer) {
        footer.style.animation = 'none';
        footer.style.opacity = '1';
    }

    // Evolution auf "Verstehend" setzen
    if (window.aiSystem) {
        window.aiSystem.understanding = 100;
        window.aiSystem.evolutionStage = 2;
        window.aiSystem.updateEvolution();
    }
    
    // Mark as seen for this session
    sessionStorage.setItem('main-animation-seen', 'true');
}
