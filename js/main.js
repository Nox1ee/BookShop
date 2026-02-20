import '../styles/style.scss';
import LoadData from './loadData.js';
import Books from './books.js';
import Categories from './categories.js';
import Slider from './slider.js';
import {drawBurger} from './burgerMenu.js';

class Main {
    constructor() {
        this.loadData = new LoadData(); // Экземпляр LoadData
        this.books = new Books(this.loadData); // Экземпляр Books
        this.categories = new Categories(this.loadData, this.books); // Экземпялр Categories
        this.slider = new Slider(); // Экземпляр Slider
    }

    start() {
        drawBurger(); // Отображение бургер-меню
        this.slider.initSlider(); // Слайдер
        this.books.loadMoreBtn(); // Кнопка "Load More"
        this.categories.changeCategory(); // Смена категорий
        this.books.drawBooks(); // Отображние книг
        this.books.updateCartCount(); // Обновление кол-ва товаров в корзине
    }
}

const main = new Main();
main.loadData.fetchData().then(() => main.start()) // Запуск после получения данных о книгах