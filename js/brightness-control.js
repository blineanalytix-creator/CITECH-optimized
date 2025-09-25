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
        if (saved) return saved;
        
        // Auto-detect based on device
        const screenWidth = window.screen.width;
        const pixelRatio = window.devicePixelRatio;
        const isLaptop = screenWidth <= 1920 && pixelRatio <= 2;
        const isHighDPI = pixelRatio > 2;
        
        if (isLaptop) {
            return '1.15'; // Laptops meist dunkler
        } else if (isHighDPI) {
            return '1.05'; // Retina/4K displays
        }
        return '1.0'; // Standard
    }
    
    init() {
        // Only init on main pages, not on intro
        if (window.location.pathname.includes('punkt_v7')) return;
        
        // Create control UI
        this.createControl();
        this.applyBrightness();
        this.setupListeners();
    }
    
    createControl() {
        const control = document.createElement('div');
        control.id = 'brightnessControl';
        control.innerHTML = `
            <style>
                #brightnessControl {
                    position: fixed;
                    bottom: 140px;
                    right: 30px;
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
                       min="0.7" 
                       max="3.0" 
                       step="0.05" 
                       value="${this.currentBrightness}" 
                       id="brightnessRange">
                <div class="brightness-info">
                    <span id="brightnessValue">${Math.round(this.currentBrightness * 100)}%</span>
                    <button id="brightnessReset">RESET</button>
                </div>
                <div class="brightness-presets">
                    <button class="preset-btn" data-value="0.85">Dunkel</button>
                    <button class="preset-btn" data-value="1.0">Normal</button>
                    <button class="preset-btn" data-value="1.3">Hell</button>
                    <button class="preset-btn" data-value="1.5">Sehr Hell</button>
                </div>
            </div>
        `;
        
        document.body.appendChild(control);
    }
    
    applyBrightness() {
        // Apply to root element for entire page
        document.documentElement.style.filter = `brightness(${this.currentBrightness})`;
        
        // Adjust contrast for better readability at different brightness levels
        if (this.currentBrightness > 1.3) {
            // Bei sehr hoher Helligkeit Kontrast leicht reduzieren
            document.documentElement.style.filter += ` contrast(0.92)`;
        } else if (this.currentBrightness > 1.1) {
            document.documentElement.style.filter += ` contrast(0.95)`;
        } else if (this.currentBrightness < 0.8) {
            // Bei sehr niedriger Helligkeit Kontrast leicht erhöhen
            document.documentElement.style.filter += ` contrast(1.05)`;
        }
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
            value.textContent = Math.round(this.currentBrightness * 100) + '%';
            localStorage.setItem('citech-brightness', this.currentBrightness);
        });
        
        // Reset button
        reset.addEventListener('click', () => {
            this.currentBrightness = '1.0';
            range.value = '1.0';
            value.textContent = '100%';
            this.applyBrightness();
            localStorage.setItem('citech-brightness', '1.0');
        });
        
        // Preset buttons
        presets.forEach(preset => {
            preset.addEventListener('click', () => {
                const presetValue = preset.dataset.value;
                this.currentBrightness = presetValue;
                range.value = presetValue;
                value.textContent = Math.round(presetValue * 100) + '%';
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