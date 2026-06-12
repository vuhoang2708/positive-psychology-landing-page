/* ==========================================================================
   PERMA Work - Landing Page JavaScript Logic
   Includes: Accordion Toggle, Form Validation, Smooth Scroll
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    // 1. Accordion Syllabus Toggle Logic
    const accordionItems = document.querySelectorAll('.accordion-item');

    accordionItems.forEach(item => {
        const header = item.querySelector('.accordion-header');
        const content = item.querySelector('.accordion-content');
        const icon = item.querySelector('.accordion-icon');

        // Initial setup for default active item
        if (item.classList.contains('active')) {
            content.style.maxHeight = content.scrollHeight + 'px';
        }

        header.addEventListener('click', () => {
            const isActive = item.classList.contains('active');

            // Close all items
            accordionItems.forEach(otherItem => {
                otherItem.classList.remove('active');
                otherItem.querySelector('.accordion-content').style.maxHeight = null;
                otherItem.querySelector('.accordion-icon').textContent = '+';
                otherItem.querySelector('.accordion-header').setAttribute('aria-expanded', 'false');
            });

            // Open clicked item if it wasn't active
            if (!isActive) {
                item.classList.add('active');
                content.style.maxHeight = content.scrollHeight + 'px';
                icon.textContent = '−';
                header.setAttribute('aria-expanded', 'true');
            }
        });
    });

    // Recalculate accordion height on window resize
    window.addEventListener('resize', () => {
        const activeItem = document.querySelector('.accordion-item.active');
        if (activeItem) {
            const content = activeItem.querySelector('.accordion-content');
            content.style.maxHeight = content.scrollHeight + 'px';
        }
    });


    // 2. Form Validation & Submission Logic
    const registrationForm = document.getElementById('registration-form');
    const successBox = document.getElementById('form-success');
    const submitBtn = document.getElementById('submit-btn');

    registrationForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Target form inputs
        const fullName = document.getElementById('fullName');
        const email = document.getElementById('email');
        const phone = document.getElementById('phone');
        const companyName = document.getElementById('companyName');
        const employeeCount = document.getElementById('employeeCount');

        let isValid = true;

        // Validation helper functions
        const setError = (input, show) => {
            const formGroup = input.closest('.form-group');
            if (show) {
                formGroup.classList.add('error');
                isValid = false;
            } else {
                formGroup.classList.remove('error');
            }
        };

        const validateEmail = (emailVal) => {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return emailRegex.test(emailVal.trim());
        };

        // Validate Full Name
        if (fullName.value.trim() === '') {
            setError(fullName, true);
        } else {
            setError(fullName, false);
        }

        // Validate Email
        if (email.value.trim() === '' || !validateEmail(email.value)) {
            setError(email, true);
        } else {
            setError(email, false);
        }

        // Validate Phone Number
        if (phone.value.trim() === '' || phone.value.trim().length < 8) {
            setError(phone, true);
        } else {
            setError(phone, false);
        }

        // Validate Company Name
        if (companyName.value.trim() === '') {
            setError(companyName, true);
        } else {
            setError(companyName, false);
        }

        // Validate Employee Count
        if (employeeCount.value === '') {
            setError(employeeCount, true);
        } else {
            setError(employeeCount, false);
        }

        // If validation passes, simulate submission
        if (isValid) {
            submitBtn.disabled = true;
            submitBtn.textContent = 'Đang xử lý đăng ký...';

            // Simulate API request delay
            setTimeout(() => {
                successBox.classList.add('show');
                submitBtn.textContent = 'Đăng Ký Thành Công';
            }, 1200);
        }
    });

    // Real-time error removal when user starts typing/editing
    const formInputs = registrationForm.querySelectorAll('input, select, textarea');
    formInputs.forEach(input => {
        input.addEventListener('input', () => {
            const formGroup = input.closest('.form-group');
            if (formGroup.classList.contains('error')) {
                formGroup.classList.remove('error');
            }
        });
        if (input.tagName === 'SELECT') {
            input.addEventListener('change', () => {
                const formGroup = input.closest('.form-group');
                if (formGroup.classList.contains('error')) {
                    formGroup.classList.remove('error');
                }
            });
        }
    });


    // 3. Smooth Anchor Scroll
    const anchorLinks = document.querySelectorAll('a[href^="#"]');

    anchorLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const targetId = link.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                e.preventDefault();
                const offsetHeader = 72; // height of sticky header
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - offsetHeader;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

});
