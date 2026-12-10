document.addEventListener('DOMContentLoaded', () => {

    // 1. LÓGICA DE EFEITO MULTI-IMAGE (BRANCO / PRETO / VERDE)
    const heroImages = document.querySelectorAll('.hero-img');
    const toggleBtn = document.getElementById('toggle-photo-btn');

    let currentPhotoIndex = 0;

    function togglePhotos() {
        // Remove a classe 'active' de todas as imagens
        heroImages.forEach(img => img.classList.remove('active'));

        // Avança para o próximo índice (0 -> 1 -> 2 -> 0...)
        currentPhotoIndex = (currentPhotoIndex + 1) % heroImages.length;

        // Adiciona 'active' na imagem atual
        heroImages[currentPhotoIndex].classList.add('active');
    }

    // Alterna ao clicar no botão
    if (toggleBtn) {
        toggleBtn.addEventListener('click', togglePhotos);
    }

    // Alterna automaticamente a cada 5 segundos
    setInterval(togglePhotos, 5000);


/* document.addEventListener('DOMContentLoaded', () => {

    // 1. LÓGICA DE EFEITO DUAL-IMAGE (JALECO BRANCO / JALECO PRETO / VERDE)
    const imgWhite = document.querySelector('.img-white');
    const imgBlack = document.querySelector('.img-black');
    const imgGreen = document.querySelector('.img-green');
    const toggleBtn = document.getElementById('toggle-photo-btn');

    let currentPhoto = 'white';

    function togglePhotos() {
        if (currentPhoto === 'white') {
            imgWhite.classList.remove('active');
            imgBlack.classList.add('active');
            currentPhoto = 'black';
        } else {
            imgBlack.classList.remove('active');
            imgWhite.classList.add('active');
            currentPhoto = 'white';
        }
    } */

    // Alterna ao clicar no botão mágico
    if (toggleBtn) {
        toggleBtn.addEventListener('click', togglePhotos);
    }

    // Alterna automaticamente a cada 5 segundos para causar o efeito visual na tela inicial
    setInterval(togglePhotos, 5000);

    // 2. NAVEGAÇÃO SUAVE
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

});
