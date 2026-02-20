class Categories {
    constructor(loadData, books) {
        this.loadData = loadData;
        this.books = books
    }

    changeCategory() { // Смена категории
        const loadMoreBtn = document.getElementById('loadMore');
        const categoryList = document.querySelectorAll('.books__categories-item');

        categoryList.forEach((category, index)=> {
            category.classList.add(`n${index}`)
            category.setAttribute('data-index', `${index}`)
            category.addEventListener('click', () => {
                this.loadData.startIndex = 0; // Сброс начального индекса
                loadMoreBtn.style.display = 'none'; // Скрытие кнопки, до загрузки книг
                this.removeActiveCategory(category.dataset.index); // Удаление предыдущей категории
                this.loadData.subject = category.textContent; // Смена категории

                const booksContainer = document.querySelector('.books__list');
                booksContainer.textContent = ''; // Очищаем контейнер с книгами
                this.loadData.fetchData().then(() => { // Загружаем книги с новой категорией и отображаем
                    this.books.drawBooks()
                    loadMoreBtn.style.display = 'block'
                })
            })
        })
    }

    removeActiveCategory(num) { // Удаление стиля у предыдущей категории, при выборе новой
        const categoryContainer = document.querySelector('.books__categories-list')

        categoryContainer.querySelector('.active').classList.remove("active")
        categoryContainer.querySelector(".n" + num).classList.add("active");
    }
}

export default Categories;