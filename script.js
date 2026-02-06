/* ============================================
   MRMANUEL STUDIOS - JAVASCRIPT
   ============================================ */

// Global Variables
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');
const scrollToTopBtn = document.getElementById('scrollToTop');
const contactForm = document.getElementById('contactForm');

/* ============================================
   NAVIGATION MENU TOGGLE
   ============================================ */

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close menu when a link is clicked
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-container')) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }
});

/* ============================================
   SCROLL TO TOP BUTTON
   ============================================ */

window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
        scrollToTopBtn.classList.add('show');
    } else {
        scrollToTopBtn.classList.remove('show');
    }
});

scrollToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

/* ============================================
   SCROLL-BASED ANIMATIONS
   ============================================ */

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('scroll-fade-in');
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe service cards - start visible, add subtle entrance animation
const serviceCards = document.querySelectorAll('.service-card');
serviceCards.forEach((card, index) => {
    card.style.opacity = '1'; // Ensure visible by default
});

// Observe gallery items
const galleryItems = document.querySelectorAll('.gallery-item');
galleryItems.forEach((item, index) => {
    item.style.opacity = '1'; // Ensure visible by default
});

// Observe event badges
const eventBadges = document.querySelectorAll('.event-badge');
eventBadges.forEach((badge, index) => {
    badge.style.opacity = '1'; // Ensure visible by default
});

// Observe pricing cards - start visible
const pricingCards = document.querySelectorAll('.pricing-card');
pricingCards.forEach((card, index) => {
    card.style.opacity = '1'; // Ensure visible by default
});

// Observe about section content
const aboutContent = document.querySelectorAll('.about-content > div');
aboutContent.forEach((content, index) => {
    observer.observe(content);
});

/* ============================================
   COUNTER ANIMATION
   ============================================ */

function animateCounter(element, target, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 50);
    let current = start;

    const updateCounter = () => {
        current += increment;
        if (current < target) {
            element.textContent = Math.floor(current);
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target;
        }
    };

    updateCounter();
}

/* ============================================
   CONTACT FORM HANDLING
   ============================================ */

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const eventType = document.getElementById('eventType').value;
    const message = document.getElementById('message').value;

    // Validate form
    if (!name || !email || !eventType || !message) {
        showNotification('Please fill in all fields', 'error');
        return;
    }

    // Create WhatsApp message
    const whatsappMessage = `Hello MrManuel Studios! I would like to inquire about your services.\n\nName: ${name}\nEmail: ${email}\nEvent Type: ${eventType}\nMessage: ${message}`;
    const whatsappURL = `https://wa.me/233533927609?text=${encodeURIComponent(whatsappMessage)}`;

    // Show success message
    showNotification('Message sent! Opening WhatsApp...', 'success');

    // Reset form
    contactForm.reset();

    // Redirect to WhatsApp after a short delay
    setTimeout(() => {
        window.open(whatsappURL, '_blank');
    }, 1000);
});

/* ============================================
   NOTIFICATION SYSTEM
   ============================================ */

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span>${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;

    // Add styles if not already in CSS
    if (!document.getElementById('notification-styles')) {
        const style = document.createElement('style');
        style.id = 'notification-styles';
        style.textContent = `
            .notification {
                position: fixed;
                top: 100px;
                right: 20px;
                background: white;
                padding: 1rem 1.5rem;
                border-radius: 8px;
                box-shadow: 0 5px 20px rgba(0, 0, 0, 0.2);
                animation: slideInRight 0.4s ease;
                z-index: 2000;
            }

            .notification-content {
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 1rem;
            }

            .notification-success {
                border-left: 4px solid #4caf50;
            }

            .notification-success span {
                color: #4caf50;
                font-weight: 600;
            }

            .notification-error {
                border-left: 4px solid #f44336;
            }

            .notification-error span {
                color: #f44336;
                font-weight: 600;
            }

            .notification-info {
                border-left: 4px solid #2196f3;
            }

            .notification-info span {
                color: #2196f3;
                font-weight: 600;
            }

            .notification-close {
                background: none;
                border: none;
                font-size: 1.5rem;
                cursor: pointer;
                color: #999;
                transition: color 0.3s;
            }

            .notification-close:hover {
                color: #333;
            }

            @keyframes slideInRight {
                from {
                    transform: translateX(400px);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
        `;
        document.head.appendChild(style);
    }

    document.body.appendChild(notification);

    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        notification.remove();
    });

    // Auto remove after 4 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.remove();
        }
    }, 4000);
}

/* ============================================
   SMOOTH SCROLL BEHAVIOR
   ============================================ */

// Enhanced smooth scrolling for navigation links
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        if (href.startsWith('#')) {
            e.preventDefault();
            const targetId = href.substring(1);
            const targetElement = document.getElementById(targetId);

            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        }
    });
});

/* ============================================
   PARALLAX SCROLL EFFECT
   ============================================ */

// Only apply parallax to hero background - removed about-image to prevent overflow issues
const parallaxElements = document.querySelectorAll('.hero-background');

window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;

    parallaxElements.forEach(element => {
        const parentSection = element.closest('section');
        const sectionTop = parentSection.offsetTop;
        const sectionHeight = parentSection.offsetHeight;
        const windowHeight = window.innerHeight;

        // Only apply parallax when section is in view
        if (scrolled + windowHeight > sectionTop && scrolled < sectionTop + sectionHeight) {
            const yPos = (scrolled - sectionTop) * 0.3;
            element.style.transform = `translateY(${yPos}px)`;
        }
    });
});

/* ============================================
   TYPING ANIMATION
   ============================================ */

function typeText(element, text, speed = 50) {
    let index = 0;
    element.textContent = '';

    function type() {
        if (index < text.length) {
            element.textContent += text.charAt(index);
            index++;
            setTimeout(type, speed);
        }
    }

    type();
}

/* ============================================
   IMAGE LAZY LOADING ENHANCEMENT
   ============================================ */

if ('IntersectionObserver' in window) {
    const lazyImages = document.querySelectorAll('img[loading="lazy"]');

    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.src; // Trigger load
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });

    lazyImages.forEach(img => {
        imageObserver.observe(img);
    });
} else {
    // Fallback for browsers that don't support IntersectionObserver
    const lazyImages = document.querySelectorAll('img[loading="lazy"]');
    lazyImages.forEach(img => {
        img.loading = 'auto';
    });
}

/* ============================================
   GALLERY LIGHTBOX (CLICK FUNCTIONALITY)
   ============================================ */

function initGalleryLightbox() {
    const galleryItems = document.querySelectorAll('.gallery-item img');

    galleryItems.forEach(img => {
        img.style.cursor = 'pointer';
        img.addEventListener('click', () => {
            openLightbox(img.src, img.alt);
        });
    });
}

function openLightbox(imageSrc, imageAlt) {
    // Create modal if it doesn't exist
    let modal = document.getElementById('lightbox-modal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'lightbox-modal';
        modal.className = 'modal';
        modal.innerHTML = `
            <div class="modal-content">
                <button class="modal-close" onclick="closeLightbox()">&times;</button>
                <img id="lightbox-image" src="" alt="" />
            </div>
        `;
        document.body.appendChild(modal);
    }

    const lightboxImage = document.getElementById('lightbox-image');
    lightboxImage.src = imageSrc;
    lightboxImage.alt = imageAlt;

    modal.classList.add('show');

    // Close on background click
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeLightbox();
        }
    });

    // Close on ESC key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeLightbox();
        }
    });
}

function closeLightbox() {
    const modal = document.getElementById('lightbox-modal');
    if (modal) {
        modal.classList.remove('show');
    }
}

// Initialize lightbox on page load
document.addEventListener('DOMContentLoaded', initGalleryLightbox);

/* ============================================
   CURSOR RIPPLE EFFECT
   ============================================ */

function createRipple(event) {
    const button = event.currentTarget;
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;

    const ripple = document.createElement('span');
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.classList.add('ripple');

    // Add ripple styles if not already in CSS
    if (!document.getElementById('ripple-styles')) {
        const style = document.createElement('style');
        style.id = 'ripple-styles';
        style.textContent = `
            .btn {
                position: relative;
                overflow: hidden;
            }

            .ripple {
                position: absolute;
                border-radius: 50%;
                background: rgba(255, 255, 255, 0.6);
                transform: scale(0);
                animation: ripple-animation 0.6s ease-out;
                pointer-events: none;
            }

            @keyframes ripple-animation {
                to {
                    transform: scale(4);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }

    button.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
}

// Add ripple effect to all buttons
const buttons = document.querySelectorAll('.btn');
buttons.forEach(button => {
    button.addEventListener('mousedown', createRipple);
});

/* ============================================
   ACTIVE NAV LINK INDICATOR
   ============================================ */

function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPosition = window.scrollY + 100;

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;

        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${section.id}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

window.addEventListener('scroll', updateActiveNavLink);

// Add styles for active nav link
if (!document.getElementById('active-nav-styles')) {
    const style = document.createElement('style');
    style.id = 'active-nav-styles';
    style.textContent = `
        .nav-link.active {
            color: var(--accent-gold);
        }

        .nav-link.active::after {
            width: 100%;
        }
    `;
    document.head.appendChild(style);
}

/* ============================================
   PAGE LOAD ANIMATION
   ============================================ */

window.addEventListener('load', () => {
    document.body.style.opacity = '1';
});

/* ============================================
   FORM INPUT ANIMATION
   ============================================ */

const formInputs = document.querySelectorAll('.form-group input, .form-group textarea, .form-group select');

formInputs.forEach(input => {
    input.addEventListener('focus', function () {
        this.parentElement.classList.add('focused');
    });

    input.addEventListener('blur', function () {
        if (!this.value) {
            this.parentElement.classList.remove('focused');
        }
    });
});

/* ============================================
   PERFORMANCE OPTIMIZATION
   ============================================ */

// Debounce function for scroll events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Applying debounce to scroll-heavy functions
const debouncedScroll = debounce(updateActiveNavLink, 50);
window.addEventListener('scroll', debouncedScroll);

/* ============================================
   MOBILE MENU AUTO-CLOSE ON LINK CLICK
   ============================================ */

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (navMenu.classList.contains('active')) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });
});

/* ============================================
   ENHANCE CONTACT BUTTONS
   ============================================ */

const contactLinks = document.querySelectorAll('.contact-link');

contactLinks.forEach(link => {
    if (link.href.startsWith('tel:') || link.href.startsWith('mailto:') || link.href.includes('wa.me')) {
        link.addEventListener('click', function (e) {
            // Allow default behavior for phone and WhatsApp
            console.log('Initiating contact via: ' + this.href);
        });
    }
});

/* ============================================
   INITIALIZATION
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    console.log('MrManuel Studios Website Loaded Successfully');
    updateActiveNavLink();

    // Initial animation triggers
    const aboutSection = document.querySelector('.about');
    if (aboutSection) {
        const aboutItems = aboutSection.querySelectorAll('.fade-in-left, .fade-in-right');
        aboutItems.forEach((item, index) => {
            setTimeout(() => {
                item.style.opacity = '1';
            }, 100 * (index + 1));
        });
    }
});

/* ============================================
   ERROR HANDLING & LOGGING
   ============================================ */

window.addEventListener('error', (event) => {
    console.error('An error occurred:', event.error);
});

// Log page performance
window.addEventListener('load', () => {
    if (window.performance && window.performance.timing) {
        const perfData = window.performance.timing;
        const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
        console.log('Page load time: ' + pageLoadTime + 'ms');
    }
});
