/**
 * CITECH - Settings Modal
 * Öffnet Einstellungen als Overlay über der aktuellen Seite
 */

(function() {
    'use strict';
    
    // Create Settings Modal HTML
    function createSettingsModal() {
        const modalHTML = `
        <div id="settingsModal" class="settings-modal">
            <div class="settings-modal-content">
                <!-- Close Button -->
                <button class="settings-close-btn" onclick="closeSettingsModal()">×</button>
                
                <!-- Modal Header -->
                <div class="settings-modal-header">
                    <h2 class="settings-modal-title">SEITENEINSTELLUNGEN</h2>
                    <p class="settings-modal-subtitle">Passen Sie die Darstellung an Ihre Bedürfnisse an</p>
                </div>
                
                <!-- Settings Grid -->
                <div class="settings-modal-grid">
                    
                    <!-- Visual Settings Card -->
                    <div class="settings-modal-card">
                        <div class="card-header">
                            <div class="card-icon">🎨</div>
                            <h3 class="card-title">Visuelle Einstellungen</h3>
                        </div>
                        
                        <div class="setting-item">
                            <label class="setting-label">Farbschema</label>
                            <p class="setting-description">Wählen Sie zwischen hellem und dunklem Design</p>
                            <div class="theme-selector">
                                <div class="theme-option active" data-theme="dark">
                                    <div class="theme-icon">🌙</div>
                                    <div class="theme-name">Dunkel</div>
                                </div>
                                <div class="theme-option" data-theme="light">
                                    <div class="theme-icon">☀️</div>
                                    <div class="theme-name">Hell</div>
                                </div>
                            </div>
                        </div>
                        
                        <div class="setting-item">
                            <label class="setting-label">Schriftgröße</label>
                            <p class="setting-description">Passen Sie die Textgröße für bessere Lesbarkeit an</p>
                            <div class="size-control">
                                <button class="size-btn" data-size="small">A-</button>
                                <button class="size-btn active" data-size="normal">A</button>
                                <button class="size-btn" data-size="large">A+</button>
                                <button class="size-btn" data-size="xlarge">A++</button>
                            </div>
                        </div>
                        
                        <div class="setting-item">
                            <label class="setting-label">Hoher Kontrast</label>
                            <p class="setting-description">Erhöht den Kontrast für bessere Sichtbarkeit</p>
                            <div class="toggle-container">
                                <div class="toggle-switch" id="highContrastToggle"></div>
                                <span class="toggle-label">Deaktiviert</span>
                            </div>
                        </div>
                    </div>
                    
                    <!-- Accessibility Card -->
                    <div class="settings-modal-card">
                        <div class="card-header">
                            <div class="card-icon">♿</div>
                            <h3 class="card-title">Barrierefreiheit</h3>
                        </div>
                        
                        <div class="setting-item">
                            <label class="setting-label">Animationen reduzieren</label>
                            <p class="setting-description">Deaktiviert bewegte Elemente und Übergänge</p>
                            <div class="toggle-container">
                                <div class="toggle-switch" id="animationsToggle"></div>
                                <span class="toggle-label">Aktiviert</span>
                            </div>
                        </div>
                        
                        <div class="setting-item">
                            <label class="setting-label">Tastaturnavigation</label>
                            <p class="setting-description">Optimiert die Navigation per Tastatur</p>
                            <div class="toggle-container">
                                <div class="toggle-switch" id="keyboardNavToggle"></div>
                                <span class="toggle-label">Deaktiviert</span>
                            </div>
                        </div>
                        
                        <div class="setting-item">
                            <label class="setting-label">Cookie-Einstellungen</label>
                            <p class="setting-description">Funktionale Cookies für erweiterte Features</p>
                            <div class="toggle-container">
                                <div class="toggle-switch" id="cookiesToggle"></div>
                                <span class="toggle-label">Deaktiviert</span>
                            </div>
                        </div>
                    </div>
                </div>
                
                <!-- Action Buttons -->
                <div class="settings-modal-actions">
                    <button class="btn-settings-reset" onclick="resetAllSettings()">
                        Zurücksetzen
                    </button>
                    <button class="btn-settings-close" onclick="closeSettingsModal()">
                        Schließen
                    </button>
                </div>
            </div>
        </div>
        `;
        
        // Add to body
        document.body.insertAdjacentHTML('beforeend', modalHTML);
    }
    
    // Open Settings Modal
    window.openSettingsModal = function() {
        let modal = document.getElementById('settingsModal');
        
        // Create modal if it doesn't exist
        if (!modal) {
            createSettingsModal();
            modal = document.getElementById('settingsModal');
            initializeModalSettings();
        }
        
        // Show modal
        modal.classList.add('show');
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
        
        // Load current settings
        loadCurrentSettings();
    };
    
    // Close Settings Modal
    window.closeSettingsModal = function() {
        const modal = document.getElementById('settingsModal');
        if (modal) {
            modal.classList.remove('show');
            document.body.style.overflow = ''; // Restore scrolling
        }
    };
    
    // Initialize Modal Settings
    function initializeModalSettings() {
        // Theme selector
        document.querySelectorAll('#settingsModal .theme-option').forEach(option => {
            option.addEventListener('click', () => {
                const theme = option.dataset.theme;
                changeTheme(theme);
                
                // Update active state
                document.querySelectorAll('#settingsModal .theme-option').forEach(opt => {
                    opt.classList.remove('active');
                });
                option.classList.add('active');
            });
        });
        
        // Font size buttons
        document.querySelectorAll('#settingsModal .size-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const size = btn.dataset.size;
                changeFontSize(size);
                
                // Update active state
                document.querySelectorAll('#settingsModal .size-btn').forEach(b => {
                    b.classList.remove('active');
                });
                btn.classList.add('active');
            });
        });
        
        // Toggle switches
        const toggles = [
            { id: 'highContrastToggle', func: toggleHighContrast, key: 'citech_high_contrast' },
            { id: 'animationsToggle', func: toggleAnimations, key: 'citech_animations' },
            { id: 'keyboardNavToggle', func: toggleKeyboardNav, key: 'citech_keyboard_nav' },
            { id: 'cookiesToggle', func: toggleCookies, key: 'citech_functional_cookies' }
        ];
        
        toggles.forEach(toggle => {
            const element = document.getElementById(toggle.id);
            if (element) {
                element.addEventListener('click', () => {
                    element.classList.toggle('active');
                    const isActive = element.classList.contains('active');
                    toggle.func(isActive);
                    
                    // Update label
                    const label = element.nextElementSibling;
                    if (label) {
                        if (toggle.id === 'animationsToggle') {
                            label.textContent = isActive ? 'Deaktiviert' : 'Aktiviert';
                        } else {
                            label.textContent = isActive ? 'Aktiviert' : 'Deaktiviert';
                        }
                    }
                });
            }
        });
        
        // Close on ESC key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                closeSettingsModal();
            }
        });
        
        // Close on background click
        const modal = document.getElementById('settingsModal');
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeSettingsModal();
            }
        });
    }
    
    // Load current settings into modal
    function loadCurrentSettings() {
        // Theme
        const savedTheme = localStorage.getItem('citech_theme') || 'dark';
        document.querySelectorAll('#settingsModal .theme-option').forEach(opt => {
            opt.classList.remove('active');
            if (opt.dataset.theme === savedTheme) {
                opt.classList.add('active');
            }
        });
        
        // Font size
        const savedSize = localStorage.getItem('citech_font_size') || 'normal';
        document.querySelectorAll('#settingsModal .size-btn').forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.size === savedSize) {
                btn.classList.add('active');
            }
        });
        
        // Toggles
        const toggleSettings = [
            { id: 'highContrastToggle', key: 'citech_high_contrast', inverted: false },
            { id: 'animationsToggle', key: 'citech_animations', inverted: true },
            { id: 'keyboardNavToggle', key: 'citech_keyboard_nav', inverted: false },
            { id: 'cookiesToggle', key: 'citech_functional_cookies', inverted: false }
        ];
        
        toggleSettings.forEach(setting => {
            const element = document.getElementById(setting.id);
            const value = localStorage.getItem(setting.key);
            const isActive = setting.inverted ? 
                value === 'disabled' : 
                value === 'enabled';
            
            if (element) {
                if (isActive) {
                    element.classList.add('active');
                } else {
                    element.classList.remove('active');
                }
                
                // Update label
                const label = element.nextElementSibling;
                if (label) {
                    if (setting.id === 'animationsToggle') {
                        label.textContent = isActive ? 'Deaktiviert' : 'Aktiviert';
                    } else {
                        label.textContent = isActive ? 'Aktiviert' : 'Deaktiviert';
                    }
                }
            }
        });
    }
    
    // Setting functions - Proper Light Mode
    function changeTheme(theme) {
        document.body.setAttribute('data-theme', theme);
        localStorage.setItem('citech_theme', theme);
        
        // Richtiger Light Mode - keine inline styles mehr nötig
        // Alles wird über CSS gesteuert
        if (theme === 'light') {
            // Nur das data-theme Attribut setzen, CSS macht den Rest
            console.log('Light mode activated');
        } else {
            // Dark Mode
            console.log('Dark mode activated');
        }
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
        document.body.style.fontSize = sizes[size];
        localStorage.setItem('citech_font_size', size);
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
    
    function toggleAnimations(disabled) {
        if (disabled) {
            document.body.classList.add('no-animations');
            localStorage.setItem('citech_animations', 'disabled');
        } else {
            document.body.classList.remove('no-animations');
            localStorage.setItem('citech_animations', 'enabled');
        }
    }
    
    function toggleKeyboardNav(enabled) {
        if (enabled) {
            document.body.classList.add('keyboard-nav');
            localStorage.setItem('citech_keyboard_nav', 'enabled');
        } else {
            document.body.classList.remove('keyboard-nav');
            localStorage.setItem('citech_keyboard_nav', 'disabled');
        }
    }
    
    function toggleCookies(enabled) {
        localStorage.setItem('citech_functional_cookies', enabled ? 'enabled' : 'disabled');
    }
    
    window.resetAllSettings = function() {
        if (confirm('Möchten Sie wirklich alle Einstellungen zurücksetzen?')) {
            const keys = [
                'citech_theme',
                'citech_font_size',
                'citech_animations',
                'citech_high_contrast',
                'citech_keyboard_nav',
                'citech_functional_cookies'
            ];
            
            keys.forEach(key => localStorage.removeItem(key));
            
            // Reset visual styles - KEINE inline styles!
            document.body.removeAttribute('style'); // Entfernt alle inline styles
            document.body.removeAttribute('data-theme');
            document.documentElement.removeAttribute('data-font-size');
            document.body.classList.remove('high-contrast', 'no-animations', 'keyboard-nav');
            
            // Reload modal to show default settings
            closeSettingsModal();
            setTimeout(() => {
                openSettingsModal();
            }, 300);
        }
    };
    
    // Initialize saved settings on page load
    function initializeSavedSettings() {
        // Apply saved theme
        const savedTheme = localStorage.getItem('citech_theme');
        if (savedTheme) {
            document.body.setAttribute('data-theme', savedTheme);
            // KEINE inline styles mehr!
            // changeTheme(savedTheme); <- Das war das Problem
        }
        
        // Apply saved font size
        const savedSize = localStorage.getItem('citech_font_size');
        if (savedSize) {
            changeFontSize(savedSize);
        }
        
        // Apply saved high contrast
        const savedContrast = localStorage.getItem('citech_high_contrast');
        if (savedContrast === 'enabled') {
            toggleHighContrast(true);
        }
        
        // Apply saved animations setting
        const savedAnimations = localStorage.getItem('citech_animations');
        if (savedAnimations === 'disabled') {
            toggleAnimations(true);
        }
        
        // Apply saved keyboard navigation
        const savedKeyboard = localStorage.getItem('citech_keyboard_nav');
        if (savedKeyboard === 'enabled') {
            toggleKeyboardNav(true);
        }
    }
    
    // Update the accessibility button to open modal
    document.addEventListener('DOMContentLoaded', function() {
        // Initialize saved settings immediately
        initializeSavedSettings();
        
        // Update accessibility button
        const accessibilityBtn = document.querySelector('.accessibility-settings-btn');
        if (accessibilityBtn) {
            accessibilityBtn.removeAttribute('href');
            accessibilityBtn.addEventListener('click', function(e) {
                e.preventDefault();
                openSettingsModal();
            });
        }
    });
    
})();