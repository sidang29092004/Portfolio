// Update Copyright Year
document.getElementById('year').textContent = new Date().getFullYear();

// Navbar Scroll Effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    const icon = hamburger.querySelector('i');
    if (navLinks.classList.contains('active')) {
        icon.classList.replace('ph-list', 'ph-x');
    } else {
        icon.classList.replace('ph-x', 'ph-list');
    }
});

// Close mobile menu when clicking a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        hamburger.querySelector('i').classList.replace('ph-x', 'ph-list');
    });
});

// Typewriter Effect
const textArray = ["Frontend", "Backend", "Full Stack"];
const typingDelay = 150;
const erasingDelay = 100;
const newTextDelay = 2000;
let textArrayIndex = 0;
let charIndex = 0;

const typewriterElement = document.getElementById("typewriter");

function type() {
    if (!typewriterElement) return;
    if (charIndex < textArray[textArrayIndex].length) {
        typewriterElement.textContent += textArray[textArrayIndex].charAt(charIndex);
        charIndex++;
        setTimeout(type, typingDelay);
    } else {
        setTimeout(erase, newTextDelay);
    }
}

function erase() {
    if (!typewriterElement) return;
    if (charIndex > 0) {
        typewriterElement.textContent = textArray[textArrayIndex].substring(0, charIndex - 1);
        charIndex--;
        setTimeout(erase, erasingDelay);
    } else {
        textArrayIndex++;
        if (textArrayIndex >= textArray.length) textArrayIndex = 0;
        setTimeout(type, typingDelay + 1100);
    }
}

document.addEventListener("DOMContentLoaded", function() {
    if (typewriterElement && textArray.length) {
        setTimeout(type, newTextDelay + 250);
    }
    init3DBackground();
    init3DTilt();
    initScrollReveal();
    initSkillsHorizontalScroll();
});

// Active Navigation Link on Scroll
const sections = document.querySelectorAll('section, header');
const navItems = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= (sectionTop - sectionHeight / 3)) {
            current = section.getAttribute('id');
        }
    });

    navItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('href').includes(current)) {
            item.classList.add('active');
        }
    });
});

// 3D Particle & Geometry Background (Three.js)
function createParticleTexture() {
    const size = 64;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    const gradient = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
    gradient.addColorStop(0.35, 'rgba(255, 255, 255, 0.7)');
    gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, size, size);
    return new THREE.CanvasTexture(canvas);
}

function init3DBackground() {
    const canvas = document.getElementById('bg-3d-canvas');
    if (!canvas || typeof THREE === 'undefined') return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
        60,
        window.innerWidth / window.innerHeight,
        0.1,
        100
    );
    camera.position.z = 12;

    const renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance'
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);

    // 3D Particle Field
    const isMobile = window.innerWidth < 768;
    const particleCount = isMobile ? 320 : 750;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    const palette = [
        new THREE.Color('#38bdf8'),
        new THREE.Color('#818cf8'),
        new THREE.Color('#c084fc')
    ];

    for (let i = 0; i < particleCount; i++) {
        const i3 = i * 3;
        positions[i3] = (Math.random() - 0.5) * 34;
        positions[i3 + 1] = (Math.random() - 0.5) * 30;
        positions[i3 + 2] = (Math.random() - 0.5) * 20;

        const color = palette[i % palette.length];
        colors[i3] = color.r;
        colors[i3 + 1] = color.g;
        colors[i3 + 2] = color.b;
    }

    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particleMaterial = new THREE.PointsMaterial({
        size: isMobile ? 0.22 : 0.18,
        map: createParticleTexture(),
        vertexColors: true,
        transparent: true,
        opacity: 0.75,
        depthWrite: false,
        blending: THREE.AdditiveBlending
    });

    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);

    // Floating 3D Geometric Objects
    const shapesGroup = new THREE.Group();
    scene.add(shapesGroup);

    const icoGroup = new THREE.Group();
    const icoOuter = new THREE.Mesh(
        new THREE.IcosahedronGeometry(2.3, 1),
        new THREE.MeshBasicMaterial({
            color: '#38bdf8',
            wireframe: true,
            transparent: true,
            opacity: 0.16
        })
    );
    const icoInner = new THREE.Mesh(
        new THREE.IcosahedronGeometry(1.45, 0),
        new THREE.MeshBasicMaterial({
            color: '#818cf8',
            wireframe: true,
            transparent: true,
            opacity: 0.22
        })
    );
    icoGroup.add(icoOuter, icoInner);
    icoGroup.position.set(isMobile ? 0 : 4.8, isMobile ? 2.6 : 0.6, -2.5);
    shapesGroup.add(icoGroup);

    const torusMesh = new THREE.Mesh(
        new THREE.TorusKnotGeometry(1.4, 0.38, 80, 14),
        new THREE.MeshBasicMaterial({
            color: '#c084fc',
            wireframe: true,
            transparent: true,
            opacity: 0.12
        })
    );
    torusMesh.position.set(isMobile ? -1.8 : -5.2, -3.4, -4);
    shapesGroup.add(torusMesh);

    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
    if (!prefersReducedMotion) {
        window.addEventListener('pointermove', (e) => {
            mouse.targetX = (e.clientX / window.innerWidth - 0.5) * 2;
            mouse.targetY = (e.clientY / window.innerHeight - 0.5) * 2;
        }, { passive: true });
    }

    window.addEventListener('resize', () => {
        const width = window.innerWidth;
        const height = window.innerHeight;
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.setSize(width, height);
    });

    if (prefersReducedMotion) {
        renderer.render(scene, camera);
        return;
    }

    const clock = new THREE.Clock();
    function animate() {
        requestAnimationFrame(animate);
        const elapsed = clock.getElapsedTime();

        mouse.x += (mouse.targetX - mouse.x) * 0.05;
        mouse.y += (mouse.targetY - mouse.y) * 0.05;

        const scrollFactor = window.scrollY / Math.max(document.body.scrollHeight - window.innerHeight, 1);

        particles.rotation.y = elapsed * 0.035 + mouse.x * 0.15;
        particles.rotation.x = mouse.y * 0.08 + scrollFactor * 0.4;

        icoOuter.rotation.x = elapsed * 0.18;
        icoOuter.rotation.y = elapsed * 0.24;
        icoInner.rotation.x = -elapsed * 0.25;
        icoInner.rotation.z = elapsed * 0.2;
        icoGroup.position.y = (window.innerWidth < 768 ? 2.6 : 0.6) + Math.sin(elapsed * 0.8) * 0.35 - scrollFactor * 3.5;

        torusMesh.rotation.x = elapsed * 0.14;
        torusMesh.rotation.y = elapsed * 0.2;
        torusMesh.position.y = -3.4 + Math.cos(elapsed * 0.7) * 0.3 + scrollFactor * 4.5;

        camera.position.x = mouse.x * 0.6;
        camera.position.y = -mouse.y * 0.4;
        camera.lookAt(0, 0, 0);

        renderer.render(scene, camera);
    }

    animate();
}

// Interactive 3D Mouse Tilt & Spotlight Glow
function init3DTilt() {
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!canHover || prefersReducedMotion) return;

    const tiltElements = document.querySelectorAll('.phone-frame, .about-phone, .skill-card, .project-card, .resume-card');
    tiltElements.forEach((el) => {
        const isPhone = el.classList.contains('phone-frame') || el.classList.contains('about-phone');
        const maxTilt = isPhone ? 9 : 11;
        const scale = isPhone ? 1.02 : 1.03;

        el.addEventListener('mousemove', (e) => {
            const rect = el.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            el.style.setProperty('--mouse-x', `${x}px`);
            el.style.setProperty('--mouse-y', `${y}px`);

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = ((centerY - y) / centerY) * maxTilt;
            const rotateY = ((x - centerX) / centerX) * maxTilt;

            el.style.transform = `perspective(950px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(${scale}, ${scale}, ${scale})`;
        });

        el.addEventListener('mouseleave', () => {
            el.style.transform = '';
        });
    });
}

// Smooth Scroll Reveal Animations
function initScrollReveal() {
    const revealTargets = document.querySelectorAll(
        '.section-title, .skills-category-title, .about-image-container, .about-text, .resume-card, .skill-card, .project-card, .contact-container'
    );

    if (!revealTargets.length) return;

    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        revealTargets.forEach((el) => el.classList.add('is-visible'));
        return;
    }

    revealTargets.forEach((el) => el.classList.add('reveal'));

    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                obs.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12,
        rootMargin: '0px 0px -30px 0px'
    });

    revealTargets.forEach((el) => observer.observe(el));
}

// Horizontal Drag & Button Controls for Skills Carousels
function initSkillsHorizontalScroll() {
    const categories = document.querySelectorAll('.skills-category');
    if (!categories.length) return;

    categories.forEach((category) => {
        const title = category.querySelector('.skills-category-title');
        const grid = category.querySelector('.skills-grid');
        if (!title || !grid) return;

        // Wrap title + prev/next buttons in header row
        const header = document.createElement('div');
        header.className = 'skills-category-header';
        title.parentNode.insertBefore(header, title);
        header.appendChild(title);

        const navBtns = document.createElement('div');
        navBtns.className = 'skills-nav-btns';

        const prevBtn = document.createElement('button');
        prevBtn.type = 'button';
        prevBtn.className = 'skills-nav-btn';
        prevBtn.setAttribute('aria-label', 'Cuộn sang trái');
        prevBtn.innerHTML = '<i class="ph ph-caret-left"></i>';

        const nextBtn = document.createElement('button');
        nextBtn.type = 'button';
        nextBtn.className = 'skills-nav-btn';
        nextBtn.setAttribute('aria-label', 'Cuộn sang phải');
        nextBtn.innerHTML = '<i class="ph ph-caret-right"></i>';

        navBtns.append(prevBtn, nextBtn);
        header.appendChild(navBtns);

        const updateNavState = () => {
            const hasOverflow = grid.scrollWidth > grid.clientWidth + 4;
            navBtns.style.display = hasOverflow ? 'flex' : 'none';
            if (!hasOverflow) return;
            prevBtn.disabled = grid.scrollLeft <= 2;
            nextBtn.disabled = grid.scrollLeft + grid.clientWidth >= grid.scrollWidth - 2;
        };

        prevBtn.addEventListener('click', () => {
            const step = Math.max(grid.clientWidth * 0.65, 220);
            grid.scrollBy({ left: -step, behavior: 'smooth' });
        });

        nextBtn.addEventListener('click', () => {
            const step = Math.max(grid.clientWidth * 0.65, 220);
            grid.scrollBy({ left: step, behavior: 'smooth' });
        });

        grid.addEventListener('scroll', updateNavState, { passive: true });
        window.addEventListener('resize', updateNavState);
        requestAnimationFrame(updateNavState);

        // Mouse drag-to-scroll on desktop
        let isDown = false;
        let startX = 0;
        let scrollLeftStart = 0;

        grid.addEventListener('mousedown', (e) => {
            if (e.button !== 0 || grid.scrollWidth <= grid.clientWidth + 4) return;
            isDown = true;
            startX = e.pageX - grid.offsetLeft;
            scrollLeftStart = grid.scrollLeft;
            grid.classList.add('is-dragging');
        });

        window.addEventListener('mouseup', () => {
            if (!isDown) return;
            isDown = false;
            grid.classList.remove('is-dragging');
        });

        grid.addEventListener('mousemove', (e) => {
            if (!isDown) return;
            e.preventDefault();
            const x = e.pageX - grid.offsetLeft;
            const walk = (x - startX) * 1.3;
            grid.scrollLeft = scrollLeftStart - walk;
        });
    });
}
