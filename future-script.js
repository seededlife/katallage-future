// Future page specific JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Feature showcase cycling
    const featureItems = document.querySelectorAll('.feature-item');
    const dashboardCards = document.querySelectorAll('.dashboard-card');
    let currentFeature = 0;
    
    function showFeature(index) {
        // Hide all features
        featureItems.forEach(item => item.classList.remove('active'));
        dashboardCards.forEach(card => card.classList.remove('active'));
        
        // Show current feature
        if (featureItems[index] && dashboardCards[index]) {
            featureItems[index].classList.add('active');
            dashboardCards[index].classList.add('active');
        }
    }
    
    // Auto-cycling features
    function cycleFeatures() {
        showFeature(currentFeature);
        currentFeature = (currentFeature + 1) % featureItems.length;
    }
    
    // Start cycling if elements exist
    if (featureItems.length > 0 && dashboardCards.length > 0) {
        // Show first feature immediately
        showFeature(0);
        
        // Start auto-cycling after 3 seconds
        setTimeout(() => {
            setInterval(cycleFeatures, 4000);
        }, 3000);
        
        // Allow manual clicking
        featureItems.forEach((item, index) => {
            item.addEventListener('click', () => {
                currentFeature = index;
                showFeature(index);
            });
        });
    }
    
    // Timeline animation on scroll
    const timelineItems = document.querySelectorAll('.timeline-item');
    
    const timelineObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animationDelay = `${Array.from(timelineItems).indexOf(entry.target) * 0.2}s`;
                entry.target.classList.add('animate-in');
            }
        });
    }, {
        threshold: 0.2
    });
    
    timelineItems.forEach(item => {
        timelineObserver.observe(item);
    });
    
    // App features scroll animation
    const appFeatures = document.querySelectorAll('.app-feature');
    
    const appFeatureObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.3
    });
    
    appFeatures.forEach(feature => {
        appFeatureObserver.observe(feature);
    });
});

// Add CSS animations for timeline and app features
const style = document.createElement('style');
style.textContent = `
    .timeline-item {
        opacity: 0;
        transform: translateX(-50px);
        transition: all 0.6s ease;
    }
    
    .timeline-item.animate-in {
        opacity: 1;
        transform: translateX(0);
    }
    
    .app-feature {
        opacity: 0;
        transform: translateY(50px);
        transition: all 0.8s ease;
    }
    
    .app-feature.visible {
        opacity: 1;
        transform: translateY(0);
    }
    
    .feature-icon {
        transition: all 0.3s ease;
    }
    
    .app-feature:hover .feature-icon {
        transform: scale(1.1) rotateY(15deg);
    }
`;
document.head.appendChild(style);