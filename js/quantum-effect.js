/**
 * CITECH - Quantum Collapse Effects
 * Version: 1.1
 * Description: Handles quantum node animations and panel formations
 */

class QuantumEffect {
    constructor() {
        this.quantumNodesContainer = document.getElementById('quantumNodesContainer');
        this.quantumNodes = [];
        this.neuralNetwork = null;
        
        if (this.quantumNodesContainer) {
            this.init();
        }
    }

    init() {
        this.createQuantumNodes();
        this.setupInteractionPoints();
    }

    createQuantumNodes() {
        // Get container size dynamically
        const containerWidth = this.quantumNodesContainer.offsetWidth || 800;
        const containerHeight = this.quantumNodesContainer.offsetHeight || 800;
        
        // Zentrum des Containers
        const centerX = containerWidth / 2;
        const centerY = containerHeight / 2;
        
        // Max Radius des Neural Networks (etwas größer als outer ring)
        const maxRadius = 320;  // Passt zum Neural Network outer ring
        
        // Create 120 quantum nodes innerhalb des Kreises
        for (let i = 0; i < 120; i++) {
            // Zufälliger Winkel (0 bis 360°)
            const angle = Math.random() * Math.PI * 2;
            
            // Zufälliger Radius (0 bis maxRadius)
            // Math.sqrt für gleichmäßige Verteilung im Kreis
            const radius = Math.sqrt(Math.random()) * maxRadius;
            
            // Polarkoordinaten zu kartesischen Koordinaten
            const x = centerX + Math.cos(angle) * radius;
            const y = centerY + Math.sin(angle) * radius;
            
            const node = document.createElement('div');
            node.className = 'quantum-node';
            node.style.left = x + 'px';
            node.style.top = y + 'px';
            
            this.quantumNodesContainer.appendChild(node);
            
            this.quantumNodes.push({
                element: node,
                originalX: x,
                originalY: y,
                currentX: x,
                currentY: y
            });
        }
    }

    showQuantumNodes() {
        this.quantumNodes.forEach((node, i) => {
            setTimeout(() => {
                node.element.classList.add('visible');
            }, 1000 + i * 10);
        });
    }

    setupInteractionPoints() {
        // This will be called from main.js after interaction points are created
    }

    createGravityField(x, y) {
        const gravityField = document.createElement('div');
        gravityField.className = 'gravity-field active';
        gravityField.style.left = x + 'px';
        gravityField.style.top = y + 'px';
        gravityField.style.transform = 'translate(-50%, -50%)';
        document.body.appendChild(gravityField);
        
        return gravityField;
    }

    createQuantumLines(centerX, centerY, width, height) {
        const lines = [
            { x: centerX - width/2, y: centerY - height/2, width: width, angle: 0 },
            { x: centerX + width/2, y: centerY - height/2, width: height, angle: 90 },
            { x: centerX + width/2, y: centerY + height/2, width: width, angle: 180 },
            { x: centerX - width/2, y: centerY + height/2, width: height, angle: -90 }
        ];
        
        lines.forEach((lineData, i) => {
            setTimeout(() => {
                const line = document.createElement('div');
                line.className = 'quantum-line forming';
                line.style.left = lineData.x + 'px';
                line.style.top = lineData.y + 'px';
                line.style.width = lineData.width + 'px';
                line.style.transform = `rotate(${lineData.angle}deg)`;
                document.body.appendChild(line);
                
                setTimeout(() => line.remove(), 1000);
            }, i * 100);
        });
    }

    triggerQuantumCollapse(orbElement, panelName, neuralNetwork) {
        const orbRect = orbElement.getBoundingClientRect();
        const orbX = orbRect.left + orbRect.width / 2;
        const orbY = orbRect.top + orbRect.height / 2;
        
        // Add gravity animation to orb
        orbElement.classList.add('gravitating');
        setTimeout(() => orbElement.classList.remove('gravitating'), 1000);
        
        // Create gravity field
        const gravityField = this.createGravityField(orbX, orbY);
        
        // Collapse SVG paths if neural network exists
        if (neuralNetwork) {
            neuralNetwork.collapsePaths();
        }
        
        // Calculate panel position
        const panelX = window.innerWidth / 2;
        const panelY = window.innerHeight / 2;
        const panelWidth = 400;
        const panelHeight = 300;
        
        // Get container position for relative positioning
        const containerRect = this.quantumNodesContainer.getBoundingClientRect();
        
        // Attract quantum nodes to form panel shape
        this.attractNodesToPanelShape(
            orbX, orbY, 
            panelX, panelY, 
            panelWidth, panelHeight, 
            containerRect
        );
        
        // Create quantum lines forming panel edges
        setTimeout(() => {
            this.createQuantumLines(panelX, panelY, panelWidth, panelHeight);
        }, 1500);
        
        // Show panel and cleanup
        setTimeout(() => {
            this.showPanel(panelName);
            gravityField.remove();
        }, 2500);
    }

    attractNodesToPanelShape(orbX, orbY, panelX, panelY, panelWidth, panelHeight, containerRect) {
        this.quantumNodes.forEach((node, i) => {
            const nodeX = containerRect.left + node.currentX;
            const nodeY = containerRect.top + node.currentY;
            const distance = Math.sqrt(
                Math.pow(nodeX - orbX, 2) + 
                Math.pow(nodeY - orbY, 2)
            );
            
            // Delay based on distance
            const delay = Math.min(distance * 0.5, 800);
            
            setTimeout(() => {
                node.element.classList.add('attracted');
                
                // Calculate position on panel perimeter
                let targetX, targetY;
                
                if (i < 30) {
                    // Top edge
                    targetX = panelX - panelWidth/2 + (i / 30) * panelWidth;
                    targetY = panelY - panelHeight/2;
                } else if (i < 60) {
                    // Right edge
                    targetX = panelX + panelWidth/2;
                    targetY = panelY - panelHeight/2 + ((i - 30) / 30) * panelHeight;
                } else if (i < 90) {
                    // Bottom edge
                    targetX = panelX + panelWidth/2 - ((i - 60) / 30) * panelWidth;
                    targetY = panelY + panelHeight/2;
                } else {
                    // Left edge
                    targetX = panelX - panelWidth/2;
                    targetY = panelY + panelHeight/2 - ((i - 90) / 30) * panelHeight;
                }
                
                // Add some randomness
                targetX += (Math.random() - 0.5) * 20;
                targetY += (Math.random() - 0.5) * 20;
                
                // Convert to relative position
                targetX = targetX - containerRect.left;
                targetY = targetY - containerRect.top;
                
                node.element.style.left = targetX + 'px';
                node.element.style.top = targetY + 'px';
                node.currentX = targetX;
                node.currentY = targetY;
                
                // Fade out node as it forms panel
                setTimeout(() => {
                    node.element.classList.add('forming-panel');
                }, 1500);
            }, delay);
        });
    }

    showPanel(panelName) {
        const panel = document.getElementById('panel-' + panelName);
        if (panel) {
            // Close all other panels
            document.querySelectorAll('.content-panel').forEach(p => {
                p.classList.remove('quantum-formed');
            });
            
            panel.classList.add('quantum-formed');
        }
    }

    resetQuantumNodes(neuralNetwork) {
        // Reset quantum nodes to original positions
        this.quantumNodes.forEach((node, i) => {
            setTimeout(() => {
                node.element.classList.remove('attracted', 'forming-panel');
                node.element.style.left = node.originalX + 'px';
                node.element.style.top = node.originalY + 'px';
                node.currentX = node.originalX;
                node.currentY = node.originalY;
            }, i * 5);
        });
        
        // Reset neural network paths if exists
        if (neuralNetwork) {
            neuralNetwork.resetPaths();
        }
    }
}

// Export for use in other modules
window.QuantumEffect = QuantumEffect;