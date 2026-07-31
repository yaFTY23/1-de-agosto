document.getElementById('surpriseBtn').addEventListener('click', function () {
    const hiddenMessage = document.getElementById('hiddenMessage');
    
    // Mostrar u ocultar el mensaje especial
    if (hiddenMessage.classList.contains('hidden')) {
        hiddenMessage.classList.remove('hidden');
        this.textContent = '💖 ¡Muchas gracias por existir! 💖';
    }

    // Disparar lluvia de corazones
    createHeartShower();
});

function createHeartShower() {
    const heartsContainer = document.getElementById('heartsContainer');
    
    for (let i = 0; i < 30; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.classList.add('heart');
            heart.innerHTML = '❤️';
            
            // Posición y tamaño aleatorio
            heart.style.left = Math.random() * 100 + 'vw';
            heart.style.animationDuration = Math.random() * 2 + 3 + 's';
            heart.style.fontSize = Math.random() * 1.5 + 1 + 'rem';
            
            heartsContainer.appendChild(heart);

            // Eliminar elemento después de caer
            setTimeout(() => {
                heart.remove();
            }, 5000);
        }, i * 100);
    }
}