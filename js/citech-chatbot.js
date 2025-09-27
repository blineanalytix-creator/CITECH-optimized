// citech-chatbot-elegant.js - Elegante Version mit Wellen-Animation

class CITECHChatbot {
    constructor() {
        this.apiUrl = 'http://localhost:8000';
        this.conversationId = this.generateId();
        this.isOpen = false;
        this.messages = [];
        
        this.init();
    }
    
    init() {
        this.createChatbotHTML();
        this.attachEventListeners();
        this.initWaveAnimation();
        this.showWelcomeMessage();
    }
    
    createChatbotHTML() {
        const chatbotHTML = `
            <!-- Eleganter Chatbot Trigger mit Wellen -->
            <div class="chat-trigger-container" id="chatTriggerContainer">
                <!-- Wellen Animation Hintergrund -->
                <div class="chat-waves">
                    <div class="chat-wave chat-wave-1"></div>
                    <div class="chat-wave chat-wave-2"></div>
                    <div class="chat-wave chat-wave-3"></div>
                </div>
                
                <!-- Glow Effect -->
                <div class="chat-glow"></div>
                
                <!-- Der eigentliche Button -->
                <div class="chat-trigger" id="chatTrigger">
                    <div class="chat-icon-wrapper">
                        <!-- Option 1: Neural Network Style Icon -->
                        <svg class="chat-icon neural-style" width="32" height="32" viewBox="0 0 24 24" style="opacity: 0.9;">
                            <!-- Zentrale Node -->
                            <circle cx="12" cy="12" r="3" fill="none" stroke="currentColor" stroke-width="1.5"/>
                            <!-- Verbindungslinien -->
                            <path d="M12 9 L12 3 M12 15 L12 21 M15 12 L21 12 M9 12 L3 12" 
                                  stroke="currentColor" stroke-width="1" opacity="0.6"/>
                            <!-- Äußere Nodes -->
                            <circle cx="12" cy="3" r="1.5" fill="currentColor" opacity="0.8"/>
                            <circle cx="12" cy="21" r="1.5" fill="currentColor" opacity="0.8"/>
                            <circle cx="3" cy="12" r="1.5" fill="currentColor" opacity="0.8"/>
                            <circle cx="21" cy="12" r="1.5" fill="currentColor" opacity="0.8"/>
                            <!-- Diagonale Nodes -->
                            <circle cx="7" cy="7" r="1" fill="currentColor" opacity="0.5"/>
                            <circle cx="17" cy="7" r="1" fill="currentColor" opacity="0.5"/>
                            <circle cx="7" cy="17" r="1" fill="currentColor" opacity="0.5"/>
                            <circle cx="17" cy="17" r="1" fill="currentColor" opacity="0.5"/>
                            <!-- Diagonale Verbindungen -->
                            <path d="M10 10 L7 7 M14 10 L17 7 M10 14 L7 17 M14 14 L17 17" 
                                  stroke="currentColor" stroke-width="0.5" opacity="0.4"/>
                        </svg>
                        
                        <!-- Alternative Option 2: AI Brain (auskommentiert) -->
                        <!--
                        <svg class="chat-icon ai-brain" width="30" height="30" viewBox="0 0 24 24">
                            <path d="M12 2 C8 2 5 5 5 9 C5 11 6 13 8 14 L8 18 L10 20 L12 19 L14 20 L16 18 L16 14 C18 13 19 11 19 9 C19 5 16 2 12 2 Z" 
                                  fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                            <path d="M9 9 L9 10 M15 9 L15 10 M9 13 Q12 15 15 13" 
                                  stroke="currentColor" stroke-width="1" opacity="0.7"/>
                            <circle cx="8" cy="6" r="0.5" fill="currentColor"/>
                            <circle cx="16" cy="6" r="0.5" fill="currentColor"/>
                            <circle cx="12" cy="5" r="0.5" fill="currentColor"/>
                        </svg>
                        -->
                        
                        <!-- Alternative Option 3: Quantum Dots (auskommentiert) -->
                        <!--
                        <div class="quantum-icon">
                            <div class="q-dot q-dot-1"></div>
                            <div class="q-dot q-dot-2"></div>
                            <div class="q-dot q-dot-3"></div>
                            <div class="q-dot q-dot-4"></div>
                            <div class="q-center"></div>
                        </div>
                        -->
                    </div>
                    
                    <!-- Pulse Ring -->
                    <div class="pulse-ring"></div>
                </div>
                
                <!-- Status Indicator -->
                <div class="chat-status">
                    <span class="status-dot"></span>
                </div>
            </div>
            
            <!-- Elegante Welcome Bubble -->
            <div class="chat-welcome-bubble" id="welcomeBubble">
                <div class="welcome-content">
                    <div class="welcome-wave"></div>
                    👋 <strong>Hey! Ich bin CIRA von CITECH!</strong>
                    <p>Lust auf eine spannende KI-Reise? Ich zeige Ihnen gerne, wie Sie KI-Experte werden! 🚀</p>
                </div>
            </div>
            
            <!-- Chat Window mit Glassmorphism -->
            <div class="chat-window" id="chatWindow">
                <!-- Decorative Elements -->
                <div class="chat-decoration">
                    <div class="deco-line deco-line-1"></div>
                    <div class="deco-line deco-line-2"></div>
                </div>
                
                <!-- Chat Header -->
                <div class="chat-header">
                    <div class="header-glow"></div>
                    <div class="chat-title">
                        <div class="ai-avatar">
                            <div class="avatar-ring"></div>
                            <span>CI</span>
                        </div>
                        <div class="title-info">
                            <div class="title-main">CITECH Assistant</div>
                            <div class="status-indicator">
                                <span class="status-dot-header"></span>
                                <span>Online</span>
                            </div>
                        </div>
                    </div>
                    <button id="chatClose" class="chat-close">
                        <svg width="20" height="20" viewBox="0 0 24 24">
                            <path fill="currentColor" d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
                        </svg>
                    </button>
                </div>
                
                <!-- Chat Messages -->
                <div id="chatMessages" class="chat-messages"></div>
                
                <!-- Quick Actions mit Hover-Effekt -->
                <div class="quick-actions">
                    <button class="quick-action" data-message="Was sind die Module?">
                        <span class="action-icon">📚</span>
                        <span class="action-text">Module</span>
                    </button>
                    <button class="quick-action" data-message="Wie funktioniert die Förderung?">
                        <span class="action-icon">💰</span>
                        <span class="action-text">Förderung</span>
                    </button>
                    <button class="quick-action" data-message="Was ist EU AI Act Compliance?">
                        <span class="action-icon">⚖️</span>
                        <span class="action-text">Compliance</span>
                    </button>
                    <button class="quick-action" data-message="Wann startet der nächste Kurs?">
                        <span class="action-icon">📅</span>
                        <span class="action-text">Termine</span>
                    </button>
                </div>
                
                <!-- Input Area mit Animation -->
                <div class="chat-input-area">
                    <div class="input-glow"></div>
                    <input type="text" id="chatInput" placeholder="Ihre Nachricht..." autocomplete="off">
                    <button id="chatSend" class="send-button">
                        <svg class="send-icon" width="20" height="20" viewBox="0 0 24 24">
                            <path fill="currentColor" d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
                        </svg>
                        <div class="send-ripple"></div>
                    </button>
                </div>
            </div>
            
            <style>
                /* Reset for Chatbot Elements */
                .chat-trigger-container * {
                    cursor: pointer;
                }
                
                /* Container für den Chat Button */
                .chat-trigger-container {
                    position: fixed;
                    bottom: 30px;
                    right: 30px;
                    z-index: 10000;
                    width: 80px;
                    height: 80px;
                }
                
                /* Wellen Animation - ENTFERNT */
                .chat-waves {
                    display: none; /* Wellen entfernt wegen Überlappung */
                }
                
                /* Glow Effect */
                .chat-glow {
                    position: absolute;
                    width: 100%;
                    height: 100%;
                    border-radius: 50%;
                    background: radial-gradient(circle, rgba(0, 212, 255, 0.15) 0%, transparent 70%);
                    filter: blur(15px);
                    animation: glow-pulse 2s ease-in-out infinite;
                    pointer-events: none;
                }
                
                @keyframes glow-pulse {
                    0%, 100% { opacity: 0.5; }
                    50% { opacity: 0.8; }
                }
                
                /* Der Haupt-Button */
                .chat-trigger {
                    position: relative;
                    width: 60px;
                    height: 60px;
                    margin: 10px;
                    background: rgba(0, 0, 0, 0.3); /* Transparent mit leichtem dunklen Hintergrund */
                    border: 1px solid rgba(0, 212, 255, 0.5); /* Blauer Rand */
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                    backdrop-filter: blur(10px);
                    overflow: hidden;
                }
                
                .chat-trigger:hover {
                    transform: scale(1.1);
                    border-color: rgba(0, 212, 255, 0.8); /* Hellerer blauer Rand beim Hover */
                    background: rgba(0, 0, 0, 0.5); /* Etwas dunkler beim Hover */
                    box-shadow: 0 0 20px rgba(0, 212, 255, 0.2); /* Leichter Glow */
                }
                
                .chat-trigger:hover .chat-wave {
                    animation-duration: 2s;
                }
                
                /* Icon Wrapper */
                .chat-icon-wrapper {
                    position: relative;
                    z-index: 2;
                }
                
                .chat-icon {
                    color: rgba(0, 212, 255, 0.9);
                    transition: all 0.3s ease;
                }
                
                /* Neural Network Icon Animation */
                .chat-icon.neural-style circle {
                    animation: node-pulse 3s ease-in-out infinite;
                }
                
                .chat-icon.neural-style circle:nth-child(odd) {
                    animation-delay: 0.5s;
                }
                
                .chat-icon.neural-style path {
                    animation: path-glow 2s ease-in-out infinite;
                }
                
                @keyframes node-pulse {
                    0%, 100% { 
                        opacity: 0.8;
                        r: var(--r, 1.5);
                    }
                    50% { 
                        opacity: 1;
                        r: calc(var(--r, 1.5) * 1.2);
                    }
                }
                
                @keyframes path-glow {
                    0%, 100% { opacity: 0.4; }
                    50% { opacity: 0.8; }
                }
                
                .chat-trigger:hover .chat-icon {
                    color: rgba(0, 212, 255, 1);
                    transform: scale(1.1) rotate(15deg);
                }
                
                .chat-trigger:hover .neural-style {
                    filter: drop-shadow(0 0 8px rgba(0, 212, 255, 0.6));
                }
                
                /* Animated Dots */
                .chat-dots {
                    position: absolute;
                    top: -5px;
                    right: -5px;
                    display: none;
                }
                
                .chat-trigger:hover .chat-dots {
                    display: flex;
                    gap: 2px;
                }
                
                .dot {
                    width: 4px;
                    height: 4px;
                    background: rgba(0, 212, 255, 0.8);
                    border-radius: 50%;
                    animation: dot-bounce 1.4s ease-in-out infinite;
                }
                
                .dot:nth-child(2) { animation-delay: 0.2s; }
                .dot:nth-child(3) { animation-delay: 0.4s; }
                
                @keyframes dot-bounce {
                    0%, 60%, 100% { transform: translateY(0); }
                    30% { transform: translateY(-10px); }
                }
                
                /* Pulse Ring */
                .pulse-ring {
                    position: absolute;
                    width: 100%;
                    height: 100%;
                    border-radius: 50%;
                    border: 2px solid rgba(0, 212, 255, 0.5);
                    animation: pulse-ring 2s ease-out infinite;
                    pointer-events: none;
                }
                
                @keyframes pulse-ring {
                    0% {
                        transform: scale(1);
                        opacity: 1;
                    }
                    100% {
                        transform: scale(1.5);
                        opacity: 0;
                    }
                }
                
                /* Status Indicator - ENTFERNT/VERSTECKT */
                .chat-status {
                    display: none; /* Status-Punkt entfernt */
                }
                
                /* Welcome Bubble - Elegant */
                .chat-welcome-bubble {
                    position: fixed;
                    bottom: 110px;
                    right: 30px;
                    background: linear-gradient(135deg, rgba(0, 20, 40, 0.98) 0%, rgba(0, 40, 80, 0.95) 100%);
                    border: 1px solid rgba(0, 212, 255, 0.2);
                    border-radius: 20px;
                    padding: 20px;
                    max-width: 280px;
                    display: none;
                    z-index: 9999;
                    backdrop-filter: blur(20px);
                    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3),
                               0 0 80px rgba(0, 212, 255, 0.1);
                    animation: bubble-appear 0.6s cubic-bezier(0.4, 0, 0.2, 1);
                }
                
                @keyframes bubble-appear {
                    from {
                        opacity: 0;
                        transform: translateY(20px) scale(0.9);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0) scale(1);
                    }
                }
                
                .welcome-content {
                    position: relative;
                    color: rgba(255, 255, 255, 0.95);
                    font-size: 14px;
                    line-height: 1.5;
                }
                
                .welcome-content strong {
                    color: rgba(0, 212, 255, 0.9);
                    font-weight: 500;
                }
                
                .welcome-content p {
                    margin-top: 8px;
                    color: rgba(255, 255, 255, 0.7);
                    font-size: 13px;
                }
                
                .welcome-wave {
                    position: absolute;
                    top: -10px;
                    right: -10px;
                    width: 40px;
                    height: 40px;
                    opacity: 0.1;
                    background: radial-gradient(circle, rgba(0, 212, 255, 0.5) 0%, transparent 70%);
                    animation: wave-expand 2s ease-out infinite;
                }
                
                /* Chat Window - Glassmorphism Style */
                .chat-window {
                    position: fixed;
                    bottom: 120px;
                    right: 30px;
                    width: 400px;
                    height: 600px;
                    background: linear-gradient(135deg, 
                        rgba(0, 10, 20, 0.95) 0%, 
                        rgba(0, 20, 40, 0.92) 50%,
                        rgba(0, 30, 60, 0.90) 100%
                    );
                    backdrop-filter: blur(20px) saturate(180%);
                    border: 1px solid rgba(0, 212, 255, 0.15);
                    border-radius: 24px;
                    display: none;
                    flex-direction: column;
                    box-shadow: 0 25px 50px rgba(0, 0, 0, 0.5),
                               0 0 100px rgba(0, 212, 255, 0.05),
                               inset 0 0 30px rgba(0, 212, 255, 0.02);
                    z-index: 10001;
                    overflow: hidden;
                    animation: window-appear 0.4s cubic-bezier(0.4, 0, 0.2, 1);
                }
                
                @keyframes window-appear {
                    from {
                        opacity: 0;
                        transform: translateY(30px) scale(0.95);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0) scale(1);
                    }
                }
                
                /* Decorative Lines */
                .chat-decoration {
                    position: absolute;
                    width: 100%;
                    height: 100%;
                    pointer-events: none;
                    opacity: 0.05;
                }
                
                .deco-line {
                    position: absolute;
                    background: linear-gradient(90deg, transparent, rgba(0, 212, 255, 0.5), transparent);
                    height: 1px;
                    width: 100%;
                    animation: scan-line 8s linear infinite;
                }
                
                .deco-line-1 { top: 20%; }
                .deco-line-2 { top: 60%; animation-delay: 4s; }
                
                @keyframes scan-line {
                    from { transform: translateY(-100vh); }
                    to { transform: translateY(100vh); }
                }
                
                /* Chat Header - Refined */
                .chat-header {
                    position: relative;
                    background: linear-gradient(90deg, 
                        rgba(0, 212, 255, 0.08) 0%, 
                        rgba(0, 212, 255, 0.03) 50%,
                        transparent 100%
                    );
                    border-bottom: 1px solid rgba(0, 212, 255, 0.1);
                    padding: 20px;
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                }
                
                .header-glow {
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 100px;
                    height: 100%;
                    background: linear-gradient(90deg, rgba(0, 212, 255, 0.1), transparent);
                    animation: header-scan 3s ease-in-out infinite;
                }
                
                @keyframes header-scan {
                    0%, 100% { transform: translateX(0); opacity: 0; }
                    50% { transform: translateX(300px); opacity: 1; }
                }
                
                .chat-title {
                    display: flex;
                    align-items: center;
                    gap: 15px;
                }
                
                .ai-avatar {
                    position: relative;
                    width: 40px;
                    height: 40px;
                    background: linear-gradient(135deg, rgba(0, 212, 255, 0.2), rgba(0, 100, 200, 0.3));
                    border: 1px solid rgba(0, 212, 255, 0.4);
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-weight: 600;
                    font-size: 16px;
                    color: rgba(0, 212, 255, 0.9);
                    overflow: hidden;
                }
                
                .avatar-ring {
                    position: absolute;
                    width: 100%;
                    height: 100%;
                    border: 2px solid rgba(0, 212, 255, 0.3);
                    border-radius: 50%;
                    border-top-color: transparent;
                    animation: avatar-spin 2s linear infinite;
                }
                
                @keyframes avatar-spin {
                    to { transform: rotate(360deg); }
                }
                
                .title-info {
                    display: flex;
                    flex-direction: column;
                    gap: 4px;
                }
                
                .title-main {
                    font-weight: 500;
                    color: rgba(255, 255, 255, 0.95);
                    font-size: 15px;
                    letter-spacing: 0.5px;
                }
                
                .status-indicator {
                    display: flex;
                    align-items: center;
                    gap: 6px;
                    font-size: 12px;
                    color: rgba(255, 255, 255, 0.5);
                }
                
                .status-dot-header {
                    width: 6px;
                    height: 6px;
                    background: #00ff88;
                    border-radius: 50%;
                    box-shadow: 0 0 10px rgba(0, 255, 136, 0.5);
                    animation: status-pulse 2s ease-in-out infinite;
                }
                
                @keyframes status-pulse {
                    0%, 100% { 
                        opacity: 1;
                        transform: scale(1);
                    }
                    50% { 
                        opacity: 0.6;
                        transform: scale(0.8);
                    }
                }
                
                .chat-close {
                    width: 32px;
                    height: 32px;
                    background: transparent;
                    border: 1px solid transparent;
                    border-radius: 50%;
                    color: rgba(255, 255, 255, 0.4);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    transition: all 0.3s ease;
                    cursor: pointer;
                }
                
                .chat-close:hover {
                    background: rgba(255, 255, 255, 0.05);
                    border-color: rgba(255, 255, 255, 0.1);
                    color: rgba(255, 255, 255, 0.8);
                    transform: rotate(90deg);
                }
                
                /* Messages Area */
                .chat-messages {
                    flex: 1;
                    overflow-y: auto;
                    padding: 20px;
                    display: flex;
                    flex-direction: column;
                    gap: 16px;
                }
                
                /* Scrollbar Styling */
                .chat-messages::-webkit-scrollbar {
                    width: 6px;
                }
                
                .chat-messages::-webkit-scrollbar-track {
                    background: rgba(0, 20, 40, 0.3);
                }
                
                .chat-messages::-webkit-scrollbar-thumb {
                    background: rgba(0, 212, 255, 0.2);
                    border-radius: 3px;
                }
                
                .chat-messages::-webkit-scrollbar-thumb:hover {
                    background: rgba(0, 212, 255, 0.3);
                }
                
                /* Quick Actions - Elegant */
                .quick-actions {
                    padding: 15px;
                    display: flex;
                    gap: 10px;
                    flex-wrap: wrap;
                    border-top: 1px solid rgba(0, 212, 255, 0.05);
                    background: rgba(0, 10, 20, 0.3);
                }
                
                .quick-action {
                    padding: 8px 16px;
                    background: rgba(0, 30, 60, 0.4);
                    border: 1px solid rgba(0, 212, 255, 0.15);
                    border-radius: 20px;
                    color: rgba(255, 255, 255, 0.7);
                    font-size: 12px;
                    display: flex;
                    align-items: center;
                    gap: 6px;
                    cursor: pointer;
                    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                    backdrop-filter: blur(10px);
                }
                
                .quick-action:hover {
                    background: rgba(0, 212, 255, 0.1);
                    border-color: rgba(0, 212, 255, 0.3);
                    color: rgba(0, 212, 255, 0.9);
                    transform: translateY(-2px);
                    box-shadow: 0 5px 15px rgba(0, 212, 255, 0.2);
                }
                
                .action-icon {
                    font-size: 14px;
                }
                
                .action-text {
                    font-weight: 400;
                    letter-spacing: 0.5px;
                }
                
                /* Input Area - Premium Feel */
                .chat-input-area {
                    position: relative;
                    padding: 20px;
                    border-top: 1px solid rgba(0, 212, 255, 0.05);
                    display: flex;
                    gap: 12px;
                    background: linear-gradient(180deg, 
                        rgba(0, 10, 20, 0.5) 0%, 
                        rgba(0, 20, 40, 0.3) 100%
                    );
                }
                
                .input-glow {
                    position: absolute;
                    top: 0;
                    left: 50%;
                    transform: translateX(-50%);
                    width: 50%;
                    height: 1px;
                    background: linear-gradient(90deg, 
                        transparent, 
                        rgba(0, 212, 255, 0.5), 
                        transparent
                    );
                    animation: input-glow 3s ease-in-out infinite;
                }
                
                @keyframes input-glow {
                    0%, 100% { opacity: 0; width: 50%; }
                    50% { opacity: 1; width: 100%; }
                }
                
                #chatInput {
                    flex: 1;
                    background: rgba(0, 20, 40, 0.5);
                    border: 1px solid rgba(0, 212, 255, 0.1);
                    border-radius: 24px;
                    padding: 12px 20px;
                    color: rgba(255, 255, 255, 0.9);
                    font-size: 14px;
                    transition: all 0.3s ease;
                    backdrop-filter: blur(10px);
                    outline: none;
                }
                
                #chatInput::placeholder {
                    color: rgba(255, 255, 255, 0.3);
                }
                
                #chatInput:focus {
                    border-color: rgba(0, 212, 255, 0.3);
                    background: rgba(0, 30, 60, 0.5);
                    box-shadow: 0 0 30px rgba(0, 212, 255, 0.1);
                }
                
                .send-button {
                    position: relative;
                    width: 45px;
                    height: 45px;
                    background: linear-gradient(135deg, 
                        rgba(0, 212, 255, 0.2) 0%, 
                        rgba(0, 100, 200, 0.3) 100%
                    );
                    border: 1px solid rgba(0, 212, 255, 0.3);
                    border-radius: 50%;
                    cursor: pointer;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                    overflow: hidden;
                }
                
                .send-button:hover {
                    background: linear-gradient(135deg, 
                        rgba(0, 212, 255, 0.3) 0%, 
                        rgba(0, 150, 255, 0.4) 100%
                    );
                    border-color: rgba(0, 212, 255, 0.5);
                    transform: scale(1.1);
                }
                
                .send-button:active {
                    transform: scale(0.95);
                }
                
                .send-icon {
                    position: relative;
                    z-index: 2;
                    transition: transform 0.3s ease;
                }
                
                .send-button:hover .send-icon {
                    transform: translateX(2px);
                }
                
                .send-ripple {
                    position: absolute;
                    width: 100%;
                    height: 100%;
                    border-radius: 50%;
                    background: rgba(0, 212, 255, 0.4);
                    transform: scale(0);
                    animation: none;
                }
                
                .send-button:active .send-ripple {
                    animation: ripple 0.6s ease-out;
                }
                
                @keyframes ripple {
                    to {
                        transform: scale(4);
                        opacity: 0;
                    }
                }
                
                /* Message Bubbles */
                .message-bubble {
                    padding: 12px 18px;
                    border-radius: 18px;
                    font-size: 14px;
                    line-height: 1.6;
                    animation: message-appear 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                }
                
                @keyframes message-appear {
                    from {
                        opacity: 0;
                        transform: translateY(10px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
                
                /* Mobile Responsive */
                @media (max-width: 480px) {
                    .chat-window {
                        width: 100vw !important;
                        height: 100vh !important;
                        bottom: 0 !important;
                        right: 0 !important;
                        border-radius: 0 !important;
                    }
                    
                    .chat-trigger-container {
                        bottom: 20px;
                        right: 20px;
                    }
                }
            </style>
        `;
        
        // Füge HTML zum Body hinzu
        document.body.insertAdjacentHTML('beforeend', chatbotHTML);
    }
    
    initWaveAnimation() {
        // Zusätzliche dynamische Wellen-Effekte
        const container = document.getElementById('chatTriggerContainer');
        
        // Reagiere auf Mausbewegung für interaktive Wellen
        container.addEventListener('mousemove', (e) => {
            const rect = container.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            // Verändere Wellen-Richtung basierend auf Mausposition
            const waves = container.querySelectorAll('.chat-wave');
            waves.forEach((wave, index) => {
                const offsetX = (x - rect.width/2) * 0.1 * (index + 1);
                const offsetY = (y - rect.height/2) * 0.1 * (index + 1);
                wave.style.transform = `translate(${offsetX}px, ${offsetY}px)`;
            });
        });
        
        container.addEventListener('mouseleave', () => {
            const waves = container.querySelectorAll('.chat-wave');
            waves.forEach(wave => {
                wave.style.transform = 'translate(0, 0)';
            });
        });
    }
    
    attachEventListeners() {
        // Toggle Chat
        document.getElementById('chatTrigger').addEventListener('click', () => this.toggleChat());
        document.getElementById('chatClose').addEventListener('click', () => this.toggleChat());
        
        // Send Message
        document.getElementById('chatSend').addEventListener('click', () => this.sendMessage());
        document.getElementById('chatInput').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.sendMessage();
        });
        
        // Quick Actions
        document.querySelectorAll('.quick-action').forEach(button => {
            button.addEventListener('click', () => {
                const message = button.getAttribute('data-message');
                this.sendMessage(message);
            });
        });
    }
    
    toggleChat() {
        this.isOpen = !this.isOpen;
        const chatWindow = document.getElementById('chatWindow');
        const welcomeBubble = document.getElementById('welcomeBubble');
        
        if (this.isOpen) {
            chatWindow.style.display = 'flex';
            welcomeBubble.style.display = 'none';
            
            // Zeige Willkommensnachricht beim ersten Öffnen
            if (this.messages.length === 0) {
                this.addMessage('bot', `Hey! 🎉 Wie schön, dass Sie da sind!

Ich bin CIRA, Ihr persönlicher KI-Assistant bei CITECH! Ich bin total begeistert, Ihnen alles über unsere KI-Schulungen zu erzählen!

💡 **Kleiner Tipp:** Sie finden mich jederzeit hier unten rechts auf der Startseite - ich bin immer für Sie da!

Ich kann Ihnen helfen bei:
• **KI-Schulungsmodule** - Werden Sie KI-Experte in 3-6 Monaten!
• **100% Förderung** - Ja, wirklich komplett kostenlos für Sie!
• **Compliance-Beratung** - Sicher durch den EU AI Act
• **Termine & Kursstarts** - Der nächste startet bald!

Was interessiert Sie denn am meisten? Ich freue mich auf Ihre Fragen! 🚀`);
            }
            
            // Focus auf Input
            setTimeout(() => {
                document.getElementById('chatInput').focus();
            }, 300);
        } else {
            chatWindow.style.display = 'none';
        }
    }
    
    showWelcomeMessage() {
        // Zeige Welcome Bubble nach 3 Sekunden
        setTimeout(() => {
            if (!this.isOpen) {
                document.getElementById('welcomeBubble').style.display = 'block';
            }
        }, 3000);
        
        // Verstecke nach 10 Sekunden
        setTimeout(() => {
            const bubble = document.getElementById('welcomeBubble');
            if (bubble) {
                bubble.style.animation = 'bubble-disappear 0.5s ease-out forwards';
                setTimeout(() => {
                    bubble.style.display = 'none';
                }, 500);
            }
        }, 13000);
    }
    
    async sendMessage(customMessage = null) {
        const input = document.getElementById('chatInput');
        const message = customMessage || input.value.trim();
        
        if (!message) return;
        
        // Clear input
        input.value = '';
        
        // Add user message
        this.addMessage('user', message);
        
        // Show typing indicator
        this.showTyping();
        
        try {
            // API Call
            const response = await fetch(`${this.apiUrl}/api/chat`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    message: message,
                    conversation_id: this.conversationId,
                    context: this.messages.slice(-4) // Letzte 4 Nachrichten als Kontext
                })
            });
            
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            
            const data = await response.json();
            
            // Remove typing indicator
            this.removeTyping();
            
            // Add bot response
            this.addMessage('bot', data.response);
            
            // Update conversation ID
            this.conversationId = data.conversation_id;
            
        } catch (error) {
            console.error('Chat error:', error);
            this.removeTyping();
            
            // Fallback response
            this.addMessage('bot', 'Entschuldigung, ich bin gerade nicht erreichbar. Bitte versuchen Sie es später erneut oder kontaktieren Sie uns direkt über das Kontaktformular.');
        }
    }
    
    addMessage(sender, text) {
        const messagesContainer = document.getElementById('chatMessages');
        
        const messageDiv = document.createElement('div');
        messageDiv.style.cssText = `
            max-width: 80%;
            align-self: ${sender === 'bot' ? 'flex-start' : 'flex-end'};
        `;
        
        const bubbleDiv = document.createElement('div');
        bubbleDiv.className = 'message-bubble';
        bubbleDiv.style.cssText = `
            ${sender === 'bot' 
                ? `background: rgba(0, 30, 60, 0.5); 
                   border: 1px solid rgba(0, 212, 255, 0.15); 
                   color: rgba(255, 255, 255, 0.9);` 
                : `background: linear-gradient(135deg, rgba(0, 212, 255, 0.2), rgba(0, 150, 255, 0.3)); 
                   border: 1px solid rgba(0, 212, 255, 0.3);
                   color: rgba(255, 255, 255, 0.95);`}
        `;
        
        // Ersetze Zeilenumbrüche mit <br>
        bubbleDiv.innerHTML = text.replace(/\n/g, '<br>').replace(/•/g, '&bull;');
        
        messageDiv.appendChild(bubbleDiv);
        messagesContainer.appendChild(messageDiv);
        
        // Scroll to bottom
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
        
        // Save to messages array
        this.messages.push({ sender, text });
    }
    
    showTyping() {
        const messagesContainer = document.getElementById('chatMessages');
        
        const typingDiv = document.createElement('div');
        typingDiv.className = 'typing-indicator';
        typingDiv.style.cssText = 'align-self: flex-start;';
        typingDiv.innerHTML = `
            <div style="
                display: flex;
                gap: 4px;
                padding: 15px;
                background: rgba(0, 30, 60, 0.5);
                border: 1px solid rgba(0, 212, 255, 0.15);
                border-radius: 18px;
                width: fit-content;
            ">
                <span style="
                    width: 8px;
                    height: 8px;
                    background: rgba(0, 212, 255, 0.6);
                    border-radius: 50%;
                    animation: typing 1.4s ease-in-out infinite;
                "></span>
                <span style="
                    width: 8px;
                    height: 8px;
                    background: rgba(0, 212, 255, 0.6);
                    border-radius: 50%;
                    animation: typing 1.4s ease-in-out infinite;
                    animation-delay: 0.2s;
                "></span>
                <span style="
                    width: 8px;
                    height: 8px;
                    background: rgba(0, 212, 255, 0.6);
                    border-radius: 50%;
                    animation: typing 1.4s ease-in-out infinite;
                    animation-delay: 0.4s;
                "></span>
            </div>
        `;
        
        messagesContainer.appendChild(typingDiv);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
        
        // Add typing animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes typing {
                0%, 60%, 100% { transform: translateY(0); opacity: 1; }
                30% { transform: translateY(-10px); opacity: 0.6; }
            }
            @keyframes message-appear {
                from { opacity: 0; transform: translateY(10px); }
                to { opacity: 1; transform: translateY(0); }
            }
            @keyframes bubble-disappear {
                to { 
                    opacity: 0;
                    transform: translateY(-10px);
                }
            }
        `;
        if (!document.querySelector('style[data-chatbot-styles]')) {
            style.setAttribute('data-chatbot-styles', 'true');
            document.head.appendChild(style);
        }
    }
    
    removeTyping() {
        const typingIndicator = document.querySelector('.typing-indicator');
        if (typingIndicator) {
            typingIndicator.remove();
        }
    }
    
    generateId() {
        return 'chat-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9);
    }
}

// Initialize Chatbot when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        window.citechChatbot = new CITECHChatbot();
    });
} else {
    window.citechChatbot = new CITECHChatbot();
}
