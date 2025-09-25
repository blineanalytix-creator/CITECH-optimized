// Global Settings Button Injector v2
(function() {
    // Funktion wird sofort ausgeführt
    function injectSettingsButton() {
        // Check if button already exists
        if (document.getElementById('accessibilityBtn')) {
            console.log('Settings button already exists');
            return;
        }
        
        // Create the button
        const settingsBtn = document.createElement('a');
        settingsBtn.className = 'accessibility-settings-btn';
        settingsBtn.id = 'accessibilityBtn';
        settingsBtn.setAttribute('aria-label', 'Barrierefreiheit Einstellungen');
        settingsBtn.setAttribute('title', 'Barrierefreiheit & Einstellungen');
        
        // Smart path detection
        const currentPath = window.location.pathname;
        console.log('Current path:', currentPath);
        
        // Determine correct path to einstellungen.html
        if (currentPath.includes('/pages/')) {
            // We're in a subpage
            settingsBtn.href = 'einstellungen.html';
        } else {
            // We're in root
            settingsBtn.href = 'pages/einstellungen.html';
        }
        
        settingsBtn.innerHTML = `
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="3"></circle>
                <path d="M12 1v6m0 6v6m4.22-13.22l4.24 4.24M1.54 9.54l4.24 4.24M20.46 14.46l-4.24 4.24M7.78 7.78L3.54 3.54M20.46 9.54l-4.24-4.24M7.78 16.22L3.54 20.46M16.22 16.22l4.24 4.24M16.22 7.78l4.24-4.24"></path>
            </svg>
            <span class="accessibility-label">Einstellungen</span>
        `;
        
        // Add CSS if not already present
        if (!document.querySelector('style[data-settings-button]')) {
            const style = document.createElement('style');
            style.setAttribute('data-settings-button', 'true');
            style.textContent = `
                .accessibility-settings-btn {
                    position: fixed !important;
                    bottom: 140px !important;
                    left: 30px !important;
                    width: 44px !important;
                    height: 44px !important;
                    background: rgba(0, 0, 0, 0.8) !important;
                    border: 1px solid rgba(255, 255, 255, 0.1) !important;
                    border-radius: 50% !important;
                    display: flex !important;
                    align-items: center !important;
                    justify-content: center !important;
                    color: rgba(255, 255, 255, 0.4) !important;
                    transition: all 0.3s ease !important;
                    z-index: 9999 !important;
                    cursor: pointer !important;
                    text-decoration: none !important;
                    backdrop-filter: blur(10px) !important;
                }
                
                .accessibility-settings-btn:hover {
                    background: rgba(0, 0, 0, 0.95) !important;
                    border-color: rgba(0, 212, 255, 0.3) !important;
                    color: rgba(0, 212, 255, 0.8) !important;
                    transform: scale(1.1) !important;
                    box-shadow: 0 0 20px rgba(0, 212, 255, 0.2) !important;
                }
                
                .accessibility-settings-btn:hover svg {
                    animation: settingsRotate 2s linear infinite !important;
                }
                
                @keyframes settingsRotate {
                    from { transform: rotate(0deg); }
                    to { transform: rotate(360deg); }
                }
                
                .accessibility-label {
                    position: absolute !important;
                    left: 55px !important;
                    background: rgba(0, 0, 0, 0.95) !important;
                    color: rgba(255, 255, 255, 0.9) !important;
                    padding: 8px 15px !important;
                    border-radius: 4px !important;
                    font-size: 12px !important;
                    letter-spacing: 1px !important;
                    text-transform: uppercase !important;
                    opacity: 0 !important;
                    pointer-events: none !important;
                    transition: opacity 0.3s ease !important;
                    white-space: nowrap !important;
                    border: 1px solid rgba(0, 212, 255, 0.2) !important;
                }
                
                .accessibility-settings-btn:hover .accessibility-label {
                    opacity: 1 !important;
                }
            `;
            document.head.appendChild(style);
        }
        
        // Append to body
        document.body.appendChild(settingsBtn);
        console.log('Settings button injected successfully');
    }
    
    // Try to inject immediately
    if (document.body) {
        injectSettingsButton();
    } else {
        // Wait for DOM if body doesn't exist yet
        document.addEventListener('DOMContentLoaded', injectSettingsButton);
    }
})();