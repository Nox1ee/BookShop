export function drawBurger() {
    let burgerBtn = document.querySelector('.header__burger-button');
    let navList = document.querySelector('.nav-list');
    let headerBtns = document.querySelector('.header__buttons');

    // Открытие/закрытие меню при клике на кнопку Burger
    burgerBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        navList.classList.toggle('active');

        // Если меню открыто - прячем кнопки
        if (navList.classList.contains('active')) {
            headerBtns.style.display = 'none'
        } else {
            headerBtns.style.display = 'flex'
        }
    });


    // Закрытие меню, при клике в другом месте
    document.addEventListener('click', function(e) {
        // Проверяем, что клик был НЕ по списку меню и НЕ по кнопке бургера
        if (!navList.contains(e.target) && !burgerBtn.contains(e.target)) {
            navList.classList.remove('active');
            headerBtns.style.display = 'flex';
        }
    });
}
