<script>
        // Smooth scrolling for navigation links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });

        // Form submission handler
        document.querySelector('.contact-form').addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Merci pour votre message ! Nous vous répondrons bientôt.');
            this.reset();
        });

        // Stage card hover effect
        document.querySelectorAll('.btn-postuler').forEach(btn => {
            btn.addEventListener('click', function() {
                alert('Redirection vers le formulaire de candidature...');
            });
        });

        // Ville buttons toggle
        document.querySelectorAll('.ville-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                this.classList.toggle('active');
            });
        });

        // Social media links
        document.querySelectorAll('.social-icon').forEach(icon => {
            icon.addEventListener('click', function(e) {
                e.preventDefault();
                const platform = this.classList.contains('facebook') ? 'Facebook' : 
                               this.classList.contains('youtube') ? 'YouTube' : 'LinkedIn';
                alert(`Redirection vers notre page ${platform}...`);
            });
        });
    </script>