// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a nav link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Smooth Scrolling for Navigation Links
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const offsetTop = targetSection.offsetTop - 70;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Navbar Background on Scroll
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.2)';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }
});

// Fade-in Animation on Scroll
const fadeElements = document.querySelectorAll('.fade-in');

const fadeInObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
});

fadeElements.forEach(element => {
    fadeInObserver.observe(element);
});

// Active Navigation Link on Scroll
const sections = document.querySelectorAll('section');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (window.scrollY >= sectionTop - 100) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Contact Form Handling
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    
    // Simple validation
    if (name && email && message) {
        // Here you would typically send the form data to a server
        // For demonstration, we'll show an alert
        alert(`Thank you ${name}! Your message has been sent successfully.`);
        
        // Reset the form
        contactForm.reset();
    } else {
        alert('Please fill in all fields.');
    }
});

// Add active class styling for nav links (create dynamically if needed)
const style = document.createElement('style');
style.textContent = `
    .nav-link.active {
        color: #00ff88 !important;
        background: rgba(0, 255, 136, 0.1);
    }
    .nav-link.active::after {
        width: 100% !important;
    }
`;
document.head.appendChild(style);

// Typing Effect for Home Title (Optional Enhancement)
const homeTitle = document.querySelector('.home-title');
const originalText = homeTitle.textContent;
homeTitle.textContent = '';
let charIndex = 0;

function typeEffect() {
    if (charIndex < originalText.length) {
        homeTitle.textContent += originalText.charAt(charIndex);
        charIndex++;
        setTimeout(typeEffect, 100);
    }
}

// Start typing effect when page loads
window.addEventListener('load', () => {
    setTimeout(typeEffect, 500);
});

// Parallax Effect for Home Section (Subtle)
window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    const homeContent = document.querySelector('.home-content');
    const homeImage = document.querySelector('.home-image');
    
    if (scrolled < window.innerHeight) {
        homeContent.style.transform = `translateY(${scrolled * 0.3}px)`;
        homeImage.style.transform = `translateY(${scrolled * 0.2}px)`;
    }
});

// Add hover effect to skill cards (Enhanced interaction)
const skillCards = document.querySelectorAll('.skill-card');

skillCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0) scale(1)';
    });
});

// Add hover effect to project cards
const projectCards = document.querySelectorAll('.project-card');

projectCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0) scale(1)';
    });
});

// Button click effect
const buttons = document.querySelectorAll('.btn');

buttons.forEach(button => {
    button.addEventListener('click', function(e) {
        const x = e.clientX - e.target.offsetLeft;
        const y = e.clientY - e.target.offsetTop;
        
        const ripple = document.createElement('span');
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');
        
        this.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});

// Add ripple effect styles
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    .btn {
        position: relative;
        overflow: hidden;
    }
    
    .ripple {
        position: absolute;
        background: rgba(255, 255, 255, 0.5);
        border-radius: 50%;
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
`;
document.head.appendChild(rippleStyle);

console.log('Portfolio website loaded successfully!');

// See More Skills Toggle
const seeMoreBtn = document.getElementById('seeMoreBtn');
const hiddenSkills = document.querySelectorAll('.hidden-skill');

seeMoreBtn.addEventListener('click', () => {
    hiddenSkills.forEach(skill => {
        skill.classList.toggle('visible');
    });
    
    if (seeMoreBtn.textContent === 'See More Skills') {
        seeMoreBtn.textContent = 'See Less Skills';
    } else {
        seeMoreBtn.textContent = 'See More Skills';
    }
});

// See More Projects Toggle
const seeMoreProjectsBtn = document.getElementById('seeMoreProjectsBtn');
const hiddenProjects = document.querySelectorAll('.hidden-project');

seeMoreProjectsBtn.addEventListener('click', () => {
    hiddenProjects.forEach(project => {
        project.classList.toggle('visible');
    });
    
    if (seeMoreProjectsBtn.textContent === 'See More Projects') {
        seeMoreProjectsBtn.textContent = 'See Less Projects';
    } else {
        seeMoreProjectsBtn.textContent = 'See More Projects';
    }
});
