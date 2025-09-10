// Mobile Navigation Toggle
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');

navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    
    // Animate hamburger menu
    const bars = navToggle.querySelectorAll('.bar');
    bars.forEach((bar, index) => {
        if (navMenu.classList.contains('active')) {
            if (index === 0) {
                bar.style.transform = 'rotate(45deg) translate(5px, 5px)';
            } else if (index === 1) {
                bar.style.opacity = '0';
            } else {
                bar.style.transform = 'rotate(-45deg) translate(7px, -6px)';
            }
        } else {
            bar.style.transform = 'none';
            bar.style.opacity = '1';
        }
    });
});

// Close mobile menu when clicking on a link
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        
        // Reset hamburger menu
        const bars = navToggle.querySelectorAll('.bar');
        bars.forEach(bar => {
            bar.style.transform = 'none';
            bar.style.opacity = '1';
        });
    });
});

// Enhanced smooth scrolling for navigation links, logo, and anchor buttons
const allNavLinks = document.querySelectorAll('.nav-link, .logo-link, .btn-secondary[href^="#"]');
allNavLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const navbar = document.querySelector('.navbar');
            const navbarHeight = navbar ? navbar.offsetHeight : 80;
            const headerOffset = navbarHeight + 20; // Add extra padding
            const elementPosition = targetSection.offsetTop;
            const offsetPosition = elementPosition - headerOffset;
            
            // Smooth scroll animation
            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
            
            // Add active state animation
            allNavLinks.forEach(navLink => navLink.classList.remove('active'));
            link.classList.add('active');
            
            // Remove active state after animation
            setTimeout(() => {
                link.classList.remove('active');
            }, 1000);
        }
    });
});

// Navbar background on scroll and scroll-spy
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    
    // Update navbar background
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(13, 13, 13, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 255, 68, 0.1)';
    } else {
        navbar.style.background = 'rgba(13, 13, 13, 0.95)';
        navbar.style.boxShadow = 'none';
    }
    
    // Scroll-spy functionality
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let currentSection = '';
    const navbarHeight = navbar ? navbar.offsetHeight : 80;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop - navbarHeight - 50;
        const sectionHeight = section.offsetHeight;
        
        if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
            currentSection = section.getAttribute('id');
        }
    });
    
    // Update active nav link
    navLinks.forEach(link => {
        link.classList.remove('current-section');
        if (link.getAttribute('href') === '#' + currentSection) {
            link.classList.add('current-section');
        }
    });
});

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for scroll animations
const animatedElements = document.querySelectorAll('.category-card, .feature-card, .partner-logo');
animatedElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Enhanced mouse image floating animation
const mouseImage = document.querySelector('.mouse-img');
if (mouseImage) {
    let floatDirection = 1;
    setInterval(() => {
        const currentTransform = mouseImage.style.transform || 'translateY(0px)';
        const currentY = parseInt(currentTransform.match(/translateY\((-?\d+)px\)/) || [0, 0])[1];
        const newY = currentY + (floatDirection * 1);
        
        if (Math.abs(newY) > 5) {
            floatDirection *= -1;
        }
        
        mouseImage.style.transform = `translateY(${newY}px) translateZ(0)`;
    }, 150);
}

// Smooth reveal animations for sections
const sections = document.querySelectorAll('section');
const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

sections.forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(20px)';
    section.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    sectionObserver.observe(section);
});

// Add gaming-themed cursor effects
document.addEventListener('mousemove', (e) => {
    const cursor = document.querySelector('.custom-cursor');
    if (!cursor) {
        const cursorElement = document.createElement('div');
        cursorElement.className = 'custom-cursor';
        cursorElement.style.cssText = `
            position: fixed;
            width: 20px;
            height: 20px;
            background: rgba(0, 255, 68, 0.3);
            border: 2px solid var(--primary-color);
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
            transition: all 0.1s ease;
            mix-blend-mode: difference;
        `;
        document.body.appendChild(cursorElement);
    }
    
    const cursorEl = document.querySelector('.custom-cursor');
    if (cursorEl) {
        cursorEl.style.left = e.clientX - 10 + 'px';
        cursorEl.style.top = e.clientY - 10 + 'px';
    }
});

// Enhanced hover effects for interactive elements
const interactiveElements = document.querySelectorAll('a, button, .category-card, .feature-card');
interactiveElements.forEach(element => {
    element.addEventListener('mouseenter', () => {
        const cursor = document.querySelector('.custom-cursor');
        if (cursor) {
            cursor.style.transform = 'scale(1.5)';
            cursor.style.background = 'rgba(0, 255, 68, 0.5)';
        }
    });
    
    element.addEventListener('mouseleave', () => {
        const cursor = document.querySelector('.custom-cursor');
        if (cursor) {
            cursor.style.transform = 'scale(1)';
            cursor.style.background = 'rgba(0, 255, 68, 0.3)';
        }
    });
});
