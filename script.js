// Simple parallax effect
        document.addEventListener('scroll', function() {
            const scrollY = window.scrollY;
            const hero = document.querySelector('.hero');
            hero.style.backgroundPosition = `center ${scrollY * 0.5}px`;
            
            // 3D tilt effect for gallery items on scroll
            const galleryItems = document.querySelectorAll('.gallery-item');
            galleryItems.forEach(item => {
                const rect = item.getBoundingClientRect();
                if(rect.top < window.innerHeight && rect.bottom > 0) {
                    const centerY = rect.top + rect.height/2;
                    const mousePercent = (centerY - window.innerHeight/2) / (window.innerHeight/2);
                    item.style.transform = `perspective(1000px) rotateY(${mousePercent * 5}deg) translateZ(0)`;
                }
            });
        });
        
        // Add some interactive 3D effects
        document.querySelectorAll('.gallery-item').forEach(item => {
            item.addEventListener('mousemove', function(e) {
                const rect = this.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                const angleY = (x - centerX) / centerX * 10;
                const angleX = (centerY - y) / centerY * 10;
                
                this.style.transform = `perspective(1000px) rotateY(${angleY}deg) rotateX(${angleX}deg) translateZ(20px)`;
            });
            
            item.addEventListener('mouseleave', function() {
                this.style.transform = 'perspective(1000px) rotateY(0) rotateX(0) translateZ(0)';
            });
        });