document.addEventListener('DOMContentLoaded', function() {
    const observerOptions = {
        threshold: 0.2,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    const sections = document.querySelectorAll('.section-content');
    sections.forEach(section => {
        observer.observe(section);
    });

    let lastScrollTop = 0;
    const carContainer = document.querySelector('.car-container');
    const porscheText = document.querySelector('.porsche-text');
    const gt3rsText = document.querySelector('.gt3rs-text');
    const blurOverlay = document.getElementById('blurOverlay');
    const sakuraTopRight = document.querySelector('.sakura-top-right');
    const sakuraBottomLeft = document.querySelector('.sakura-bottom-left');
    const logoTop = document.querySelector('.logo-top');
    const container = document.querySelector('.container');

    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const windowHeight = window.innerHeight;
        const scrollProgress = Math.min(scrollTop / windowHeight, 1);

        if (blurOverlay) {
            const blurAmount = Math.min(scrollProgress * 20, 20);
            const blurHeight = Math.min(40 + scrollProgress * 20, 60);
            blurOverlay.style.backdropFilter = `blur(${blurAmount}px)`;
            blurOverlay.style.webkitBackdropFilter = `blur(${blurAmount}px)`;
            blurOverlay.style.height = `${blurHeight}vh`;
        }

        if (container && scrollTop < windowHeight * 2) {
            const translateY = scrollTop * 0.3;
            container.style.transform = `translateY(${translateY}px)`;
        }

        if (carContainer && scrollTop < windowHeight * 2) {
            const translateY = scrollTop * 0.8;
            carContainer.style.transform = `translateX(-50%) translateY(${translateY}px)`;
        }

        if (sakuraTopRight && scrollTop < windowHeight * 2) {
            const translateY = scrollTop * 0.2;
            sakuraTopRight.style.transform = `translateY(${translateY}px)`;
        }

        if (sakuraBottomLeft && scrollTop < windowHeight * 2) {
            const translateY = -scrollTop * 0.2;
            sakuraBottomLeft.style.transform = `translateY(${translateY}px)`;
        }

        if (logoTop && scrollTop < windowHeight * 2) {
            const translateY = scrollTop * 0.15;
            logoTop.style.transform = `translateY(${translateY}px)`;
        }

        if (porscheText && scrollTop < windowHeight * 2) {
            const translateY = scrollTop * 0.4;
            const opacity = Math.max(0, 1 - scrollProgress * 1.5);
            porscheText.style.transform = `translateX(-50%) translateY(${translateY}px)`;
            porscheText.style.opacity = opacity;
        }

        if (gt3rsText && scrollTop < windowHeight * 2) {
            const translateY = scrollTop * 0.4;
            const opacity = Math.max(0, 1 - scrollProgress * 1.5);
            gt3rsText.style.transform = `translateX(calc(-50% + 200px)) rotate(-2deg) translateY(${translateY}px)`;
            gt3rsText.style.opacity = opacity;
        }

        const glows = document.querySelectorAll('.pink-glow');
        glows.forEach((glow, index) => {
            if (scrollTop < windowHeight * 2) {
                const speed = 0.1 + (index % 3) * 0.1;
                const translateY = scrollTop * speed;
                glow.style.transform = `translateY(${translateY}px)`;
            }
        });

        lastScrollTop = scrollTop;
    });
});

