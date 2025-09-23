/**
 * CITECH - Intro Animation
 * Version: 1.0
 * Description: Handles the intro sequence with orb and water effects
 */

class IntroAnimation {
    constructor() {
        this.waterVideo = document.getElementById('water-video');
        this.waterFallback = document.getElementById('waterFallback');
        this.iDot = document.getElementById('iDot');
        this.logo = document.getElementById('logo');
        this.introText = document.getElementById('introText');
        this.introContainer = document.getElementById('intro-container');
        this.transitionOverlay = document.getElementById('transition-overlay');
        
        this.animationPhase = 'idle';
        this.videoLoaded = false;
        
        this.init();
    }

    init() {
        // Check if intro was already seen
        if (sessionStorage.getItem('intro-seen')) {
            window.location.href = 'index-final.html';
            return;
        }
        
        // Preload next page
        this.preloadNextPage();
        
        // Setup video
        this.setupVideo();
        
        // Setup click handler
        this.setupClickHandler();
        
        // Make skip button functional
        window.skipIntro = () => this.skipIntro();
    }

    preloadNextPage() {
        const link = document.createElement('link');
        link.rel = 'prefetch';
        link.href = 'index-hybrid.html';
        document.head.appendChild(link);
    }

    setupVideo() {
        // Video loaded successfully
        this.waterVideo.addEventListener('loadeddata', () => {
            console.log('Video loaded successfully');
            this.videoLoaded = true;
            this.waterFallback.style.display = 'none';
            this.waterVideo.classList.add('visible');
        });

        // Video failed to load - show fallback
        this.waterVideo.addEventListener('error', (e) => {
            console.log('Video failed to load, showing fallback');
            this.waterFallback.style.display = 'block';
        });

        // Try to load video
        this.waterVideo.load();
    }

    setupClickHandler() {
        this.iDot.addEventListener('click', () => {
            if (this.animationPhase !== 'idle') return;
            this.startAnimation();
        });
    }

    startAnimation() {
        this.animationPhase = 'dropping';
        
        // i-Punkt falls
        this.iDot.classList.add('falling');
        this.introText.style.opacity = '0';
        
        // Text update during fall
        setTimeout(() => {
            this.introText.innerHTML = 'Eintauchen ins <strong>Digitale</strong>';
            this.introText.style.opacity = '0.8';
        }, 900);
        
        // Impact with water - EXACTLY at impact (2s = 2000ms)
        setTimeout(() => {
            this.createWaterImpact(window.innerWidth / 2, window.innerHeight / 2);
            this.createUnderwaterGlow();
            
            // Video/Fallback reacts
            if (this.videoLoaded) {
                this.waterVideo.classList.add('awakening');
                this.waterVideo.style.filter = 'brightness(1.2) contrast(1.5)';
                setTimeout(() => {
                    this.waterVideo.style.filter = 'brightness(0.7) contrast(1.3) saturate(1.1)';
                }, 300);
            } else {
                this.waterFallback.style.filter = 'brightness(1.5)';
                setTimeout(() => {
                    this.waterFallback.style.filter = 'brightness(1.2)';
                }, 300);
            }
            
            this.introText.innerHTML = 'Transformation <strong>beginnt</strong>';
        }, 2000);
        
        // Logo appears
        setTimeout(() => {
            this.logo.classList.add('show');
            this.introText.innerHTML = 'Willkommen bei <strong>CITECH AI</strong>';
        }, 4500);
        
        // Transition to main page
        setTimeout(() => {
            this.showMainContent();
        }, 8000);
    }

    createWaterImpact(x, y) {
        const impact = document.createElement('div');
        impact.className = 'water-impact';
        impact.style.left = x + 'px';
        impact.style.top = y + 'px';
        this.introContainer.appendChild(impact);
        
        // Multiple concentric waves with better timing
        for (let i = 0; i < 5; i++) {
            setTimeout(() => {
                const wave = document.createElement('div');
                wave.className = 'water-wave';
                wave.style.animationDelay = `${i * 0.15}s`;
                wave.style.animationDuration = `${3.5 + i * 0.3}s`;
                impact.appendChild(wave);
            }, i * 150);
        }
        
        setTimeout(() => {
            impact.remove();
        }, 6000);
    }

    createUnderwaterGlow() {
        const glow = document.createElement('div');
        glow.style.cssText = `
            position: absolute;
            left: 50%;
            top: 55%;
            width: 300px;
            height: 300px;
            background: radial-gradient(circle, 
                rgba(100, 200, 255, 0.5) 0%, 
                rgba(0, 150, 255, 0.3) 20%,
                rgba(0, 100, 200, 0.1) 40%,
                transparent 70%
            );
            border-radius: 50%;
            transform: translate(-50%, -50%) scale(0);
            z-index: 2;
            animation: underwaterGlow 4.5s ease-out forwards;
            filter: blur(25px);
        `;
        
        // Add animation if not already defined
        if (!document.querySelector('style[data-underwater]')) {
            const style = document.createElement('style');
            style.setAttribute('data-underwater', 'true');
            style.textContent = `
                @keyframes underwaterGlow {
                    0% { 
                        transform: translate(-50%, -50%) scale(0);
                        opacity: 0;
                    }
                    15% {
                        transform: translate(-50%, -50%) scale(1.5);
                        opacity: 1;
                    }
                    30% {
                        transform: translate(-50%, -50%) scale(2.5);
                        opacity: 0.8;
                    }
                    60% {
                        transform: translate(-50%, -50%) scale(4);
                        opacity: 0.4;
                    }
                    100% { 
                        transform: translate(-50%, -50%) scale(6);
                        opacity: 0;
                    }
                }
            `;
            document.head.appendChild(style);
        }
        
        this.introContainer.appendChild(glow);
        setTimeout(() => glow.remove(), 5000);
    }

    showMainContent() {
        // Start fading current content
        this.introContainer.style.transition = 'opacity 1s cubic-bezier(0.4, 0, 0.2, 1)';
        this.introContainer.style.opacity = '0';
        
        // Set session storage early
        sessionStorage.setItem('intro-seen', 'true');
        
        // After intro fades out, show black overlay
        setTimeout(() => {
            this.transitionOverlay.classList.add('active');
            
            // Small delay for smooth transition
            setTimeout(() => {
                window.location.href = 'index-final.html';
            }, 300);
        }, 800);
    }

    skipIntro() {
        // Immediate fade to black for skip
        this.transitionOverlay.classList.add('active');
        sessionStorage.setItem('intro-seen', 'true');
        
        setTimeout(() => {
            window.location.href = 'index-final.html';
        }, 300);
    }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.introAnimation = new IntroAnimation();
});