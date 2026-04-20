// JavaScript for interactive elements: Accordion and Form Validation

// Accordion functionality for the services section on the home page
// This allows users to expand/collapse service details for better UX
document.addEventListener('DOMContentLoaded', function() {
    // Select all accordion headers
    const accordionHeaders = document.querySelectorAll('.accordion-header');

    // Add click event listener to each header
    accordionHeaders.forEach(header => {
        header.addEventListener('click', function() {
            // Toggle the active class for styling
            this.classList.toggle('active');

            // Toggle the display of the next sibling (accordion content)
            const content = this.nextElementSibling;
            if (content.style.display === 'block') {
                content.style.display = 'none';
            } else {
                content.style.display = 'block';
            }
        });
    });

    // Form validation for the contact form
    // Ensures required fields are filled and email is valid
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(event) {
            event.preventDefault(); // Prevent default form submission

            // Get form elements
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();
            const feedback = document.getElementById('form-feedback');

            // Clear previous feedback
            feedback.textContent = '';
            feedback.style.color = '';

            // Validation checks
            let isValid = true;
            let errors = [];

            if (!name) {
                isValid = false;
                errors.push('Name is required.');
            }

            // Simple email validation regex
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!email) {
                isValid = false;
                errors.push('Email is required.');
            } else if (!emailRegex.test(email)) {
                isValid = false;
                errors.push('Please enter a valid email address.');
            }

            if (!message) {
                isValid = false;
                errors.push('Message is required.');
            }

            if (isValid) {
                // Simulate form submission success
                feedback.textContent = 'Thank you for your message! We will get back to you soon.';
                feedback.style.color = 'green';
                contactForm.reset(); // Clear the form
            } else {
                // Display errors
                feedback.textContent = errors.join(' ');
                feedback.style.color = 'red';
            }
        });
    }
});

// Additional interactivity: Keyboard accessibility for accordion
// Allow Enter and Space keys to toggle accordion
document.addEventListener('keydown', function(event) {
    if (event.target.classList.contains('accordion-header')) {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            event.target.click();
        }
    }
});

// Smooth scrolling for anchor links
document.addEventListener('DOMContentLoaded', function() {
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});