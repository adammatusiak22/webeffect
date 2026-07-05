/* ==========================================================================
   Webeffect Agency Interactive JavaScript
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================
       1. Sticky Header on Scroll
       ========================================================== */
    const header = document.querySelector('.header');
    
    const handleScroll = () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };
    
    window.addEventListener('scroll', handleScroll);
    // Trigger once on load in case page is refreshed scrolled down
    handleScroll();


    /* ==========================================================
       2. Hamburger Mobile Navigation Drawer
       ========================================================== */
    const hamburger = document.querySelector('.hamburger');
    const mobileNavOverlay = document.querySelector('.mobile-nav-overlay');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link, .mobile-nav-btn');
    
    const toggleMobileMenu = () => {
        const isOpen = hamburger.getAttribute('aria-expanded') === 'true';
        hamburger.setAttribute('aria-expanded', !isOpen);
        mobileNavOverlay.classList.toggle('open');
        
        if (!isOpen) {
            mobileNavOverlay.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden'; // Stop background scrolling
        } else {
            mobileNavOverlay.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = ''; // Restore scrolling
        }
    };
    
    hamburger.addEventListener('click', toggleMobileMenu);
    
    // Close mobile menu when links are clicked
    mobileNavLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (mobileNavOverlay.classList.contains('open')) {
                toggleMobileMenu();
            }
        });
    });


    /* ==========================================================
       3. Portfolio Filtering (Web vs Design)
       ========================================================== */
    const filterButtons = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all filter buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            const filterValue = button.getAttribute('data-filter');
            
            portfolioItems.forEach(item => {
                const itemCategory = item.getAttribute('data-category');
                
                if (filterValue === 'all' || itemCategory === filterValue) {
                    item.classList.remove('hidden');
                    // Force a quick redraw for animation
                    item.style.opacity = '0';
                    setTimeout(() => {
                        item.style.opacity = '1';
                    }, 50);
                } else {
                    item.classList.add('hidden');
                }
            });
        });
    });


    /* ==========================================================
       4. Pricing Category Switcher (Tabs)
       ========================================================== */
    const tabButtons = document.querySelectorAll('.pricing-tab-btn');
    const categoryGroups = document.querySelectorAll('.pricing-category-group');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Set active class on button
            tabButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            const categoryId = button.getAttribute('data-category');
            
            // Hide all category groups and show current one
            categoryGroups.forEach(group => {
                if (group.getAttribute('id') === categoryId) {
                    group.classList.add('active');
                } else {
                    group.classList.remove('active');
                }
            });
        });
    });


    /* ==========================================================
       5. Scroll-linked reveal animations (Intersection Observer)
       ========================================================== */
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Unobserve after showing so animation runs once
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px' // Trigger slightly before element enters screen
    });
    
    revealElements.forEach(element => {
        revealObserver.observe(element);
    });


    /* ==========================================================
       6. Contact Form Validation and Mock Submission
       ========================================================== */
    const contactForm = document.getElementById('contactForm');
    const successAlert = document.getElementById('form-success');
    const errorAlert = document.getElementById('form-general-error');
    
    // Regular expression for basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    // Validate individual fields on input change
    const validateField = (input, errorElement, validationFn) => {
        const isValid = validationFn(input.value);
        const formGroup = input.closest('.form-group') || input.closest('.form-checkbox');
        
        if (!isValid) {
            formGroup.classList.add('invalid');
        } else {
            formGroup.classList.remove('invalid');
        }
        
        return isValid;
    };
    
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const nameInput = document.getElementById('name');
        const phoneInput = document.getElementById('phone');
        const emailInput = document.getElementById('email');
        const messageInput = document.getElementById('message');
        const rodoInput = document.getElementById('rodo');
        
        // Validation functions
        const isNotEmpty = val => val.trim().length > 0;
        const isValidEmail = val => emailRegex.test(val.trim());
        const isChecked = () => rodoInput.checked;
        const isPhoneOptional = val => val.trim() === '' || val.trim().length >= 9;
        
        // Execute validation on all fields
        const isNameValid = validateField(nameInput, null, isNotEmpty);
        const isEmailValid = validateField(emailInput, null, isValidEmail);
        const isMessageValid = validateField(messageInput, null, isNotEmpty);
        const isRodoValid = validateField(rodoInput, null, isChecked);
        const isPhoneValid = validateField(phoneInput, null, isPhoneOptional);
        
        // Extra checkbox style binding
        if (!rodoInput.checked) {
            rodoInput.closest('.form-checkbox').classList.add('invalid');
        } else {
            rodoInput.closest('.form-checkbox').classList.remove('invalid');
        }
        
        const isFormValid = isNameValid && isEmailValid && isMessageValid && isRodoValid && isPhoneValid;
        
        // Reset alert views
        successAlert.classList.remove('show');
        errorAlert.classList.remove('show');
        
        if (isFormValid) {
            // Mock sending animation/state
            const submitBtn = contactForm.querySelector('.form-submit-btn');
            const originalBtnText = submitBtn.innerHTML;
            
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<span>Wysyłanie...</span> <i class="fa-solid fa-spinner fa-spin"></i>';
            
            setTimeout(() => {
                // Restore button
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnText;
                
                // Show success feedback
                successAlert.classList.add('show');
                
                // Reset fields
                contactForm.reset();
                
                // Scroll slightly to feedback
                successAlert.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }, 1500); // Mock network latency
            
        } else {
            // Show validation error feedback
            errorAlert.classList.add('show');
            errorAlert.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
    });
    
    // Live validation triggers on typing/blur
    document.getElementById('name').addEventListener('blur', function() {
        validateField(this, null, val => val.trim().length > 0);
    });
    document.getElementById('email').addEventListener('blur', function() {
        validateField(this, null, val => emailRegex.test(val.trim()));
    });
    document.getElementById('message').addEventListener('blur', function() {
        validateField(this, null, val => val.trim().length > 0);
    });
    document.getElementById('rodo').addEventListener('change', function() {
        if (this.checked) {
            this.closest('.form-checkbox').classList.remove('invalid');
        } else {
            this.closest('.form-checkbox').classList.add('invalid');
        }
    });

});
