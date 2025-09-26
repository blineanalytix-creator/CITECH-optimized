/**
 * CITECH - Cursor Logic
 * Optimized version with error handling
 */

(function() {
    'use strict';
    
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
            console.warn('Custom cursor element not found - using default cursor');
            return;
        }
        
        // Performance: Verwende requestAnimationFrame für smoothe Animation
        let mouseX = 0;
        let mouseY = 0;
        let currentX = 0;
        let currentY = 0;
        let isMoving = false;
        
        // Smooth cursor animation
        function animateCursor() {
            if (isMoving) {
                // Smooth interpolation für flüssige Bewegung
                currentX += (mouseX - currentX) * 0.15;
                currentY += (mouseY - currentY) * 0.15;
                
                cursor.style.transform = `translate(${currentX}px, ${currentY}px)`;
                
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
        
        // Click handlers
        function handleMouseDown() {
            cursor.classList.add("clicking");
        }
        
        function handleMouseUp() {
            cursor.classList.remove("clicking");
        }
        
        // Hover effect handlers mit Event Delegation
        function handleHover(e) {
            // Prüfe verschiedene hover-bare Elemente
            const hoverTargets = [
                'interaction-point',
                'expand-button', 
                'tab-item',
                'legal-link',
                'btn-quantum'
            ];
            
            const isHoverable = hoverTargets.some(className => 
                e.target.classList && e.target.classList.contains(className)
            );
            
            // Oder prüfe ob es ein Link oder Button ist
            const isInteractive = e.target.matches('a, button, [role="button"], input, textarea, select');
            
            if (isHoverable || isInteractive) {
                cursor.classList.add("hovering");
            }
        }
        
        function handleHoverEnd(e) {
            cursor.classList.remove("hovering");
        }
        
        // Event Listeners mit Passive flag für bessere Performance
        document.addEventListener("mousemove", handleMouseMove, { passive: true });
        document.addEventListener("mousedown", handleMouseDown, { passive: true });
        document.addEventListener("mouseup", handleMouseUp, { passive: true });
        
        // Verwende Event Delegation für hover
        document.addEventListener("mouseover", handleHover, { passive: true });
        document.addEventListener("mouseout", handleHoverEnd, { passive: true });
        
        // Hide cursor when leaving window
        document.addEventListener("mouseleave", () => {
            cursor.style.opacity = "0";
        });
        
        document.addEventListener("mouseenter", () => {
            cursor.style.opacity = "1";
        });
        
        // Initial position
        cursor.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
        
        // Cleanup function für Single Page Applications
        window.cleanupCursor = function() {
            document.removeEventListener("mousemove", handleMouseMove);
            document.removeEventListener("mousedown", handleMouseDown);
            document.removeEventListener("mouseup", handleMouseUp);
            document.removeEventListener("mouseover", handleHover);
            document.removeEventListener("mouseout", handleHoverEnd);
        };
    }
})();