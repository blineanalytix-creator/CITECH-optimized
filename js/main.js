// ============================================
// CITECH - main.js
// Hauptinteraktionen und Funktionalität
// ============================================

// ============================================
// 1. NAVIGATION
// ============================================

// Navbar Scroll Effect
let lastScrollTop = 0;
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', function() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    // Add scrolled class for styling
    if (scrollTop > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    // Hide/Show on scroll
    if (scrollTop > lastScrollTop && scrollTop > 100) {
        navbar.style.transform = 'translateY(-100%)';
    } else {
        navbar.style.transform = 'translateY(0)';
    }
    lastScrollTop = scrollTop;
});

// Smooth Scroll for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Active Navigation Highlighting
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-menu a');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.clientHeight;
        if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-nav') === current) {
            link.classList.add('active');
        }
    });
});

// ============================================
// 2. MOBILE MENU
// ============================================

const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const navMenu = document.getElementById('navMenu');
let mobileMenuOpen = false;

if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', function() {
        mobileMenuOpen = !mobileMenuOpen;
        this.classList.toggle('active');
        navMenu.classList.toggle('mobile-active');
        document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    });
    
    // Close mobile menu when clicking a link
    navMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenuOpen = false;
            mobileMenuToggle.classList.remove('active');
            navMenu.classList.remove('mobile-active');
            document.body.style.overflow = '';
        });
    });
}

// ============================================
// 3. COUNTER ANIMATIONS
// ============================================

function animateCounter(element, target, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;
    
    const prefix = element.dataset.prefix || '';
    const suffix = element.dataset.suffix || '';
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        element.textContent = prefix + Math.floor(current) + suffix;
    }, 16);
}

// Initialize counters on scroll
const observerOptions = {
    threshold: 0.5,
    rootMargin: '0px 0px -100px 0px'
};

const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
            entry.target.classList.add('counted');
            const target = parseInt(entry.target.dataset.target);
            if (target) {
                animateCounter(entry.target, target);
            }
        }
    });
}, observerOptions);

// Observe all counter elements
document.querySelectorAll('.stat-value[data-target], .big-number[data-target]').forEach(el => {
    counterObserver.observe(el);
});

// ============================================
// 4. REVEAL ON SCROLL
// ============================================

const revealElements = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
});

revealElements.forEach(el => {
    revealObserver.observe(el);
});

// ============================================
// 5. PARALLAX EFFECTS
// ============================================

window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    
    // Parallax for orbs
    const orbs = document.querySelectorAll('.orb');
    orbs.forEach((orb, index) => {
        const speed = 0.5 + (index * 0.1);
        orb.style.transform = `translateY(${scrolled * speed}px)`;
    });
    
    // Parallax for hero elements
    const heroContent = document.querySelector('.hero-content');
    const heroVisual = document.querySelector('.hero-visual');
    
    if (heroContent && scrolled < window.innerHeight) {
        heroContent.style.transform = `translateY(${scrolled * 0.3}px)`;
        heroContent.style.opacity = 1 - (scrolled / window.innerHeight);
    }
    
    if (heroVisual && scrolled < window.innerHeight) {
        heroVisual.style.transform = `translateY(${scrolled * 0.2}px)`;
    }
});

// ============================================
// 6. FLOATING ACTION BUTTON
// ============================================

const fab = document.getElementById('fab');
let fabVisible = false;

if (fab) {
    // Show/Hide based on scroll
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300 && !fabVisible) {
            fab.classList.add('visible');
            fabVisible = true;
        } else if (window.pageYOffset <= 300 && fabVisible) {
            fab.classList.remove('visible');
            fabVisible = false;
        }
    });
    
    // FAB Click Action (can be customized)
    fab.addEventListener('click', () => {
        // Example: Open chat widget or scroll to contact
        console.log('FAB clicked - open chat or contact form');
        // You can add your chat widget logic here
    });
}

// ============================================
// 7. FORM INTERACTIONS
// ============================================

// CTA Button Interactions
document.querySelectorAll('.nav-cta, .btn-main, .btn-cta').forEach(button => {
    button.addEventListener('click', function(e) {
        // Add ripple effect
        const ripple = document.createElement('span');
        ripple.classList.add('ripple');
        this.appendChild(ripple);
        
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        
        setTimeout(() => ripple.remove(), 600);
        
        // Example: Open contact form or booking modal
        console.log('CTA clicked:', this.textContent);
    });
});

// ============================================
// 8. TICKER ANIMATION CONTROL
// ============================================

const ticker = document.querySelector('.ticker-track');
if (ticker) {
    // Pause on hover
    ticker.addEventListener('mouseenter', () => {
        ticker.style.animationPlayState = 'paused';
    });
    
    ticker.addEventListener('mouseleave', () => {
        ticker.style.animationPlayState = 'running';
    });
}

// ============================================
// 9. MODULE JOURNEY INTERACTIONS
// ============================================

const journeySteps = document.querySelectorAll('.journey-step');
journeySteps.forEach((step, index) => {
    step.addEventListener('mouseenter', function() {
        // Add active state to previous steps
        for (let i = 0; i <= index; i++) {
            journeySteps[i].classList.add('active');
        }
    });
    
    step.addEventListener('mouseleave', function() {
        // Remove active state from all steps
        journeySteps.forEach(s => s.classList.remove('active'));
    });
    
    // Click to expand details
    step.addEventListener('click', function() {
        this.classList.toggle('expanded');
    });
});

// ============================================
// 10. PERFORMANCE OPTIMIZATIONS
// ============================================

// Debounce function for scroll events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Throttle function for resize events
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// ============================================
// 11. INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    console.log('CITECH Website initialized');
    
    // Add loaded class for initial animations
    document.body.classList.add('loaded');
    
    // Initialize any third-party libraries here
    
    // Preload critical images
    const criticalImages = document.querySelectorAll('img[data-critical]');
    criticalImages.forEach(img => {
        const tempImg = new Image();
        tempImg.src = img.dataset.src;
        tempImg.onload = () => {
            img.src = img.dataset.src;
            img.classList.add('loaded');
        };
    });
});

// ============================================
// 12. ERROR HANDLING
// ============================================

window.addEventListener('error', function(e) {
    console.error('Global error:', e.error);
    // You can add error tracking here
});

// ============================================
// 13. UTILITY FUNCTIONS
// ============================================

// Check if element is in viewport
function isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

// Get scroll percentage
function getScrollPercentage() {
    const h = document.documentElement;
    const b = document.body;
    const st = 'scrollTop';
    const sh = 'scrollHeight';
    return (h[st] || b[st]) / ((h[sh] || b[sh]) - h.clientHeight) * 100;
}

// Export functions for use in other modules
window.CITECH = {
    animateCounter,
    isInViewport,
    getScrollPercentage,
    debounce,
    throttle
};