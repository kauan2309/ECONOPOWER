document.addEventListener('DOMContentLoaded', function () {
    const navLinks = document.querySelectorAll('.nav-item');
    const screens = document.querySelectorAll('.screen');

    navLinks.forEach(link => {
        link.addEventListener('click', function (event) {
            event.preventDefault();

            // Oculta todas as telas
            screens.forEach(screen => {
                screen.style.display = 'none';
            });

            // Mostra a tela correspondente
            const targetId = this.getAttribute('href');
            const targetScreen = document.querySelector(targetId);
            if (targetScreen) {
                targetScreen.style.display = 'flex';
            }

            // Atualiza a classe 'active' para todos os links de um mesmo menu
            const parentNav = this.closest('.bottom-nav');
            parentNav.querySelectorAll('.nav-item').forEach(nav => {
                nav.classList.remove('active');
            });

            // Adiciona a classe 'active' ao link clicado e aos seus equivalentes em outros menus
            document.querySelectorAll(`.nav-item[href="${targetId}"]`).forEach(activeLink => {
                activeLink.classList.add('active');
            });
        });

        // Permite navegação por teclado
        link.addEventListener('keydown', function (event) {
            if (event.key === 'Enter' || event.key === ' ') {
                link.click();
            }
        });
    });
});



