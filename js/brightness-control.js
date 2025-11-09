/**
 * CITECH - Brightness Control
 * Version: 1.1
 * Description: User-adjustable brightness with memory and extended range
 */

class BrightnessControl {
    constructor() {
        // Get saved brightness or detect device default
        this.currentBrightness = this.getInitialBrightness();
        this.isOpen = false;
        this.init();
    }
    
    getInitialBrightness() {
        // Check if user has saved preference
        const saved = localStorage.getItem('citech-brightness');
        const migrationDone = localStorage.getItem('citech-brightness-migrated');
        
        if (saved) {
            const savedValue = parseFloat(saved);
            
            // Migration: Nur einmal durchführen für User mit altem System
            if (!migrationDone && savedValue < 2.0) {
                // User hatte altes System: Wert × 1.3 für neues System
                const migratedValue = (savedValue * 1.3).toFixed(2);
                localStorage.setItem('citech-brightness', migratedValue);
                localStorage.setItem('citech-brightness-migrated', 'true');
                return migratedValue;
            }
            
            return saved;
        }
        
        // Neue User: Standard ist immer 1.69 (= 100%)
        // Setze auch Migration-Flag für neue User
        localStorage.setItem('citech-brightness-migrated', 'true');
        return '1.69';
    }
    
    init() {
        // Only init on main pages, not on intro
        if (window.location.pathname.includes('punkt_v7')) return;
        
        // Create control UI
        this.createControl();
        this.applyBrightness();
        this.setupListeners();
    }
    
    getDisplayPercentage(value) {
        // Konvertiere technische Werte zu benutzerfreundlichen Prozenten
        // 1.3 (Dunkel) = 50%
        // 1.69 (Normal) = 100%
        // 2.0 (Hell) = 135%
        const floatValue = parseFloat(value);
        const minValue = 1.3;     // Dunkel = 50%
        const normalValue = 1.69; // Normal = 100%
        const maxValue = 2.0;     // Hell = 135%
        
        if (floatValue <= normalValue) {
            // Von Dunkel (1.3) bis Normal (1.69) = 50% bis 100%
            const range = normalValue - minValue; // 0.39
            const relativeValue = floatValue - minValue;
            return Math.round(50 + (relativeValue / range) * 50);
        } else {
            // Von Normal (1.69) bis Hell (2.0) = 100% bis 135%
            const range = maxValue - normalValue; // 0.31
            const relativeValue = floatValue - normalValue;
            return Math.round(100 + (relativeValue / range) * 35);
        }
    }
    
    createControl() {
        const control = document.createElement('div');
        control.id = 'brightnessControl';
        control.innerHTML = `
            <style>
                #brightnessControl {
                    position: fixed;
                    bottom: 40px;
                    right: 40px;
                    z-index: 9999;
                }
                
                #brightnessBtn {
                    width: 45px;
                    height: 45px;
                    border-radius: 50%;
                    background: rgba(0, 0, 0, 0.8);
                    border: 1px solid rgba(0, 212, 255, 0.2);
                    color: rgba(255, 255, 255, 0.5);
                    cursor: none;
                    font-size: 18px;
                    transition: all 0.3s ease;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    backdrop-filter: blur(10px);
                }
                
                #brightnessBtn:hover {
                    border-color: rgba(0, 212, 255, 0.4);
                    color: #00d4ff;
                    transform: scale(1.05);
                    box-shadow: 0 0 20px rgba(0, 212, 255, 0.3);
                }
                
                #brightnessBtn.active {
                    color: #00d4ff;
                    border-color: rgba(0, 212, 255, 0.5);
                }
                
                #brightnessPanel {
                    position: absolute;
                    bottom: 55px;
                    right: 0;
                    background: rgba(0, 0, 0, 0.95);
                    padding: 20px;
                    border: 1px solid rgba(0, 212, 255, 0.3);
                    border-radius: 12px;
                    backdrop-filter: blur(20px);
                    opacity: 0;
                    transform: translateY(10px);
                    pointer-events: none;
                    transition: all 0.3s ease;
                    min-width: 200px;
                }
                
                #brightnessPanel.show {
                    opacity: 1;
                    transform: translateY(0);
                    pointer-events: all;
                }
                
                #brightnessPanel h4 {
                    color: #00d4ff;
                    font-size: 12px;
                    font-weight: 500;
                    letter-spacing: 2px;
                    text-transform: uppercase;
                    margin: 0 0 15px 0;
                }
                
                #brightnessRange {
                    width: 100%;
                    height: 4px;
                    -webkit-appearance: none;
                    appearance: none;
                    background: rgba(255, 255, 255, 0.1);
                    outline: none;
                    border-radius: 2px;
                    margin: 10px 0;
                }
                
                #brightnessRange::-webkit-slider-thumb {
                    -webkit-appearance: none;
                    appearance: none;
                    width: 16px;
                    height: 16px;
                    background: #00d4ff;
                    border-radius: 50%;
                    cursor: none;
                    box-shadow: 0 0 10px rgba(0, 212, 255, 0.5);
                    transition: all 0.2s ease;
                }
                
                #brightnessRange::-webkit-slider-thumb:hover {
                    transform: scale(1.2);
                    box-shadow: 0 0 15px rgba(0, 212, 255, 0.8);
                }
                
                #brightnessRange::-moz-range-thumb {
                    width: 16px;
                    height: 16px;
                    background: #00d4ff;
                    border: none;
                    border-radius: 50%;
                    cursor: none;
                    box-shadow: 0 0 10px rgba(0, 212, 255, 0.5);
                }
                
                .brightness-info {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-top: 10px;
                }
                
                #brightnessValue {
                    color: #00d4ff;
                    font-size: 14px;
                    font-weight: 600;
                }
                
                #brightnessReset {
                    padding: 4px 12px;
                    background: transparent;
                    border: 1px solid rgba(0, 212, 255, 0.3);
                    color: rgba(255, 255, 255, 0.5);
                    font-size: 11px;
                    border-radius: 4px;
                    cursor: none;
                    transition: all 0.2s ease;
                    letter-spacing: 1px;
                }
                
                #brightnessReset:hover {
                    border-color: rgba(0, 212, 255, 0.5);
                    color: #00d4ff;
                    background: rgba(0, 212, 255, 0.05);
                }
                
                .brightness-presets {
                    display: flex;
                    gap: 8px;
                    margin-top: 15px;
                }
                
                .preset-btn {
                    flex: 1;
                    padding: 6px;
                    background: rgba(0, 212, 255, 0.05);
                    border: 1px solid rgba(0, 212, 255, 0.2);
                    color: rgba(255, 255, 255, 0.6);
                    font-size: 10px;
                    border-radius: 4px;
                    cursor: none;
                    transition: all 0.2s ease;
                    text-align: center;
                }
                
                .preset-btn:hover {
                    background: rgba(0, 212, 255, 0.1);
                    border-color: rgba(0, 212, 255, 0.4);
                    color: #00d4ff;
                }
                
                /* Mobile hide */
                @media (max-width: 768px) {
                    #brightnessControl {
                        display: none;
                    }
                }
            </style>
            
            <button id="brightnessBtn" title="Helligkeit anpassen">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <circle cx="12" cy="12" r="5"></circle>
                    <line x1="12" y1="1" x2="12" y2="3"></line>
                    <line x1="12" y1="21" x2="12" y2="23"></line>
                    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
                    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
                    <line x1="1" y1="12" x2="3" y2="12"></line>
                    <line x1="21" y1="12" x2="23" y2="12"></line>
                    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
                    <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
                </svg>
            </button>
            
            <div id="brightnessPanel">
                <h4>Helligkeit</h4>
                <input type="range" 
                       min="1.0" 
                       max="2.3" 
                       step="0.05" 
                       value="${this.currentBrightness}" 
                       id="brightnessRange">
                <div class="brightness-info">
                    <span id="brightnessValue">${this.getDisplayPercentage(this.currentBrightness)}%</span>
                    <button id="brightnessReset">RESET</button>
                </div>
                <div class="brightness-presets">
                    <button class="preset-btn" data-value="1.3">Dunkel</button>
                    <button class="preset-btn" data-value="1.69">Normal</button>
                    <button class="preset-btn" data-value="2.0">Hell</button>
                </div>
            </div>
        `;
        
        document.body.appendChild(control);
    }
    
    applyBrightness() {
        // Apply to root element for entire page
        let filterValue = `brightness(${this.currentBrightness})`;
        
        // Aggressive Kontrast-Anpassung für bessere Lesbarkeit
        if (this.currentBrightness > 2.2) {
            // Bei sehr hoher Helligkeit: starke Kontrast-Reduktion + leichte Sättigung
            filterValue += ` contrast(0.82) saturate(0.95)`;
        } else if (this.currentBrightness > 2.0) {
            // Bei hoher Helligkeit: deutliche Kontrast-Reduktion
            filterValue += ` contrast(0.86) saturate(0.97)`;
        } else if (this.currentBrightness > 1.85) {
            // Über Normal: moderate Kontrast-Reduktion
            filterValue += ` contrast(0.90) saturate(0.98)`;
        } else if (this.currentBrightness > 1.7) {
            // Leicht über Normal: sanfte Kontrast-Reduktion
            filterValue += ` contrast(0.94) saturate(0.99)`;
        } else if (this.currentBrightness < 1.5) {
            // Bei niedriger Helligkeit: Kontrast leicht erhöhen
            filterValue += ` contrast(1.04)`;
        }
        
        document.documentElement.style.filter = filterValue;
    }
    
    setupListeners() {
        const btn = document.getElementById('brightnessBtn');
        const panel = document.getElementById('brightnessPanel');
        const range = document.getElementById('brightnessRange');
        const value = document.getElementById('brightnessValue');
        const reset = document.getElementById('brightnessReset');
        const presets = document.querySelectorAll('.preset-btn');
        const control = document.getElementById('brightnessControl');
        
        // Toggle panel
        btn.addEventListener('click', () => {
            this.isOpen = !this.isOpen;
            if (this.isOpen) {
                panel.classList.add('show');
                btn.classList.add('active');
            } else {
                panel.classList.remove('show');
                btn.classList.remove('active');
            }
        });
        
        // Slider change
        range.addEventListener('input', (e) => {
            this.currentBrightness = e.target.value;
            this.applyBrightness();
            value.textContent = this.getDisplayPercentage(this.currentBrightness) + '%';
            localStorage.setItem('citech-brightness', this.currentBrightness);
        });
        
        // Reset button
        reset.addEventListener('click', () => {
            this.currentBrightness = '1.69';
            range.value = '1.69';
            value.textContent = '100%';
            this.applyBrightness();
            localStorage.setItem('citech-brightness', '1.69');
        });
        
        // Preset buttons
        presets.forEach(preset => {
            preset.addEventListener('click', () => {
                const presetValue = preset.dataset.value;
                this.currentBrightness = presetValue;
                range.value = presetValue;
                value.textContent = this.getDisplayPercentage(presetValue) + '%';
                this.applyBrightness();
                localStorage.setItem('citech-brightness', presetValue);
            });
        });
        
        // Close panel on outside click
        document.addEventListener('click', (e) => {
            if (!control.contains(e.target) && this.isOpen) {
                panel.classList.remove('show');
                btn.classList.remove('active');
                this.isOpen = false;
            }
        });
        
        // Add to cursor hover elements if exists
        if (window.customCursor) {
            window.customCursor.addHoverToElement(btn);
            window.customCursor.addHoverToElement(reset);
            presets.forEach(p => window.customCursor.addHoverToElement(p));
        }
    }
}

// Initialize when DOM ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        window.brightnessControl = new BrightnessControl();
    });
} else {
    window.brightnessControl = new BrightnessControl();
}