/**
 * CITECH - Custom Cursor Management
 * Version: 1.0
 * Description: Handles custom cursor movement and interactions
 */

class CustomCursor {
    constructor() {
        this.cursor = document.getElementById('cursor');
        if (!this.cursor) return; // Guard clause if cursor doesn't exist
        
        this.mouseX = 0;
        this.mouseY = 0;
        this.init();
    }

    init() {
        // Mouse movement - using transform like in original
        document.addEventListener('mousemove', (e) => {
            this.mouseX = e.clientX;
            this.mouseY = e.clientY;
            // Direct transform without translate function - like in original
            this.cursor.style.transform = `translate(${this.mouseX}px, ${this.mouseY}px)`;
        });

        // Mouse down/up for clicking effect
        document.addEventListener('mousedown', () => {
            this.cursor.classList.add('clicking');
        });

        document.addEventListener('mouseup', () => {
            this.cursor.classList.remove('clicking');
        });

        // Setup hover effects for interactive elements
        this.setupHoverEffects();

        // Double-click ripple effect
        this.setupDoubleClickEffect();
    }

    setupHoverEffects() {
        // Use event delegation for better performance
        document.addEventListener('mouseenter', (e) => {
            if (e.target.matches('button, .interaction-point, .sound-waves, .tab-item, .panel-close, .expand-button, a')) {
                this.cursor.classList.add('hovering');
            }
        }, true);
        
        document.addEventListener('mouseleave', (e) => {
            if (e.target.matches('button, .interaction-point, .sound-waves, .tab-item, .panel-close, .expand-button, a')) {
                this.cursor.classList.remove('hovering');
            }
        }, true);
    }

    setupDoubleClickEffect() {
        let lastClick = 0;
        
        document.addEventListener('click', (e) => {
            // Check if click is on background
            if (e.target === document.body || 
                e.target.classList.contains('ai-container') ||
                e.target.classList.contains('ambient-background')) {
                
                const now = Date.now();
                
                // Double click detection (within 500ms)
                if (now - lastClick < 500) {
                    this.createRipple(e.clientX, e.clientY);
                }
                
                lastClick = now;
            }
        });
    }

    createRipple(x, y) {
        const ripple = document.createElement('div');
        ripple.style.cssText = `
            position: fixed;
            left: ${x}px;
            top: ${y}px;
            width: 20px;
            height: 20px;
            background: rgba(255,255,255,0.3);
            border-radius: 50%;
            transform: translate(-50%, -50%) scale(0);
            pointer-events: none;
            z-index: 9999;
        `;
        document.body.appendChild(ripple);
        
        requestAnimationFrame(() => {
            ripple.style.transition = 'all 1s ease-out';
            ripple.style.transform = 'translate(-50%, -50%) scale(10)';
            ripple.style.opacity = '0';
        });
        
        setTimeout(() => ripple.remove(), 1000);
    }

    // Public method to add hover to dynamically created elements
    addHoverToElement(element) {
        if (!element) return;
        
        element.addEventListener('mouseenter', () => {
            this.cursor.classList.add('hovering');
        });
        
        element.addEventListener('mouseleave', () => {
            this.cursor.classList.remove('hovering');
        });
    }
}

// Initialize cursor when DOM is ready - NOT in DOMContentLoaded!
// The original code initializes immediately
const cursor = document.getElementById('cursor');
let mouseX = 0, mouseY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    if (cursor) {
        cursor.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
    }
});

document.addEventListener('mousedown', () => {
    if (cursor) cursor.classList.add('clicking');
});

document.addEventListener('mouseup', () => {
    if (cursor) cursor.classList.remove('clicking');
});