/**
 * CITECH - Configuration
 * Version: 1.0
 * Description: Central configuration file for all app settings
 * Created: 2025
 */

// Global configuration object
window.CITECH_CONFIG = {
    
    // App Version
    version: '1.0.0',
    
    // Debug Mode
    debug: false,
    
    // Animation Settings
    animations: {
        introEnabled: true,
        skipIntroDelay: 2000,      // Show skip button after 2s
        introMinDuration: 8800,    // Minimum intro duration in ms
        buttonsShowDelay: 8800,    // When to show buttons
        quantumEffectEnabled: true,
        neuralNetworkEnabled: true
    },
    
    // Interaction Points (8 Module)
    interactionData: [
        { label: 'Schulungen', panel: 'module' },
        { label: 'Compliance', panel: 'compliance' },
        { label: 'Tools', panel: 'tools' },
        { label: 'Methodik', panel: 'methodik' },
        { label: 'Förderung', panel: 'foerderung' },
        { label: 'Über uns', panel: 'team' },
        { label: 'Termine', panel: 'termine' },
        { label: 'Kontakt', panel: 'kontakt' }
    ],
    
    // Page Routes
    pageRoutes: {
        'panel-module': 'pages/module.html',
        'panel-compliance': 'pages/compliance.html',
        'panel-tools': 'pages/tools.html',
        'panel-methodik': 'pages/methodik.html',
        'panel-foerderung': 'pages/foerderung.html',
        'panel-team': 'pages/team.html',
        'panel-termine': 'pages/termine.html',
        'panel-kontakt': 'pages/kontakt.html'
    },
    
    // Tab Configuration
    tabs: {
        fixedPosition: true,
        bottomOffset: 110,
        animation: true
    },
    
    // Footer Configuration
    footer: {
        fixedPosition: true,
        bottomOffset: 20,
        links: [
            { text: 'Impressum', href: 'pages/impressum.html' },
            { text: 'Datenschutz', href: 'pages/datenschutz.html' },
            { text: 'AGB', href: 'pages/agb.html' },
            { text: 'KI-Transparenz', href: 'pages/ki-transparenz.html' },
            { text: 'Compliance', href: 'pages/compliance.html' },
            { text: 'Einstellungen', href: 'pages/einstellungen.html' }
        ]
    },
    
    // Cookie Banner Settings
    cookieBanner: {
        enabled: true,
        showDelay: 1000,
        cookieName: 'citech_cookie_consent',
        cookieDuration: 365 // days
    },
    
    // Brightness Control
    brightness: {
        enabled: true,
        defaultLevel: 100,
        minLevel: 30,
        maxLevel: 100,
        storageKey: 'citech_brightness'
    },
    
    // Accessibility Settings
    accessibility: {
        enabled: true,
        highContrastMode: false,
        reducedMotion: false,
        fontSize: 'normal' // normal, large, xlarge
    },
    
    // Performance Settings
    performance: {
        lazy_loading: true,
        prefetch_pages: false,
        cache_duration: 3600 // seconds
    },
    
    // Helper Functions
    utils: {
        // Get configuration value by path
        get: function(path) {
            const keys = path.split('.');
            let value = window.CITECH_CONFIG;
            for (let key of keys) {
                value = value[key];
                if (value === undefined) return null;
            }
            return value;
        },
        
        // Set configuration value by path
        set: function(path, newValue) {
            const keys = path.split('.');
            let obj = window.CITECH_CONFIG;
            for (let i = 0; i < keys.length - 1; i++) {
                if (!obj[keys[i]]) obj[keys[i]] = {};
                obj = obj[keys[i]];
            }
            obj[keys[keys.length - 1]] = newValue;
        },
        
        // Save to localStorage
        save: function() {
            try {
                localStorage.setItem('citech_config', JSON.stringify(window.CITECH_CONFIG));
                return true;
            } catch(e) {
                console.error('Failed to save config:', e);
                return false;
            }
        },
        
        // Load from localStorage
        load: function() {
            try {
                const saved = localStorage.getItem('citech_config');
                if (saved) {
                    const parsed = JSON.parse(saved);
                    // Merge with defaults
                    Object.assign(window.CITECH_CONFIG, parsed);
                }
                return true;
            } catch(e) {
                console.error('Failed to load config:', e);
                return false;
            }
        }
    }
};

// Auto-load saved configuration on init
window.CITECH_CONFIG.utils.load();

// Export for ES6 modules if needed
if (typeof module !== 'undefined' && module.exports) {
    module.exports = window.CITECH_CONFIG;
}