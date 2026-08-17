 // Mobile menu toggle
    const menuBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.getElementById('navLinks');
    if(menuBtn) {
        menuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('show');
        });
    }

    // smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if(targetId === "#") return;
            const targetElem = document.querySelector(targetId);
            if(targetElem) {
                e.preventDefault();
                targetElem.scrollIntoView({ behavior: 'smooth', block: 'start' });
                // close mobile menu after click on link
                if(navLinks.classList.contains('show')) {
                    navLinks.classList.remove('show');
                }
            }
        });
    });

    // Form submission handler with simple validation + success message (JS)
    const volleyForm = document.getElementById('volleyForm');
    const feedbackDiv = document.getElementById('formFeedback');

    volleyForm.addEventListener('submit', function(event) {
        event.preventDefault();

        const fullname = document.getElementById('fullname').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const age = document.getElementById('age').value;
        const level = document.getElementById('level').value;
        const group = document.getElementById('group').value;

        // validation
        if(!fullname || fullname.length < 3) {
            feedbackDiv.innerHTML = '<div class="success-message" style="background:#fee2e2; color:#b91c1c;"><i class="fas fa-exclamation-circle"></i> نام و نام خانوادگی معتبر وارد کنید (حداقل ۳ حرف)</div>';
            return;
        }
        const phoneRegex = /^09[0-9]{9}$/;
        if(!phoneRegex.test(phone)) {
            feedbackDiv.innerHTML = '<div class="success-message" style="background:#fee2e2; color:#b91c1c;"><i class="fas fa-exclamation-circle"></i> شماره تماس باید با ۰۹ و ۱۰ رقم باشد.</div>';
            return;
        }
        if(!age || age < 7 || age > 45) {
            feedbackDiv.innerHTML = '<div class="success-message" style="background:#fee2e2; color:#b91c1c;"><i class="fas fa-exclamation-circle"></i> سن باید بین ۷ تا ۴۵ سال باشد.</div>';
            return;
        }
        if(!level || !group) {
            feedbackDiv.innerHTML = '<div class="success-message" style="background:#fee2e2; color:#b91c1c;"><i class="fas fa-exclamation-circle"></i> لطفا سطح و گروه سنی را انتخاب کنید.</div>';
            return;
        }

        // Simulate successful registration
        feedbackDiv.innerHTML = `<div class="success-message"><i class="fas fa-check-circle"></i> ${fullname} عزیز، ثبت‌نام شما با موفقیت انجام شد. کارشناسان آکادمی هدف به زودی با شما تماس می‌گیرند! 🏐</div>`;
        
        // optional: reset form after 3 seconds? we just clear after 5s keep but not reseting automatically for better ux
        volleyForm.reset();
        setTimeout(() => {
            feedbackDiv.innerHTML = '';
        }, 8000);
    });

    // adding fade-up effect observer optional
    const fadeElements = document.querySelectorAll('.fade-up');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if(entry.isIntersecting) {
                entry.target.style.opacity = 1;
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.2 });
    fadeElements.forEach(el => {
        el.style.opacity = 0;
        el.style.transform = 'translateY(25px)';
        el.style.transition = '0.5s ease';
        observer.observe(el);
    });
    // also manually trigger for any fresh cards
    window.addEventListener('load', () => {
        document.querySelectorAll('.feature-card, .coach-card').forEach(card => {
            card.style.opacity = 0;
            card.style.transform = 'translateY(20px)';
            card.style.transition = '0.5s';
            observer.observe(card);
        });
    });