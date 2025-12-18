 // Parallax Effect on Scroll
        window.addEventListener('scroll', function () {
            const scroll = window.pageYOffset;
            const arch = document.querySelector('.arch-img');
            if (arch) {
                arch.style.transform = `translateY(${scroll * 0.1}px)`;
            }
        });

        // Cart Logic
        let count = 0;
        function addToCart(name) {
            count++;
            document.getElementById('cart-count').innerText = count;
            const notify = document.getElementById('cart-notify');
            notify.innerText = `${name} added to bag`;
            notify.style.display = 'block';
            setTimeout(() => { notify.style.display = 'none'; }, 3000);
        }

        // Intersection Observer for Scroll Reveals
        const observerOptions = { threshold: 0.15 };
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                }
            });
        }, observerOptions);

        document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

        // Smooth Parallax on Mouse Move for Hero
        document.addEventListener('mousemove', (e) => {
            const moveX = (e.clientX - window.innerWidth / 2) * 0.01;
            const moveY = (e.clientY - window.innerHeight / 2) * 0.01;
            const arch = document.querySelector('.arch-container');
            if (arch) {
                arch.style.transform = `translate(${moveX}px, ${moveY}px)`;
            }
        });


        