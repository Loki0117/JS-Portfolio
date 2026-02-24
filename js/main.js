// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', () => {
    console.log("🚀 Portfolio initializing...");
    
    initLoader();
    initCursor();
    initNavigation();
    initBackground();
    initDynamicText();
    initSmoothScroll();
    initContactForm();
    initSkillTags();
    initAchievements(); // NEW: Initialize achievements
    initProjectLinks(); // NEW: Initialize project links
});

// ===== LOADER =====
function initLoader() {
    const loader = document.querySelector('.loader');
    if (!loader) return;
    
    setTimeout(() => {
        loader.classList.add('hidden');
        console.log("✅ Loader hidden");
    }, 1500);
}

// ===== CUSTOM CURSOR (Simplified) =====
function initCursor() {
    const cursor = document.querySelector('.cursor');
    if (!cursor) return;
    
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });
    
    // Simple hover effect - ADDED achievement-card
    const clickables = document.querySelectorAll('a, button, .project-card, .skill-tag, .achievement-card');
    clickables.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.style.transform = 'translate(-50%, -50%) scale(1.5)';
            cursor.style.backgroundColor = 'rgba(0, 210, 255, 0.2)';
        });
        
        el.addEventListener('mouseleave', () => {
            cursor.style.transform = 'translate(-50%, -50%) scale(1)';
            cursor.style.backgroundColor = 'transparent';
        });
    });
}

// ===== NAVIGATION (Simplified) =====
function initNavigation() {
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    if (!menuToggle || !navMenu) return;
    
    // Toggle menu
    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    
    // Handle navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Close menu
            menuToggle.classList.remove('active');
            navMenu.classList.remove('active');
            
            // Scroll to section
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                window.scrollTo({
                    top: targetSection.offsetTop - 50,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!menuToggle.contains(e.target) && !navMenu.contains(e.target)) {
            menuToggle.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });
}

// ===== BACKGROUND ANIMATION (Simplified) =====
function initBackground() {
    const canvas = document.getElementById('bg-canvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    let width = window.innerWidth;
    let height = window.innerHeight;
    let particles = [];
    
    // Set canvas size
    canvas.width = width;
    canvas.height = height;
    
    // Create particles
    for (let i = 0; i < 30; i++) {
        particles.push({
            x: Math.random() * width,
            y: Math.random() * height,
            size: Math.random() * 3 + 1,
            speedX: (Math.random() - 0.5) * 0.3,
            speedY: (Math.random() - 0.5) * 0.3
        });
    }
    
    function animate() {
        ctx.clearRect(0, 0, width, height);
        
        particles.forEach(p => {
            // Move particles
            p.x += p.speedX;
            p.y += p.speedY;
            
            // Wrap around screen
            if (p.x > width) p.x = 0;
            if (p.x < 0) p.x = width;
            if (p.y > height) p.y = 0;
            if (p.y < 0) p.y = height;
            
            // Draw particle
            ctx.fillStyle = 'rgba(108, 92, 231, 0.3)';
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();
        });
        
        requestAnimationFrame(animate);
    }
    
    animate();
    
    // Handle window resize
    window.addEventListener('resize', () => {
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = width;
        canvas.height = height;
    });
}

// ===== DYNAMIC TEXT (UPDATED with more words) =====
function initDynamicText() {
    const dynamicText = document.getElementById('dynamic-text');
    if (!dynamicText) return;
    
    // UPDATED: Added Team Leader and Event Organizer
    const words = ['Developer', 'Problem Solver', 'Java Developer', 'React Developer', 'Team Leader', 'Event Organizer'];
    let wordIndex = 0;
    
    function changeWord() {
        // Fade out
        dynamicText.style.opacity = '0';
        
        setTimeout(() => {
            // Change word
            wordIndex = (wordIndex + 1) % words.length;
            dynamicText.textContent = words[wordIndex];
            
            // Fade in
            dynamicText.style.opacity = '1';
        }, 200);
    }
    
    // Set initial word
    dynamicText.textContent = words[0];
    
    // Change word every 2 seconds
    setInterval(changeWord, 2000);
}

// ===== SMOOTH SCROLL =====
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            e.preventDefault();
            const target = document.querySelector(anchor.getAttribute('href'));
            
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 50,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ===== CONTACT FORM (UPDATED with better validation) =====
function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Simple validation
        const name = document.getElementById('name')?.value;
        const email = document.getElementById('email')?.value;
        const message = document.getElementById('message')?.value;
        
        if (!name || !email || !message) {
            alert('⚠️ Please fill in all fields');
            return;
        }
        
        // Email validation
        if (!email.includes('@') || !email.includes('.')) {
            alert('⚠️ Please enter a valid email address');
            return;
        }
        
        // Show success message
        alert('✨ Message sent successfully! I\'ll get back to you soon.');
        form.reset();
    });
}

// ===== SKILL TAGS INTERACTION =====
function initSkillTags() {
    const skillTags = document.querySelectorAll('.skill-tag');
    
    skillTags.forEach(tag => {
        tag.addEventListener('click', () => {
            // Simple click effect
            tag.style.transform = 'scale(0.95)';
            setTimeout(() => {
                tag.style.transform = 'scale(1)';
            }, 200);
            
            // Show skill level (if you want)
            const skillName = tag.textContent;
            console.log(`🎯 Clicked: ${skillName}`);
        });
    });
}

// ===== NEW: ACHIEVEMENTS INTERACTION =====
function initAchievements() {
    // Add click effect to achievement cards
    const achievementCards = document.querySelectorAll('.achievement-card');
    
    achievementCards.forEach(card => {
        card.addEventListener('click', () => {
            card.style.transform = 'scale(0.98)';
            setTimeout(() => {
                card.style.transform = 'translateY(-10px)';
            }, 200);
            
            // Log which achievement was clicked
            const title = card.querySelector('h3')?.textContent;
            console.log(`🏆 Achievement clicked: ${title}`);
        });
    });
    
    // Animate competition list items
    const competitionItems = document.querySelectorAll('.competition-list li');
    competitionItems.forEach((item, index) => {
        item.style.animation = `slideIn 0.3s ease ${index * 0.1}s both`;
    });
    
    console.log("✅ Achievements initialized");
}

// ===== NEW: PROJECT LINKS HANDLER =====
function initProjectLinks() {
    // Make sure all GitHub links open in new tab
    const projectLinks = document.querySelectorAll('.project-link');
    
    projectLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            
            // If it's a placeholder (#), prevent default and show message
            if (href === '#') {
                e.preventDefault();
                alert('🚀 Live demo coming soon! Check back later.');
            }
            
            // For GitHub links, they'll open normally
            console.log(`🔗 Link clicked: ${link.textContent}`);
        });
    });
}

// ===== ACTIVE NAVIGATION ON SCROLL (UPDATED with achievements) =====
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.clientHeight;
        
        if (pageYOffset >= sectionTop && pageYOffset < sectionTop + sectionHeight) {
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

// ===== SIMPLE PROJECT HOVER =====
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        const preview = card.querySelector('.project-preview');
        if (preview) {
            preview.style.transform = 'scale(1.02)';
            preview.style.transition = 'transform 0.3s ease';
        }
    });
    
    card.addEventListener('mouseleave', () => {
        const preview = card.querySelector('.project-preview');
        if (preview) {
            preview.style.transform = 'scale(1)';
        }
    });
});

// ===== ADDITIONAL: Achievement timeline animation =====
function animateTimeline() {
    const timelineItems = document.querySelectorAll('.timeline-item');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateX(0)';
            }
        });
    }, { threshold: 0.5 });
    
    timelineItems.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateX(-20px)';
        item.style.transition = 'all 0.5s ease';
        observer.observe(item);
    });
}

// Call timeline animation after page loads
window.addEventListener('load', () => {
    animateTimeline();
});

// Add this CSS dynamically
const style = document.createElement('style');
style.textContent = `
    .nav-link.active {
        color: var(--accent) !important;
    }
    
    .nav-link.active::before {
        width: 50px !important;
    }
    
    /* Achievement animations */
    @keyframes slideIn {
        from {
            opacity: 0;
            transform: translateX(-20px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    .competition-list li {
        animation: slideIn 0.3s ease forwards;
    }
`;
document.head.appendChild(style);

console.log("✅ Portfolio ready with Achievements & Leadership section!");