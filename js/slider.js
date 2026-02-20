class Slider {
    constructor() {
        this.images = [{
            url: "./img/banner-1.png",
            title: "banner-1"
        }, {
            url: "./img/banner-2.png",
            title: "banner-2"
        }, {
            url: "./img/banner-3.png",
            title: "banner-3"
        }];

        this.sliderImagesContainer = document.querySelector(".main__slider-images");
        this.sliderDotsContainer = document.querySelector(".main__slider-dots");
        this.currentIndex = 0; // Сохраняем текущий индекс

        // Переменные для отслеживания касания
        this.touchStartX = 0;
        this.touchEndX = 0;
    }

    initSlider() {
        if (!this.images || !this.images.length) return; // Если массив пуст, выходим

        this.initImages(); // Изображения
        this.initDots(); // Точка
        this.initTouch(); // Свайпы
        this.startAutoPlay(); // Смена слайдов каждые 5 секунд
    }

    initImages() {
        this.images.forEach((image, index) => {
            let imageDiv = `<div class="main__slider-images-item n${index} ${index === 0? "active" : ""}" style="background-image:url(${this.images[index].url});" data-index="${index}"></div>`;
            this.sliderImagesContainer.innerHTML += imageDiv;
        })
    }

    initDots() {
        this.images.forEach((image, index) => {
            let dot = `<div class="main__slider-dots-item n${index} ${index === 0? "active" : ""}" data-index="${index}"></div>`;
            this.sliderDotsContainer.innerHTML += dot;
        });

        this.sliderDotsContainer.querySelectorAll(".main__slider-dots-item").forEach(dot => {
            dot.addEventListener('click', () => {
                this.moveSlider(dot.dataset.index)
            })
        });
    }

    initTouch() {
        this.sliderImagesContainer.addEventListener('touchstart', (e) => {
            this.touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });

        this.sliderImagesContainer.addEventListener('touchend', (e) => {
            this.touchEndX = e.changedTouches[0].screenX;
            this.handleSwipe();
        }, { passive: true });
    }

    handleSwipe() {
        const swipeThreshold = 50; // Минимальное расстояние для свайпа в пикселях
        let diff = this.touchStartX - this.touchEndX;

        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                // Свайп влево -> следующий слайд
                let nextNumber = (this.currentIndex + 1) % this.images.length;
                this.moveSlider(nextNumber);
            } else {
                // Свайп вправо -> предыдущий слайд
                let prevNumber = (this.currentIndex - 1 + this.images.length) % this.images.length;
                this.moveSlider(prevNumber);
            }
        }
    }

    moveSlider(num) {
        this.currentIndex = Number(num); // Обновляем текущий индекс при каждом сдвиге

        this.sliderImagesContainer.querySelector(".active").classList.remove("active");
        this.sliderImagesContainer.querySelector(".n" + num).classList.add("active");

        this.sliderDotsContainer.querySelector(".active").classList.remove("active");
        this.sliderDotsContainer.querySelector(".n" + num).classList.add("active");
    }

    startAutoPlay() {
        setInterval(() => {
            let nextNumber = (this.currentIndex + 1) % this.images.length;
            this.moveSlider(nextNumber);
        }, 5000);
    }
}

export default Slider;