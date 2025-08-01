document.addEventListener('DOMContentLoaded', () => {

    // --- Smooth Scrolling for Navigation ---
    document.querySelectorAll('nav ul li a').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault(); // Prevent default jump behavior

            const targetId = this.getAttribute('href').substring(1); // Get target section ID
            const targetSection = document.getElementById(targetId);

            if (targetSection) {
                window.scrollTo({
                    top: targetSection.offsetTop - document.querySelector('header').offsetHeight, // Account for fixed header height
                    behavior: 'smooth' // Smooth scroll effect
                });

                // Optional: Highlight active navigation link (you'd need more robust JS for full active state management)
                // Remove 'active' class from all links
                document.querySelectorAll('nav ul li a').forEach(link => {
                    link.classList.remove('active');
                });
                // Add 'active' class to the clicked link
                this.classList.add('active');
            }
        });
    });

    // --- Back to Top Button ---
    const backToTopButton = document.createElement('button');
    backToTopButton.classList.add('back-to-top');
    backToTopButton.innerHTML = '&#8679;'; // Up arrow character
    document.body.appendChild(backToTopButton);

    // Show/hide button based on scroll position
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) { // Show button after scrolling 300px
            backToTopButton.classList.add('show');
        } else {
            backToTopButton.classList.remove('show');
        }
    });

    // Scroll to top when button is clicked
    backToTopButton.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // --- Simple Header Active Link on Scroll (Basic Example) ---
    // This is a basic implementation. For more complex single-page apps,
    // consider Intersection Observer API or a dedicated library.
    const sections = document.querySelectorAll('section[id]');
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - document.querySelector('header').offsetHeight;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= sectionTop - 50 && pageYOffset < sectionTop + sectionHeight - 50) {
                current = section.getAttribute('id');
            }
        });

        document.querySelectorAll('nav ul li a').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').substring(1) === current) {
                link.classList.add('active');
            }
        });
    });

     // Initialize active class for the home section on load
     const homeLink = document.querySelector('nav ul li a[href="#home"]');
     if (homeLink) {
         homeLink.classList.add('active');
     }

});


document.addEventListener('DOMContentLoaded', () => {

    // --- Smooth Scrolling for Navigation (Keep existing code) ---
    document.querySelectorAll('nav ul li a').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);

            if (targetSection) {
                window.scrollTo({
                    top: targetSection.offsetTop - document.querySelector('header').offsetHeight,
                    behavior: 'smooth'
                });

                document.querySelectorAll('nav ul li a').forEach(link => {
                    link.classList.remove('active');
                });
                this.classList.add('active');
            }
        });
    });

    // --- Back to Top Button (Keep existing code) ---
    const backToTopButton = document.createElement('button');
    backToTopButton.classList.add('back-to-top');
    backToTopButton.innerHTML = '&#8679;';
    document.body.appendChild(backToTopButton);

    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTopButton.classList.add('show');
        } else {
            backToTopButton.classList.remove('show');
        }
    });

    backToTopButton.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // --- Simple Header Active Link on Scroll (Keep existing code) ---
    const sections = document.querySelectorAll('section[id]');
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - document.querySelector('header').offsetHeight;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= sectionTop - 50 && pageYOffset < sectionTop + sectionHeight - 50) {
                current = section.getAttribute('id');
            }
        });

        document.querySelectorAll('nav ul li a').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').substring(1) === current) {
                link.classList.add('active');
            }
        });
    });

    const homeLink = document.querySelector('nav ul li a[href="#home"]');
    if (homeLink) {
        homeLink.classList.add('active');
    }

    // --- NEW: Google Forms AJAX Submission ---
    const contactForm = document.getElementById('contactForm');
    const formMessages = document.getElementById('formMessages');

    // Replace with YOUR Google Form submission URL (change viewform to formResponse)
    const googleFormURL = 'https://docs.google.com/forms/d/e/1FAIpQLSebdIHj-M-HQd_QqlsxWuoktFP7WQFWd2i6n-rInumgxSFFAA/formResponse';

    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault(); // Prevent default form submission (page reload)

            // Clear previous messages
            formMessages.textContent = '';
            formMessages.classList.remove('success', 'error');
            formMessages.style.display = 'none';

            const formData = new FormData(contactForm); // Collects all form data by 'name' attributes

            try {
                // Fetch request to send data to Google Forms
                const response = await fetch(googleFormURL, {
                    method: 'POST',
                    body: formData,
                    mode: 'no-cors' // Crucial for submitting to Google Forms from another domain
                });

                // Since mode: 'no-cors' means we can't read the response status,
                // we assume success if no network error occurred.
                // Google Forms will record the submission.

                formMessages.textContent = 'Thank you for your message! We will get back to you soon.';
                formMessages.classList.add('success');
                formMessages.style.display = 'block';

                contactForm.reset(); // Clear the form fields after successful submission

            } catch (error) {
                console.error('Error submitting form:', error);
                formMessages.textContent = 'Oops! Something went wrong. Please try again or contact us directly.';
                formMessages.classList.add('error');
                formMessages.style.display = 'block';
            }
        });
    }
});