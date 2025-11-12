document.addEventListener('DOMContentLoaded', () => {

    // --- Mobile Menu Functionality ---
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                if (navMenu.classList.contains('active')) {
                    hamburger.classList.remove('active');
                    navMenu.classList.remove('active');
                }
            });
        });
    }

    // --- Smooth Scrolling for Anchor Links ---
    document.querySelectorAll('.smooth-scroll').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            document.querySelector(targetId).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // --- Signup Modal Open/Close Functionality ---
    const modal = document.getElementById('signup-modal');
    const openModalBtns = document.querySelectorAll('.open-modal-btn');
    const closeModalBtn = document.querySelector('.modal-close-btn');
    const overlay = document.querySelector('.modal-overlay');

    if (modal && openModalBtns.length && closeModalBtn && overlay) {
        const openModal = (e) => {
            e.preventDefault();
            modal.classList.remove('hidden');
            document.body.classList.add('no-scroll');
        };
        const closeModal = () => {
            modal.classList.add('hidden');
            document.body.classList.remove('no-scroll');
        };
        openModalBtns.forEach(btn => btn.addEventListener('click', openModal));
        closeModalBtn.addEventListener('click', closeModal);
        overlay.addEventListener('click', closeModal);
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
                closeModal();
            }
        });
    }

    // --- Signup Form Validation ---
    const form = document.getElementById('signup-form');
    if (form) {
        const fullname = document.getElementById('fullname');
        const email = document.getElementById('email');
        const password = document.getElementById('password');
        const confirmPassword = document.getElementById('confirm-password');

        const showError = (input, message) => {
            const formGroup = input.parentElement;
            formGroup.classList.add('error');
            formGroup.classList.remove('success');
            const error = formGroup.querySelector('.error-message');
            error.textContent = message;
        };
        const showSuccess = (input) => {
            const formGroup = input.parentElement;
            formGroup.classList.remove('error');
            formGroup.classList.add('success');
            const error = formGroup.querySelector('.error-message');
            error.textContent = '';
        };
        const checkEmail = (input) => {
            const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
            if (re.test(input.value.trim())) {
                showSuccess(input);
                return true;
            } else if (input.value.trim() !== '') {
                showError(input, 'Email is not valid');
                return false;
            }
        };
        const checkRequired = (inputs) => {
            let allValid = true;
            inputs.forEach(input => {
                if (input.value.trim() === '') {
                    showError(input, ${getFieldName(input)} is required);
                    allValid = false;
                } else {
                    showSuccess(input);
                }
            });
            return allValid;
        };
        const checkLength = (input, min) => {
            if (input.value.length > 0 && input.value.length < min) {
                showError(input, ${getFieldName(input)} must be at least ${min} characters);
                return false;
            }
            return true;
        };
        const checkPasswordsMatch = (input1, input2) => {
            if (input2.value.length > 0 && input1.value !== input2.value) {
                showError(input2, 'Passwords do not match');
                return false;
            }
            return true;
        };
        const getFieldName = (input) => input.id.charAt(0).toUpperCase() + input.id.slice(1).replace('-',' ');

        form.addEventListener('submit', function (e) {
            e.preventDefault();
            let isRequiredValid = checkRequired([fullname, email, password, confirmPassword]);
            let isPasswordLengthValid = checkLength(password, 8);
            let isEmailValid = checkEmail(email);
            let isPasswordMatch = checkPasswordsMatch(password, confirmPassword);
            if (isRequiredValid && isPasswordLengthValid && isEmailValid && isPasswordMatch) {
                const modalContent = document.querySelector('.modal-content');
                modalContent.innerHTML = <div style="text-align: center;"><h2 style="color: #10B981;">Success!</h2><p>Welcome to Alumly! Check your email to verify your account.</p><button class="btn btn-primary" onclick="window.location.reload()">Awesome!</button></div>;
            }
        });
    }
    
    // --- Hero Section Typing Effect ---
    const typingElement = document.getElementById('typing-effect');
    if (typingElement) {
        const textToType = "Find Your Path. Guided by Grads.";
        let i = 0;
        const typeWriter = () => {
            if (i < textToType.length) {
                typingElement.innerHTML += textToType.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            }
        };
        typeWriter();
    }

    // --- Alumni Filter Functionality ---
    const filterContainer = document.querySelector('.filter-controls');
    const alumniCards = document.querySelectorAll('.alumni-card');
    if (filterContainer && alumniCards.length) {
        filterContainer.addEventListener('click', (e) => {
            if (e.target.classList.contains('filter-btn')) {
                filterContainer.querySelector('.active').classList.remove('active');
                e.target.classList.add('active');
                const filterValue = e.target.getAttribute('data-filter');
                alumniCards.forEach(card => {
                    if (card.dataset.category === filterValue || filterValue === 'all') {
                        card.classList.remove('hide');
                    } else {
                        card.classList.add('hide');
                    }
                });
            }
        });
    }
    
    // --- Success Story Carousel ---
    const track = document.querySelector('.carousel-track');
    if (track) {
        const slides = Array.from(track.children);
        const nextButton = document.querySelector('.next-btn');
        const prevButton = document.querySelector('.prev-btn');
        const dotsNav = document.querySelector('.carousel-dots');
        if (slides.length > 0) {
            slides.forEach((slide, index) => { const dot = document.createElement('button'); dot.classList.add('carousel-dot'); if (index === 0) dot.classList.add('active'); dotsNav.appendChild(dot); });
            const dots = Array.from(dotsNav.children);
            const slideWidth = slides[0].getBoundingClientRect().width;
            const setSlidePosition = (slide, index) => { slide.style.left = slideWidth * index + 'px'; };
            slides.forEach(setSlidePosition);
            const moveToSlide = (currentSlide, targetSlide) => { track.style.transform = 'translateX(-' + targetSlide.style.left + ')'; currentSlide.classList.remove('current-slide'); targetSlide.classList.add('current-slide'); };
            const updateDots = (currentDot, targetDot) => { currentDot.classList.remove('active'); targetDot.classList.add('active'); };
            const move = (direction) => {
                const currentSlide = track.querySelector('.current-slide') || slides[0];
                let targetSlide;
                if (direction === 'next') { targetSlide = currentSlide.nextElementSibling || slides[0]; }
                else { targetSlide = currentSlide.previousElementSibling || slides[slides.length - 1]; }
                const currentDot = dotsNav.querySelector('.active');
                const targetIndex = slides.findIndex(slide => slide === targetSlide);
                const targetDot = dots[targetIndex];
                moveToSlide(currentSlide, targetSlide); updateDots(currentDot, targetDot);
            };
            nextButton.addEventListener('click', () => move('next'));
            prevButton.addEventListener('click', () => move('left'));
            dotsNav.addEventListener('click', e => {
                const targetDot = e.target.closest('button.carousel-dot');
                if (!targetDot) return;
                const currentSlide = track.querySelector('.current-slide') || slides[0];
                const currentDot = dotsNav.querySelector('.active');
                const targetIndex = dots.findIndex(dot => dot === targetDot);
                const targetSlide = slides[targetIndex];
                moveToSlide(currentSlide, targetSlide); updateDots(currentDot, targetDot);
            });
            setInterval(() => move('next'), 5000);
        }
    }

    // --- FAQ Accordion Functionality ---
    const faqItems = document.querySelectorAll('.faq-item');
    if (faqItems.length) {
        faqItems.forEach(item => {
            const question = item.querySelector('.faq-question');
            question.addEventListener('click', () => {
                const isOpen = item.classList.contains('active');
                faqItems.forEach(i => { i.classList.remove('active'); i.querySelector('.faq-answer').style.maxHeight = null; i.querySelector('.faq-icon').textContent = '+'; });
                if (!isOpen) {
                    item.classList.add('active');
                    item.querySelector('.faq-answer').style.maxHeight = item.querySelector('.faq-answer').scrollHeight + 'px';
                    item.querySelector('.faq-icon').textContent = '−';
                }
            });
        });
    }

});