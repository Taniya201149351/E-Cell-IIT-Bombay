document.addEventListener('DOMContentLoaded', function() {
    
    // Smooth scrolling for scroll indicator
    const scrollIndicator = document.querySelector('.scroll-indicator');
    if (scrollIndicator) {
        scrollIndicator.addEventListener('click', function() {
            const nextSection = document.querySelector('.diagonal-section');
            if (nextSection) {
                nextSection.scrollIntoView({ 
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    }
    
    // Intersection Observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // Observe all sections for animation
    const sections = document.querySelectorAll('.diagonal-section, .icon-grid-section, .quote-section');
    sections.forEach(section => {
        observer.observe(section);
    });
    
    // Observe grid items for staggered animation
    const gridItems = document.querySelectorAll('.tip-item, .benefit-item, .effect-item, .icon-item');
    gridItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(30px)';
        item.style.transition = `all 0.6s ease ${index * 0.1}s`;
        
        const itemObserver = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, observerOptions);
        
        itemObserver.observe(item);
    });
    
    // Quote section animation
    const quoteSection = document.querySelector('.quote-section');
    if (quoteSection) {
        const quoteObserver = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const quoteContent = entry.target.querySelector('.quote-content');
                    quoteContent.style.opacity = '0';
                    quoteContent.style.transform = 'translateY(50px)';
                    quoteContent.style.transition = 'all 1s ease';
                    
                    setTimeout(() => {
                        quoteContent.style.opacity = '1';
                        quoteContent.style.transform = 'translateY(0)';
                    }, 300);
                }
            });
        }, { threshold: 0.3 });
        
        quoteObserver.observe(quoteSection);
    }
    
    // Parallax effect for hero section elements
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.moon, .stars .star');
        
        parallaxElements.forEach((element, index) => {
            const speed = 0.5 + (index * 0.1);
            const yPos = -(scrolled * speed);
            element.style.transform = `translateY(${yPos}px)`;
        });
        
        // Hero content fade out on scroll
        const heroContent = document.querySelector('.hero-content');
        if (heroContent) {
            const opacity = Math.max(0, 1 - (scrolled / window.innerHeight));
            heroContent.style.opacity = opacity;
        }
    });
    
    // Enhanced hover effects for icon items
    const iconItems = document.querySelectorAll('.icon-item');
    iconItems.forEach(item => {
        const iconWrapper = item.querySelector('.icon-wrapper');
        
        item.addEventListener('mouseenter', function() {
            iconWrapper.style.transform = 'scale(1.15) rotate(5deg)';
            iconWrapper.style.boxShadow = '0 12px 50px rgba(96, 165, 250, 0.5)';
        });
        
        item.addEventListener('mouseleave', function() {
            iconWrapper.style.transform = 'scale(1) rotate(0deg)';
            iconWrapper.style.boxShadow = '0 4px 20px rgba(96, 165, 250, 0.2)';
        });
    });
    
    // Interactive star field
    function createStarField() {
        const starsContainer = document.querySelector('.stars');
        const numStars = 20;
        
        for (let i = 0; i < numStars; i++) {
            const star = document.createElement('div');
            star.className = 'star';
            star.style.position = 'absolute';
            star.style.width = Math.random() * 3 + 2 + 'px';
            star.style.height = star.style.width;
            star.style.left = Math.random() * 100 + '%';
            star.style.top = Math.random() * 100 + '%';
            star.style.animationDelay = Math.random() * 3 + 's';
            star.style.animationDuration = (Math.random() * 2 + 2) + 's';
            
            starsContainer.appendChild(star);
        }
    }
    
    // Initialize star field
    createStarField();
    
    // Add click interaction to ZZZ elements
    const zzzElements = document.querySelectorAll('.zzz .z');
    zzzElements.forEach((z, index) => {
        z.addEventListener('click', function() {
            this.style.color = '#FFD700';
            this.style.transform = 'scale(1.5) rotate(360deg)';
            this.style.transition = 'all 0.5s ease';
            
            setTimeout(() => {
                this.style.color = '#60A5FA';
                this.style.transform = 'scale(1) rotate(0deg)';
            }, 1000);
        });
    });
    
    // Add breathing animation to sleeping figure
    const sleepingFigure = document.querySelector('.sleeping-figure');
    if (sleepingFigure) {
        setInterval(() => {
            sleepingFigure.style.transform = 'translateX(-50%) scale(1.02)';
            setTimeout(() => {
                sleepingFigure.style.transform = 'translateX(-50%) scale(1)';
            }, 2000);
        }, 4000);
    }
    
    // Quote typing effect
    const quoteText = document.querySelector('blockquote');
    if (quoteText) {
        const originalText = quoteText.textContent;
        quoteText.textContent = '';
        
        const quoteObserver = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    typeText(quoteText, originalText, 50);
                    quoteObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        quoteObserver.observe(quoteText);
    }
    
    function typeText(element, text, speed) {
        let i = 0;
        const timer = setInterval(() => {
            element.textContent += text.charAt(i);
            i++;
            if (i > text.length) {
                clearInterval(timer);
            }
        }, speed);
    }
    
    // Add ripple effect to buttons and interactive elements
    function createRipple(event) {
        const element = event.currentTarget;
        const circle = document.createElement('span');
        const diameter = Math.max(element.clientWidth, element.clientHeight);
        const radius = diameter / 2;
        
        circle.style.width = circle.style.height = `${diameter}px`;
        circle.style.left = `${event.clientX - element.offsetLeft - radius}px`;
        circle.style.top = `${event.clientY - element.offsetTop - radius}px`;
        circle.classList.add('ripple');
        
        const ripple = element.getElementsByClassName('ripple')[0];
        if (ripple) {
            ripple.remove();
        }
        
        element.appendChild(circle);
        
        setTimeout(() => {
            circle.remove();
        }, 600);
    }
    
    // Add ripple effect to scroll indicator
    if (scrollIndicator) {
        scrollIndicator.addEventListener('click', createRipple);
    }
    
    // Add CSS for ripple effect
    const rippleStyles = `
        .ripple {
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.3);
            transform: scale(0);
            animation: ripple-animation 0.6s linear;
            pointer-events: none;
        }
        
        @keyframes ripple-animation {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
        
        .animate-in {
            animation: slideInUp 0.8s ease forwards;
        }
        
        @keyframes slideInUp {
            from {
                opacity: 0;
                transform: translateY(50px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
    `;
    
    const styleSheet = document.createElement('style');
    styleSheet.textContent = rippleStyles;
    document.head.appendChild(styleSheet);
});
