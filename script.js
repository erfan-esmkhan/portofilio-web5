// Dark Mode Toggle
const themeToggle = document.getElementById('themeToggle');
const themeIcon = themeToggle.querySelector('i');

// Check for saved theme or prefer-color-scheme
const currentTheme = localStorage.getItem('theme') || 'light';
document.body.setAttribute('data-bs-theme', currentTheme);
updateThemeIcon(currentTheme);

themeToggle.addEventListener('click', () => {
    const currentTheme = document.body.getAttribute('data-bs-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    document.body.setAttribute('data-bs-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
});

function updateThemeIcon(theme) {
    if (theme === 'dark') {
        themeIcon.className = 'bi bi-sun-fill';
        themeToggle.setAttribute('title', 'Switch to light mode');
    } else {
        themeIcon.className = 'bi bi-moon-fill';
        themeToggle.setAttribute('title', 'Switch to dark mode');
    }
}

// Navigation scroll effect
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    // Update active nav link
    updateActiveNavLink();
});

// Skills data with colors
const skills = [
    { name: 'HTML/CSS', percentage: 95, color: '#e34f26', level: 'Expert' },
    { name: 'JavaScript', percentage: 90, color: '#f7df1e', level: 'Advanced' },
    { name: 'React.js', percentage: 85, color: '#61dafb', level: 'Advanced' },
    { name: 'TypeScript', percentage: 80, color: '#3178c6', level: 'Intermediate' },
    { name: 'Bootstrap', percentage: 92, color: '#7952b3', level: 'Expert' },
    { name: 'Git/GitHub', percentage: 88, color: '#f05032', level: 'Advanced' }
];

// Initialize skills with fixed circular progress bars
function initSkills() {
    const container = document.getElementById('skills-container');
    
    skills.forEach(skill => {
        const radius = 60; // Fixed radius
        const circumference = 2 * Math.PI * radius;
        const offset = circumference - (skill.percentage / 100) * circumference;
        
        const skillElement = document.createElement('div');
        skillElement.className = 'col-md-4 col-sm-6 mb-4';
        
        skillElement.innerHTML = `
            <div class="skill-item">
                <div class="progress-circle">
                    <svg class="circular-chart" viewBox="0 0 140 140">
                        <circle class="circle-bg" cx="70" cy="70" r="${radius}"></circle>
                        <circle class="circle" 
                                cx="70" 
                                cy="70" 
                                r="${radius}"
                                stroke="${skill.color}"
                                stroke-dasharray="${circumference}"
                                stroke-dashoffset="${circumference}"
                                data-percentage="${skill.percentage}"></circle>
                    </svg>
                    <div class="skill-percentage">0%</div>
                </div>
                <h4 class="skill-name">${skill.name}</h4>
                <div class="skill-level">${skill.level}</div>
            </div>
        `;
        
        container.appendChild(skillElement);
    });
}

// Animate circular progress bars when in view
function animateSkills() {
    const circles = document.querySelectorAll('.circle');
    const percentages = document.querySelectorAll('.skill-percentage');
    
    circles.forEach((circle, index) => {
        const percentage = parseInt(circle.getAttribute('data-percentage'));
        const radius = 60;
        const circumference = 2 * Math.PI * radius;
        const offset = circumference - (percentage / 100) * circumference;
        
        // Animate circle
        setTimeout(() => {
            circle.style.strokeDashoffset = offset;
            
            // Animate percentage counter
            let counter = 0;
            const interval = setInterval(() => {
                if (counter >= percentage) {
                    clearInterval(interval);
                } else {
                    counter++;
                    percentages[index].textContent = `${counter}%`;
                }
            }, 2000 / percentage); // Complete in 2 seconds
        }, index * 300);
    });
}

// Update active nav link on scroll
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.clientHeight;
        if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

// Contact form submission
document.getElementById('contact-form')?.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(this);
    const data = Object.fromEntries(formData);
    
    // In a real application, you would send this data to a server
    console.log('Form submitted:', data);
    
    // Show success message
    const submitBtn = this.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    
    submitBtn.innerHTML = '<i class="bi bi-check-circle me-2"></i>Message Sent!';
    submitBtn.disabled = true;
    submitBtn.classList.remove('btn-primary');
    submitBtn.classList.add('btn-success');
    
    // Reset form
    this.reset();
    
    // Reset button after 3 seconds
    setTimeout(() => {
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        submitBtn.classList.remove('btn-success');
        submitBtn.classList.add('btn-primary');
    }, 3000);
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Initialize when page loads
document.addEventListener('DOMContentLoaded', function() {
    // Initialize skills
    initSkills();
    
    // Animate skills when they come into view
    const observerOptions = {
        threshold: 0.3,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateSkills();
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    const skillsSection = document.getElementById('skills');
    if (skillsSection) {
        observer.observe(skillsSection);
    }
    
    // Set initial active nav link
    updateActiveNavLink();
});