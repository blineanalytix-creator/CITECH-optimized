/**
 * CITECH - Initialization Override
 * Version: 1.0
 * Description: Handles initialization overrides and skip intro functionality
 * Created: 2025
 */

(function() {
    'use strict';
    
    // Wait for DOM
    document.addEventListener('DOMContentLoaded', function() {
        
        // ============================================
        // OVERRIDE INTERACTION DATA
        // ============================================
        if (window.aiSystem && window.CITECH_CONFIG) {
            window.aiSystem.interactionData = window.CITECH_CONFIG.interactionData;
            console.log('✓ Interaction data overridden with', window.CITECH_CONFIG.interactionData.length, 'points');
        }
        
        // ============================================
        // SKIP INTRO FUNCTIONALITY
        // ============================================
        function skipIntro() {
            const config = window.CITECH_CONFIG;
            
            console.log('⚡ Skipping intro animation...');
            
            // Hide intro elements immediately
            const introLogo = document.querySelector('.intro-logo');
            const introText = document.querySelector('.intro-text');
            const introContainer = document.getElementById('introAnimation');
            
            if (introLogo) introLogo.style.display = 'none';
            if (introText) introText.style.display = 'none';
            if (introContainer) {
                introContainer.style.opacity = '0';
                setTimeout(() => {
                    introContainer.style.display = 'none';
                }, 300);
            }
            
            // Show main content immediately
            const mainContainer = document.getElementById('mainContainer');
            if (mainContainer) {
                mainContainer.classList.add('visible');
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
            
            // Buttons sichtbar machen
            document.body.classList.add('buttons-visible');
            
            // Evolution auf "Verstehend" setzen
            if (window.aiSystem) {
                window.aiSystem.understanding = 100;
                window.aiSystem.evolutionStage = 2;
                window.aiSystem.updateEvolution();
            }
            
            // Remove skip button
            const skipButton = document.getElementById('skipIntroButton');
            if (skipButton) {
                skipButton.remove();
            }
        }
        
        // ============================================
        // CHECK FOR SKIP PARAMETER OR USER PREFERENCE
        // ============================================
        const urlParams = new URLSearchParams(window.location.search);
        const shouldSkipIntro = urlParams.get('skip') === 'true' || 
                               localStorage.getItem('citech_skip_intro') === 'true';
        
        if (shouldSkipIntro) {
            // Skip immediately if parameter is set
            skipIntro();
        } else if (window.CITECH_CONFIG && window.CITECH_CONFIG.animations.introEnabled) {
            // Create skip button after delay
            setTimeout(() => {
                if (!document.getElementById('skipIntroButton')) {
                    const skipButton = document.createElement('button');
                    skipButton.id = 'skipIntroButton';
                    skipButton.textContent = 'Skip Intro →';
                    skipButton.onclick = skipIntro;
                    document.body.appendChild(skipButton);
                }
            }, window.CITECH_CONFIG.animations.skipIntroDelay || 2000);
        }
        
        // ============================================
        // SHOW BUTTONS AFTER ANIMATION
        // ============================================
        if (!shouldSkipIntro) {
            setTimeout(() => {
                document.body.classList.add('buttons-visible');
            }, window.CITECH_CONFIG.animations.buttonsShowDelay || 8800);
        }
        
        // ============================================
        // KEYBOARD SHORTCUTS
        // ============================================
        document.addEventListener('keydown', function(e) {
            // ESC key to skip intro
            if (e.key === 'Escape' && document.getElementById('introAnimation')) {
                skipIntro();
            }
            
            // Tab key shows navigation
            if (e.key === 'Tab') {
                const accessTabs = document.querySelector('.access-tabs');
                if (accessTabs) {
                    accessTabs.style.animation = 'none';
                    accessTabs.style.opacity = '1';
                }
            }
        });
        
        // ============================================
        // PERFORMANCE MONITORING
        // ============================================
        if (window.CITECH_CONFIG && window.CITECH_CONFIG.debug) {
            console.log('=== CITECH Debug Info ===');
            console.log('Config loaded:', window.CITECH_CONFIG);
            console.log('AI System:', window.aiSystem ? 'Ready' : 'Not loaded');
            console.log('Quantum Effect:', window.aiSystem?.quantumEffect ? 'Ready' : 'Not loaded');
            console.log('Neural Network:', window.aiSystem?.neuralNetwork ? 'Ready' : 'Not loaded');
            console.log('========================');
        }
    });
    
    // ============================================
    // HANDLE VISIBILITY CHANGE (Tab switching)
    // ============================================
    document.addEventListener('visibilitychange', function() {
        if (document.hidden) {
            // Pause animations when tab is not visible
            if (window.aiSystem && window.aiSystem.quantumEffect) {
                window.aiSystem.quantumEffect.pauseAnimation();
            }
        } else {
            // Resume animations when tab becomes visible
            if (window.aiSystem && window.aiSystem.quantumEffect) {
                window.aiSystem.quantumEffect.resumeAnimation();
            }
        }
    });
    
})();