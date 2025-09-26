/**
 * CITECH Cookie Banner Logic
 * Datei: js/cookie-banner.js
 */

(function() {
    // Konfiguration
    const COOKIE_NAME = 'citech_cookie_consent';
    const COOKIE_DURATION = 365; // Tage
    const ANIMATION_DELAY = 3000; // Warte 3 Sekunden nach Seitenladung
    const INTRO_CHECK_DELAY = 1000; // Check intro status every second
    
    // Cookie Funktionen
    function setCookie(name, value, days) {
        const expires = new Date();
        expires.setTime(expires.getTime() + (days * 24 * 60 * 60 * 1000));
        document.cookie = `${name}=${value};expires=${expires.toUTCString()};path=/;SameSite=Strict`;
    }
    
    function getCookie(name) {
        const nameEQ = name + "=";
        const ca = document.cookie.split(';');
        for(let i = 0; i < ca.length; i++) {
            let c = ca[i];
            while (c.charAt(0) === ' ') c = c.substring(1);
            if (c.indexOf(nameEQ) === 0) return c.substring(nameEQ.length);
        }
        return null;
    }
    
    // Prüfe ob Banner gezeigt werden soll
    function shouldShowBanner() {
        // Wenn bereits Consent gegeben wurde, nicht zeigen
        if (getCookie(COOKIE_NAME)) {
            return false;
        }
        
        // Prüfe ob wir auf der Hauptseite sind
        const isMainPage = window.location.pathname.includes('index-hybrid') || 
                          window.location.pathname === '/' ||
                          window.location.pathname.endsWith('/');
        
        if (!isMainPage) {
            return true; // Auf Unterseiten sofort zeigen
        }
        
        // Auf Hauptseite: Prüfe ob Intro-Animation fertig ist
        const introSeen = sessionStorage.getItem('intro-seen');
        const hasNeuralNetwork = document.querySelector('.neural-network');
        
        // Wenn Intro gesehen wurde ODER kein Neural Network da ist, zeige Banner
        return introSeen === 'true' || !hasNeuralNetwork;
    }
    
    // Banner anzeigen
    function showCookieBanner() {
        const banner = document.getElementById('cookieBanner');
        if (banner && !banner.classList.contains('show')) {
            // Verzögerung für smooth appearance
            setTimeout(() => {
                banner.classList.add('show');
            }, 100);
        }
    }
    
    // Banner verstecken
    function hideCookieBanner() {
        const banner = document.getElementById('cookieBanner');
        if (banner) {
            banner.style.transform = 'translateY(200px)';
            setTimeout(() => {
                banner.style.display = 'none';
            }, 600);
        }
    }
    
    // Cookie Modal öffnen
    window.openCookieSettings = function() {
        const modal = document.getElementById('cookieModal');
        if (modal) {
            modal.classList.add('show');
        }
    }
    
    // Cookie Modal schließen
    window.closeCookieSettings = function() {
        const modal = document.getElementById('cookieModal');
        if (modal) {
            modal.classList.remove('show');
        }
    }
    
    // Cookies akzeptieren (nur notwendige)
    window.acceptCookies = function() {
        const consent = {
            necessary: true,
            functional: false,
            timestamp: new Date().toISOString()
        };
        setCookie(COOKIE_NAME, JSON.stringify(consent), COOKIE_DURATION);
        hideCookieBanner();
        
        // Optional: Event für andere Scripts
        window.dispatchEvent(new CustomEvent('cookieConsent', { detail: consent }));
    }
    
    // Alle Cookies akzeptieren
    window.acceptAllCookies = function() {
        const consent = {
            necessary: true,
            functional: true,
            timestamp: new Date().toISOString()
        };
        setCookie(COOKIE_NAME, JSON.stringify(consent), COOKIE_DURATION);
        hideCookieBanner();
        closeCookieSettings();
        
        window.dispatchEvent(new CustomEvent('cookieConsent', { detail: consent }));
    }
    
    // Detaillierte Einstellungen speichern
    window.saveDetailedSettings = function() {
        const functionalCheckbox = document.getElementById('functionalCookies');
        const consent = {
            necessary: true,
            functional: functionalCheckbox ? functionalCheckbox.checked : false,
            timestamp: new Date().toISOString()
        };
        setCookie(COOKIE_NAME, JSON.stringify(consent), COOKIE_DURATION);
        hideCookieBanner();
        closeCookieSettings();
        
        window.dispatchEvent(new CustomEvent('cookieConsent', { detail: consent }));
    }
    
    // Initialisierung
    function initCookieBanner() {
        // Wenn wir auf einer Unterseite sind, zeige Banner nach kurzer Verzögerung
        if (!window.location.pathname.includes('index')) {
            setTimeout(() => {
                if (shouldShowBanner()) {
                    showCookieBanner();
                }
            }, ANIMATION_DELAY);
            return;
        }
        
        // Auf Hauptseite: Warte bis Animation fertig ist
        let checkCount = 0;
        const maxChecks = 30; // Max 30 Sekunden warten
        
        const checkIntroStatus = setInterval(() => {
            checkCount++;
            
            if (shouldShowBanner()) {
                clearInterval(checkIntroStatus);
                setTimeout(() => {
                    showCookieBanner();
                }, 2000); // Extra 2 Sekunden warten nach Animation
            }
            
            if (checkCount >= maxChecks) {
                clearInterval(checkIntroStatus);
                // Fallback: Nach 30 Sekunden auf jeden Fall zeigen
                if (!getCookie(COOKIE_NAME)) {
                    showCookieBanner();
                }
            }
        }, INTRO_CHECK_DELAY);
    }
    
    // Starte wenn DOM bereit ist
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initCookieBanner);
    } else {
        initCookieBanner();
    }
    
    // ESC-Taste schließt Modal
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeCookieSettings();
        }
    });
    
    // Click außerhalb Modal schließt es
    document.addEventListener('click', function(e) {
        const modal = document.getElementById('cookieModal');
        if (e.target === modal) {
            closeCookieSettings();
        }
    });
})();