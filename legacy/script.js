// script.js
document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu toggle functionality
    const navLinks = document.getElementById('navLinks');
    
    function showMenu() {
        navLinks.style.right = "0";
        document.body.style.overflow = 'hidden'; // Prevent scrolling when menu is open
    }
    
    function hideMenu() {
        navLinks.style.right = "-200px";
        document.body.style.overflow = 'auto'; // Re-enable scrolling
    }
    
    // Add event listeners for menu buttons
    document.querySelector('.fa-bars').addEventListener('click', showMenu);
    document.querySelector('.fa-times').addEventListener('click', hideMenu);
    
    // Close menu when clicking on a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', hideMenu);
    });
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 100,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Product hover effects
    document.querySelectorAll('.col-4').forEach(product => {
        product.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
            this.style.boxShadow = '0 10px 20px rgba(0,0,0,0.1)';
        });
        
        product.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = 'none';
        });
    });
    
    // Form submission handling
    const contactForm = document.querySelector('.contact-left');
    if (contactForm && !contactForm.id) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            // Here you would typically send the form data to your server
            alert('Thank you for your message! We will contact you soon.');
            this.reset();
        });
    }

    // Appointment form handling
    const appointmentForm = document.getElementById('appointmentForm');
    if (appointmentForm) {
        // Set minimum date to today
        const dateInput = document.getElementById('preferredDate');
        const today = new Date().toISOString().split('T')[0];
        dateInput.min = today;

        appointmentForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Basic validation
            const formData = new FormData(this);
            const serviceType = formData.get('serviceType');
            const name = formData.get('name');
            const phone = formData.get('phone');
            const email = formData.get('email');
            const preferredDate = formData.get('preferredDate');
            const preferredTime = formData.get('preferredTime');
            const deviceType = formData.get('deviceType');
            const issueDescription = formData.get('issueDescription');

            if (!serviceType || !name || !phone || !email || !preferredDate || !preferredTime || !deviceType || !issueDescription) {
                alert('Please fill in all required fields.');
                return;
            }

            // Phone number validation
            const phoneRegex = /^[0-9]{10}$/;
            if (!phoneRegex.test(phone)) {
                alert('Please enter a valid 10-digit phone number.');
                return;
            }

            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                alert('Please enter a valid email address.');
                return;
            }

            // Date validation - ensure it's not in the past
            const selectedDate = new Date(preferredDate);
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            
            if (selectedDate < today) {
                alert('Please select a date from today onwards.');
                return;
            }

            // Here you would typically send the form data to your server
            // For now, we'll just show a success message
            alert('Thank you for booking your appointment! We will confirm your appointment via email/phone within 24 hours.\n\nAppointment Details:\nService: ' + serviceType + '\nDate: ' + preferredDate + '\nTime: ' + preferredTime);
            
            // Reset form
            this.reset();
            
            // Reset minimum date
            const newToday = new Date().toISOString().split('T')[0];
            dateInput.min = newToday;
        });
    }
    
    // Back to top button
    const backToTopButton = document.createElement('button');
    backToTopButton.innerHTML = '↑';
    backToTopButton.className = 'back-to-top';
    document.body.appendChild(backToTopButton);
    
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            backToTopButton.style.display = 'block';
        } else {
            backToTopButton.style.display = 'none';
        }
    });
    
    backToTopButton.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
});