/**
 * CITECH - Settings Functionality
 * Vollständige Implementierung aller Einstellungen
 */

// ============================================
// THEME SETTINGS (Hell/Dunkel)
// ============================================

function initThemeSettings() {
    const savedTheme = localStorage.getItem('citech_theme') || 'dark';
    document.body.setAttribute('data-theme', savedTheme);
    
    // Radio-Buttons aktualisieren
    const themeRadio = document.querySelector(`input[name="theme"][value="${savedTheme}"]`);
    if (themeRadio) themeRadio.checked = true;
}

function changeTheme(theme) {
    document.body.setAttribute('data-theme', theme);
    localStorage.setItem('citech_theme', theme);
    
    // Event für andere Seiten
    window.dispatchEvent(new CustomEvent('themeChanged', { detail: theme }));
}

// ============================================
// FONT SIZE SETTINGS
// ============================================

function initFontSettings() {
    const savedSize = localStorage.getItem('citech_font_size') || 'normal';
    document.documentElement.setAttribute('data-font-size', savedSize);
    
    // Radio-Buttons aktualisieren
    const fontRadio = document.querySelector(`input[name="fontSize"][value="${savedSize}"]`);
    if (fontRadio) fontRadio.checked = true;
}

function changeFontSize(size) {
    const sizes = {
        'small': '14px',
        'normal': '16px',
        'large': '18px',
        'xlarge': '20px'
    };
    
    document.documentElement.setAttribute('data-font-size', size);
    document.documentElement.style.setProperty('--base-font-size', sizes[size]);
    localStorage.setItem('citech_font_size', size);
}

// ============================================
// ANIMATION SETTINGS
// ============================================

function initAnimationSettings() {
    const savedAnimations = localStorage.getItem('citech_animations') || 'enabled';
    
    if (savedAnimations === 'disabled') {
        document.body.classList.add('no-animations');
    }
    
    const animationCheckbox = document.getElementById('animations');
    if (animationCheckbox) {
        animationCheckbox.checked = savedAnimations === 'enabled';
    }
}

function toggleAnimations(enabled) {
    if (enabled) {
        document.body.classList.remove('no-animations');
        localStorage.setItem('citech_animations', 'enabled');
    } else {
        document.body.classList.add('no-animations');
        localStorage.setItem('citech_animations', 'disabled');
    }
}

// ============================================
// HIGH CONTRAST MODE
// ============================================

function initContrastSettings() {
    const savedContrast = localStorage.getItem('citech_high_contrast') || 'disabled';
    
    if (savedContrast === 'enabled') {
        document.body.classList.add('high-contrast');
    }
    
    const contrastCheckbox = document.getElementById('highContrast');
    if (contrastCheckbox) {
        contrastCheckbox.checked = savedContrast === 'enabled';
    }
}

function toggleHighContrast(enabled) {
    if (enabled) {
        document.body.classList.add('high-contrast');
        localStorage.setItem('citech_high_contrast', 'enabled');
    } else {
        document.body.classList.remove('high-contrast');
        localStorage.setItem('citech_high_contrast', 'disabled');
    }
}

// ============================================
// KEYBOARD NAVIGATION
// ============================================

function initKeyboardSettings() {
    const savedKeyboard = localStorage.getItem('citech_keyboard_nav') || 'enabled';
    
    if (savedKeyboard === 'enabled') {
        enableKeyboardNavigation();
    }
    
    const keyboardCheckbox = document.getElementById('keyboardNav');
    if (keyboardCheckbox) {
        keyboardCheckbox.checked = savedKeyboard === 'enabled';
    }
}

function toggleKeyboardNavigation(enabled) {
    if (enabled) {
        enableKeyboardNavigation();
        localStorage.setItem('citech_keyboard_nav', 'enabled');
    } else {
        disableKeyboardNavigation();
        localStorage.setItem('citech_keyboard_nav', 'disabled');
    }
}

function enableKeyboardNavigation() {
    document.body.classList.add('keyboard-nav');
    
    // Tab-Navigation verbessern
    document.addEventListener('keydown', handleKeyboardNav);
}

function disableKeyboardNavigation() {
    document.body.classList.remove('keyboard-nav');
    document.removeEventListener('keydown', handleKeyboardNav);
}

function handleKeyboardNav(e) {
    // Alt + Zahl für schnelle Navigation
    if (e.altKey && e.key >= '1' && e.key <= '9') {
        const links = document.querySelectorAll('.tab-item, .legal-link');
        const index = parseInt(e.key) - 1;
        if (links[index]) {
            links[index].click();
        }
    }
}

// ============================================
// COOKIE SETTINGS
// ============================================

function initCookieSettings() {
    const functionalCookies = localStorage.getItem('citech_functional_cookies') || 'disabled';
    
    const functionalCheckbox = document.getElementById('functionalCookies');
    if (functionalCheckbox) {
        functionalCheckbox.checked = functionalCookies === 'enabled';
    }
}

function toggleFunctionalCookies(enabled) {
    localStorage.setItem('citech_functional_cookies', enabled ? 'enabled' : 'disabled');
}

// ============================================
// RESET SETTINGS
// ============================================

function resetAllSettings() {
    if (confirm('Möchten Sie wirklich alle Einstellungen auf die Standardwerte zurücksetzen?')) {
        // Alle localStorage-Einträge löschen
        const keys = [
            'citech_theme',
            'citech_font_size',
            'citech_animations',
            'citech_high_contrast',
            'citech_keyboard_nav',
            'citech_functional_cookies',
            'citech_brightness'
        ];
        
        keys.forEach(key => localStorage.removeItem(key));
        
        // Seite neu laden für sauberen Reset
        location.reload();
    }
}

// ============================================
// INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    // Alle Einstellungen initialisieren
    initThemeSettings();
    initFontSettings();
    initAnimationSettings();
    initContrastSettings();
    initKeyboardSettings();
    initCookieSettings();
    
    // Event Listener für Theme-Änderungen
    document.querySelectorAll('input[name="theme"]').forEach(radio => {
        radio.addEventListener('change', (e) => {
            changeTheme(e.target.value);
        });
    });
    
    // Event Listener für Schriftgröße
    document.querySelectorAll('input[name="fontSize"]').forEach(radio => {
        radio.addEventListener('change', (e) => {
            changeFontSize(e.target.value);
        });
    });
    
    // Event Listener für Checkboxen
    const animationCheckbox = document.getElementById('animations');
    if (animationCheckbox) {
        animationCheckbox.addEventListener('change', (e) => {
            toggleAnimations(e.target.checked);
        });
    }
    
    const contrastCheckbox = document.getElementById('highContrast');
    if (contrastCheckbox) {
        contrastCheckbox.addEventListener('change', (e) => {
            toggleHighContrast(e.target.checked);
        });
    }
    
    const keyboardCheckbox = document.getElementById('keyboardNav');
    if (keyboardCheckbox) {
        keyboardCheckbox.addEventListener('change', (e) => {
            toggleKeyboardNavigation(e.target.checked);
        });
    }
    
    const functionalCheckbox = document.getElementById('functionalCookies');
    if (functionalCheckbox) {
        functionalCheckbox.addEventListener('change', (e) => {
            toggleFunctionalCookies(e.target.checked);
        });
    }
    
    // Reset Button
    const resetButton = document.querySelector('.reset-button');
    if (resetButton) {
        resetButton.addEventListener('click', resetAllSettings);
    }
});

// ============================================
// EXPORT FUNCTIONS FOR GLOBAL USE
// ============================================

window.settingsFunctions = {
    changeTheme,
    changeFontSize,
    toggleAnimations,
    toggleHighContrast,
    toggleKeyboardNavigation,
    toggleFunctionalCookies,
    resetAllSettings
};