// Variables globales
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-menu a');
const video = document.querySelector('video');
if (video) {
    video.disabled = true;
}

// Menu mobile
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Fermer le menu mobile lors du clic sur un lien
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Animation hamburger
hamburger.addEventListener('click', () => {
    const spans = hamburger.querySelectorAll('span');
    spans.forEach((span, index) => {
        if (hamburger.classList.contains('active')) {
            if (index === 0) span.style.transform = 'rotate(45deg) translate(5px, 5px)';
            if (index === 1) span.style.opacity = '0';
            if (index === 2) span.style.transform = 'rotate(-45deg) translate(7px, -6px)';
        } else {
            span.style.transform = 'none';
            span.style.opacity = '1';
        }
    });
});

// Scroll navbar
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(15, 23, 42, 0.98)';
        navbar.style.backdropFilter = 'blur(20px)';
    } else {
        navbar.style.background = 'rgba(15, 23, 42, 0.95)';
        navbar.style.backdropFilter = 'blur(10px)';
    }
});

// Animations au scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in-up');
        }
    });
}, observerOptions);

// Observer les éléments à animer
const animatedElements = document.querySelectorAll('.about-card, .service-card, .target-item, .pricing-card, .team-card, .contact-card');
animatedElements.forEach(el => observer.observe(el));

// Smooth scroll pour les liens internes
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80; // Compensation pour la navbar fixe
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Animation des étoiles dynamiques
function createStars() {
    const starsContainer = document.querySelector('.stars');
    if (!starsContainer) return;

    const numberOfStars = 60;

    for (let i = 0; i < numberOfStars; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        star.style.cssText = `
            position: absolute;
            width: ${Math.random() * 3 + 1}px;
            height: ${Math.random() * 3 + 1}px;
            background: ${Math.random() > 0.5 ? '#fbbf24' : '#ffffff'};
            border-radius: 50%;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            opacity: ${Math.random() * 0.8 + 0.2};
            animation: star-twinkle ${Math.random() * 3 + 2}s linear infinite;
        `;
        starsContainer.appendChild(star);
    }
}

// Animation de scintillement des étoiles
const starTwinkleCSS = `
@keyframes star-twinkle {
    0%, 100% { opacity: 0.2; transform: scale(1); }
    50% { opacity: 1; transform: scale(1.2); }
}
`;

// Ajouter les styles pour les étoiles
const styleSheet = document.createElement('style');
styleSheet.textContent = starTwinkleCSS;
document.head.appendChild(styleSheet);

// Créer les étoiles au chargement de la page
document.addEventListener('DOMContentLoaded', () => {
    createStars();

    // Animation d'apparition progressive des sections
    setTimeout(() => {
        const heroContent = document.querySelector('.hero-content');
        if (heroContent) {
            heroContent.classList.add('fade-in-up');
        }
    }, 500);
});

// Effet parallax léger sur le hero
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.transform = `translateY(${scrolled * 0.2}px)`;
    }
});

// Preloader simple
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});

// Gestion des cartes de contact avec animations
document.querySelectorAll('.contact-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-15px) scale(1.02)';
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0) scale(1)';
    });
});

// Animation des cartes de tarification
document.querySelectorAll('.pricing-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        if (!card.classList.contains('featured')) {
            card.style.transform = 'translateY(-15px) scale(1.02)';
        }
    });

    card.addEventListener('mouseleave', () => {
        if (!card.classList.contains('featured')) {
            card.style.transform = 'translateY(0) scale(1)';
        }
    });
});
document.addEventListener("DOMContentLoaded", () => {
    const el = document.getElementById("typewriter");
    const fullText = el.textContent;
    el.textContent = ""; // Vide le contenu

    let i = 0;
    const speed = 80; // Vitesse de frappe

    function type() {
        if (i < fullText.length) {
            el.textContent += fullText.charAt(i);
            el.style.color = '#a855f7';
            i++;
            setTimeout(type, speed);
        }
    }

    type();
});
console.log(`
🚀 Site UT Management chargé avec succès !

✨ Fonctionnalités actives :
- Background animé avec vagues et étoiles
- Navigation responsive
- Cartes de contact interactives (WhatsApp, Email, Téléphone, Localisation)
- Cartes de tarification informatives
- Animations au scroll
- Design responsive complet
- EmailJS supprimé comme demandé

📞 Contacts disponibles :
- WhatsApp : https://wa.me/+237653318127/
- Email : unittechmanagement@gmail.com
- Téléphone : +237 653 318 127
- Localisation : Cameroun Douala

💎 Information sur le createur :
- MATIP YAB KEVIN DIEUDONNE 
- WhatsApp : https://wa.me/+237670078114/
- Email : kevinwilliammkd@gmail.com
- Téléphone : +237 670 078 114
- Frère de BAFOU ARNOLD CABREL et de NYAMBI TCHOFFOU SALOMON GIBRICE
- Meilleur ami de TCHEUMENI ARIEL JUNIOR
`);