// Respect the visitor's reduced-motion setting
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ===================================
// AUDIENCE SWITCHING FUNCTIONALITY
// ===================================

document.addEventListener('DOMContentLoaded', () => {
    // Get DOM elements
    const recruiterBtn = document.querySelector('[data-audience="recruiter"]');
    const clientBtn = document.querySelector('[data-audience="client"]');
    const recruiterPath = document.querySelector('[data-path="recruiter"]');
    const clientPath = document.querySelector('[data-path="client"]');
    const dynamicHeadline = document.getElementById('dynamicHeadline');
    
    // Headlines for each audience
    const headlines = {
        recruiter: 'Transforming healthcare data into enterprise-grade analytics platforms that drive strategic decision-making',
        client: 'Delivering governed analytics solutions that empower executive decision-making in complex healthcare environments'
    };
    
    // Current active path
    let activePath = null;
    
    // Function to switch audience view
    function switchAudience(audience) {
        if (activePath === audience) return;
        
        activePath = audience;
        
        // Update button states
        if (audience === 'recruiter') {
            recruiterBtn.classList.add('btn-primary');
            recruiterBtn.classList.remove('btn-secondary');
            clientBtn.classList.remove('btn-primary');
            clientBtn.classList.add('btn-secondary');
            recruiterBtn.setAttribute('aria-pressed', 'true');
            clientBtn.setAttribute('aria-pressed', 'false');
            
            // Show recruiter path, hide client path
            recruiterPath.classList.remove('hidden');
            clientPath.classList.add('hidden');
            
            // Update headline
            updateHeadline(headlines.recruiter);
        } else {
            clientBtn.classList.add('btn-primary');
            clientBtn.classList.remove('btn-secondary');
            recruiterBtn.classList.remove('btn-primary');
            recruiterBtn.classList.add('btn-secondary');
            clientBtn.setAttribute('aria-pressed', 'true');
            recruiterBtn.setAttribute('aria-pressed', 'false');
            
            // Show client path, hide recruiter path
            clientPath.classList.remove('hidden');
            recruiterPath.classList.add('hidden');
            
            // Update headline
            updateHeadline(headlines.client);
        }
        
        // Smooth scroll to content
        const targetSection = audience === 'recruiter' ? recruiterPath : clientPath;
        setTimeout(() => {
            const targetPosition = targetSection.getBoundingClientRect().top + window.pageYOffset - 80;
            window.scrollTo({
                top: targetPosition,
                behavior: prefersReducedMotion ? 'auto' : 'smooth'
            });
        }, 100);
    }
    
    // Function to update headline with subtle transition
    function updateHeadline(newText) {
        if (!dynamicHeadline) return;
        
        dynamicHeadline.style.opacity = '0';
        dynamicHeadline.style.transform = 'translateY(-10px)';
        
        dynamicHeadline.dataset.swapped = 'true'; // stops the typing effect
        dynamicHeadline.removeAttribute('aria-label');
        setTimeout(() => {
            dynamicHeadline.textContent = newText;
            dynamicHeadline.style.opacity = '1';
            dynamicHeadline.style.transform = 'translateY(0)';
        }, 200);
    }
    
    // Add headline transition styles
    if (dynamicHeadline) {
        dynamicHeadline.style.transition = 'opacity 300ms ease, transform 300ms ease';
    }
    
    // Event listeners
    if (recruiterBtn) {
        recruiterBtn.addEventListener('click', () => switchAudience('recruiter'));
    }
    
    if (clientBtn) {
        clientBtn.addEventListener('click', () => switchAudience('client'));
    }
    
    // Initialize with the recruiter view visible so content is readable without a click
    activePath = 'recruiter';
    if (recruiterPath) recruiterPath.classList.remove('hidden');
    if (clientPath) clientPath.classList.add('hidden');

    // Keep the footer year current
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();
});


// ===================================
// NAVBAR SCROLL EFFECT
// ===================================

document.addEventListener('DOMContentLoaded', () => {
    const navbar = document.getElementById('navbar');
    
    if (navbar) {
        const updateNavbar = () => navbar.classList.toggle('scrolled', window.scrollY > 50);
        window.addEventListener('scroll', updateNavbar, { passive: true });
        updateNavbar(); // correct state when the page loads already scrolled
    }
});


// ===================================
// ANIMATED NUMBER COUNTING
// ===================================

document.addEventListener('DOMContentLoaded', () => {
    const statNumbers = document.querySelectorAll('.stat-number[data-target]');
    // The real values are in the HTML; only animate when motion is welcome
    if (prefersReducedMotion || !('IntersectionObserver' in window)) return;
    statNumbers.forEach(el => { el.textContent = '0'; });
    
    const animateCount = (element) => {
        const target = parseInt(element.getAttribute('data-target'), 10);
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;
        
        const updateCount = () => {
            current += step;
            if (current < target) {
                element.textContent = Math.floor(current);
                requestAnimationFrame(updateCount);
            } else {
                element.textContent = target;
            }
        };
        
        updateCount();
    };
    
    // Use Intersection Observer to trigger animation when visible
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCount(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    statNumbers.forEach(stat => observer.observe(stat));
});


// ===================================
// SMOOTH SCROLL FOR ANCHOR LINKS
// ===================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href.length < 2) return;
        const target = document.querySelector(href);
        if (!target) return;
        e.preventDefault();
        target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
        if (target.hasAttribute('tabindex') || target.tabIndex >= 0) target.focus({ preventScroll: true });
    });
});


// ===================================
// INTERSECTION OBSERVER FOR ANIMATIONS
// ===================================

const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -80px 0px'
};

const observer = 'IntersectionObserver' in window ? new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions) : null;

// Observe all section blocks for fade-in effect
document.addEventListener('DOMContentLoaded', () => {
    const sections = document.querySelectorAll('.section-block');
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
        sections.forEach(section => section.classList.add('visible'));
        return;
    }
    // Each block fades in as it scrolls into view (the old cumulative delay made
    // lower sections wait more than a second before appearing)
    sections.forEach(section => observer.observe(section));
});


// ===================================
// CASE STUDY VISUAL PLACEHOLDERS
// ===================================

document.addEventListener('DOMContentLoaded', () => {
    const visualPlaceholders = document.querySelectorAll('.visual-placeholder');
    
    visualPlaceholders.forEach(placeholder => {
        // Add subtle hover effect
        placeholder.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.02)';
            this.style.transition = 'transform 0.3s ease';
        });
        
        placeholder.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
});


// ===================================
// CARD TILT EFFECT
// ===================================

document.addEventListener('DOMContentLoaded', () => {
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (prefersReducedMotion || !canHover) return;
    const cards = document.querySelectorAll('.skill-category, .service-card, .value-item, .engagement-item');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;
            
            this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
        });
    });
});


// ===================================
// TYPING EFFECT FOR HEADLINE (Optional enhancement)
// ===================================

document.addEventListener('DOMContentLoaded', () => {
    const headline = document.getElementById('dynamicHeadline');
    if (!headline) return;
    
    if (prefersReducedMotion) return;
    const originalText = headline.textContent.trim().replace(/\s+/g, ' ');
    headline.setAttribute('aria-label', originalText);
    headline.textContent = '';
    
    let i = 0;
    const typeSpeed = 30;
    
    function typeWriter() {
        if (headline.dataset.swapped) return; // headline was replaced by an audience switch
        if (i < originalText.length) {
            headline.textContent += originalText.charAt(i);
            i++;
            setTimeout(typeWriter, typeSpeed);
        }
    }
    
    // Start typing after a short delay
    setTimeout(typeWriter, 500);
});
