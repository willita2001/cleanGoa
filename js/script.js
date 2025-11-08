// Navigation functionality
document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu toggle
    const mobileMenu = document.querySelector('.mobile-menu');
    const navLinks = document.querySelector('.nav-links');
    
    mobileMenu.addEventListener('click', function() {
        navLinks.classList.toggle('active');
    });
    
    // Page navigation
    const navLinksAll = document.querySelectorAll('.nav-link');
    const pages = document.querySelectorAll('.page');
    
    navLinksAll.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all links and pages
            navLinksAll.forEach(l => l.classList.remove('active-link'));
            pages.forEach(page => page.classList.remove('active'));
            
            // Add active class to clicked link and corresponding page
            this.classList.add('active-link');
            const pageId = this.getAttribute('data-page');
            document.getElementById(pageId).classList.add('active');
            
            // Close mobile menu if open
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
            }
            
            // Scroll to top
            window.scrollTo(0, 0);
        });
    });
    
    // Footer link navigation
    const footerLinks = document.querySelectorAll('.footer-links a');
    footerLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const pageId = this.getAttribute('data-page');
            if (pageId) {
                // Remove active class from all links and pages
                navLinksAll.forEach(l => l.classList.remove('active-link'));
                pages.forEach(page => page.classList.remove('active'));
                
                // Add active class to corresponding nav link and page
                document.querySelector(`.nav-link[data-page="${pageId}"]`).classList.add('active-link');
                document.getElementById(pageId).classList.add('active');
                
                // Scroll to top
                window.scrollTo(0, 0);
            }
        });
    });
    
    // Form submissions
    const loginForm = document.getElementById('loginForm');
    const complainForm = document.getElementById('complainForm');
    
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Login functionality would be implemented here!');
            // In a real application, you would handle authentication here
        });
    }
    
    if (complainForm) {
        complainForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Thank you for reporting the issue! Our team will look into it.');
            this.reset();
        });
    }
    
    // Get Involved button functionality
    const getInvolvedBtn = document.querySelector('.btn-primary');
    if (getInvolvedBtn && getInvolvedBtn.textContent === 'Get Involved') {
        getInvolvedBtn.addEventListener('click', function() {
            // Navigate to About Us page
            navLinksAll.forEach(l => l.classList.remove('active-link'));
            pages.forEach(page => page.classList.remove('active'));
            
            document.querySelector('.nav-link[data-page="about"]').classList.add('active-link');
            document.getElementById('about').classList.add('active');
            
            // Scroll to top
            window.scrollTo(0, 0);
        });
    }
});