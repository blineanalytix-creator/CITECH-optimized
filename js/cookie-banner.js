/**
 * CITECH Cookie Banner
 * Version: 2.0
 * Description: Cookie consent management with delayed display
 */

class CookieBanner {
    constructor() {
        this.cookieName = 'citech_cookie_consent';
        this.cookieDuration = 365; // days
        this.bannerDelay = 10000; // 10 seconds for main page
        this.init();
    }

    init() {
        // Create banner HTML
        this.createBannerHTML();
        
        // Check if consent already given
        const hasConsent = this.getCookie(this.cookieName) || localStorage.getItem(this.cookieName);
            if (!hasConsent) {
                this.setupBannerDisplay();
        }
        
        // Attach global functions
        this.attachGlobalFunctions();
    }

    createBannerHTML() {
        const bannerHTML = `
            <!-- Cookie Banner -->
            <div id="cookieBanner" class="cookie-banner" style="display: none;">
                <div class="cookie-content">
                    <div class="cookie-text">
                        <h3>🍪 Cookie-Einstellungen</h3>
                        <p>Wir verwenden Cookies, um Ihre Erfahrung auf unserer Website zu verbessern. 
                           Bitte wählen Sie, welche Cookies Sie akzeptieren möchten.</p>
                    </div>
                    <div class="cookie-buttons">
                        <button class="cookie-btn" onclick="cookieBanner.acceptNecessary()">
                            Nur Notwendige
                        </button>
                        <button class="cookie-btn cookie-accept" onclick="cookieBanner.acceptAll()">
                            Alle akzeptieren
                        </button>
                        <button class="cookie-btn cookie-settings" onclick="cookieBanner.openSettings()">
                            Einstellungen
                        </button>
                    </div>
                </div>
            </div>

            <!-- Cookie Settings Modal -->
            <div id="cookieModal" class="cookie-modal">
                <div class="cookie-modal-content">
                    <button class="modal-close" onclick="cookieBanner.closeSettings()">×</button>
                    <h2>Cookie-Einstellungen</h2>
                    
                    <div class="cookie-category">
                        <div class="category-header">
                            <h3>Notwendige Cookies</h3>
                            <label class="cookie-switch disabled">
                                <input type="checkbox" checked disabled>
                                <span class="slider"></span>
                            </label>
                        </div>
                        <p>Diese Cookies sind für die Grundfunktionen der Website erforderlich und können nicht deaktiviert werden.</p>
                    </div>
                    
                    <div class="cookie-category">
                        <div class="category-header">
                            <h3>Funktionale Cookies</h3>
                            <label class="cookie-switch">
                                <input type="checkbox" id="functionalCookies">
                                <span class="slider"></span>
                            </label>
                        </div>
                        <p>Diese Cookies ermöglichen erweiterte Funktionen wie die Speicherung Ihrer Einstellungen und Präferenzen.</p>
                    </div>
                    
                    <div class="cookie-category">
                        <div class="category-header">
                            <h3>Analyse Cookies</h3>
                            <label class="cookie-switch">
                                <input type="checkbox" id="analyticsCookies">
                                <span class="slider"></span>
                            </label>
                        </div>
                        <p>Diese Cookies helfen uns zu verstehen, wie Besucher mit unserer Website interagieren.</p>
                    </div>
                    
                    <div class="modal-footer">
                        <button class="cookie-btn" onclick="cookieBanner.saveSettings()">
                            Einstellungen speichern
                        </button>
                        <button class="cookie-btn cookie-accept" onclick="cookieBanner.acceptAll()">
                            Alle akzeptieren
                        </button>
                    </div>
                </div>
            </div>
        `;
        
        // Insert HTML into body
        document.body.insertAdjacentHTML('beforeend', bannerHTML);
    }

    setupBannerDisplay() {
        // Check if we're on main page or subpage
        const isMainPage = window.location.pathname === '/' || 
                          window.location.pathname.includes('index');
        
        const delay = isMainPage ? this.bannerDelay : 2000; // 2 seconds for subpages
        
        // Show banner after delay
        setTimeout(() => {
            this.showBanner();
        }, delay);
    }

    showBanner() {
        const banner = document.getElementById('cookieBanner');
        if (banner) {
            // Erst sichtbar machen
            banner.style.display = 'block';
            banner.classList.remove('hidden');
            // Dann Animation triggern
            setTimeout(() => {
                banner.classList.add('show');
            }, 100);
            console.log('Cookie-Banner wird angezeigt');
        } else {
            console.error('Banner Element nicht gefunden!');
        }
    }

    hideBanner() {
        const banner = document.getElementById('cookieBanner');
        if (banner) {
            banner.classList.remove('show');
            setTimeout(() => {
                banner.style.display = 'none';
            }, 600);
        }
    }

    acceptNecessary() {
        const consent = {
            necessary: true,
            functional: false,
            analytics: false,
            timestamp: new Date().toISOString()
        };
        this.saveConsent(consent);
    }

    acceptAll() {
        const consent = {
            necessary: true,
            functional: true,
            analytics: true,
            timestamp: new Date().toISOString()
        };
        this.saveConsent(consent);
        this.closeSettings();
    }

    openSettings() {
        const modal = document.getElementById('cookieModal');
        if (modal) {
            modal.classList.add('show');
            document.body.style.overflow = 'hidden'; // Prevent scroll
        }
    }

    closeSettings() {
        const modal = document.getElementById('cookieModal');
        if (modal) {
            modal.classList.remove('show');
            document.body.style.overflow = ''; // Re-enable scroll
        }
    }

    saveSettings() {
        const functionalCheckbox = document.getElementById('functionalCookies');
        const analyticsCheckbox = document.getElementById('analyticsCookies');
        
        const consent = {
            necessary: true,
            functional: functionalCheckbox ? functionalCheckbox.checked : false,
            analytics: analyticsCheckbox ? analyticsCheckbox.checked : false,
            timestamp: new Date().toISOString()
        };
        
        this.saveConsent(consent);
        this.closeSettings();
    }

    saveConsent(consent) {
        // Save cookie
        this.setCookie(this.cookieName, JSON.stringify(consent), this.cookieDuration);

        localStorage.setItem(this.cookieName, JSON.stringify(consent));
        
        // Hide banner
        this.hideBanner();
        
        // Dispatch event for other scripts
        window.dispatchEvent(new CustomEvent('cookieConsent', { detail: consent }));
        
        // Apply settings
        this.applyConsentSettings(consent);
    }

    applyConsentSettings(consent) {
        // Here you can add logic to enable/disable features based on consent
        if (consent.analytics) {
            // Enable analytics
            console.log('Analytics cookies enabled');
        }
        
        if (consent.functional) {
            // Enable functional features
            console.log('Functional cookies enabled');
            localStorage.setItem('cookies_functional', 'true');
        }
    }

    // Cookie utility functions
    setCookie(name, value, days) {
        const expires = new Date();
        expires.setTime(expires.getTime() + (days * 24 * 60 * 60 * 1000));
        document.cookie = `${name}=${value};expires=${expires.toUTCString()};path=/;SameSite=Strict`;
    }

    getCookie(name) {
        const nameEQ = name + "=";
        const ca = document.cookie.split(';');
        for (let i = 0; i < ca.length; i++) {
            let c = ca[i];
            while (c.charAt(0) === ' ') c = c.substring(1);
            if (c.indexOf(nameEQ) === 0) return c.substring(nameEQ.length);
        }
        return null;
    }

    deleteCookie(name) {
        document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 UTC;path=/;`;
    }

    // Attach functions to window for onclick handlers
    attachGlobalFunctions() {
        window.cookieBanner = this;
        
        // ESC key closes modal
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closeSettings();
            }
        });
        
        // Click outside modal closes it
        document.addEventListener('click', (e) => {
            const modal = document.getElementById('cookieModal');
            if (e.target === modal) {
                this.closeSettings();
            }
        });
    }

    // Public method to reset consent (for testing)
    resetConsent() {
        this.deleteCookie(this.cookieName);
        localStorage.removeItem(this.cookieName);
        localStorage.removeItem('cookies_functional');
        location.reload();
    }
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        window.cookieBanner = new CookieBanner();
        console.log('Cookie-Banner initialisiert');
    });
} else {
    // DOM already loaded
    window.cookieBanner = new CookieBanner();
    console.log('Cookie-Banner initialisiert (immediate)');
}