import { content } from './data.js';

let currentLang = localStorage.getItem('preferred_lang') || 'en';

function updateContent() {
    const elements = document.querySelectorAll('[data-key]');
    elements.forEach(el => {
        const key = el.getAttribute('data-key');
        if (content[currentLang] && content[currentLang][key]) {

            el.style.opacity = '0';
            setTimeout(() => {
                el.innerText = content[currentLang][key];
                el.style.opacity = '1';
            }, 200);
        }
    });

    const btn = document.getElementById('lang-toggle');
    if (btn) {
        btn.innerText = currentLang === 'en' ? 'தமிழ்' : 'English';
    }
    
    document.documentElement.lang = currentLang;
}

function initAnimations() {
    gsap.registerPlugin(ScrollTrigger);


    gsap.to('#hero-img', {
        scale: 1.1,
        duration: 20,
        repeat: -1,
        yoyo: true,
        ease: "linear"
    });

    const heroTimeline = gsap.timeline();
    heroTimeline
        .to('#hero-title', { opacity: 1, y: 0, duration: 1.2, ease: "power4.out", delay: 0.5 })
        .to('#hero-subtitle', { opacity: 1, y: 0, duration: 1, ease: "power3.out" }, "-=0.8")
        .to('#hero-cta', { opacity: 1, y: 0, duration: 1, ease: "power3.out" }, "-=0.8");


    const reveals = [
        { selector: '.reveal-up', y: 60 },
        { selector: '.reveal-left', x: -60 },
        { selector: '.reveal-right', x: 60 }
    ];

    reveals.forEach(rev => {
        document.querySelectorAll(rev.selector).forEach(el => {
            gsap.from(el, {
                scrollTrigger: {
                    trigger: el,
                    start: "top 85%",
                    toggleActions: "play none none none"
                },
                x: rev.x || 0,
                y: rev.y || 0,
                opacity: 0,
                duration: 1.2,
                ease: "power3.out"
            });
        });
    });


    gsap.from('.gallery-item', {
        scrollTrigger: {
            trigger: '#gallery',
            start: "top 70%"
        },
        y: 100,
        opacity: 0,
        duration: 1.5,
        stagger: 0.2,
        ease: "expo.out"
    });
}

function initNavbar() {
    const navbar = document.getElementById('navbar');
    
    const handleScroll = () => {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check


    const mobileBtn = document.getElementById('mobile-menu-btn');
    const closeBtn = document.getElementById('close-menu');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-nav-link');

    mobileBtn.addEventListener('click', () => {
        mobileMenu.classList.remove('translate-x-full');
        document.body.style.overflow = 'hidden';
    });

    const closeMenu = () => {
        mobileMenu.classList.add('translate-x-full');
        document.body.style.overflow = '';
    };

    closeBtn.addEventListener('click', closeMenu);
    mobileLinks.forEach(link => link.addEventListener('click', closeMenu));
}

function setupLanguageToggle() {
    const btn = document.getElementById('lang-toggle');
    btn.addEventListener('click', () => {
        currentLang = currentLang === 'en' ? 'ta' : 'en';
        localStorage.setItem('preferred_lang', currentLang);
        updateContent();
    });
}

document.addEventListener('DOMContentLoaded', () => {
    lucide.createIcons();
    initNavbar();
    initAnimations();
    setupLanguageToggle();
    updateContent(); 
    

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
});
