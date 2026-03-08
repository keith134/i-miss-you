// CTA Button Scroll animation
document.querySelector('.cta-button').addEventListener('click', () => {
    document.getElementById('dedication').scrollIntoView({ behavior: 'smooth' });
});

// Send Custom Message
function sendMessage() {
    const message = document.getElementById('customMessage').value.trim();
    if (message) {
        const confirm = document.getElementById('messageConfirm');
        confirm.textContent = '✨ Message saved! ✨';
        
        // Save to localStorage
        const messages = JSON.parse(localStorage.getItem('myMessages') || '[]');
        messages.push({
            message: message,
            timestamp: new Date().toLocaleString()
        });
        localStorage.setItem('myMessages', JSON.stringify(messages));

        document.getElementById('customMessage').value = '';
        setTimeout(() => {
            confirm.textContent = '';
        }, 3000);
    } else {
        alert('Please write a message first');
    }
}

// Forminit Form Integration
const sheMessageForm = document.getElementById('she-message-form');
const emailConfirm = document.getElementById('emailConfirm');

sheMessageForm.addEventListener('submit', async function(event) {
    event.preventDefault();
    
    emailConfirm.textContent = '⏳ Sending...';
    emailConfirm.style.color = 'var(--accent-color)';
    
    try {
        const formData = new FormData(sheMessageForm);
        const forminit = new Forminit();
        const FORM_ID = '1t20t720pwm';
        
        const { data, error } = await forminit.submit(FORM_ID, formData);
        
        if (error) {
            emailConfirm.textContent = '❌ Error: ' + error.message;
            emailConfirm.style.color = '#ff6b9d';
        } else {
            emailConfirm.textContent = '✨ Message sent! Check your email!';
            emailConfirm.style.color = 'var(--accent-color)';
            sheMessageForm.reset();
            celebrateMessage();
        }
        
        setTimeout(() => {
            emailConfirm.textContent = '';
        }, 4000);
    } catch (err) {
        console.error('Form submission error:', err);
        emailConfirm.textContent = '❌ Connection error. Please try again.';
        emailConfirm.style.color = '#ff6b9d';
        setTimeout(() => {
            emailConfirm.textContent = '';
        }, 4000);
    }
});

// Celebrate when message is sent
function celebrateMessage() {
    const container = document.body;
    for (let i = 0; i < 15; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.textContent = '💕';
            heart.style.position = 'fixed';
            heart.style.left = Math.random() * window.innerWidth + 'px';
            heart.style.top = '-50px';
            heart.style.fontSize = '1.5rem';
            heart.style.zIndex = '9999';
            heart.style.animation = `fall ${2 + Math.random()}s linear forwards`;
            container.appendChild(heart);
            setTimeout(() => heart.remove(), 3000);
        }, i * 50);
    }
}

// Falling Hearts on Click
const heartsContainer = document.getElementById('heartsContainer');

heartsContainer.addEventListener('click', (e) => {
    const rect = heartsContainer.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const hearts = ['❤️', '💕', '💖', '💗', '💝'];
    const randomHeart = hearts[Math.floor(Math.random() * hearts.length)];

    const heart = document.createElement('div');
    heart.className = 'falling-heart';
    heart.textContent = randomHeart;
    heart.style.left = x + 'px';
    heart.style.top = y + 'px';

    heartsContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 3000);
});

// Remove placeholder text on first interaction
heartsContainer.addEventListener('click', () => {
    const p = heartsContainer.querySelector('p');
    if (p) {
        p.remove();
    }
});

// Enhanced scroll animations and interactions
document.addEventListener('DOMContentLoaded', () => {
    console.log('Website loaded with love ❤️');
    createBackgroundHearts();
    observeAnimations();
    addParallaxEffect();
    addMouseFollowEffect();
});

// Observe animations for scroll-triggered effects
function observeAnimations() {
    const options = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = `fadeInUp 0.8s ease forwards`;
                const children = entry.target.querySelectorAll('.reason-card, .memory-item, .waiting-card');
                children.forEach((child, index) => {
                    child.style.animation = `fadeInUp 0.8s ease forwards`;
                    child.style.animationDelay = `${index * 0.1}s`;
                    child.style.opacity = '0';
                });
            }
        });
    }, options);

    document.querySelectorAll('.reasons-section, .memories-section, .dedication-section, .waiting-section').forEach(el => {
        observer.observe(el);
    });
}

// Parallax scroll effect
function addParallaxEffect() {
    window.addEventListener('scroll', () => {
        const hero = document.querySelector('.hero');
        const dedication = document.querySelector('.dedication-section');
        
        if (hero) {
            const scrolled = window.scrollY;
            hero.style.transform = `translateY(${scrolled * 0.5}px)`;
        }

        if (dedication) {
            const elements = dedication.querySelectorAll('.dedication-text');
            elements.forEach((el, index) => {
                const scrolled = window.scrollY;
                const offset = scrolled * 0.3;
                el.style.transform = `translateX(${offset * (index % 2 === 0 ? 1 : -1)}px)`;
            });
        }
    });
}

// Mouse follow effect for cards
function addMouseFollowEffect() {
    const cards = document.querySelectorAll('.reason-card, .message-card, .waiting-card');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
        });
    });
}

// Smooth scroll for all navigation links
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        if (targetSection) {
            targetSection.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Create floating heart animations in hero
function createBackgroundHearts() {
    const hero = document.querySelector('.hero');
    if (!hero) return;
    
    for (let i = 0; i < 8; i++) {
        const heart = document.createElement('div');
        heart.className = 'heart';
        heart.textContent = ['❤️', '💕', '💖', '💗', '💝', '✨', '💫', '🌟'][i];
        heart.style.position = 'absolute';
        heart.style.animation = `float ${2 + Math.random() * 3}s ease-in-out infinite`;
        heart.style.animationDelay = (i * 0.3) + 's';
        hero.appendChild(heart);
    }
}

// Easter Egg: Secret combo (Konami code ↑↑↓↓←→BA)
let keySequence = [];
const secretCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'KeyB', 'KeyA'];

document.addEventListener('keydown', (e) => {
    keySequence.push(e.code);
    if (keySequence.length > secretCode.length) {
        keySequence.shift();
    }

    if (keySequence.join(',') === secretCode.join(',')) {
        triggerMagic();
        keySequence = [];
    }
});

function triggerMagic() {
    // Create lots of floating hearts with celebration
    const container = document.body;
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.textContent = ['❤️', '💕', '💖', '💗', '💝'][Math.floor(Math.random() * 5)];
            heart.style.position = 'fixed';
            heart.style.left = Math.random() * window.innerWidth + 'px';
            heart.style.top = '-50px';
            heart.style.fontSize = '2rem';
            heart.style.zIndex = '9999';
            heart.style.animation = `fall ${2 + Math.random() * 2}s linear forwards`;
            heart.style.textShadow = '0 0 10px var(--primary-color)';
            container.appendChild(heart);
            setTimeout(() => heart.remove(), 4000);
        }, i * 30);
    }

    // Show a special message
    const message = document.createElement('div');
    message.textContent = '💕 You Found the Secret! 💕';
    message.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: linear-gradient(135deg, #ff6b9d, #feca57);
        color: white;
        padding: 2rem 3rem;
        border-radius: 20px;
        font-size: 2rem;
        font-weight: bold;
        z-index: 10000;
        animation: scaleIn 0.5s ease forwards;
        box-shadow: 0 20px 60px rgba(255, 107, 157, 0.6);
    `;
    document.body.appendChild(message);

    setTimeout(() => {
        message.style.animation = 'fadeOut 0.5s ease forwards';
        setTimeout(() => message.remove(), 500);
    }, 3000);
}

// Set current date in footer
function setCurrentDate() {
    const dateElement = document.getElementById('currentDate');
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    const today = new Date();
    dateElement.textContent = today.toLocaleDateString('en-US', options);
}

setCurrentDate();
