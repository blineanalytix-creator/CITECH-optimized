/**
 * CITECH - Page Core Functions
 * Version: 1.0
 * Description: Wiederverwendbare Funktionen für alle Unterseiten
 */

const pageCore = {
    
    // Initialize Logo
    initLogo: function() {
        const logoContainer = document.querySelector('.page-nav-container > a');
        if (!logoContainer) return;
        
        // Insert the actual CITECH SVG logo
        logoContainer.innerHTML = `
            <svg class="logo-svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2444.27 517.26" style="height: 40px; width: auto;">
                <style>
                    .logo-cls-1 { fill: #00d4ff; }
                    .logo-cls-2 { fill: #ffffff; }
                </style>
                <g>
                    <g>
                        <path class="logo-cls-2" d="M631.27,152.64c23.82,19.34,38.49,45.23,44.01,77.67h-49.71c-3.45-20.36-12.86-36.33-28.22-47.9-15.36-11.56-34.43-17.35-57.22-17.35-16.57,0-31.67,3.8-45.31,11.39-13.64,7.6-24.59,19.25-32.88,34.95-8.28,15.71-12.43,35.13-12.43,58.25s4.14,42.55,12.43,58.25c8.28,15.71,19.24,27.36,32.88,34.95,13.63,7.6,28.74,11.39,45.31,11.39,22.78,0,41.85-5.87,57.22-17.6,15.36-11.73,24.76-27.78,28.22-48.15h49.71c-5.53,32.8-20.19,58.77-44.01,77.93-23.82,19.16-53.85,28.74-90.1,28.74-27.27,0-51.44-5.87-72.49-17.6-21.06-11.73-37.54-28.56-49.45-50.48-11.91-21.92-17.86-47.72-17.86-77.41s5.95-55.57,17.86-77.67c11.91-22.09,28.39-39,49.45-50.74,21.05-11.73,45.22-17.6,72.49-17.6,36.25,0,66.28,9.67,90.1,29Z"/>
                        <path class="logo-cls-2" d="M1594.05,152.64c23.82,19.34,38.49,45.23,44.01,77.67h-49.71c-3.45-20.36-12.86-36.33-28.22-47.9-15.36-11.56-34.43-17.35-57.22-17.35-16.57,0-31.67,3.8-45.31,11.39-13.64,7.6-24.59,19.25-32.88,34.95-8.28,15.71-12.43,35.13-12.43,58.25s4.14,42.55,12.43,58.25c8.28,15.71,19.24,27.36,32.88,34.95,13.63,7.6,28.74,11.39,45.31,11.39,22.78,0,41.85-5.87,57.22-17.6,15.36-11.73,24.76-27.78,28.22-48.15h49.71c-5.53,32.8-20.19,58.77-44.01,77.93-23.82,19.16-53.85,28.74-90.1,28.74-27.27,0-51.44-5.87-72.49-17.6-21.06-11.73-37.54-28.56-49.45-50.48-11.91-21.92-17.86-47.72-17.86-77.41s5.95-55.57,17.86-77.67c11.91-22.09,28.39-39,49.45-50.74,21.05-11.73,45.22-17.6,72.49-17.6,36.25,0,66.28,9.67,90.1,29Z"/>
                        <path class="logo-cls-2" d="M993.58,372.23c.08.09.15.19.22.29.72,1.08.74,2.47.73,3.77-.04,10.21-.09,20.43-.13,30.64,0,1.34-.09,2.85-1.1,3.74-.79.69-1.92.78-2.96.83-14.7.74-29.45.35-44.12-.84-13.59-1.1-27.55-3.01-39.34-9.85-15.7-9.11-25.62-26.02-30.23-43.57-4.6-17.55-4.51-35.95-4.4-54.09,0-17.26.22-34.53.33-51.79s.22-34.7.34-52.05c.11-17.35.22-34.7.34-52.05.11-17.35.22-34.7.34-52.05.03-4.34.06-8.68.08-13.01.01-2.17.02-4.34.04-6.51.01-1.25-.03-2.64.49-3.81,1.11-2.48,4.63-3.02,6.91-3.77,4.05-1.32,8.11-2.62,12.18-3.88,7.67-2.38,15.37-4.66,23.11-6.83,3.82-.21,4.07,2.66,4.06,5-.06,19.16-.11,38.33-.17,57.49,0,2.51.26,5.51,2.47,6.71,1.02.56,2.24.57,3.41.57,21.01-.02,42.02-.04,63.04-.06,1.27,0,2.67.05,3.59.91,1.01.94,1.09,2.5,1.09,3.88.02,10.09.05,20.19.07,30.28,0,1.75-.09,3.73-1.4,4.88-1.12.98-2.75,1.03-4.23,1.03-21.01-.01-42.01-.02-63.02-.03-1.5,0-3.22.1-4.13,1.3-.64.84-.67,1.98-.68,3.03-.23,49.67-.23,99.34.02,149,.07,13.56.72,28.58,10.17,38.3,7.06,7.26,17.66,9.9,27.78,10.43s20.29-.72,30.37.26c1.73.17,3.65.52,4.74,1.83Z"/>
                        <path class="logo-cls-2" d="M1312.15,279.5h-227.31c1.04,32.45,10.27,56.79,27.7,73.01,17.43,16.23,38.75,24.34,63.95,24.34,22.78,0,41.85-5.78,57.21-17.35,15.35-11.56,24.76-26.99,28.22-46.32,0-.01.01-.02.03-.02h50.2c-3.45,19.68-11.13,37.28-23.04,52.81-11.91,15.53-27.36,27.62-46.34,36.25-18.99,8.63-40.39,12.94-64.21,12.94-27.27,0-51.44-5.87-72.49-17.6-21.06-11.73-37.54-28.56-49.45-50.48-11.91-21.92-17.86-47.72-17.86-77.41s5.95-55.57,17.86-77.67c11.91-22.09,28.39-39,49.45-50.74,21.05-11.73,45.22-17.6,72.49-17.6s51.69,5.87,72.23,17.6c20.53,11.74,36.24,27.44,47.12,47.12,10.87,19.68,16.31,41.42,16.31,65.24,0,10.02-.69,18.64-2.07,25.89ZM1256.23,203.91c-7.95-14.15-18.82-24.68-32.62-31.58-13.81-6.9-28.83-10.36-45.05-10.36-25.89,0-47.64,8.03-65.24,24.08-17.6,16.05-27.1,39.61-28.48,70.68h181.74c1.04-21.05-2.42-38.66-10.36-52.81Z"/>
                        <path class="logo-cls-2" d="M1927.27,154.46c20.36,21.23,30.55,51.87,30.55,91.91v165.17h-47.12v-161.03c0-28.3-7.25-50.05-21.75-65.24-14.5-15.19-34.17-22.78-59.03-22.78s-46.6,8.37-62.13,25.11c-15.53,16.75-23.3,41.16-23.3,73.27v150.68h-47.12V31.11c0-1.51,1.22-2.73,2.73-2.73h44.38v166.21c7.25-23.12,20.1-40.91,38.58-53.33,18.46-12.43,39.78-18.64,63.95-18.64,33.14,0,59.89,10.61,80.26,31.84Z"/>
                    </g>
                    <polygon class="logo-cls-2" points="783.85 411.18 736.4 411.18 739.67 174.8 783.85 161.15 783.85 411.18"/>
                    <g>
                        <path class="logo-cls-1" d="M2254.92,336.26h-150.47l-27.27,77.26h-61.6l131.29-350.94h66.15l130.78,350.94h-61.6l-27.27-77.26ZM2238.76,291.83l-59.08-166.63-59.08,166.63h118.16Z"/>
                        <path class="logo-cls-1" d="M2444.27,57.03v356.49h-57.56V57.03h57.56Z"/>
                    </g>
                    <path class="logo-cls-1" d="M263.55,364.68c-33.25-.06-45.7-2.07-69.98-26.61-12.63-12.97-27.52-25.05-35.21-41.79-5.34-11.79-5.03-25.35-4.87-38.13.33-16.86-.52-34.17,8.09-48.47,6.16-10.42,15.17-18.75,23.76-27.21,12.23-11.63,24.82-24.5,41.82-28.34,18.75-4.08,39.73,1.23,58.49-5.24,62.32-17.54,74.01-104.18,18.4-137.29-16.05-9.87-36.16-13.86-54.53-10.34-32.95,5.53-59.25,34.17-62.39,67.45-1.88,15.04-.54,30.87-7,44.69-5.83,13.02-17.26,23.61-27.6,33.74-12.4,11.92-25.46,24.97-42.55,28.64-8.79,2.05-18.2,1.77-27.55,1.89-17.4-.1-34.64,3.51-49.11,13.51-48.86,31.74-42.78,108.53,10.5,131.95,5.5,2.55,11.27,4.43,17.09,5.65,17.44,3.95,36.46.1,53.27,6.55,19.11,7.59,32.84,24.9,47.51,38.97,20.95,20.81,24.91,34.46,24.73,63.51-.37,41.61,30.22,76.76,72.27,79.24,36.59,2.66,71.39-22.74,79.22-58.4,11.93-47.57-25.92-93.77-74.15-93.98h-.2Z"/>
                    <circle class="logo-cls-1" cx="759.38" cy="82.94" r="32"/>
                </g>
            </svg>
        `;
        
        // Add hover effect
        const logo = logoContainer.querySelector('.logo-svg');
        if (logo) {
            logo.style.transition = 'filter 0.3s ease';
            logo.addEventListener('mouseenter', () => {
                logo.style.filter = 'brightness(1.1)';
            });
            logo.addEventListener('mouseleave', () => {
                logo.style.filter = 'brightness(0.95)';
            });
        }
    },
    
    // Initialisierung
    init: function() {
        this.initLogo(); // Add logo initialization
        this.initParticles();
        this.initScrollEffects();
        this.initBackToNetwork();
        this.initAnimations();
        console.log('Page Core initialized');
    },
    
    // Floating Particles generieren
    initParticles: function() {
        const particlesContainer = document.getElementById('pageParticles');
        if (!particlesContainer) return;
        
        const particleCount = window.innerWidth > 768 ? 35 : 35; // Weniger auf Mobile
        
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'page-particle';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.animationDelay = Math.random() * 15 + 's';
            particle.style.animationDuration = (15 + Math.random() * 10) + 's';
            particlesContainer.appendChild(particle);
        }
    },
    
    // Scroll Effects
    initScrollEffects: function() {
        const header = document.getElementById('pageHeader');
        const backToTop = document.getElementById('backToTop');
        
        window.addEventListener('scroll', () => {
            const scrollY = window.scrollY;
            
            // Header shrink effect
            if (header) {
                if (scrollY > 100) {
                    header.classList.add('scrolled');
                } else {
                    header.classList.remove('scrolled');
                }
            }
            
            // Back to top visibility
            if (backToTop) {
                if (scrollY > 300) {
                    backToTop.classList.add('visible');
                } else {
                    backToTop.classList.remove('visible');
                }
            }
        });
    },
    
    // Back to Neural Network Button
    initBackToNetwork: function() {
        const neuralReturn = document.getElementById('neuralReturn');
        if (!neuralReturn) return;
        
        // Button HTML einfügen (immer gleich)
        neuralReturn.innerHTML = `
            <div style="
                display: flex;
                align-items: center;
                gap: 12px;
                padding: 12px 20px;
                background: rgba(0, 0, 0, 0.9);
                border: 1px solid rgba(0, 212, 255, 0.3);
                border-radius: 30px;
                backdrop-filter: blur(10px);
                transition: all 0.3s ease;
                cursor: pointer;
            " 
            onmouseover="this.style.borderColor='rgba(0, 212, 255, 0.6)'; this.style.background='rgba(0, 212, 255, 0.1)'; this.style.transform='translateX(5px)'"
            onmouseout="this.style.borderColor='rgba(0, 212, 255, 0.3)'; this.style.background='rgba(0, 0, 0, 0.9)'; this.style.transform='translateX(0)'"
            onclick="pageCore.returnToNeuralNetwork()">
                <!-- Animated Neural Icon -->
                <div style="width: 30px; height: 30px; position: relative; display: flex; align-items: center; justify-content: center;">
                    <div style="position: absolute; width: 8px; height: 8px; background: #00d4ff; border-radius: 50%; box-shadow: 0 0 10px rgba(0, 212, 255, 0.8); animation: pulse 2s ease-in-out infinite;"></div>
                    <div style="position: absolute; width: 20px; height: 20px; border: 1px solid rgba(0, 212, 255, 0.4); border-radius: 50%; animation: expandRing 2s ease-in-out infinite;"></div>
                    <div style="position: absolute; width: 28px; height: 28px; border: 1px solid rgba(0, 212, 255, 0.2); border-radius: 50%; animation: expandRing 2s ease-in-out infinite 0.5s;"></div>
                </div>
                <span style="font-size: 12px; letter-spacing: 2px; text-transform: uppercase; color: rgba(255, 255, 255, 0.7); font-weight: 300;">Zurück zum Netzwerk</span>
            </div>
        `;
        
        // Styles
        neuralReturn.style.cssText = `
            position: fixed;
            bottom: 40px;
            left: 40px;
            z-index: 999;
            opacity: 0;
            animation: fadeInButton 1s ease-out 0.5s forwards;
        `;
        
        // Add animations if not exists
        if (!document.getElementById('pageAnimations')) {
            const style = document.createElement('style');
            style.id = 'pageAnimations';
            style.textContent = `
                @keyframes fadeInButton {
                    from { opacity: 0; transform: translateX(-20px); }
                    to { opacity: 1; transform: translateX(0); }
                }
                @keyframes pulse {
                    0%, 100% { transform: scale(1); opacity: 1; }
                    50% { transform: scale(1.2); opacity: 0.8; }
                }
                @keyframes expandRing {
                    0%, 100% { transform: scale(1); opacity: 0.6; }
                    50% { transform: scale(1.1); opacity: 0.3; }
                }
            `;
            document.head.appendChild(style);
        }
    },
    
    // Content Animations
    initAnimations: function() {
        // Animate cards on scroll
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animated');
                    
                    // Special animations for cards
                    if (entry.target.classList.contains('card')) {
                        entry.target.style.opacity = '0';
                        entry.target.style.transform = 'translateY(20px)';
                        
                        setTimeout(() => {
                            entry.target.style.transition = 'all 0.6s ease';
                            entry.target.style.opacity = '1';
                            entry.target.style.transform = 'translateY(0)';
                        }, 100);
                    }
                }
            });
        }, observerOptions);
        
        // Observe all animatable elements
        document.querySelectorAll('.page-section, .card').forEach(el => {
            observer.observe(el);
        });
    },
    
    // Navigation Functions
    scrollToTop: function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    },
    
    returnToNeuralNetwork: function() {
        // Create neural network collapse container
        const neuralContainer = document.createElement('div');
        neuralContainer.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100vw;
            height: 100vh;
            z-index: 100000;
            pointer-events: none;
            overflow: hidden;
        `;
        
        // Generate neural network nodes
        const nodeCount = 30;
        const nodes = [];
        const connections = [];
        
        // Create nodes distributed across screen
        for (let i = 0; i < nodeCount; i++) {
            const node = document.createElement('div');
            const x = Math.random() * window.innerWidth;
            const y = Math.random() * window.innerHeight;
            
            node.style.cssText = `
                position: absolute;
                left: ${x}px;
                top: ${y}px;
                width: 4px;
                height: 4px;
                background: radial-gradient(circle, rgba(0, 212, 255, 0.8) 0%, rgba(0, 212, 255, 0.2) 70%);
                border-radius: 50%;
                box-shadow: 0 0 15px rgba(0, 212, 255, 0.5);
                opacity: 0;
                animation: nodeAppear 0.8s ease-in-out ${0.2 + (i * 0.04)}s forwards;
                z-index: 2;
            `;
            
            nodes.push({ element: node, x: x, y: y, originalX: x, originalY: y });
            neuralContainer.appendChild(node);
        }
        
        // Create SVG for connections
        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.style.cssText = `
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            z-index: 1;
        `;
        
        // Draw connections between nearby nodes
        nodes.forEach((node, i) => {
            // Connect to 2-3 nearby nodes
            const connectCount = 2 + Math.floor(Math.random() * 2);
            for (let j = 0; j < connectCount; j++) {
                const targetIndex = Math.floor(Math.random() * nodes.length);
                if (targetIndex !== i) {
                    const target = nodes[targetIndex];
                    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
                    
                    // Create curved path
                    const midX = (node.x + target.x) / 2 + (Math.random() - 0.5) * 50;
                    const midY = (node.y + target.y) / 2 + (Math.random() - 0.5) * 50;
                    
                    path.setAttribute('d', `M${node.x},${node.y} Q${midX},${midY} ${target.x},${target.y}`);
                    path.setAttribute('stroke', 'rgba(0, 212, 255, 0.2)');
                    path.setAttribute('stroke-width', '0.5');
                    path.setAttribute('fill', 'none');
                    path.style.cssText = `
                        opacity: 0;
                        animation: pathAppear 1.5s ease-in-out ${0.3 + (i * 0.03)}s forwards;
                    `;
                    
                    connections.push({ path: path, node: node, target: target });
                    svg.appendChild(path);
                }
            }
        });
        
        neuralContainer.appendChild(svg);
        
        // Dark overlay that fades in
        const overlay = document.createElement('div');
        overlay.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100vw;
            height: 100vh;
            background: rgba(0, 0, 0, 0);
            z-index: 99999;
            transition: background 1.5s ease;
            pointer-events: all;
        `;
        
        // Add styles for animations
        if (!document.getElementById('neuralCollapseStyles')) {
            const style = document.createElement('style');
            style.id = 'neuralCollapseStyles';
            style.textContent = `
                @keyframes nodeAppear {
                    from { 
                        opacity: 0; 
                        transform: scale(0) rotate(180deg);
                    }
                    to { 
                        opacity: 1; 
                        transform: scale(1) rotate(0deg);
                    }
                }
                @keyframes pathAppear {
                    from { 
                        opacity: 0;
                        stroke-dasharray: 200;
                        stroke-dashoffset: 200;
                    }
                    to { 
                        opacity: 0.2;
                        stroke-dasharray: 200;
                        stroke-dashoffset: 0;
                    }
                }
                @keyframes nodeCollapse {
                    0% {
                        opacity: 1;
                    }
                    50% {
                        opacity: 1;
                        width: 8px;
                        height: 8px;
                    }
                    100% {
                        opacity: 0;
                        width: 20px;
                        height: 20px;
                    }
                }
                @keyframes pathCollapse {
                    to {
                        opacity: 0;
                        stroke-width: 0.1;
                    }
                }
                @keyframes contentFade {
                    to {
                        opacity: 0;
                        filter: blur(15px);
                        transform: scale(0.98);
                    }
                }
            `;
            document.head.appendChild(style);
        }
        
        // Add to DOM
        document.body.appendChild(overlay);
        document.body.appendChild(neuralContainer);
        
        // Make page content fade and blur
        const pageContainer = document.querySelector('.page-container');
        if (pageContainer) {
            pageContainer.style.cssText += `
                animation: contentFade 1s ease-out 0.5s forwards;
            `;
        }
        
        // After network appears, start collapsing to center with CITECH symbol
        setTimeout(() => {
            const centerX = window.innerWidth / 2;
            const centerY = window.innerHeight / 2;
            
            // Create CITECH Symbol as portal in center
            const symbolPortal = document.createElement('div');
            symbolPortal.innerHTML = `
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="-50 -50 600 600" style="width: 100%; height: 100%; overflow: visible;">
                    <defs>
                        <linearGradient id="energyGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" style="stop-color:#00d4ff;stop-opacity:0.9" />
                            <stop offset="100%" style="stop-color:#0066cc;stop-opacity:1" />
                        </linearGradient>
                        <filter id="glowFilter">
                            <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
                            <feMerge>
                                <feMergeNode in="coloredBlur"/>
                                <feMergeNode in="SourceGraphic"/>
                            </feMerge>
                        </filter>
                    </defs>
                    <g transform="translate(80, 50) scale(0.8)">
                        <!-- Outline version (initial) -->
                        <path class="portal-symbol-outline" 
                              d="M263.55,364.68c-33.25-.06-45.7-2.07-69.98-26.61-12.63-12.97-27.52-25.05-35.21-41.79-5.34-11.79-5.03-25.35-4.87-38.13.33-16.86-.52-34.17,8.09-48.47,6.16-10.42,15.17-18.75,23.76-27.21,12.23-11.63,24.82-24.5,41.82-28.34,18.75-4.08,39.73,1.23,58.49-5.24,62.32-17.54,74.01-104.18,18.4-137.29-16.05-9.87-36.16-13.86-54.53-10.34-32.95,5.53-59.25,34.17-62.39,67.45-1.88,15.04-.54,30.87-7,44.69-5.83,13.02-17.26,23.61-27.6,33.74-12.4,11.92-25.46,24.97-42.55,28.64-8.79,2.05-18.2,1.77-27.55,1.89-17.4-.1-34.64,3.51-49.11,13.51-48.86,31.74-42.78,108.53,10.5,131.95,5.5,2.55,11.27,4.43,17.09,5.65,17.44,3.95,36.46.1,53.27,6.55,19.11,7.59,32.84,24.9,47.51,38.97,20.95,20.81,24.91,34.46,24.73,63.51-.37,41.61,30.22,76.76,72.27,79.24,36.59,2.66,71.39-22.74,79.22-58.4,11.93-47.57-25.92-93.77-74.15-93.98h-.2Z" 
                              fill="none" 
                              stroke="rgba(0, 212, 255, 0.3)" 
                              stroke-width="2"/>
                        <!-- Filled version (animated) -->
                        <path class="portal-symbol-filled" 
                              d="M263.55,364.68c-33.25-.06-45.7-2.07-69.98-26.61-12.63-12.97-27.52-25.05-35.21-41.79-5.34-11.79-5.03-25.35-4.87-38.13.33-16.86-.52-34.17,8.09-48.47,6.16-10.42,15.17-18.75,23.76-27.21,12.23-11.63,24.82-24.5,41.82-28.34,18.75-4.08,39.73,1.23,58.49-5.24,62.32-17.54,74.01-104.18,18.4-137.29-16.05-9.87-36.16-13.86-54.53-10.34-32.95,5.53-59.25,34.17-62.39,67.45-1.88,15.04-.54,30.87-7,44.69-5.83,13.02-17.26,23.61-27.6,33.74-12.4,11.92-25.46,24.97-42.55,28.64-8.79,2.05-18.2,1.77-27.55,1.89-17.4-.1-34.64,3.51-49.11,13.51-48.86,31.74-42.78,108.53,10.5,131.95,5.5,2.55,11.27,4.43,17.09,5.65,17.44,3.95,36.46.1,53.27,6.55,19.11,7.59,32.84,24.9,47.51,38.97,20.95,20.81,24.91,34.46,24.73,63.51-.37,41.61,30.22,76.76,72.27,79.24,36.59,2.66,71.39-22.74,79.22-58.4,11.93-47.57-25.92-93.77-74.15-93.98h-.2Z" 
                              fill="url(#energyGradient)" 
                              opacity="0"
                              filter="url(#glowFilter)">
                            <animate attributeName="opacity" 
                                     begin="1.5s" 
                                     dur="2s" 
                                     from="0" 
                                     to="1" 
                                     fill="freeze"/>
                        </path>
                    </g>
                </svg>
            `;
            
            symbolPortal.style.cssText = `
                position: fixed;
                left: ${centerX}px;
                top: ${centerY}px;
                width: 0px;
                height: 0px;
                transform: translate(-50%, -50%) rotate(0deg);
                z-index: 100001;
                opacity: 0;
                animation: symbolAppear 1s ease-in-out forwards;
                overflow: visible;
            `;
            
            symbolPortal.style.cssText = `
                position: fixed;
                left: ${centerX}px;
                top: ${centerY}px;
                width: 0px;
                height: 0px;
                transform: translate(-50%, -50%) rotate(0deg);
                z-index: 100001;
                opacity: 0;
                animation: symbolAppear 1s ease-in-out forwards;
            `;
            
            // Add symbol animations
            if (!document.getElementById('symbolPortalStyles')) {
                const style = document.createElement('style');
                style.id = 'symbolPortalStyles';
                style.textContent = `
                    @keyframes symbolAppear {
                        0% {
                            width: 0px;
                            height: 0px;
                            opacity: 0;
                            transform: translate(-50%, -50%) rotate(0deg) scale(0);
                        }
                        50% {
                            width: 150px;
                            height: 150px;
                            opacity: 1;
                            transform: translate(-50%, -50%) rotate(180deg) scale(1);
                        }
                        100% {
                            width: 120px;
                            height: 120px;
                            opacity: 1;
                            transform: translate(-50%, -50%) rotate(360deg) scale(0.9);
                        }
                    }
                    @keyframes symbolPulse {
                        0%, 100% {
                            filter: drop-shadow(0 0 20px rgba(0, 212, 255, 0.5));
                            stroke: rgba(0, 212, 255, 0.3);
                            stroke-width: 1.5;
                        }
                        50% {
                            filter: drop-shadow(0 0 40px rgba(0, 212, 255, 1));
                            stroke: rgba(0, 212, 255, 0.6);
                            stroke-width: 2;
                        }
                    }
                    @keyframes symbolCharge {
                        0% {
                            filter: drop-shadow(0 0 40px rgba(0, 212, 255, 0.8));
                        }
                        50% {
                            filter: drop-shadow(0 0 60px rgba(0, 212, 255, 1))
                                    drop-shadow(0 0 80px rgba(0, 150, 255, 0.6));
                        }
                        100% {
                            filter: drop-shadow(0 0 100px rgba(0, 212, 255, 1))
                                    drop-shadow(0 0 120px rgba(255, 255, 255, 0.8));
                        }
                    }
                    @keyframes symbolCollapse {
                        0% {
                            transform: translate(-50%, -50%) rotate(360deg) scale(0.9);
                            opacity: 1;
                        }
                        50% {
                            transform: translate(-50%, -50%) rotate(540deg) scale(1.3);
                            opacity: 1;
                            filter: drop-shadow(0 0 80px rgba(0, 212, 255, 1))
                                    drop-shadow(0 0 100px rgba(255, 255, 255, 0.5));
                        }
                        100% {
                            transform: translate(-50%, -50%) rotate(720deg) scale(0);
                            opacity: 0;
                        }
                    }
                    .portal-symbol-outline {
                        animation: symbolPulse 2s ease-in-out infinite;
                    }
                    .portal-symbol-filled {
                        animation: symbolCharge 2s ease-in-out 1.5s forwards;
                    }
                `;
                document.head.appendChild(style);
            }
            
            symbolPortal.style.cssText = `
                position: fixed;
                left: ${centerX}px;
                top: ${centerY}px;
                width: 0px;
                height: 0px;
                transform: translate(-50%, -50%) rotate(0deg);
                z-index: 100001;
                opacity: 0;
                animation: symbolAppear 1s ease-in-out forwards;
            `;
            
            // Add symbol animations
            if (!document.getElementById('symbolPortalStyles')) {
                const style = document.createElement('style');
                style.id = 'symbolPortalStyles';
                style.textContent = `
                    @keyframes symbolAppear {
                        0% {
                            width: 0px;
                            height: 0px;
                            opacity: 0;
                            transform: translate(-50%, -50%) rotate(0deg) scale(0);
                        }
                        50% {
                            width: 150px;
                            height: 150px;
                            opacity: 1;
                            transform: translate(-50%, -50%) rotate(180deg) scale(1);
                        }
                        100% {
                            width: 120px;
                            height: 120px;
                            opacity: 1;
                            transform: translate(-50%, -50%) rotate(360deg) scale(0.9);
                        }
                    }
                    @keyframes symbolPulse {
                        0%, 100% {
                            filter: drop-shadow(0 0 20px rgba(0, 212, 255, 0.5));
                            stroke: rgba(0, 212, 255, 0.3);
                            stroke-width: 1.5;
                        }
                        50% {
                            filter: drop-shadow(0 0 40px rgba(0, 212, 255, 1));
                            stroke: rgba(0, 212, 255, 0.6);
                            stroke-width: 2;
                        }
                    }
                    @keyframes symbolCharge {
                        0% {
                            filter: drop-shadow(0 0 40px rgba(0, 212, 255, 0.8));
                        }
                        50% {
                            filter: drop-shadow(0 0 60px rgba(0, 212, 255, 1))
                                    drop-shadow(0 0 80px rgba(0, 150, 255, 0.6));
                        }
                        100% {
                            filter: drop-shadow(0 0 100px rgba(0, 212, 255, 1))
                                    drop-shadow(0 0 120px rgba(255, 255, 255, 0.8));
                        }
                    }
                    @keyframes symbolCollapse {
                        0% {
                            transform: translate(-50%, -50%) rotate(360deg) scale(0.9);
                            opacity: 1;
                        }
                        50% {
                            transform: translate(-50%, -50%) rotate(540deg) scale(1.3);
                            opacity: 1;
                            filter: drop-shadow(0 0 80px rgba(0, 212, 255, 1))
                                    drop-shadow(0 0 100px rgba(255, 255, 255, 0.5));
                        }
                        100% {
                            transform: translate(-50%, -50%) rotate(720deg) scale(0);
                            opacity: 0;
                        }
                    }
                    .portal-symbol-outline {
                        animation: symbolPulse 2s ease-in-out infinite;
                    }
                    .portal-symbol-filled {
                        animation: symbolCharge 2s ease-in-out 1.5s forwards;
                    }
                `;
                document.head.appendChild(style);
            }
            
            document.body.appendChild(symbolPortal);
            
            // Fade to black slowly
            overlay.style.background = 'rgba(0, 0, 0, 0.95)';
            
            // After symbol appears, nodes get attracted to it
            setTimeout(() => {
                // Collapse all nodes to symbol center with spiral motion
                nodes.forEach((node, i) => {
                    // Calculate distance for staggered timing
                    const distance = Math.sqrt(
                        Math.pow(node.originalX - centerX, 2) + 
                        Math.pow(node.originalY - centerY, 2)
                    );
                    const delay = (distance / 1000) * 400;
                    const angle = Math.atan2(node.originalY - centerY, node.originalX - centerX);
                    
                    setTimeout(() => {
                        // Add spiral path
                        const spiralX = centerX + Math.cos(angle + i * 0.2) * 30;
                        const spiralY = centerY + Math.sin(angle + i * 0.2) * 30;
                        
                        node.element.style.transition = 'all 1.5s cubic-bezier(0.4, 0, 0.2, 1)';
                        node.element.style.left = spiralX + 'px';
                        node.element.style.top = spiralY + 'px';
                        
                        // Then to exact center
                        setTimeout(() => {
                            node.element.style.transition = 'all 0.5s ease-in';
                            node.element.style.left = centerX + 'px';
                            node.element.style.top = centerY + 'px';
                            node.element.style.opacity = '0';
                            node.element.style.transform = 'scale(0)';
                        }, 800);
                    }, delay);
                });
                
                // Fade out connections with attraction to center
                connections.forEach((conn, i) => {
                    setTimeout(() => {
                        conn.path.style.animation = 'pathCollapse 1.5s ease-in-out forwards';
                    }, i * 15);
                });
            }, 500);
            
            // Symbol final collapse
            setTimeout(() => {
                symbolPortal.style.animation = 'symbolCollapse 1s ease-in-out forwards';
                
                // Kein finaler Burst mehr - nur Symbol collapse!
                // Der Punkt war hier das Problem
            }, 2800);
            
            // Navigate after animation
            setTimeout(() => {
                window.location.href = '../index-hybrid.html';
            }, 3800);
            
        }, 1500); // Wait longer for network to fully appear
    },
    
    // Utility: Add page-specific accent color
    setPageAccent: function(color) {
        document.documentElement.style.setProperty('--page-accent', color);
    }
};

// Auto-initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => pageCore.init());
} else {
    pageCore.init();
}

// Export for global use
window.pageCore = pageCore;
// Dropdown Toggle Function
function toggleDropdown(event) {
    event.preventDefault();
    event.stopPropagation();
    
    const dropdown = event.target.closest('.dropdown');
    const menu = dropdown.querySelector('.dropdown-menu');
    
    // Close all other dropdowns
    document.querySelectorAll('.dropdown-menu').forEach(m => {
        if (m !== menu) m.classList.remove('show');
    });
    
    // Toggle current dropdown
    menu.classList.toggle('show');
}

// Close dropdown when clicking outside
document.addEventListener('click', function(event) {
    if (!event.target.closest('.dropdown')) {
        document.querySelectorAll('.dropdown-menu').forEach(menu => {
            menu.classList.remove('show');
        });
    }
});