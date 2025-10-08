// Функция подгрузки HTML-файла в указанный элемент
async function loadBlock(id, file) {
    const response = await fetch(file);
    const html = await response.text();
    document.getElementById(id).innerHTML = html;

    // Когда конкретный блок загружен, выполняем нужные скрипты
    if (id === "processesandprices") {
        initAccordion();
    }

    if (id === "reviews") {
        initReviewsSlider();
    }
}

// Загружаем блоки
loadBlock("navbar", "blocks/navbar.html");
loadBlock("mainblock", "blocks/mainblock.html");
loadBlock("why", "blocks/why.html");
loadBlock("services", "blocks/services.html");
loadBlock("processesandprices", "blocks/processesandprices.html");
loadBlock("reviews", "blocks/reviews.html");
loadBlock("about", "blocks/about.html");
loadBlock("blog", "blocks/blog.html");
loadBlock("gallery", "blocks/gallery.html");
loadBlock("team", "blocks/team.html");
loadBlock("contacts", "blocks/contacts.html");
loadBlock("footer", "blocks/footer.html");

// === ФУНКЦИЯ ДЛЯ АККОРДЕОНА ===
function initAccordion() {
    const items = document.querySelectorAll(".accordion-item");

    items.forEach((item) => {
        const header = item.querySelector(".accordion-header");
        const body = item.querySelector(".accordion-body");
        const arrow = header.querySelector(".arrow");

        if (item.classList.contains("open")) {
            body.style.maxHeight = body.scrollHeight + "px";
            if (arrow) arrow.textContent = "−";
        } else {
            body.style.maxHeight = null;
            if (arrow) arrow.textContent = "+";
        }

        header.addEventListener("click", () => {
            const isOpen = item.classList.contains("open");

            if (isOpen) {
                item.classList.remove("open");
                body.style.maxHeight = null;
                if (arrow) arrow.textContent = "+";
            } else {
                item.classList.add("open");
                body.style.maxHeight = body.scrollHeight + "px";
                if (arrow) arrow.textContent = "−";
            }
        });

        window.addEventListener("resize", () => {
            if (item.classList.contains("open")) {
                body.style.maxHeight = body.scrollHeight + "px";
            }
        });
    });
}

// === ФУНКЦИЯ ДЛЯ СЛАЙДЕРА ОТЗЫВОВ ===
function initReviewsSlider() {
    const container = document.querySelector(".reviews-container");
    const cards = document.querySelectorAll(".review-card");
    const prev = document.querySelector(".slider-btn.prev");
    const next = document.querySelector(".slider-btn.next");

    if (!container || !cards.length) return;

    let currentIndex = 0;
    const cardsPerView = 3;
    const totalCards = cards.length;

    function updateSlider() {
        const offset = currentIndex * (cards[0].offsetWidth + 24);
        container.style.transform = `translateX(-${offset}px)`;

        prev.disabled = currentIndex === 0;
        next.disabled = currentIndex >= totalCards - cardsPerView;
        prev.style.opacity = prev.disabled ? "0.5" : "1";
        next.style.opacity = next.disabled ? "0.5" : "1";
    }

    next.addEventListener("click", () => {
        if (currentIndex < totalCards - cardsPerView) {
            currentIndex++;
            updateSlider();
        }
    });

    prev.addEventListener("click", () => {
        if (currentIndex > 0) {
            currentIndex--;
            updateSlider();
        }
    });

    updateSlider();

    window.addEventListener("resize", updateSlider);
}
