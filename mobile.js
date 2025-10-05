// Mobile Navigation Enhancement
document.addEventListener('DOMContentLoaded', function() {
    console.log('Mobile script loaded');
    const mobileToggle = document.querySelector('.mobile-menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    const body = document.body;

    console.log('Mobile toggle found:', mobileToggle);
    console.log('Nav links found:', navLinks);

    if (mobileToggle && navLinks) {
        console.log('Adding click listener to mobile toggle');
        mobileToggle.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            console.log('Mobile toggle clicked');
            
            // Toggle active state
            mobileToggle.classList.toggle('active');
            navLinks.classList.toggle('mobile-active');
            
            console.log('Toggle active class:', mobileToggle.classList.contains('active'));
            console.log('Nav mobile-active class:', navLinks.classList.contains('mobile-active'));
            
            // Prevent body scroll when menu is open
            if (navLinks.classList.contains('mobile-active')) {
                body.style.overflow = 'hidden';
            } else {
                body.style.overflow = '';
            }
        });

        // Add touch event for better mobile support
        mobileToggle.addEventListener('touchend', function(e) {
            e.preventDefault();
            e.stopPropagation();
            console.log('Mobile toggle touched');
            
            // Toggle active state
            mobileToggle.classList.toggle('active');
            navLinks.classList.toggle('mobile-active');
            
            // Prevent body scroll when menu is open
            if (navLinks.classList.contains('mobile-active')) {
                body.style.overflow = 'hidden';
            } else {
                body.style.overflow = '';
            }
        });

        // Close menu when clicking on a link
        const navLinksItems = navLinks.querySelectorAll('a');
        navLinksItems.forEach(link => {
            link.addEventListener('click', () => {
                mobileToggle.classList.remove('active');
                navLinks.classList.remove('mobile-active');
                body.style.overflow = '';
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!mobileToggle.contains(e.target) && !navLinks.contains(e.target)) {
                mobileToggle.classList.remove('active');
                navLinks.classList.remove('mobile-active');
                body.style.overflow = '';
            }
        });
    }

    // Touch scroll optimization for horizontal pillars
    const pillarsTimeline = document.querySelector('.pillars-timeline');
    if (pillarsTimeline) {
        let isScrolling = false;
        
        pillarsTimeline.addEventListener('touchstart', function() {
            isScrolling = true;
        });

        pillarsTimeline.addEventListener('touchend', function() {
            isScrolling = false;
        });
    }

    // Enhanced modal for mobile
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        const modalContent = modal.querySelector('.modal-content');
        
        if (modalContent) {
            // Prevent modal from closing when tapping content
            modalContent.addEventListener('click', function(e) {
                e.stopPropagation();
            });

            // Add touch-friendly close button
            const closeBtn = modal.querySelector('.modal-close');
            if (closeBtn) {
                closeBtn.style.minWidth = '44px';
                closeBtn.style.minHeight = '44px';
                closeBtn.style.display = 'flex';
                closeBtn.style.alignItems = 'center';
                closeBtn.style.justifyContent = 'center';
            }
        }
    });

    // Optimize form interactions for mobile
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        const inputs = form.querySelectorAll('input, textarea, select');
        inputs.forEach(input => {
            input.addEventListener('focus', function() {
                // Scroll input into view on mobile
                setTimeout(() => {
                    this.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }, 300);
            });
        });
    });

    // Add haptic feedback simulation for touch interactions
    function addHapticFeedback(element) {
        element.addEventListener('touchstart', function() {
            if (navigator.vibrate) {
                navigator.vibrate(10); // Light haptic feedback
            }
        });
    }

    // Add haptic feedback to buttons and interactive elements
    const interactiveElements = document.querySelectorAll('.cta-button, .learn-more-btn, .modal-close, .mobile-menu-toggle');
    interactiveElements.forEach(addHapticFeedback);

    // Smooth scroll behavior for anchor links
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                const headerHeight = document.querySelector('nav').offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Optimize loading for mobile
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.addEventListener('load', function() {
            this.style.opacity = '1';
        });
        
        img.style.opacity = '0';
        img.style.transition = 'opacity 0.3s ease';
    });

    // Add pull-to-refresh simulation
    let startY = 0;
    let pullDistance = 0;
    
    document.addEventListener('touchstart', function(e) {
        startY = e.touches[0].pageY;
    });

    document.addEventListener('touchmove', function(e) {
        const currentY = e.touches[0].pageY;
        pullDistance = currentY - startY;
        
        if (window.pageYOffset === 0 && pullDistance > 0) {
            // Add visual feedback for pull-to-refresh
            document.body.style.transform = `translateY(${Math.min(pullDistance * 0.3, 50)}px)`;
        }
    });

    document.addEventListener('touchend', function() {
        document.body.style.transform = '';
        if (pullDistance > 100 && window.pageYOffset === 0) {
            // Refresh page if pulled enough
            window.location.reload();
        }
        pullDistance = 0;
    });

    // Optimize performance on scroll
    let scrollTimeout;
    window.addEventListener('scroll', function() {
        // Add scroll performance optimization
        if (scrollTimeout) {
            cancelAnimationFrame(scrollTimeout);
        }
        
        scrollTimeout = requestAnimationFrame(() => {
            // Update header on scroll
            const header = document.querySelector('nav');
            if (header) {
                if (window.pageYOffset > 50) {
                    header.style.backgroundColor = 'rgba(248, 247, 244, 0.95)';
                    header.style.backdropFilter = 'blur(10px)';
                } else {
                    header.style.backgroundColor = 'var(--sanctuary-ivory)';
                    header.style.backdropFilter = 'none';
                }
            }
        });
    });
});