/**
 * CITECH - Page Navigation
 * Version: 1.0
 * Description: Handles navigation from main page to subpages
 */

// Warte bis DOM geladen ist
document.addEventListener('DOMContentLoaded', function() {
    
    // Mapping von Panel-IDs zu Unterseiten
    const pageRoutes = {
        'panel-module': 'pages/module.html',
        'panel-methodik': 'pages/methodik.html',
        'panel-foerderung': 'pages/foerderung.html',
        'panel-team': 'pages/team.html',
        'panel-start': 'pages/termine.html',
        'panel-kontakt': 'pages/kontakt.html'
    };
    
    // Finde alle "Mehr erfahren" Buttons
    const expandButtons = document.querySelectorAll('.expand-button');
    
    expandButtons.forEach(button => {
        // Finde das zugehörige Panel
        const panel = button.closest('.content-panel');
        
        if (panel && pageRoutes[panel.id]) {
            // Überschreibe das onclick Event
            button.onclick = function(e) {
                e.preventDefault();
                
                // Smooth transition effect
                createPageTransition(pageRoutes[panel.id]);
            };
            
            // Ändere den Button-Text für bessere UX
            button.innerHTML = `
                <span class="expand-button-title">${button.querySelector('.expand-button-title').textContent}</span>
                <span>Zur Detailseite →</span>
            `;
        }
    });
    
    // Funktion für smooth page transition
    function createPageTransition(targetUrl) {
        // Erstelle Overlay für Transition
        const transitionOverlay = document.createElement('div');
        transitionOverlay.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100vw;
            height: 100vh;
            background: radial-gradient(circle at center, 
                rgba(0, 212, 255, 0.1) 0%, 
                rgba(0, 0, 0, 0.95) 50%,
                #000 100%
            );
            z-index: 100000;
            opacity: 0;
            transition: opacity 0.6s cubic-bezier(0.4, 0, 0.2, 1);
            pointer-events: all;
        `;
        
        // Quantum collapse effect beim Verlassen
        const quantumBurst = document.createElement('div');
        quantumBurst.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            width: 100px;
            height: 100px;
            transform: translate(-50%, -50%);
            border: 2px solid rgba(0, 212, 255, 0.8);
            border-radius: 50%;
            animation: quantumExpand 0.8s ease-out forwards;
            z-index: 100001;
        `;
        
        // CSS für Animation hinzufügen
        const style = document.createElement('style');
        style.textContent = `
            @keyframes quantumExpand {
                0% {
                    width: 100px;
                    height: 100px;
                    opacity: 1;
                    border-width: 2px;
                }
                100% {
                    width: 3000px;
                    height: 3000px;
                    opacity: 0;
                    border-width: 0.5px;
                }
            }
        `;
        document.head.appendChild(style);
        
        document.body.appendChild(transitionOverlay);
        document.body.appendChild(quantumBurst);
        
        // Trigger animation
        requestAnimationFrame(() => {
            transitionOverlay.style.opacity = '1';
            
            // Navigate nach Animation
            setTimeout(() => {
                window.location.href = targetUrl;
            }, 600);
        });
    }
    
    // Alternative: Direkte Links für Tab-Navigation
    const accessTabs = document.querySelectorAll('.tab-item');
    
    accessTabs.forEach(tab => {
        const panelName = tab.dataset.panel;
        
        // Konvertiere panel name zu URL
        const urlMap = {
            'module': 'pages/module.html',
            'methodik': 'pages/methodik.html',
            'foerderung': 'pages/foerderung.html',
            'team': 'pages/team.html',
            'start': 'pages/termine.html',
            'kontakt': 'pages/kontakt.html'
        };
        
        if (urlMap[panelName]) {
            tab.style.cursor = 'pointer';
            
            // Füge Click-Handler hinzu
            tab.addEventListener('click', function(e) {
                e.stopPropagation();
                createPageTransition(urlMap[panelName]);
            });
        }
    });
    
    // Logo-Link zur Hauptseite (falls auf Unterseite)
    const logoLinks = document.querySelectorAll('.logo-container, .page-logo');
    logoLinks.forEach(logo => {
        if (window.location.pathname.includes('/pages/')) {
            logo.style.cursor = 'pointer';
            logo.addEventListener('click', () => {
                createPageTransition('../index-hybrid.html');
            });
        }
    });
});

// Export für andere Module
window.PageNavigation = {
    navigateTo: function(url) {
        // Öffentliche Methode für Navigation
        const event = new CustomEvent('pageTransition', { detail: { url } });
        document.dispatchEvent(event);
        
        setTimeout(() => {
            window.location.href = url;
        }, 300);
    }
};