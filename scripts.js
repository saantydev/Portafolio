// Smooth scrolling para navegación
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Animación de entrada para elementos al hacer scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
        }
    });
}, observerOptions);

// Observar elementos para animar
document.querySelectorAll('.skill-card, .project-card').forEach(card => {
    observer.observe(card);
});

// Efecto de parallax sutil en el hero
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero-section');
    if (hero) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Cambiar estilo del header al hacer scroll
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    if (window.scrollY > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Animación espectacular del nombre al cargar
document.addEventListener('DOMContentLoaded', () => {
    const heroTitle = document.querySelector('.hero-content h1');
    if (heroTitle) {
        // Agregar clase para activar la animación
        setTimeout(() => {
            heroTitle.style.animationPlayState = 'running';
        }, 100);
    }
});

// Validación del formulario de contacto
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();

        if (!name || !email || !message) {
            alert('Por favor, completa todos los campos.');
            return;
        }

        if (!/\S+@\S+\.\S+/.test(email)) {
            alert('Por favor, ingresa un email válido.');
            return;
        }

        // Simular envío (puedes reemplazar con envío real a un servicio)
        alert('Mensaje enviado exitosamente. Gracias por contactarme.');
        contactForm.reset();
    });
}

// Efectos hover avanzados e intuitivos
document.querySelectorAll('.skill-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-15px) scale(1.08) rotateY(5deg) rotateX(5deg)';
        card.style.boxShadow = '0 25px 80px rgba(15, 52, 96, 0.4), 0 0 40px rgba(74, 144, 226, 0.2)';
        card.style.borderColor = 'var(--light-accent)';
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0) scale(1) rotateY(0deg) rotateX(0deg)';
        card.style.boxShadow = '';
        card.style.borderColor = '';
    });
});

document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-25px) rotateY(3deg) scale(1.02)';
        card.style.boxShadow = '0 30px 100px rgba(15, 52, 96, 0.4), 0 0 50px rgba(74, 144, 226, 0.2)';
        card.style.borderColor = 'var(--accent-color)';
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0) rotateY(0deg) scale(1)';
        card.style.boxShadow = '';
        card.style.borderColor = '';
    });
});

// 🚀 Sistema de Animaciones Avanzado con GSAP y AOS
document.addEventListener('DOMContentLoaded', () => {
    // Inicializar AOS
    AOS.init({
        duration: 1000,
        once: true,
        offset: 100,
        easing: 'ease-out-cubic'
    });

    // GSAP Timeline para hero section
    const heroTimeline = gsap.timeline();

    heroTimeline
        .from('.hero-name', {
            duration: 0.8,
            y: 50,
            opacity: 0,
            ease: 'power2.out'
        })
        .call(() => {
            // Iniciar animación de typewriter después de que aparezca el nombre
            const typingText = document.getElementById('typing-text');
            if (typingText) {
                typeWriter(typingText, 'WEB DEVELOPER', 120);
            }
        }, [], '+=0.3');

    // GSAP ScrollTrigger para animaciones al hacer scroll
    gsap.registerPlugin(ScrollTrigger);

    // Animación de skills con GSAP
    gsap.utils.toArray('.skill-card').forEach((card, index) => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: 'top 80%',
                end: 'bottom 20%',
                toggleActions: 'play none none reverse'
            },
            duration: 0.8,
            y: 60,
            opacity: 0,
            ease: 'power2.out',
            delay: index * 0.1
        });
    });

    // Animación de proyectos con GSAP
    gsap.utils.toArray('.project-card').forEach((card, index) => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: 'top 85%',
                end: 'bottom 15%',
                toggleActions: 'play none none reverse'
            },
            duration: 1,
            y: 80,
            opacity: 0,
            rotationY: 15,
            ease: 'power2.out',
            delay: index * 0.15
        });
    });

    // Efectos hover avanzados con GSAP
    const skillCards = document.querySelectorAll('.skill-card');
    skillCards.forEach(card => {
        const icon = card.querySelector('i');
        const title = card.querySelector('h3');

        card.addEventListener('mouseenter', () => {
            gsap.to(card, {
                duration: 0.3,
                y: -15,
                scale: 1.05,
                ease: 'power2.out'
            });
            gsap.to(icon, {
                duration: 0.3,
                scale: 1.2,
                rotation: 5,
                ease: 'back.out(1.7)'
            });
            gsap.to(title, {
                duration: 0.3,
                color: 'var(--accent-dark)',
                ease: 'power1.out'
            });
        });

        card.addEventListener('mouseleave', () => {
            gsap.to(card, {
                duration: 0.3,
                y: 0,
                scale: 1,
                ease: 'power2.out'
            });
            gsap.to(icon, {
                duration: 0.3,
                scale: 1,
                rotation: 0,
                ease: 'power2.out'
            });
            gsap.to(title, {
                duration: 0.3,
                color: 'var(--text-primary)',
                ease: 'power1.out'
            });
        });
    });

    // Header scroll effect con GSAP
    ScrollTrigger.create({
        start: 'top -80',
        end: 99999,
        toggleClass: {className: 'header-scrolled', targets: '.header-transparent'}
    });

    // Floating elements animation
    gsap.to('.circle-1', {
        duration: 20,
        rotation: 360,
        ease: 'none',
        repeat: -1
    });

    gsap.to('.circle-2', {
        duration: 25,
        rotation: -360,
        ease: 'none',
        repeat: -1
    });

    gsap.to('.circle-3', {
        duration: 30,
        rotation: 360,
        ease: 'none',
        repeat: -1
    });
});

// Función de typewriter profesional
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    element.style.borderRight = '4px solid #4adeff';
    element.style.animation = 'blink-caret 1s step-end infinite';

    const timer = setInterval(() => {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
        } else {
            clearInterval(timer);
            setTimeout(() => {
                element.style.borderRight = 'none';
                element.style.animation = 'none';
            }, 1000);
        }
    }, speed);
}

// Agregar estilos CSS para animaciones
const style = document.createElement('style');
style.textContent = `
    .animate-in {
        animation: fadeInUp 0.6s ease-out forwards;
    }

    header.scrolled {
        background-color: rgba(26, 26, 46, 0.98);
        box-shadow: 0 2px 20px rgba(0, 0, 0, 0.3);
    }

    body.loaded .hero-content {
        animation: fadeInUp 1s ease-out;
    }

    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);