document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Mobile Sidebar Toggle
    const mobileToggle = document.getElementById('mobile-toggle');
    const sidebar = document.getElementById('sidebar');
    
    if (mobileToggle && sidebar) {
        mobileToggle.addEventListener('click', () => {
            sidebar.classList.toggle('active');
            
            // Change icon
            const icon = mobileToggle.querySelector('i');
            if (sidebar.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }

    // Close sidebar when clicking outside on mobile
    document.addEventListener('click', (e) => {
        if (window.innerWidth <= 992) {
            if (!sidebar.contains(e.target) && !mobileToggle.contains(e.target) && sidebar.classList.contains('active')) {
                sidebar.classList.remove('active');
                mobileToggle.querySelector('i').classList.remove('fa-times');
                mobileToggle.querySelector('i').classList.add('fa-bars');
            }
        }
    });

    // 2. Typing Effect
    const typingText = document.querySelector('.typing-text');
    const phrases = [
        "Full-Stack Developer", 
        "Data Enthusiast", 
        "Football Analyst", 
        "Machine Learning Engineer"
    ];
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingDelay = 100;
    const erasingDelay = 50;
    const newPhraseDelay = 2000;

    function type() {
        if (!typingText) return;

        const currentPhrase = phrases[phraseIndex];
        
        if (isDeleting) {
            typingText.textContent = "I'm a " + currentPhrase.substring(0, charIndex - 1);
            charIndex--;
            typingDelay = erasingDelay;
        } else {
            typingText.textContent = "I'm a " + currentPhrase.substring(0, charIndex + 1);
            charIndex++;
            typingDelay = 100; // Normal typing speed
        }

        if (!isDeleting && charIndex === currentPhrase.length) {
            isDeleting = true;
            typingDelay = newPhraseDelay; // Pause at end of phrase
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            typingDelay = 500; // Pause before typing next phrase
        }

        setTimeout(type, typingDelay);
    }

    // Start typing effect
    if (typingText) {
        setTimeout(type, 1000);
    }

    // 3. Navigation Active State on Scroll
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    function highlightNav() {
        let current = '';
        const scrollY = window.pageYOffset;

        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100; // Offset for better accuracy

            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', highlightNav);

    // 4. Smooth Scrolling for internal links (already handled mostly by CSS smooth scroll, but this ensures accurate offset if needed)
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Only apply custom smooth scroll if not mobile (mobile sidebar logic takes precedence)
            if (window.innerWidth > 992) {
                // If you want custom JS scrolling, uncomment below. Currently relying on CSS scroll-behavior: smooth.
                /*
                e.preventDefault();
                const targetId = this.getAttribute('href');
                const targetSection = document.querySelector(targetId);
                window.scrollTo({
                    top: targetSection.offsetTop,
                    behavior: 'smooth'
                });
                */
            } else {
                // Close sidebar on mobile when a link is clicked
                sidebar.classList.remove('active');
                mobileToggle.querySelector('i').classList.remove('fa-times');
                mobileToggle.querySelector('i').classList.add('fa-bars');
            }
        });
    });

    // 5. Skill Bar Animation on Scroll
    const skillFills = document.querySelectorAll('.skill-fill');
    let animated = false;

    function animateSkills() {
        const aboutSection = document.getElementById('about');
        if (!aboutSection || animated) return;

        const sectionTop = aboutSection.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;

        if (sectionTop < windowHeight - 100) {
            skillFills.forEach(fill => {
                const width = fill.getAttribute('data-width');
                fill.style.width = width;
            });
            animated = true;
        }
    }

    window.addEventListener('scroll', animateSkills);
    // Check once on load in case it's already in view
    animateSkills();

    // 6. Contact Form Submission (Prevent Default)
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = contactForm.querySelector('.submit-btn');
            const originalText = btn.textContent;
            
            btn.textContent = 'Sending...';
            btn.style.opacity = '0.8';
            
            // Simulate API call
            setTimeout(() => {
                btn.textContent = 'Message Sent!';
                btn.style.backgroundColor = '#10B981'; // Success green
                btn.style.borderColor = '#10B981';
                btn.style.boxShadow = 'none';
                contactForm.reset();
                
                setTimeout(() => {
                    btn.textContent = originalText;
                    btn.style.backgroundColor = '';
                    btn.style.borderColor = '';
                    btn.style.boxShadow = '';
                    btn.style.opacity = '1';
                }, 3000);
            }, 1500);
        });
    }

    // 7. Interactive Style Switcher
    const styleSwitcher = document.getElementById('style-switcher');
    const switcherToggler = document.getElementById('style-switcher-toggler');
    
    if (switcherToggler && styleSwitcher) {
        // Toggle panel open/close
        switcherToggler.addEventListener('click', (e) => {
            e.stopPropagation();
            styleSwitcher.classList.toggle('open');
            const icon = switcherToggler.querySelector('i');
            icon.classList.toggle('fa-spin');
        });

        // Close when clicking outside of switcher
        document.addEventListener('click', (e) => {
            if (!styleSwitcher.contains(e.target) && styleSwitcher.classList.contains('open')) {
                styleSwitcher.classList.remove('open');
                switcherToggler.querySelector('i').classList.remove('fa-spin');
            }
        });

        // Hide switcher on page scroll
        window.addEventListener('scroll', () => {
            if (styleSwitcher.classList.contains('open')) {
                styleSwitcher.classList.remove('open');
                switcherToggler.querySelector('i').classList.remove('fa-spin');
            }
        });

        // Accent Colors Map
        const colorsMap = {
            '#3B82F6': { light: '#60A5FA', glow: 'rgba(59, 130, 246, 0.4)' },
            '#E61E38': { light: '#FF5A70', glow: 'rgba(230, 30, 56, 0.4)' },
            '#F97316': { light: '#FB923C', glow: 'rgba(249, 115, 22, 0.4)' },
            '#F59E0B': { light: '#FBBF24', glow: 'rgba(245, 158, 11, 0.4)' },
            '#10B981': { light: '#34D399', glow: 'rgba(16, 185, 129, 0.4)' }
        };

        // Handle Accent Color Click
        const colorDots = document.querySelectorAll('.color-dot');
        colorDots.forEach(dot => {
            dot.addEventListener('click', () => {
                colorDots.forEach(d => d.classList.remove('active'));
                dot.classList.add('active');
                
                const hexColor = dot.getAttribute('data-color');
                const mapping = colorsMap[hexColor] || { light: hexColor, glow: 'rgba(255,255,255,0.4)' };
                
                document.documentElement.style.setProperty('--primary-color', hexColor);
                document.documentElement.style.setProperty('--primary-light', mapping.light);
                document.documentElement.style.setProperty('--primary-glow', mapping.glow);
            });
        });

        // Handle Background Color Preset Click
        const bgDots = document.querySelectorAll('.bg-dot');
        const bgColorPicker = document.getElementById('bg-color-picker');

        bgDots.forEach(dot => {
            dot.addEventListener('click', () => {
                bgDots.forEach(d => d.classList.remove('active'));
                dot.classList.add('active');
                
                const bgColor = dot.getAttribute('data-bg');
                document.documentElement.style.setProperty('--bg-color', bgColor);
                if (bgColorPicker) {
                    bgColorPicker.value = bgColor;
                }
            });
        });

        // Handle Custom Background Color Picker change
        if (bgColorPicker) {
            bgColorPicker.addEventListener('input', (e) => {
                const colorVal = e.target.value;
                document.documentElement.style.setProperty('--bg-color', colorVal);
                
                // Remove active class from preset dots if custom color doesn't match presets
                bgDots.forEach(dot => {
                    if (dot.getAttribute('data-bg').toLowerCase() === colorVal.toLowerCase()) {
                        dot.classList.add('active');
                    } else {
                        dot.classList.remove('active');
                    }
                });
            });
        }

        // Handle Body Skin (Light / Dark Mode)
        const skinRadios = document.querySelectorAll('input[name="body-skin"]');
        skinRadios.forEach(radio => {
            radio.addEventListener('change', (e) => {
                const skin = e.target.value;
                if (skin === 'light') {
                    document.documentElement.style.setProperty('--bg-color', '#F8FAFC');
                    document.documentElement.style.setProperty('--text-color', '#0F172A');
                    document.documentElement.style.setProperty('--text-muted', '#475569');
                    document.documentElement.style.setProperty('--sidebar-bg', 'rgba(255, 255, 255, 0.95)');
                    document.documentElement.style.setProperty('--card-bg', 'rgba(255, 255, 255, 0.7)');
                    document.documentElement.style.setProperty('--card-border', 'rgba(0, 0, 0, 0.08)');
                    
                    if (bgColorPicker) bgColorPicker.value = '#F8FAFC';
                } else {
                    document.documentElement.style.setProperty('--bg-color', '#0F172A');
                    document.documentElement.style.setProperty('--text-color', '#F8FAFC');
                    document.documentElement.style.setProperty('--text-muted', '#94A3B8');
                    document.documentElement.style.setProperty('--sidebar-bg', 'rgba(15, 23, 42, 0.95)');
                    document.documentElement.style.setProperty('--card-bg', 'rgba(30, 41, 59, 0.4)');
                    document.documentElement.style.setProperty('--card-border', 'rgba(255, 255, 255, 0.08)');
                    
                    if (bgColorPicker) bgColorPicker.value = '#0F172A';
                    
                    // Activate default dark bg dot
                    bgDots.forEach(dot => {
                        if (dot.getAttribute('data-bg') === '#0F172A') {
                            dot.classList.add('active');
                        } else {
                            dot.classList.remove('active');
                        }
                    });
                }
            });
        });
    }
});
