// 🕉️ Janmashtami Sacred JavaScript 🕉️

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeHolyEffects();
    initializeMusicControl();
    initializeScrollEffects();
    initializeDivineAnimations();
    createFloatingElements();
});

// Music Control Functionality
let isPlaying = false;
const backgroundMusic = document.getElementById('backgroundMusic');

function toggleMusic() {
    const musicToggle = document.getElementById('musicToggle');
    const musicIcon = musicToggle.querySelector('.music-icon');
    const musicText = musicToggle.querySelector('.music-text');
    
    if (isPlaying) {
        backgroundMusic.pause();
        musicIcon.textContent = '🎵';
        musicText.textContent = 'संगीत';
        musicToggle.style.background = 'linear-gradient(45deg, var(--divine-gold), var(--golden))';
        isPlaying = false;
    } else {
        // Try to play the music
        backgroundMusic.play().then(() => {
            musicIcon.textContent = '🎶';
            musicText.textContent = 'चालू';
            musicToggle.style.background = 'linear-gradient(45deg, var(--sacred-orange), var(--lotus-pink))';
            isPlaying = true;
        }).catch((error) => {
            console.log('Audio autoplay blocked or file not found:', error);
            // Show a gentle message to user
            showDivineMessage('कृपया संगीत फ़ाइल जोड़ें', 'Please add the Krishna Ji song file to assets folder');
        });
    }
}

function initializeMusicControl() {
    // Set initial volume
    backgroundMusic.volume = 0.6;
    
    // Add event listeners for music control
    backgroundMusic.addEventListener('ended', function() {
        // Reset music button when song ends
        const musicToggle = document.getElementById('musicToggle');
        const musicIcon = musicToggle.querySelector('.music-icon');
        const musicText = musicToggle.querySelector('.music-text');
        
        musicIcon.textContent = '🎵';
        musicText.textContent = 'संगीत';
        musicToggle.style.background = 'linear-gradient(45deg, var(--divine-gold), var(--golden))';
        isPlaying = false;
    });
}

// Holy Effects Initialization
function initializeHolyEffects() {
    // Add cursor trail effect
    createCursorTrail();
    
    // Add breathing effect to Om symbol
    const omSymbol = document.querySelector('.om-symbol');
    if (omSymbol) {
        setInterval(() => {
            omSymbol.style.textShadow = `0 0 ${Math.random() * 30 + 20}px var(--golden)`;
        }, 2000);
    }
    
    // Add dynamic glow to Krishna image
    const krishnaImage = document.querySelector('.krishna-image');
    if (krishnaImage) {
        setInterval(() => {
            const glowIntensity = Math.random() * 0.3 + 0.4;
            krishnaImage.style.boxShadow = `
                0 0 30px rgba(255, 215, 0, ${glowIntensity}),
                0 0 60px rgba(255, 215, 0, ${glowIntensity * 0.6}),
                inset 0 0 30px rgba(255, 215, 0, 0.1)
            `;
        }, 3000);
    }
}

// Scroll Effects
function initializeScrollEffects() {
    // Smooth scroll for better experience
    document.documentElement.style.scrollBehavior = 'smooth';
    
    // Parallax effect for background
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const parallax = document.body;
        const speed = scrolled * 0.5;
        
        // Create parallax effect
        parallax.style.backgroundPosition = `center ${speed}px`;
        
        // Add fade effect based on scroll
        const sections = document.querySelectorAll('section');
        sections.forEach((section, index) => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const windowHeight = window.innerHeight;
            const scrollTop = window.pageYOffset;
            
            if (scrollTop > sectionTop - windowHeight && scrollTop < sectionTop + sectionHeight) {
                section.style.opacity = '1';
                section.style.transform = 'translateY(0)';
            }
        });
    });
}

// Divine Animations
function initializeDivineAnimations() {
    // Add twinkling effect to particles
    const particles = document.querySelectorAll('.particle');
    particles.forEach((particle, index) => {
        setInterval(() => {
            const randomSize = Math.random() * 4 + 2;
            const randomOpacity = Math.random() * 0.8 + 0.2;
            particle.style.width = `${randomSize}px`;
            particle.style.height = `${randomSize}px`;
            particle.style.opacity = randomOpacity;
        }, 1000 + index * 200);
    });
    
    // Add random color changes to petals
    const petals = document.querySelectorAll('.petal');
    const petalColors = ['#e91e63', '#ff4081', '#f8bbd9', '#ff6b9d'];
    petals.forEach((petal, index) => {
        setInterval(() => {
            const randomColor = petalColors[Math.floor(Math.random() * petalColors.length)];
            petal.style.background = randomColor;
        }, 3000 + index * 500);
    });
}

// Create floating sacred elements
function createFloatingElements() {
    // Create floating Om symbols
    createFloatingOm();
    
    // Create floating lotus petals (additional ones)
    createFloatingLotus();
    
    // Create divine light rays
    createLightRays();
}

function createFloatingOm() {
    const omContainer = document.createElement('div');
    omContainer.className = 'floating-om-container';
    omContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 1;
    `;
    
    for (let i = 0; i < 3; i++) {
        const om = document.createElement('div');
        om.innerHTML = '🕉️';
        om.style.cssText = `
            position: absolute;
            font-size: 2rem;
            color: rgba(255, 215, 0, 0.3);
            animation: floatOm ${15 + i * 5}s ease-in-out infinite;
            left: ${Math.random() * 100}%;
            animation-delay: ${i * 5}s;
        `;
        omContainer.appendChild(om);
    }
    
    document.body.appendChild(omContainer);
    
    // Add CSS animation for floating Om
    const style = document.createElement('style');
    style.textContent = `
        @keyframes floatOm {
            0%, 100% {
                transform: translateY(100vh) rotate(0deg);
                opacity: 0;
            }
            10%, 90% {
                opacity: 0.3;
            }
            50% {
                transform: translateY(-10vh) rotate(180deg);
                opacity: 0.6;
            }
        }
    `;
    document.head.appendChild(style);
}

function createFloatingLotus() {
    const lotusContainer = document.createElement('div');
    lotusContainer.className = 'floating-lotus-container';
    lotusContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 1;
    `;
    
    for (let i = 0; i < 4; i++) {
        const lotus = document.createElement('div');
        lotus.innerHTML = '🪷';
        lotus.style.cssText = `
            position: absolute;
            font-size: 1.5rem;
            color: rgba(233, 30, 99, 0.4);
            animation: floatLotus ${20 + i * 3}s ease-in-out infinite;
            left: ${Math.random() * 100}%;
            animation-delay: ${i * 4}s;
        `;
        lotusContainer.appendChild(lotus);
    }
    
    document.body.appendChild(lotusContainer);
    
    // Add CSS animation for floating lotus
    const style = document.createElement('style');
    style.textContent = `
        @keyframes floatLotus {
            0%, 100% {
                transform: translateY(100vh) rotate(0deg) scale(0.5);
                opacity: 0;
            }
            20%, 80% {
                opacity: 0.4;
            }
            50% {
                transform: translateY(-20vh) rotate(360deg) scale(1.2);
                opacity: 0.7;
            }
        }
    `;
    document.head.appendChild(style);
}

function createLightRays() {
    const raysContainer = document.createElement('div');
    raysContainer.className = 'light-rays-container';
    raysContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 0;
    `;
    
    for (let i = 0; i < 5; i++) {
        const ray = document.createElement('div');
        ray.style.cssText = `
            position: absolute;
            width: 2px;
            height: 100vh;
            background: linear-gradient(to bottom, 
                transparent, 
                rgba(255, 215, 0, 0.1), 
                rgba(255, 215, 0, 0.3), 
                rgba(255, 215, 0, 0.1), 
                transparent);
            left: ${Math.random() * 100}%;
            animation: lightRay ${8 + i * 2}s ease-in-out infinite;
            animation-delay: ${i * 1.5}s;
            transform-origin: top center;
        `;
        raysContainer.appendChild(ray);
    }
    
    document.body.appendChild(raysContainer);
    
    // Add CSS animation for light rays
    const style = document.createElement('style');
    style.textContent = `
        @keyframes lightRay {
            0%, 100% {
                opacity: 0;
                transform: scaleY(0) rotate(0deg);
            }
            50% {
                opacity: 1;
                transform: scaleY(1) rotate(5deg);
            }
        }
    `;
    document.head.appendChild(style);
}

// Cursor Trail Effect
function createCursorTrail() {
    const trail = [];
    const trailLength = 10;
    
    // Create trail elements
    for (let i = 0; i < trailLength; i++) {
        const dot = document.createElement('div');
        dot.className = 'cursor-trail';
        dot.style.cssText = `
            position: fixed;
            width: 8px;
            height: 8px;
            background: radial-gradient(circle, var(--golden), transparent);
            border-radius: 50%;
            pointer-events: none;
            z-index: 1000;
            transition: all 0.1s ease;
            opacity: ${(trailLength - i) / trailLength * 0.5};
        `;
        document.body.appendChild(dot);
        trail.push(dot);
    }
    
    // Track mouse movement
    let mouseX = 0, mouseY = 0;
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });
    
    // Update trail
    let currentTrail = [];
    setInterval(() => {
        currentTrail.push({ x: mouseX, y: mouseY });
        if (currentTrail.length > trailLength) {
            currentTrail.shift();
        }
        
        trail.forEach((dot, index) => {
            if (currentTrail[index]) {
                dot.style.left = `${currentTrail[index].x}px`;
                dot.style.top = `${currentTrail[index].y}px`;
            }
        });
    }, 50);
}

// Show divine messages
function showDivineMessage(hindiText, englishText) {
    const messageDiv = document.createElement('div');
    messageDiv.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: linear-gradient(135deg, var(--krishna-blue), var(--royal-purple));
        color: var(--golden);
        padding: 30px;
        border-radius: 20px;
        border: 2px solid var(--golden);
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
        z-index: 10000;
        text-align: center;
        font-family: 'Noto Sans Devanagari', serif;
        backdrop-filter: blur(10px);
        animation: fadeInUp 0.5s ease-out;
    `;
    
    messageDiv.innerHTML = `
        <div style="font-size: 1.5rem; margin-bottom: 10px;">${hindiText}</div>
        <div style="font-size: 1rem; opacity: 0.9;">${englishText}</div>
        <div style="margin-top: 20px; font-size: 2rem;">🙏</div>
    `;
    
    document.body.appendChild(messageDiv);
    
    setTimeout(() => {
        messageDiv.style.animation = 'fadeOut 0.5s ease-out forwards';
        setTimeout(() => {
            document.body.removeChild(messageDiv);
        }, 500);
    }, 3000);
}

// Interactive elements
document.addEventListener('click', function(e) {
    // Create ripple effect on click
    createRippleEffect(e.clientX, e.clientY);
});

function createRippleEffect(x, y) {
    const ripple = document.createElement('div');
    ripple.style.cssText = `
        position: fixed;
        width: 20px;
        height: 20px;
        border: 2px solid var(--golden);
        border-radius: 50%;
        left: ${x - 10}px;
        top: ${y - 10}px;
        pointer-events: none;
        z-index: 1000;
        animation: ripple 0.6s ease-out forwards;
    `;
    
    document.body.appendChild(ripple);
    
    // Add ripple animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
    
    setTimeout(() => {
        document.body.removeChild(ripple);
    }, 600);
}

// Add keyboard shortcuts for divine actions
document.addEventListener('keydown', function(e) {
    switch(e.key.toLowerCase()) {
        case 'm':
            toggleMusic();
            break;
        case 'p':
            // Create a blessing effect
            createBlessingEffect();
            break;
        case 'o':
            // Show Om chant effect
            showOmChant();
            break;
    }
});

function createBlessingEffect() {
    const blessing = document.createElement('div');
    blessing.innerHTML = '🙏 आशीर्वाद 🙏';
    blessing.style.cssText = `
        position: fixed;
        top: 20%;
        left: 50%;
        transform: translateX(-50%);
        font-size: 2rem;
        color: var(--golden);
        z-index: 10000;
        pointer-events: none;
        animation: blessingFloat 3s ease-out forwards;
        text-shadow: 0 0 20px var(--golden);
        font-family: 'Noto Sans Devanagari', serif;
    `;
    
    document.body.appendChild(blessing);
    
    const style = document.createElement('style');
    style.textContent = `
        @keyframes blessingFloat {
            0% {
                opacity: 0;
                transform: translateX(-50%) translateY(50px) scale(0.5);
            }
            50% {
                opacity: 1;
                transform: translateX(-50%) translateY(0) scale(1.2);
            }
            100% {
                opacity: 0;
                transform: translateX(-50%) translateY(-50px) scale(0.8);
            }
        }
    `;
    document.head.appendChild(style);
    
    setTimeout(() => {
        document.body.removeChild(blessing);
    }, 3000);
}

function showOmChant() {
    const om = document.createElement('div');
    om.innerHTML = '🕉️';
    om.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        font-size: 5rem;
        color: var(--golden);
        z-index: 10000;
        pointer-events: none;
        animation: omChant 2s ease-out forwards;
        text-shadow: 0 0 30px var(--golden);
    `;
    
    document.body.appendChild(om);
    
    const style = document.createElement('style');
    style.textContent = `
        @keyframes omChant {
            0% {
                opacity: 0;
                transform: translate(-50%, -50%) scale(0) rotate(0deg);
            }
            50% {
                opacity: 1;
                transform: translate(-50%, -50%) scale(1.5) rotate(180deg);
            }
            100% {
                opacity: 0;
                transform: translate(-50%, -50%) scale(2) rotate(360deg);
            }
        }
    `;
    document.head.appendChild(style);
    
    setTimeout(() => {
        document.body.removeChild(om);
    }, 2000);
}

// Welcome blessing on page load
window.addEventListener('load', function() {
    setTimeout(() => {
        showDivineMessage(
            '🙏 श्री कृष्ण जन्माष्टमी की हार्दिक शुभकामनाएं 🙏',
            'Welcome! Press M for music, P for blessings, O for Om chant'
        );
    }, 2000);
});

// Console blessing for developers
console.log(`
🕉️ ═══════════════════════════════════════════════════════════════ 🕉️
   श्री कृष्ण जन्माष्टमी की हार्दिक शुभकामनाएं!
   Shree Krishna Janmashtami Ki Hardik Shubhkamnayein!
   
   ✨ Divine Features:
   • Press 'M' to toggle music
   • Press 'P' for blessings
   • Press 'O' for Om chant
   • Click anywhere for ripple effects
   
   🪷 हरे कृष्ण हरे कृष्ण कृष्ण कृष्ण हरे हरे 🪷
   🪷 हरे राम हरे राम राम राम हरे हरे 🪷
🕉️ ═══════════════════════════════════════════════════════════════ 🕉️
`);

// Performance optimization
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animationPlayState = 'running';
        } else {
            entry.target.style.animationPlayState = 'paused';
        }
    });
});

// Observe animated elements for performance
document.querySelectorAll('.particle, .petal, .om-symbol, .lotus-symbol').forEach(el => {
    observer.observe(el);
});
