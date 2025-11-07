document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.querySelector('.menu-toggle');
    const nav = document.getElementById('main-nav');

    // 1. Implementación del menú hamburguesa (Versión móvil)
    menuToggle.addEventListener('click', function() {
        // Toggle de la visibilidad del menú
        if (nav.style.display === 'flex') {
            nav.style.display = 'none';
        } else {
            nav.style.display = 'flex';
        }
    });
    
    // Cerrar el menú al hacer clic en un enlace
    nav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', function() {
            if (window.innerWidth <= 768) {
                nav.style.display = 'none';
            }
        });
    });

    // 2. Implementación de Scroll Reveal para animaciones
    function revealElements() {
        const reveals = document.querySelectorAll('.reveal');
        
        for (let i = 0; i < reveals.length; i++) {
            const windowHeight = window.innerHeight;
            const elementTop = reveals[i].getBoundingClientRect().top;
            const elementVisible = 150; // El elemento es visible cuando está a 150px del borde inferior

            if (elementTop < windowHeight - elementVisible) {
                reveals[i].classList.add('visible');
            }
        }
    }

    // Ejecutar la función al cargar y al hacer scroll
    window.addEventListener('scroll', revealElements);
    window.addEventListener('resize', revealElements);
    
    // Ejecutar al inicio para elementos que ya están en el viewport
    revealElements();
});