/**
 * CITECH - Apply Settings
 * Wendet gespeicherte Einstellungen auf allen Seiten an
 */

(function() {
    // Theme anwenden
    const savedTheme = localStorage.getItem('citech_theme');
    if (savedTheme) {
        document.body.setAttribute('data-theme', savedTheme);
    }
    
    // Schriftgröße anwenden
    const savedFontSize = localStorage.getItem('citech_font_size');
    if (savedFontSize) {
        document.documentElement.setAttribute('data-font-size', savedFontSize);
        const sizes = {
            'small': '14px',
            'normal': '16px', 
            'large': '18px',
            'xlarge': '20px'
        };
        if (sizes[savedFontSize]) {
            document.body.style.fontSize = sizes[savedFontSize];
        }
    }
    
    // Hoher Kontrast
    const savedContrast = localStorage.getItem('citech_high_contrast');
    if (savedContrast === 'enabled') {
        document.body.classList.add('high-contrast');
    }
    
    // Animationen
    const savedAnimations = localStorage.getItem('citech_animations');
    if (savedAnimations === 'disabled') {
        document.body.classList.add('no-animations');
    }
    
    // Tastaturnavigation
    const savedKeyboard = localStorage.getItem('citech_keyboard_nav');
    if (savedKeyboard === 'enabled') {
        document.body.classList.add('keyboard-nav');
    }
})();