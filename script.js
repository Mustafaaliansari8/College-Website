// Header Carousel Variables
let currentSlide = 0;
let slides, indicators;

// Initialize carousel elements after DOM loads
function initializeCarousel() {
    slides = document.querySelectorAll('.carousel-slide');
    indicators = document.querySelectorAll('.indicator');
    
    if (slides.length > 0) {
        showSlide(0);
        startCarousel();
    }
}

// Colleges Carousel Variables
let collegeCurrentIndex = 0;
const collegeTrack = document.getElementById('collegesTrack');
const collegeCards = document.querySelectorAll('.college-card');

// Dynamic card width calculation
function getCardWidth() {
    return Math.max(280, Math.min(window.innerWidth * 0.25, 320)) + Math.max(16, Math.min(window.innerWidth * 0.03, 32));
}

// Header Carousel Functions
function showSlide(index) {
    if (!slides || slides.length === 0) return;
    
    slides.forEach((slide, i) => {
        slide.classList.toggle('active', i === index);
    });
    
    if (indicators && indicators.length > 0) {
        indicators.forEach((indicator, i) => {
            indicator.classList.toggle('active', i === index);
        });
    }
}

function nextSlide() {
    if (!slides || slides.length === 0) return;
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
}

function goToSlide(index) {
    currentSlide = index;
    showSlide(currentSlide);
}

// Auto-scroll header carousel every 4 seconds (only after initialization)
let carouselInterval;

function startCarousel() {
    if (carouselInterval) clearInterval(carouselInterval);
    carouselInterval = setInterval(nextSlide, 4000);
}

// Modal Functions
function openContactForm() {
    document.getElementById('contactModal').style.display = 'block';
}

function closeContactForm() {
    document.getElementById('contactModal').style.display = 'none';
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('contactModal');
    if (event.target === modal) {
        closeContactForm();
    }
}

// Form submission handler
function handleFormSubmit(event) {
    event.preventDefault();
    
    try {
        const formData = new FormData(event.target);
        const data = {
            fullName: formData.get('fullName'),
            email: formData.get('email'),
            phone: formData.get('phone'),
            qualification: formData.get('qualification'),
            workExperience: formData.get('workExperience'),
            preferredCourse: formData.get('preferredCourse'),
            city: formData.get('city'),
            message: formData.get('message')
        };
        
        // Here you would normally send the data to your server
        console.log('Form Data:', data);
        
        alert('Thank you for your interest! Our admission counselor will contact you within 24 hours.');
        closeContactForm();
        event.target.reset();
    } catch (error) {
        console.error('Form submission error:', error);
        alert('There was an error submitting the form. Please try again.');
    }
}

// Animate stats on scroll
function animateStats() {
    const statsSection = document.querySelector('.stats-section');
    const rect = statsSection.getBoundingClientRect();
    
    if (rect.top < window.innerHeight && rect.bottom > 0) {
        // Trigger animation only once
        if (!statsSection.classList.contains('animated')) {
            statsSection.classList.add('animated');
            animateCounter('studentsCount', 5000);
            animateCounter('collegesCount', 50);
            animateCounter('placementRate', 98);
            animateCounter('experience', 15);
        }
    }
}

function animateCounter(id, target) {
    const element = document.getElementById(id);
    let current = 0;
    const increment = target / 100;
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        
        if (id === 'studentsCount') {
            element.textContent = Math.floor(current) + '+';
        } else if (id === 'placementRate') {
            element.textContent = Math.floor(current) + '%';
        } else {
            element.textContent = Math.floor(current) + '+';
        }
    }, 20);
}

// Scroll event listener
window.addEventListener('scroll', animateStats);

// Smooth scrolling for navigation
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

// Lead form submission handler
function handleLeadFormSubmit(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const data = {
        name: formData.get('name'),
        state: formData.get('state'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        preferredState: formData.get('preferredState')
    };
    
    // Here you would normally send the data to your server
    console.log('Lead Form Data:', data);
    
    alert('Thank you for your interest! Our admission counselor will contact you within 2 hours with personalized recommendations.');
    event.target.reset();
}

// Mobile menu toggle
function toggleMobileMenu() {
    const navLinks = document.getElementById('navLinks');
    const toggle = document.querySelector('.mobile-menu-toggle');
    
    navLinks.classList.toggle('active');
    toggle.classList.toggle('active');
}

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        const navLinks = document.getElementById('navLinks');
        const toggle = document.querySelector('.mobile-menu-toggle');
        navLinks.classList.remove('active');
        toggle.classList.remove('active');
    });
});

document.addEventListener('DOMContentLoaded', function() {
    initializeCarousel();
});