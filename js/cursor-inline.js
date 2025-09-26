/**
 * CITECH - Cursor Logic with Global Override
 * Version: 2.0
 * Description: Custom cursor with complete browser cursor hiding
 */

(function() {
    'use strict';
    
    // ============================================
    // SCHRITT 1: SOFORT ALLE BROWSER-CURSOR VERSTECKEN
    // ============================================
    const overrideStyle = document.createElement('style');
    overrideStyle.id = 'cursor-override-injected';
    overrideStyle.innerHTML = `
        /* Globaler Cursor Override - KRITISCH WICHTIG */
        * { 
            cursor: none !important; 
            -webkit-touch-callout: none;
            -webkit-user-select: none;
            -khtml-user-select: none;
            -moz-user-select: none;
            -ms-user-select: none;
        }
        
        *::before, 
        *::after { 
            cursor: none !important; 
        }
        
        *:hover,
        *:focus,
        *:active { 
            cursor: none !important; 
        }
        
        /* Spezifische Overrides für problematische Elemente */
        a, button, input, select, textarea, label,
        svg, img, video, iframe,
        [onclick], [role="button"], [role="link"],
        [tabindex]:not([tabindex="-1"]),
        .interaction-point, .sound-waves, .tab-item,
        .panel-close, .expand-button, .neural-node,
        .legal-link, .btn, .btn-quantum, .skip-button {
            cursor: none !important;
        }
        
        /* Custom Cursor soll immer über allem sein */
        #cursor, .custom-cursor, .ai-cursor {
            pointer-events: none !important;
            z-index: 999999 !important;
        }
    `;
    
    // Füge Style sofort ins DOM ein
    if (document.head) {
        document.head.insertBefore(overrideStyle, document.head.firstChild);
    } else {
        // Fallback falls head noch nicht existiert
        const injectStyle = () => {
            if (document.head) {
                document.head.insertBefore(overrideStyle, document.head.firstChild);
            }
        };
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', injectStyle);
        } else {
            injectStyle();
        }
    }
    
    // ============================================
    // SCHRITT 2: CUSTOM CURSOR INITIALISIERUNG
    // ============================================
    
    // Warte bis DOM geladen ist
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initCursor);
    } else {
        initCursor();
    }
    
    function initCursor() {
        const cursor = document.getElementById("cursor");
        
        // Beende wenn kein Cursor-Element gefunden wird
        if (!cursor) {
            console.warn('Custom cursor element not found');
            return;
        }
        
        // Performance: Verwende requestAnimationFrame für smoothe Animation
        let mouseX = 0;
        let mouseY = 0;
        let currentX = 0;
        let currentY = 0;
        let isMoving = false;
        
        // Smooth cursor animation mit Easing
        function animateCursor() {
            if (isMoving) {
                // Smooth interpolation für flüssige Bewegung
                const ease = 0.15; // Anpassbar für verschiedene Smoothness
                currentX += (mouseX - currentX) * ease;
                currentY += (mouseY - currentY) * ease;
                
                // GPU-beschleunigte Transform
                cursor.style.transform = `translate(${currentX}px, ${currentY}px) translateZ(0)`;
                
                // Continue animation
                requestAnimationFrame(animateCursor);
                
                // Stop animation when cursor reaches target
                if (Math.abs(mouseX - currentX) < 0.1 && Math.abs(mouseY - currentY) < 0.1) {
                    isMoving = false;
                }
            }
        }
        
        // Mouse move handler
        function handleMouseMove(e) {
            mouseX = e.clientX;
            mouseY = e.clientY;
            
            if (!isMoving) {
                isMoving = true;
                requestAnimationFrame(animateCursor);
            }
        }
        
        // Click handlers mit visual feedback
        function handleMouseDown() {
            cursor.classList.add("clicking");
        }
        
        function handleMouseUp() {
            cursor.classList.remove("clicking");
        }
        
        // Hover effect handlers mit Event Delegation
        function handleHover(e) {
            // Liste aller hover-baren Elemente
            const hoverTargets = [
                'interaction-point',
                'expand-button', 
                'tab-item',
                'legal-link',
                'btn-quantum',
                'panel-close',
                'sound-waves',
                'neural-node',
                'skip-button',
                'btn'
            ];
            
            // Prüfe ob Element eine der Klassen hat
            const isHoverable = hoverTargets.some(className => 
                e.target.classList && e.target.classList.contains(className)
            );
            
            // Oder prüfe ob es ein interaktives HTML-Element ist
            const isInteractive = e.target.matches(
                'a, button, [role="button"], [role="link"], input, textarea, select, [onclick], [tabindex]:not([tabindex="-1"])'
            );
            
            // Prüfe auch parent elements (für nested elements)
            const parentIsInteractive = e.target.closest(
                'a, button, .interaction-point, .expand-button, .tab-item, .legal-link'
            );
            
            if (isHoverable || isInteractive || parentIsInteractive) {
                cursor.classList.add("hovering");
            }
        }
        
        function handleHoverEnd(e) {
            // Kleine Verzögerung um flackern zu verhindern
            setTimeout(() => {
                cursor.classList.remove("hovering");
            }, 50);
        }
        
        // Event Listeners mit Passive flag für bessere Performance
        document.addEventListener("mousemove", handleMouseMove, { passive: true });
        document.addEventListener("mousedown", handleMouseDown, { passive: true });
        document.addEventListener("mouseup", handleMouseUp, { passive: true });
        
        // Verwende Event Delegation für hover (effizienter)
        document.addEventListener("mouseover", handleHover, { passive: true });
        document.addEventListener("mouseout", handleHoverEnd, { passive: true });
        
        // Hide cursor when leaving window
        document.addEventListener("mouseleave", () => {
            cursor.style.opacity = "0";
            isMoving = false; // Stop animation when cursor leaves
        });
        
        document.addEventListener("mouseenter", () => {
            cursor.style.opacity = "1";
        });
        
        // Initial position setzen
        cursor.style.transform = `translate(${mouseX}px, ${mouseY}px) translateZ(0)`;
        
        // Touch device detection - verstecke cursor auf Touch-Geräten
        function checkTouchDevice() {
            if ('ontouchstart' in window || navigator.maxTouchPoints > 0) {
                cursor.style.display = 'none';
                // Restore default cursor on touch devices
                document.head.removeChild(overrideStyle);
            }
        }
        checkTouchDevice();
        
        // Cleanup function für Single Page Applications
        window.cleanupCursor = function() {
            document.removeEventListener("mousemove", handleMouseMove);
            document.removeEventListener("mousedown", handleMouseDown);
            document.removeEventListener("mouseup", handleMouseUp);
            document.removeEventListener("mouseover", handleHover);
            document.removeEventListener("mouseout", handleHoverEnd);
            isMoving = false;
        };
        
        // Debug info
        console.log('CITECH Custom Cursor initialized successfully');
    }
    
    // ============================================
    // SCHRITT 3: ZUSÄTZLICHE SICHERHEIT
    // ============================================
    
    // Überwache dynamisch hinzugefügte Elemente
    const observer = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
            if (mutation.type === 'childList') {
                mutation.addedNodes.forEach((node) => {
                    if (node.nodeType === 1) { // Element node
                        // Setze cursor: none auf neue Elemente
                        if (node.style) {
                            node.style.cursor = 'none';
                        }
                    }
                });
            }
        });
    });
    
    // Starte Observer wenn DOM ready
    if (document.body) {
        observer.observe(document.body, {
            childList: true,
            subtree: true
        });
    } else {
        document.addEventListener('DOMContentLoaded', () => {
            observer.observe(document.body, {
                childList: true,
                subtree: true
            });
        });
    }
    
})();