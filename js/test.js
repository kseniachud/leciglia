const header = document.querySelector('.header');
const burger = document.querySelector('.header__burger');

if (header && burger) {
    burger.addEventListener('click', function () {
        const isOpen = header.classList.toggle('header--menu-open');
        burger.setAttribute('aria-expanded', isOpen);
        burger.setAttribute('aria-label', isOpen ? 'Закрыть меню' : 'Открыть меню');
    }
)};
    const menuLinks = document.querySelector(
        '.header__nav a, .header__actions a'
    );

    menuLinks.forEach(function (link) {
        link.addEventListener('click', function () {
            header.classList.remove('header--menu-open');
            burger.setAttribute('aria-expanded', 'false');
            burger.setAttribute('aria-label', 'Открыть меню');
        }
    
    )
    }
)
