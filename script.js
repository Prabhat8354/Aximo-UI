// Sticky Navbar, Parallax & Scroll Events
const navbar = document.getElementById('navbar');

// Dynamically Inject Parallax Aesthetic Background Elements
const bgShape1 = document.createElement('div');
bgShape1.className = 'parallax-bg bg-shape-1';
document.body.appendChild(bgShape1);

const bgShape2 = document.createElement('div');
bgShape2.className = 'parallax-bg bg-shape-2';
document.body.appendChild(bgShape2);

window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    
    // Navbar
    if (scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    // Scroll Parallax Logic for depth
    requestAnimationFrame(() => {
        bgShape1.style.transform = `translateY(${scrollY * 0.15}px)`;
        bgShape2.style.transform = `translateY(${scrollY * -0.08}px)`;
    });
});

// Intro Animations for Hero Section
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        const titleElements = document.querySelectorAll('.text-reveal, .button-reveal');
        titleElements.forEach(el => {
            el.classList.add('active'); // CSS handles easing and delays natively
        });
        
        const oldFadeIns = document.querySelectorAll('.fade-in');
        oldFadeIns.forEach(el => {
            el.style.transition = 'opacity 1.2s ease-out, transform 1.2s cubic-bezier(0.16, 1, 0.3, 1)';
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        });
        
        const delayedVisual = document.querySelectorAll('.fade-in-delayed');
        delayedVisual.forEach(el => {
            setTimeout(() => {
                el.style.transition = 'opacity 1.2s ease-out, transform 1.2s cubic-bezier(0.16, 1, 0.3, 1)';
                el.style.opacity = '1';
                el.style.transform = 'translateY(0)';
            }, 250);
        });
    }, 100);
});

// Scroll Reveal Animations Using IntersectionObserver
const revealElements = document.querySelectorAll('.reveal');
const staggerElements = document.querySelectorAll('.reveal-staggered');

const revealOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
};

const revealObserver = new IntersectionObserver(function(entries, observer) {
    entries.forEach(entry => {
        if (!entry.isIntersecting) {
            return;
        } else {
            entry.target.classList.add('active');
            observer.unobserve(entry.target);
        }
    });
}, revealOptions);

revealElements.forEach(el => {
    revealObserver.observe(el);
});

// Staggered reveal for grids
const staggerContainerObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if(entry.isIntersecting) {
            const children = Array.from(document.querySelectorAll('.reveal-staggered'));
            children.forEach((el, index) => {
                const rect = el.getBoundingClientRect();
                // simple check if it is within view roughly
                if(rect.top < window.innerHeight) {
                    setTimeout(() => {
                        el.classList.add('active');
                    }, index * 100);
                    observer.unobserve(el);
                }
            });
        }
    });
}, { threshold: 0.1 });

// We can observe the grid containers
const grids = document.querySelectorAll('.services-grid, .portfolio-grid');
grids.forEach(grid => staggerContainerObserver.observe(grid));


// Parallax Effect for bg and floating badges
window.addEventListener('mousemove', (e) => {
    const x = e.clientX / window.innerWidth - 0.5;
    const y = e.clientY / window.innerHeight - 0.5;

    // Badges Parallax
    const badges = document.querySelectorAll('.floating-badge');
    badges.forEach(badge => {
        const speed = badge.getAttribute('data-speed');
        badge.style.transform = `translate(${x * speed * 100}px, ${y * speed * 100}px)`;
    });

    // Mockup 3D Tilt
    const mockup = document.querySelector('.mockup-wrapper');
    if(mockup) {
        mockup.style.transform = `perspective(1000px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`;
    }
});


// Basic Background Particle Canvas
const canvas = document.getElementById('bg-canvas');
if(canvas) {
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let particlesArray = [];

    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2;
            this.speedX = (Math.random() * 0.5) - 0.25;
            this.speedY = (Math.random() * 0.5) - 0.25;
            this.color = `rgba(59, 130, 246, ${Math.random() * 0.5})`; // Blue color variation
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;

            if (this.x > canvas.width || this.x < 0) this.speedX = -this.speedX;
            if (this.y > canvas.height || this.y < 0) this.speedY = -this.speedY;
        }

        draw() {
            ctx.fillStyle = this.color;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    function init() {
        particlesArray = [];
        let numberOfParticles = (canvas.height * canvas.width) / 20000;
        for (let i = 0; i < numberOfParticles; i++) {
            particlesArray.push(new Particle());
        }
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (let i = 0; i < particlesArray.length; i++) {
            particlesArray[i].update();
            particlesArray[i].draw();
        }
        requestAnimationFrame(animate);
    }

    init();
    animate();

    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        init();
    });
}

// Water Droplet Cursor Logic
const droplet = document.createElement('div');
droplet.classList.add('droplet-cursor');
document.body.appendChild(droplet);

let mouseX = 0, mouseY = 0;
let lastX = 0, lastY = 0;

window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    // Core droplet tightly follows mouse
    droplet.style.left = `${mouseX}px`;
    droplet.style.top = `${mouseY}px`;
    
    // Trail calculation
    const diffX = mouseX - lastX;
    const diffY = mouseY - lastY;
    const distance = Math.sqrt(diffX*diffX + diffY*diffY);
    
    // Drop a trail droplet every 20 pixels of movement
    if (distance > 20) {
        createTrailDroplet(mouseX, mouseY);
        lastX = mouseX;
        lastY = mouseY;
    }
});

function createTrailDroplet(x, y) {
    const trail = document.createElement('div');
    trail.classList.add('droplet-trail');
    
    // Sizing variation for natural liquid effect
    const size = Math.random() * 8 + 4; 
    trail.style.width = `${size}px`;
    trail.style.height = `${size}px`;
    
    // Offset scattering
    const offsetX = (Math.random() - 0.5) * 15;
    const offsetY = (Math.random() - 0.5) * 15;
    
    trail.style.left = `${x + offsetX}px`;
    trail.style.top = `${y + offsetY}px`;
    
    document.body.appendChild(trail);
    
    setTimeout(() => {
        trail.remove();
    }, 800);
}

// Hover interactions for the Droplet
const interactiveElements = document.querySelectorAll('a, button, .portfolio-item, .service-card, input, textarea, select');
interactiveElements.forEach(el => {
    el.addEventListener('mouseenter', () => {
        droplet.classList.add('hovered');
    });
    
    el.addEventListener('mouseleave', () => {
        droplet.classList.remove('hovered');
    });
});

// Magnetic Buttons Effect
const magneticElements = document.querySelectorAll('.btn');
magneticElements.forEach(el => {
    el.addEventListener('mousemove', (e) => {
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        
        el.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
    });
    
    el.addEventListener('mouseleave', () => {
        el.style.transform = ''; // Reset inline transform to allow CSS hover effects
    });
});

// Hyper-Realistic Global Water Ripple Mechanics
document.addEventListener('mousedown', function (e) {
    const container = document.createElement('div');
    container.className = 'ripple-container';
    container.style.left = `${e.clientX}px`;
    container.style.top = `${e.clientY}px`;
    
    const impact = document.createElement('div');
    impact.className = 'ripple-impact';
    
    const wave1 = document.createElement('div');
    wave1.className = 'ripple-wave ripple-wave-1';
    
    const wave2 = document.createElement('div');
    wave2.className = 'ripple-wave ripple-wave-2';
    
    container.appendChild(impact);
    container.appendChild(wave1);
    container.appendChild(wave2);
    document.body.appendChild(container);
    
    setTimeout(() => {
        container.remove();
    }, 1500); // Allow all staggering animations to decay seamlessly
});
