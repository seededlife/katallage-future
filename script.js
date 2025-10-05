// Utility Functions
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

// Modal functionality
const modalData = {
    pillar1: {
        title: "I. Original Identity",
        theology: "The Bible begins with God as King. Humanity was created as His royal representatives to rule on His behalf.",
        foundation: ["Genesis 1:26-28", "Psalm 8"]
    },
    pillar2: {
        title: "II. Lost Identity", 
        theology: "The Fall was an act of high treason where humanity abdicated their authority, plunging the kingdom into chaos.",
        foundation: ["Genesis 3", "Romans 5:12-21"]
    },
    pillar3: {
        title: "III. Promised Identity",
        theology: "God immediately promised future victory (Gen 3:15) and prepared the world for the arrival of His Son, the rightful King.",
        foundation: ["Genesis 3:15", "2 Samuel 7"]
    },
    pillar4: {
        title: "IV. Demonstrated Identity",
        theology: "Jesus arrived proclaiming the Kingdom. His miracles were strategic demonstrations of this kingdom breaking into reality.",
        foundation: ["Mark 1:15", "Luke 4:43"]
    },
    pillar5: {
        title: "V. Purchased Identity",
        theology: "The Cross is the ultimate act of Katallage. Jesus paid the ransom for His people, breaking the power of sin.",
        foundation: ["2 Corinthians 5:18-19", "1 Peter 1:18-19"]
    },
    pillar6: {
        title: "VI. Proclaimed Identity",
        theology: "The Church is the community of reconciled citizens, commissioned to be ambassadors of the Kingdom on earth.",
        foundation: ["Matthew 28:18-20", "2 Corinthians 5:20"]
    },
    pillar7: {
        title: "VII. Perfected Identity",
        theology: "The Son will return as the conquering King to fully restore His Kingdom, culminating in the marriage of Christ and His Bride.",
        foundation: ["Revelation 19-22"]
    }
};

function openModal(pillarId) {
    const modal = document.getElementById('modal-overlay');
    const content = document.getElementById('modal-content');
    const data = modalData[pillarId];
    
    if (data) {
        content.innerHTML = `
            <h3>${data.title}</h3>
            <h4>Theology</h4>
            <p>${data.theology}</p>
            <h4>Biblical Foundation</h4>
            <ul>
                ${data.foundation.map(verse => `<li>${verse}</li>`).join('')}
            </ul>
        `;
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeModal() {
    const modal = document.getElementById('modal-overlay');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Mobile menu functionality
document.addEventListener('DOMContentLoaded', function() {
    const mobileToggle = document.querySelector('.mobile-menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileToggle) {
        mobileToggle.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            mobileToggle.classList.toggle('active');
        });
    }
    
    // Animate elements on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, observerOptions);
    
    // Observe sections for animation
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        observer.observe(section);
    });
    
    // Header scroll effect
    let lastScrollY = window.scrollY;
    
    window.addEventListener('scroll', function() {
        const header = document.querySelector('.header');
        const currentScrollY = window.scrollY;
        
        if (currentScrollY > 100) {
            header.style.background = 'rgba(248, 247, 244, 0.98)';
            header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        } else {
            header.style.background = 'rgba(248, 247, 244, 0.95)';
            header.style.boxShadow = 'none';
        }
        
        lastScrollY = currentScrollY;
    });
    
    // Smooth scroll for anchor links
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
});

// Keyboard navigation for modals
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeModal();
    }
});

// App interface animation for phone mockup
document.addEventListener('DOMContentLoaded', function() {
    const features = document.querySelectorAll('.feature');
    let currentFeature = 0;
    
    function highlightFeature() {
        features.forEach((feature, index) => {
            if (index === currentFeature) {
                feature.style.background = '#D4AF37';
                feature.style.color = '#FFFFFF';
                feature.style.transform = 'scale(1.02)';
            } else {
                feature.style.background = '#F8F7F4';
                feature.style.color = '#333333';
                feature.style.transform = 'scale(1)';
            }
        });
        
        currentFeature = (currentFeature + 1) % features.length;
    }
    
    // Start the animation after a delay
    setTimeout(() => {
        highlightFeature();
        setInterval(highlightFeature, 2000);
    }, 1000);
});

// Navigation active state update
function updateActiveNavLink() {
    const currentPath = window.location.pathname;
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        const href = link.getAttribute('href');
        
        if ((currentPath === '/' || currentPath.includes('index.html')) && href === 'index.html') {
            link.classList.add('active');
        } else if (currentPath.includes(href) && href !== 'index.html') {
            link.classList.add('active');
        }
    });
}

// Call on page load
document.addEventListener('DOMContentLoaded', updateActiveNavLink);