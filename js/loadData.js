class LoadData {
    #key = 'AIzaSyCcprX3gJrMTmNnwy6aJ7cDpfyXlqPo8Nc'; // Ключ BooksAPI
    constructor() {
        this.subject = 'Architecture' // Категория по умолчанию
        this.startIndex = 0; // Стартовый индекс
    }

    async fetchData() { // Получение данных с BooksApi
        try {
            const response = await fetch(`https://www.googleapis.com/books/v1/volumes?q="subject:${this.subject}"&key=${this.#key}&printType=books&startIndex=${this.startIndex}&maxResults=6&langRestrict=en`);
            if (!response.ok) {
                throw new Error(`Ошибка сети: ${response.status}`);
            }
            this.data = await response.json();
        }
        catch (error) {
            console.error('Ошибка при загрузке данных:', error);
            return undefined;
        }
    }
}

export default LoadData;

