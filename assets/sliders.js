let currentIndex = 0;
const parts = document.querySelectorAll('.hero .slider .carousel .parts');
const totalParts = parts.length;

document.querySelector('.nav-next').addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % totalParts;
    updateCarousel();
});

document.querySelector('.nav-prev').addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + totalParts) % totalParts;
    updateCarousel();
});

function updateCarousel() {
    const offset = -currentIndex * 100;
    document.querySelector('.hero .slider .carousel').style.transform = `translateX(${offset}%)`;
}

document.addEventListener("DOMContentLoaded", () => {
    let slideNumber = 1;
    const items = document.querySelectorAll('.display .carousel .slider .item');
    const totalItems = items.length;

    document.querySelector('.arrow.right').addEventListener('click', () => {
        slideNumber = (slideNumber + 1) % totalItems;
        updateCarousel();
    });
    
    document.querySelector('.arrow.left').addEventListener('click', () => {
        slideNumber = (slideNumber - 1 + totalItems) % totalItems;
        updateCarousel();
    });

    function updateCarousel() {
        const offset = -slideNumber * 100;
        document.querySelector('.display .carousel .slider').style.transform = `translateX(${offset}%)`;
    }
})

document.addEventListener("DOMContentLoaded", () => {
    let slideNumber = 1;
    const items = document.querySelectorAll('.popular .carousel .slider .part');
    const totalItems = items.length;

    document.querySelector('.arr-next').addEventListener('click', () => {
        slideNumber = (slideNumber + 1) % totalItems;
        updateCarousel();
    });
    
    document.querySelector('.arr-prev').addEventListener('click', () => {
        slideNumber = (slideNumber - 1 + totalItems) % totalItems;
        updateCarousel();
    });

    function updateCarousel() {
        const offset = -slideNumber * 100;
        document.querySelector('.popular .carousel .slider').style.transform = `translateX(${offset}%)`;
    }
})

document.addEventListener("DOMContentLoaded", () => {
    let slideNumber = 1;
    const items = document.querySelectorAll('.arrivals .carousel .slider .part');
    const totalItems = items.length;

    document.querySelector('.arrivals .arr-next').addEventListener('click', () => {
        slideNumber = (slideNumber + 1) % totalItems;
        updateCarousel();
    });
    
    document.querySelector('.arrivals .arr-prev').addEventListener('click', () => {
        slideNumber = (slideNumber - 1 + totalItems) % totalItems;
        updateCarousel();
    });

    function updateCarousel() {
        const offset = -slideNumber * 100;
        document.querySelector('.arrivals .carousel .slider').style.transform = `translateX(${offset}%)`;
    }
})