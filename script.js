// DOM Elements
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

// Mobile Navigation Toggle
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Navbar scroll effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Smooth scrolling for anchor links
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

// Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animated');
        }
    });
}, observerOptions);

// Add animation class to elements and observe them
const animateElements = document.querySelectorAll('.service-card, .about-text > div, .social-link, .professional-link, .film-item, .film-title, .film-card');
animateElements.forEach(el => {
    el.classList.add('animate-on-scroll');
    observer.observe(el);
});


// Text animation for hero title
const animateText = () => {
    const textElements = document.querySelectorAll('.animate-text');
    textElements.forEach((element, index) => {
        setTimeout(() => {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, index * 200);
    });
};

// Initialize animations when page loads
window.addEventListener('load', () => {
    animateText();
});

// Image lazy loading
const images = document.querySelectorAll('img');
const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            img.style.opacity = '1';
            img.style.transform = 'scale(1)';
            imageObserver.unobserve(img);
        }
    });
});

images.forEach(img => {
    img.style.opacity = '0';
    img.style.transform = 'scale(0.8)';
    img.style.transition = 'all 0.6s ease';
    imageObserver.observe(img);
});

// Hover effects for service cards
const serviceCards = document.querySelectorAll('.service-card');
serviceCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0) scale(1)';
    });
});

// Dynamic typing effect for hero subtitle
const typeWriter = (element, text, speed = 100) => {
    let i = 0;
    element.innerHTML = '';
    
    const timer = setInterval(() => {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
        } else {
            clearInterval(timer);
        }
    }, speed);
};

// Initialize typing effect
setTimeout(() => {
    const subtitle = document.querySelector('.hero-subtitle');
    if (subtitle) {
        const originalText = subtitle.textContent;
        typeWriter(subtitle, originalText, 80);
    }
}, 1000);

// Scroll progress indicator
const createScrollProgress = () => {
    const progressBar = document.createElement('div');
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 0%;
        height: 3px;
        background: linear-gradient(90deg, #e74c3c, #3498db);
        z-index: 9999;
        transition: width 0.1s ease;
    `;
    document.body.appendChild(progressBar);
    
    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset;
        const docHeight = document.body.offsetHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        progressBar.style.width = scrollPercent + '%';
    });
};

// Initialize scroll progress
createScrollProgress();

// Add floating animation to social links
const socialLinks = document.querySelectorAll('.social-link, .professional-link');
socialLinks.forEach((link, index) => {
    link.style.animationDelay = `${index * 0.1}s`;
    link.classList.add('float-animation');
});

// Add CSS for floating animation
const style = document.createElement('style');
style.textContent = `
    .float-animation {
        animation: float 3s ease-in-out infinite;
    }
    
    @keyframes float {
        0%, 100% {
            transform: translateY(0px);
        }
        50% {
            transform: translateY(-5px);
        }
    }
    
    .service-card {
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    }
    
    .brand-item {
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    }
`;
document.head.appendChild(style);

// Performance optimization: Throttle scroll events
const throttle = (func, limit) => {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
};

// Apply throttling to scroll events
window.addEventListener('scroll', throttle(() => {
    // Scroll-based animations here
}, 16)); // ~60fps

// Add click analytics (placeholder for future implementation)
const trackClick = (element, action) => {
    element.addEventListener('click', () => {
        console.log(`User clicked: ${action}`);
        // Add analytics tracking here
    });
};

// Track important clicks
trackClick(document.querySelector('.btn-primary'), 'Book Me CTA');
trackClick(document.querySelector('.btn-secondary'), 'Learn More CTA');
socialLinks.forEach(link => {
    trackClick(link, `Social Link: ${link.textContent.trim()}`);
});

// Preload critical images
const preloadImages = () => {
    const imageUrls = [
        'https://via.placeholder.com/500x600/2c3e50/ffffff?text=Chad+Mathew',
        'https://via.placeholder.com/300x400/34495e/ffffff?text=Corporate',
        'https://via.placeholder.com/300x400/e74c3c/ffffff?text=Fitness',
        'https://via.placeholder.com/300x400/3498db/ffffff?text=Lifestyle',
        'https://via.placeholder.com/300x400/27ae60/ffffff?text=Headshot'
    ];
    
    imageUrls.forEach(url => {
        const img = new Image();
        img.src = url;
    });
};

// Initialize preloading
preloadImages();

// Add error handling for images
images.forEach(img => {
    img.addEventListener('error', () => {
        img.style.display = 'none';
        console.log(`Failed to load image: ${img.src}`);
    });
});

// Initialize all features when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    console.log('Chad Mathew website loaded successfully!');
    
    // Contact form functionality with validation
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const subject = document.getElementById('subject').value.trim();
            const message = document.getElementById('message').value.trim();
            
            // Validate required fields
            if (!name || !email || !subject || !message) {
                // Show error message
                let errorMsg = contactForm.querySelector('.error-message');
                if (!errorMsg) {
                    errorMsg = document.createElement('div');
                    errorMsg.className = 'error-message';
                    errorMsg.style.cssText = `
                        background: linear-gradient(135deg, #dc3545, #c82333);
                        color: white;
                        padding: 15px 20px;
                        border-radius: 10px;
                        margin-top: 15px;
                        text-align: center;
                        box-shadow: 0 4px 15px rgba(220, 53, 69, 0.3);
                        animation: slideIn 0.3s ease-out;
                    `;
                    contactForm.appendChild(errorMsg);
                }
                
                errorMsg.innerHTML = `
                    <strong>⚠️ Please fill in all required fields!</strong><br>
                    <small>Name, Email, Subject, and Message are all required.</small>
                `;
                
                // Remove error message after 5 seconds
                setTimeout(() => {
                    if (errorMsg) errorMsg.remove();
                }, 5000);
                
                return;
            }
            
            // Show loading state
            const submitBtn = contactForm.querySelector('.send-message-btn');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Opening Email Client...';
            submitBtn.disabled = true;
            
            // Compose email body
            const emailBody = `Hi Chad,

My name is ${name} and I'm reaching out regarding: ${subject}

${message}

Best regards,
${name}
Email: ${email}`;
            
            // Create mailto link with composed email
            const mailtoLink = `mailto:chad@chadmathew.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(emailBody)}`;
            
            // Open email client
            window.location.href = mailtoLink;
            
            // Show success message and reset form
            setTimeout(() => {
                submitBtn.textContent = '✓ Email Client Opened!';
                submitBtn.style.backgroundColor = '#28a745';
                
                // Remove any existing error messages
                const errorMsg = contactForm.querySelector('.error-message');
                if (errorMsg) errorMsg.remove();
                
                // Show success message
                const successMsg = document.createElement('div');
                successMsg.innerHTML = `
                    <div style="
                        background: linear-gradient(135deg, #28a745, #20c997);
                        color: white;
                        padding: 15px 20px;
                        border-radius: 10px;
                        margin-top: 15px;
                        text-align: center;
                        box-shadow: 0 4px 15px rgba(40, 167, 69, 0.3);
                        animation: slideIn 0.3s ease-out;
                    ">
                        <strong>✓ Success!</strong><br>
                        Your email client should now be open with your message pre-filled.<br>
                        <small>Simply click "Send" in your email client to deliver your message to Chad.</small>
                    </div>
                `;
                
                contactForm.appendChild(successMsg);
                
                // Reset form after delay
                setTimeout(() => {
                    contactForm.reset();
                    submitBtn.textContent = originalText;
                    submitBtn.style.backgroundColor = '';
                    submitBtn.disabled = false;
                    successMsg.remove();
                }, 5000);
            }, 1000);
        });
    }
});

let currentSlideIndex = 0;
const slides = document.querySelectorAll('.carousel-slide');
const dots = document.querySelectorAll('.dot');

function showSlide(index) {
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    
    slides[index].classList.add('active');
    dots[index].classList.add('active');
}

function changeSlide(direction) {
    currentSlideIndex += direction;
    
    if (currentSlideIndex >= slides.length) {
        currentSlideIndex = 0;
    } else if (currentSlideIndex < 0) {
        currentSlideIndex = slides.length - 1;
    }
    
    showSlide(currentSlideIndex);
}

function currentSlide(index) {
    currentSlideIndex = index - 1;
    showSlide(currentSlideIndex);
}

// Auto-advance carousel every 5 seconds
setInterval(() => {
    changeSlide(1);
}, 5000);

// Media Gallery interactions
document.addEventListener('DOMContentLoaded', () => {
    const featureImage = document.querySelector('.feature-image');
    const thumbsTrack = document.querySelector('.thumbs-track');
    const prevBtn = document.querySelector('.thumb-nav.prev');
    const nextBtn = document.querySelector('.thumb-nav.next');

    if (featureImage && thumbsTrack) {
        thumbsTrack.addEventListener('click', (e) => {
            const target = e.target;
            if (target && target.classList.contains('thumb')) {
                featureImage.src = target.src;
                featureImage.alt = target.alt || 'Featured media';
            }
        });
    }

    if (thumbsTrack && prevBtn && nextBtn) {
        const scrollAmount = () => Math.min(thumbsTrack.clientWidth * 0.8, 600);
        prevBtn.addEventListener('click', () => {
            thumbsTrack.scrollBy({ left: -scrollAmount(), behavior: 'smooth' });
        });
        nextBtn.addEventListener('click', () => {
            thumbsTrack.scrollBy({ left: scrollAmount(), behavior: 'smooth' });
        });
    }
});