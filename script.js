// ========== DATA ==========
const personas = [
    {
        nombre: 'Mamá',
        rol: 'Mi mayor inspiración Silvia Juliana',
        avatar: '💖',
        mensaje: 'Gracias mami, gracias por ser luchona todos los dias, gracias por dar siempre la mejor version de ti sin importar que pase, gracias por corregir mis errores y guiarme en la vida, gracias por comprenderme y apoyarme. Te amo con cada partecita de mi ser y espero lo tengas presente cada dia'
    },
    {
        nombre: 'Nonos',
        rol: 'Mi guía y apoyo',
        avatar: '🌟',
        mensaje:'Gracias a ustedes dos por formarme como persona y ayudarme en mi proceso de crecimiento, gracias por sus anecdotas y apoyo incondicional'
    },
    {
        nombre: 'Hermana',
        rol: 'Mi compañera de vida',
        avatar: '🤝',
        mensaje: 'Gracias por las risas interminables, por los secretos compartidos y por ser mi fiel acompañante de infancia. La vida es mejor porque la tengo.'
    },
    {
        nombre: 'Profesor Roberto',
        rol: 'Mi guia en planes de estudio y posible vocacion',
        avatar: '🌿',
        mensaje: 'Gracias por sus enseñanzas, sus consejos, por influir en mi conocimiento y Su paciencia y su atención .'
    },
    {
        nombre: 'Amigos',
        rol: 'Familia que elegí',
        avatar: '✨',
        mensaje: 'Gracias por estar en las buenas y en las malas, por los momentos épicos y por recordarme que nunca estoy solo. Son mi segunda familia.'
    },
    {
        nombre: 'Tú',
        rol: 'Persona especial',
        avatar: '💫',
        mensaje: 'Gracias por llegar a mi vida y dejar una huella imborrable. Cada persona especial merece un lugar en esta página, y tú lo tienes.'
    }
];

// ========== THEME TOGGLE ==========
const themeToggle = document.getElementById('themeToggle');
const themeIcon = themeToggle.querySelector('.theme-icon');
let darkMode = localStorage.getItem('darkMode') === 'true';

function applyTheme() {
    document.documentElement.setAttribute('data-theme', darkMode ? 'dark' : 'light');
    themeIcon.textContent = darkMode ? '☀️' : '🌙';
    localStorage.setItem('darkMode', darkMode);
}

themeToggle.addEventListener('click', () => {
    darkMode = !darkMode;
    applyTheme();
});

applyTheme();

// ========== TYPEWRITER EFFECT ==========
const typedText = document.getElementById('typedText');
const textToType = 'Personas Importantes';
let charIndex = 0;

function typeWriter() {
    if (charIndex < textToType.length) {
        typedText.textContent += textToType.charAt(charIndex);
        charIndex++;
        setTimeout(typeWriter, 80);
    } else {
        document.querySelector('.cursor').style.display = 'none';
    }
}

setTimeout(typeWriter, 500);

// ========== PARTICLES BACKGROUND ==========
const particlesContainer = document.getElementById('particles');

for (let i = 0; i < 30; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.width = `${Math.random() * 8 + 3}px`;
    particle.style.height = particle.style.width;
    particle.style.animationDuration = `${Math.random() * 15 + 10}s`;
    particle.style.animationDelay = `${Math.random() * 10}s`;
    particle.style.opacity = `${Math.random() * 0.5 + 0.1}`;
    particlesContainer.appendChild(particle);
}

// ========== SCROLL INDICATOR ==========
document.querySelector('.scroll-indicator')?.addEventListener('click', () => {
    document.querySelector('.container').scrollIntoView({ behavior: 'smooth' });
});

// ========== GALLERY MODAL ==========
const galleryGrid = document.getElementById('galleryGrid');
const modalOverlay = document.getElementById('modalOverlay');
const modalContent = document.getElementById('modalContent');

function renderGallery() {
    personas.forEach((p, i) => {
        const card = document.createElement('div');
        card.className = 'person-card';
        card.style.animationDelay = `${i * 0.1}s`;
        card.innerHTML = `
            <div class="person-avatar">${p.avatar}</div>
            <h3 class="person-name">${p.nombre}</h3>
            <p class="person-role">${p.rol}</p>
            <p class="person-desc">${p.mensaje.slice(0, 60)}...</p>
            <p class="person-card-hint">💬 Haz clic para leer más</p>
        `;
        card.addEventListener('click', () => openModal(i));
        galleryGrid.appendChild(card);
    });
}

function openModal(index) {
    const p = personas[index];
    modalContent.innerHTML = `
        <button class="modal-close" id="modalClose">&times;</button>
        <div class="modal-avatar" style="background: linear-gradient(135deg, ${getGradient(index)})">${p.avatar}</div>
        <h2 class="modal-name">${p.nombre}</h2>
        <p class="modal-role">${p.rol}</p>
        <p class="modal-message">${p.mensaje}</p>
    `;
    modalOverlay.classList.add('active');
    document.getElementById('modalClose').addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) closeModal();
    });
    document.addEventListener('keydown', handleEsc);
}

function closeModal() {
    modalOverlay.classList.remove('active');
    document.removeEventListener('keydown', handleEsc);
}

function handleEsc(e) {
    if (e.key === 'Escape') closeModal();
}

function getGradient(i) {
    const grads = [
        '#ff9a9e 0%, #fecfef 100%',
        '#a8edea 0%, #fed6e3 100%',
        '#fccb90 0%, #d57eeb 100%',
        '#a18cd1 0%, #fbc2eb 100%',
        '#fbc2eb 0%, #a6c1ee 100%',
        '#84fab0 0%, #8fd3f4 100%'
    ];
    return grads[i % grads.length];
}

renderGallery();

// ========== HEART BUTTON ==========
const loveButton = document.getElementById('loveButton');
const heartDisplay = document.getElementById('heartDisplay');
const clickCountDisplay = document.getElementById('clickCount');
let clickCount = 0;

loveButton.addEventListener('click', (e) => {
    clickCount++;
    clickCountDisplay.textContent = clickCount;

    heartDisplay.classList.add('show');

    if (heartDisplay.classList.contains('show')) {
        loveButton.textContent = '¡Los quiero mucho! ❤️';
    }

    createFloatingHearts(e);
    launchConfetti();
});

// ========== FLOATING HEARTS ==========
function createFloatingHearts(e) {
    const heartSymbols = ['❤️', '💖', '💗', '💕', '💓', '🩷'];
    for (let i = 0; i < 8; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.className = 'floating-heart';
            heart.textContent = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
            const rect = loveButton.getBoundingClientRect();
            heart.style.left = `${rect.left + rect.width / 2 + (Math.random() - 0.5) * 200}px`;
            heart.style.bottom = `${window.innerHeight - rect.top + (Math.random() * 50)}px`;
            heart.style.fontSize = `${Math.random() * 1.5 + 1.5}em`;
            document.body.appendChild(heart);
            setTimeout(() => heart.remove(), 2500);
        }, i * 100);
    }
}

// ========== CONFETTI ==========
const canvas = document.getElementById('confettiCanvas');
const ctx = canvas.getContext('2d');
let confettiPieces = [];
let confettiAnimating = false;

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

window.addEventListener('resize', resizeCanvas);
resizeCanvas();

class ConfettiPiece {
    constructor() {
        this.reset();
    }
    reset() {
        this.x = Math.random() * canvas.width;
        this.y = -10;
        this.size = Math.random() * 8 + 4;
        this.speedY = Math.random() * 3 + 2;
        this.speedX = (Math.random() - 0.5) * 4;
        this.color = `hsl(${Math.random() * 360}, 80%, 60%)`;
        this.rotation = Math.random() * 360;
        this.rotationSpeed = (Math.random() - 0.5) * 10;
        this.opacity = 1;
    }
    update() {
        this.y += this.speedY;
        this.x += this.speedX;
        this.rotation += this.rotationSpeed;
        this.speedY += 0.05;
        this.opacity -= 0.003;
        if (this.opacity <= 0 || this.y > canvas.height + 20) {
            this.reset();
        }
    }
    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate((this.rotation * Math.PI) / 180);
        ctx.globalAlpha = Math.max(0, this.opacity);
        ctx.fillStyle = this.color;
        ctx.fillRect(-this.size / 2, -this.size / 4, this.size, this.size / 2);
        ctx.restore();
    }
}

function launchConfetti() {
    if (!confettiAnimating) {
        confettiAnimating = true;
        for (let i = 0; i < 60; i++) {
            const c = new ConfettiPiece();
            c.y = Math.random() * canvas.height * 0.5;
            confettiPieces.push(c);
        }
        animateConfetti();
    } else {
        for (let i = 0; i < 40; i++) {
            const c = new ConfettiPiece();
            c.y = Math.random() * canvas.height * 0.3;
            confettiPieces.push(c);
        }
    }
}

function animateConfetti() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    confettiPieces = confettiPieces.filter(p => p.opacity > 0 && p.y < canvas.height + 20);
    confettiPieces.forEach(p => {
        p.update();
        p.draw();
    });
    if (confettiPieces.length > 0) {
        requestAnimationFrame(animateConfetti);
    } else {
        confettiAnimating = false;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
}

// ========== SCROLL TO TOP ==========
const scrollTop = document.getElementById('scrollTop');

window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
        scrollTop.classList.add('visible');
    } else {
        scrollTop.classList.remove('visible');
    }
});

scrollTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ========== RIPPLE EFFECT ==========
document.querySelectorAll('.content-card, .feature-item, .person-card').forEach(el => {
    el.addEventListener('click', function (e) {
        const ripple = document.createElement('span');
        ripple.className = 'ripple';
        const rect = this.getBoundingClientRect();
        ripple.style.left = `${e.clientX - rect.left}px`;
        ripple.style.top = `${e.clientY - rect.top}px`;
        ripple.style.width = ripple.style.height = '20px';
        this.appendChild(ripple);
        setTimeout(() => ripple.remove(), 600);
    });
});

// ========== INTERSECTION OBSERVER ==========
const animElements = document.querySelectorAll('.content-card, .feature-item, .person-card');
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '0';
            entry.target.style.transform = 'translateY(30px)';
            setTimeout(() => {
                entry.target.style.transition = 'all 0.6s ease';
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, 100);
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

animElements.forEach(card => observer.observe(card));
