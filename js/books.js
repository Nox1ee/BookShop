class Books {
    constructor(loadData) {
        this.loadData = loadData;
    }

    drawBooks() { // Отрисовка книг
        const data = this.loadData.data; // Получение данных о книгах из Utils
        const booksContainer = document.querySelector('.books__list') // Div-контейнер, куда добавляются книни
        const cartData = JSON.parse(localStorage.getItem('cart')) || [] // Хранилище с книгами, добавленными в корзину

        if (data && data.items.length > 0) { // Обработка полученных данных
            data.items.forEach(el => {

                const currency = () => {
                    if (el.saleInfo.retailPrice) {
                        let currencyCode = el.saleInfo.retailPrice.currencyCode
                        if (currencyCode === 'EUR') {
                            currencyCode = '&#8364;'
                        } else if (currencyCode === 'RUB') {
                            currencyCode = '&#8381;'
                        } else if (currencyCode === 'USD') {
                            currencyCode = '&#36;'
                        }
                        return currencyCode;
                    } 
                    return '';
                }

                const bookInfo = {
                    id: el.id,
                    bookCover: el.volumeInfo.imageLinks ? el.volumeInfo.imageLinks.thumbnail : './img/placeholder.png',
                    authors: el.volumeInfo.authors || 'No Information About The Author',
                    title: el.volumeInfo.title || 'No Title',
                    rating: (el.volumeInfo.averageRating / 5 ) * 100, // Вычисление процентов, для закрашивания звезд
                    reviews: el.volumeInfo.ratingsCount,
                    description: el.volumeInfo.description ? el.volumeInfo.description : 'No description',
                    currency: currency(),
                    price: el.saleInfo.retailPrice ? el.saleInfo.retailPrice.amount : 'Not for sale',
                }

                const cardDiv = document.createElement('div');
                cardDiv.className = `books__list-item`;
                cardDiv.innerHTML = 
                `
                <div class="books__list-item-image">
                    <img class="books__list-item-cover" src="${bookInfo.bookCover}" alt="${bookInfo.title}">
                </div>
                <div class="books__list-item-text">
                    <p class="books__list-item-author">${bookInfo.authors}</p>
                    <h1 class="books__list-item-title">${bookInfo.title}</h1>
                    <div class="books__list-item-rating" style="display: ${el.volumeInfo.averageRating ? 'inline-flex' : 'none'}">
                        <div class="back-stars">
                            ★★★★★
                            <div class="front-stars" style="width: ${bookInfo.rating}%">
                                ★★★★★
                            </div>
                        </div>
                        <p class="books__list-item-reviews">${bookInfo.reviews} review</p>
                    </div>
                    <p class="books__list-item-desc">${bookInfo.description}</p>
                    <h2 class="books__list-item-price">${bookInfo.currency + bookInfo.price}</h2>
                    <button class="books__list-item-button">buy now</button>
                </div>
                `
                const btn = cardDiv.querySelector('.books__list-item-button')

                cartData.forEach(book => { // Изменение кнопки, если товар в корзине, при перезагрузки страницы
                    if (book.id === el.id) {
                        btn.classList.add('in-cart')
                        btn.textContent = 'in the cart'
                    }
                })

                if (!el.saleInfo.retailPrice) { // Если нет данных о цене, не показывать кнопку добавления в корзину
                    btn.style.display = 'none'
                } else {
                    btn.style.display = 'block'
                }

                btn.onclick = (event) => this.addToCart(bookInfo, event);

                booksContainer.append(cardDiv)   
            });
        }
    }

    loadMoreBtn() { // Кнопка "Load More"
        const loadMoreBtn = document.createElement('button');
        loadMoreBtn.id = 'loadMore'
        loadMoreBtn.className = 'books__loadMore-button';
        loadMoreBtn.textContent = 'Load More'
        document.querySelector('.main__books').append(loadMoreBtn)

        loadMoreBtn.addEventListener('click', () => {
            this.loadData.startIndex += 6
            this.loadData.fetchData().then(() => this.drawBooks())
        })
    }

    addToCart(bookInfo, event) { // Добавление/удаление книг в корзине
        const clickedBtn = event.target
        clickedBtn.classList.toggle('in-cart');

        if (clickedBtn.classList.contains('in-cart')) {
            clickedBtn.textContent = 'in the cart'
        } else {
            clickedBtn.textContent = 'buy now'
        }

        // Получаем текущий список книг из localStorage (или пустой массив, если там ничего нет)
        const cartData = JSON.parse(localStorage.getItem('cart')) || [];

        // Проверяем, есть ли уже эта книга в корзине
        const isBookInCart = cartData.some(item => item.id === bookInfo.id);

        if (!isBookInCart) {
            // Добавляем объект книги в массив
            cartData.push(bookInfo);
            // Сохраняем обновленный массив обратно в localStorage, превратив его в строку
            localStorage.setItem('cart', JSON.stringify(cartData));
        } else {
            // Удаление при повторном нажатии:
            const updatedCart = cartData.filter(item => item.id !== bookInfo.id);
            localStorage.setItem('cart', JSON.stringify(updatedCart));
        }

        this.updateCartCount(); // Обновление кол-ва товаров в корзине 
    }

    updateCartCount() { // Обновление кол-ва книг в корзине
        const cartData = JSON.parse(localStorage.getItem('cart')) || [];
        const count = cartData.length
        const cartCountElement = document.getElementById('cart-count');

        if (count > 0) {
            cartCountElement.style.display = 'block'
        } else {
            cartCountElement.style.display = 'none'
        }

        if (cartCountElement) {
            cartCountElement.textContent = count;
        }
    }
}

export default Books;