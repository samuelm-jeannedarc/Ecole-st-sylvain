/* ================================================
   ÉCOLE JEANNE D'ARC - JAVASCRIPT
   Language Toggle, Animations, and Interactions
   ================================================ */

// ============================================
// LANGUAGE TOGGLE FUNCTIONALITY
// ============================================

class LanguageManager {
    constructor() {
        this.currentLang = this.getSavedLanguage() || 'fr';
        this.langToggleBtn = document.getElementById('langToggle');
        this.init();
    }

    init() {
        this.setLanguage(this.currentLang);
        this.setupEventListeners();
    }

    getSavedLanguage() {
        return localStorage.getItem('schoolLanguage');
    }

    saveLanguage(lang) {
        localStorage.setItem('schoolLanguage', lang);
    }

    setLanguage(lang) {
        this.currentLang = lang;
        this.saveLanguage(lang);
        this.updatePageLanguage();
        this.updateToggleButton();
    }

    updatePageLanguage() {
        const allElements = document.querySelectorAll('[data-lang]');
        
        allElements.forEach(element => {
            if (element.getAttribute('data-lang') === this.currentLang) {
                element.style.display = '';
            } else {
                element.style.display = 'none';
            }
        });
    }

    updateToggleButton() {
        if (this.langToggleBtn) {
            this.langToggleBtn.textContent = this.currentLang === 'fr' ? 'FR / EN' : 'EN / FR';
            this.langToggleBtn.setAttribute('aria-label', 
                this.currentLang === 'fr' ? 'Basculer en anglais' : 'Switch to French'
            );
        }
    }

    toggleLanguage() {
        const newLang = this.currentLang === 'fr' ? 'en' : 'fr';
        this.setLanguage(newLang);
    }

    setupEventListeners() {
        if (this.langToggleBtn) {
            this.langToggleBtn.addEventListener('click', () => this.toggleLanguage());
        }
    }
}

// Initialize language manager when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    const langManager = new LanguageManager();
});

// ============================================
// SCROLL ANIMATIONS
// ============================================

class ScrollAnimationManager {
    constructor() {
        this.elements = document.querySelectorAll('.fade-in-on-scroll');
        this.init();
    }

    init() {
        if ('IntersectionObserver' in window) {
            this.setupIntersectionObserver();
        } else {
            this.fallbackAnimation();
        }
    }

    setupIntersectionObserver() {
        const options = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.animation = '';
                    observer.unobserve(entry.target);
                }
            });
        }, options);

        this.elements.forEach(element => {
            observer.observe(element);
        });
    }

    fallbackAnimation() {
        this.elements.forEach(element => {
            element.style.animation = '';
        });
    }
}

// Initialize scroll animations
document.addEventListener('DOMContentLoaded', () => {
    new ScrollAnimationManager();
});

// ============================================
// SMOOTH ANCHOR SCROLLING
// ============================================

function setupSmoothScrolling() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href === '#') {
                e.preventDefault();
                return;
            }

            const targetId = href.substring(1);
            const targetElement = document.getElementById(targetId);

            if (targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

document.addEventListener('DOMContentLoaded', setupSmoothScrolling);

// ============================================
// FORM HANDLING
// ============================================

class FormHandler {
    constructor() {
        this.form = document.getElementById('contactForm');
        if (this.form) {
            this.init();
        }
    }

    init() {
        this.form.addEventListener('submit', (e) => this.handleSubmit(e));
    }

    handleSubmit(e) {
        e.preventDefault();

        // Get form values
        const formData = {
            name: this.form.querySelector('#name').value.trim(),
            email: this.form.querySelector('#email').value.trim(),
            subject: this.form.querySelector('#subject').value.trim(),
            message: this.form.querySelector('#message').value.trim()
        };

        // Basic validation
        if (!this.validateForm(formData)) {
            this.showMessage('Veuillez remplir tous les champs correctement. / Please fill all fields correctly.', 'error');
            return;
        }

        // If form has an action attribute (like Formspree), let it submit normally
        if (this.form.action && this.form.action.includes('formspree')) {
            this.form.submit();
            return;
        }

        // Fallback: Show success message and create mailto link
        this.showMessage('Merci ! / Thank you! Redirecting to email...', 'success');
        
        setTimeout(() => {
            const mailtoLink = `mailto:contact@ecolejeannearc.fr?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`)}`;
            window.location.href = mailtoLink;
        }, 1000);
    }

    validateForm(data) {
        if (!data.name || !data.email || !data.subject || !data.message) {
            return false;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(data.email)) {
            return false;
        }

        return true;
    }

    showMessage(message, type) {
        const statusElement = document.getElementById('formStatus');
        if (statusElement) {
            statusElement.textContent = message;
            statusElement.className = `form-status ${type}`;
            
            if (type === 'success') {
                setTimeout(() => {
                    statusElement.className = 'form-status';
                }, 3000);
            }
        }
    }
}

// Initialize form handler
document.addEventListener('DOMContentLoaded', () => {
    new FormHandler();
});

// ============================================
// ACTIVE NAV LINK
// ============================================

function updateActiveNavLink() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link');

    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

document.addEventListener('DOMContentLoaded', updateActiveNavLink);
window.addEventListener('load', updateActiveNavLink);

// ============================================
// UTILITY FUNCTIONS
// ============================================

// Debounce function for performance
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

// Mobile menu toggle (if needed in future)
function setupMobileMenu() {
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        let lastScrollTop = 0;
        
        window.addEventListener('scroll', debounce(() => {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            
            if (scrollTop > 100 && scrollTop > lastScrollTop) {
                // Scrolling down - hide navbar
                navbar.style.top = '-100px';
            } else {
                // Scrolling up - show navbar
                navbar.style.top = '0';
            }
            
            lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
        }, 50));
    }
}

document.addEventListener('DOMContentLoaded', setupMobileMenu);

// ============================================
// ACCESSIBILITY ENHANCEMENTS
// ============================================

// Skip to content link functionality
function setupSkipLink() {
    const skipLink = document.querySelector('.skip-link');
    if (skipLink) {
        skipLink.addEventListener('click', (e) => {
            e.preventDefault();
            const mainContent = document.querySelector('main') || document.querySelector('.main-content');
            if (mainContent) {
                mainContent.tabIndex = -1;
                mainContent.focus();
            }
        });
    }
}

document.addEventListener('DOMContentLoaded', setupSkipLink);

// ============================================
// PRELOAD OPTIMIZATION
// ============================================

// Preload images for better performance
function preloadImages() {
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        if (img.src) {
            const newImg = new Image();
            newImg.src = img.src;
        }
    });
}

window.addEventListener('load', preloadImages);

// ============================================
// ANALYTICS HELPER (Optional)
// ============================================

function trackPageView() {
    const currentPage = window.location.pathname;
    const currentLang = localStorage.getItem('schoolLanguage') || 'fr';
    
    // This is just a helper function for future analytics integration
    console.log(`Page viewed: ${currentPage} (Language: ${currentLang})`);
}

document.addEventListener('DOMContentLoaded', trackPageView);
