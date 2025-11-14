// Fungsi untuk menampilkan halaman detail proyek
function showProjectDetail(projectId) {
    // Sembunyikan konten utama
    document.getElementById('main-content').style.display = 'none';
    
    // Tampilkan container detail proyek
    const detailContainer = document.getElementById('project-detail-container');
    if (detailContainer) {
        detailContainer.style.display = 'block';
        
        // Sembunyikan semua halaman detail
        document.querySelectorAll('.project-detail').forEach(detail => {
            detail.classList.remove('active');
        });
        
        // Tampilkan halaman detail yang sesuai
        const targetDetail = document.getElementById(`${projectId}-detail`);
        if (targetDetail) {
            targetDetail.classList.add('active');
        }
        
        // Scroll ke atas
        window.scrollTo(0, 0);
    }
}

// Fungsi untuk menyembunyikan halaman detail proyek
function hideProjectDetail() {
    // Tampilkan konten utama
    document.getElementById('main-content').style.display = 'block';
    
    // Sembunyikan container detail proyek
    const detailContainer = document.getElementById('project-detail-container');
    if (detailContainer) {
        detailContainer.style.display = 'none';
    }
    
    // Scroll ke bagian proyek
    document.getElementById('projects').scrollIntoView({ behavior: 'smooth' });
}

// Fungsi untuk scroll ke atas
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

document.addEventListener('DOMContentLoaded', function() {
    // Slideshow functionality
    const slides = document.querySelectorAll('.slide');
    let currentSlide = 0;
    
    function nextSlide() {
        slides[currentSlide].classList.remove('active');
        currentSlide = (currentSlide + 1) % slides.length;
        slides[currentSlide].classList.add('active');
    }
    
    setInterval(nextSlide, 4000);
    
    // Navigation menu toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    menuToggle.addEventListener('click', function() {
        navLinks.classList.toggle('active');
    });
    
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', function() {
            navLinks.classList.remove('active');
        });
    });
    
    // Scroll effect for header
    window.addEventListener('scroll', function() {
        const header = document.getElementById('header');
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
    
    // Advanced Animate on scroll functionality
    const animatedElements = document.querySelectorAll(
        '.about-image, .about-content, .skill-card, .project-card, .contact-item, .social-link, .video-container'
    );
    
    // Store element positions and states
    const elementStates = new Map();
    
    function checkElements() {
        const windowHeight = window.innerHeight;
        const triggerPoint = windowHeight * 0.8;
        
        animatedElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const elementBottom = element.getBoundingClientRect().bottom;
            const elementId = element.id || Math.random().toString(36);
            
            // Check if element is in viewport
            const isInView = elementTop < triggerPoint && elementBottom > 0;
            
            // Get previous state
            const previousState = elementStates.get(elementId);
            
            if (isInView && previousState !== 'in') {
                // Element entering viewport
                element.classList.remove('animate-out');
                element.classList.add('animate-in');
                elementStates.set(elementId, 'in');
            } else if (!isInView && previousState === 'in') {
                // Element leaving viewport
                element.classList.remove('animate-in');
                element.classList.add('animate-out');
                elementStates.set(elementId, 'out');
            } else if (!isInView && !previousState) {
                // Element not yet seen
                element.classList.remove('animate-in', 'animate-out');
                elementStates.set(elementId, 'out');
            }
        });
    }
    
    // Scroll to top button functionality
    const scrollToTopBtn = document.querySelector('.scroll-to-top');
    
    function toggleScrollToTop() {
        if (window.scrollY > 500) {
            scrollToTopBtn.classList.add('visible');
        } else {
            scrollToTopBtn.classList.remove('visible');
        }
    }
    
    // Throttle scroll events for better performance
    let ticking = false;
    function updateOnScroll() {
        if (!ticking) {
            requestAnimationFrame(function() {
                checkElements();
                toggleScrollToTop();
                ticking = false;
            });
            ticking = true;
        }
    }
    
    // Event listeners
    window.addEventListener('scroll', updateOnScroll);
    window.addEventListener('resize', checkElements);
    window.addEventListener('load', checkElements);
    
    // Initial check
    checkElements();
    toggleScrollToTop();
    
    // Project detail functionality
    document.querySelectorAll('.view-details').forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const projectId = this.getAttribute('data-project');
            showProjectDetail(projectId);
        });
    });
    
    document.querySelectorAll('.project-card').forEach(card => {
        card.addEventListener('click', function(e) {
            if (!e.target.closest('.view-details')) {
                const projectId = this.getAttribute('data-project');
                showProjectDetail(projectId);
            }
        });
    });
});