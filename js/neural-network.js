/**
 * CITECH - Neural Network Visualization
 * Version: 1.0
 * Description: Generates and animates the neural network
 */

class NeuralNetwork {
    constructor() {
        this.svg = document.querySelector('#neural-network');
        this.nodes = [];
        this.nodeElements = [];
        this.pathElements = [];
        
        if (this.svg) {
            this.init();
        }
    }

    init() {
        this.generateNodes();
        this.createConnections();
        this.createSVGNodes();
        this.startAmbientAnimations();
    }

    generateNodes() {
        // Outer ring - 40 nodes
        for (let i = 0; i < 40; i++) {
            const angle = (i / 40) * Math.PI * 2;
            const radius = 200 + Math.random() * 50;
            const x = 250 + Math.cos(angle) * radius;
            const y = 250 + Math.sin(angle) * radius;
            this.nodes.push({ x, y, id: i });
        }
        
        // Middle ring - 20 nodes
        for (let i = 0; i < 20; i++) {
            const angle = (i / 20) * Math.PI * 2;
            const radius = 100 + Math.random() * 40;
            const x = 250 + Math.cos(angle) * radius;
            const y = 250 + Math.sin(angle) * radius;
            this.nodes.push({ x, y, id: this.nodes.length });
        }
        
        // Center cluster - 10 nodes
        for (let i = 0; i < 10; i++) {
            const angle = Math.random() * Math.PI * 2;
            const radius = Math.random() * 50;
            const x = 250 + Math.cos(angle) * radius;
            const y = 250 + Math.sin(angle) * radius;
            this.nodes.push({ x, y, id: this.nodes.length });
        }
    }

    createConnections() {
        this.nodes.forEach((node, i) => {
            const connections = 2 + Math.floor(Math.random() * 2);
            
            for (let j = 0; j < connections; j++) {
                const targetIdx = Math.floor(Math.random() * this.nodes.length);
                
                if (targetIdx !== i) {
                    const target = this.nodes[targetIdx];
                    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
                    path.setAttribute('class', 'neural-path');
                    
                    // Create curved path
                    const midX = (node.x + target.x) / 2 + (Math.random() - 0.5) * 20;
                    const midY = (node.y + target.y) / 2 + (Math.random() - 0.5) * 20;
                    path.setAttribute('d', `M${node.x},${node.y} Q${midX},${midY} ${target.x},${target.y}`);
                    
                    this.svg.appendChild(path);
                    this.pathElements.push(path);
                }
            }
        });
    }

    createSVGNodes() {
        this.nodes.forEach((node, i) => {
            const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
            circle.setAttribute('class', 'neural-node');
            circle.setAttribute('cx', node.x);
            circle.setAttribute('cy', node.y);
            
            // 30% chance for cyan nodes
            if (Math.random() > 0.7) {
                circle.classList.add('cyan-node');
            }
            
            this.svg.appendChild(circle);
            this.nodeElements.push(circle);
        });
    }

    revealNetwork() {
        // Reveal paths with staggered animation
        this.pathElements.forEach((path, i) => {
            setTimeout(() => {
                path.style.animation = 'pathReveal 2s ease-out forwards';
            }, i * 20);
        });
        
        // Reveal nodes with staggered animation
        this.nodeElements.forEach((node, i) => {
            setTimeout(() => {
                node.style.animation = 'nodeAppear 0.8s ease-out forwards';
            }, 500 + i * 30);
        });
    }

    collapsePaths() {
        this.pathElements.forEach(path => {
            path.classList.add('collapsing');
        });
    }

    resetPaths() {
        this.pathElements.forEach(path => {
            path.classList.remove('collapsing');
        });
    }

    startAmbientAnimations() {
        // Random node pulsing
        setInterval(() => {
            const availableNodes = this.nodeElements.filter(node => !node.classList.contains('pulse'));
            if (availableNodes.length > 0) {
                const randomNode = availableNodes[Math.floor(Math.random() * availableNodes.length)];
                randomNode.classList.add('pulse');
                setTimeout(() => randomNode.classList.remove('pulse'), 2000);
            }
        }, 3000);
    }

    pulseRandomNodes(count = 5) {
        for (let i = 0; i < count; i++) {
            const randomNode = this.nodeElements[Math.floor(Math.random() * this.nodeElements.length)];
            randomNode.classList.add('pulse');
            setTimeout(() => randomNode.classList.remove('pulse'), 2000);
        }
    }

    getNodePosition(index) {
        if (index < this.nodes.length) {
            return this.nodes[index];
        }
        return null;
    }
}

// Export for use in other modules
window.NeuralNetwork = NeuralNetwork;