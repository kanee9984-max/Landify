// script.js - interacción simple para la landing page

document.addEventListener('DOMContentLoaded', () => {
    const boton = document.getElementById('btnCotizar');

    if (boton) {
        // Opcional: evento de clic para análisis o conversión (sin alterar la navegación)
        boton.addEventListener('click', (e) => {
            // Puedes registrar el clic en Google Analytics, Facebook Pixel, etc.
            console.log('Usuario hizo clic en Solicitar cotización');
            // Si quieres un pequeño efecto visual adicional (opcional)
            boton.style.transform = 'scale(0.98)';
            setTimeout(() => {
                boton.style.transform = '';
            }, 150);
            // El enlace se abrirá normalmente (WhatsApp)
        });
    }

    // Efecto de aparición suave al cargar (opcional)
    const cards = document.querySelectorAll('.card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        setTimeout(() => {
            card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 100);
    });
});