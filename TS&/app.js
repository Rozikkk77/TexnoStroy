/* =========================================================
   СТРОЙ — ОСНОВНАЯ ЛОГИКА МАГАЗИНА
   ВЕРСИЯ С ФОТОГРАФИЯМИ ТОВАРОВ
   ========================================================= */


/* =========================================================
   ТОВАРЫ ПО УМОЛЧАНИЮ
   =========================================================
   В 4-м поле теперь указывается путь к фотографии.
   
   Например:
   images/cement-m500.jpg
   images/perforator-850.jpg
   ========================================================= */

const DEFAULT_PRODUCTS = [

    // СТРОЙМАТЕРИАЛЫ

    [
        "Цемент М500 50 кг",
        "Стройматериалы",
        58000,
        "images/159.jpg",
        "цемент м500 цемент смесь"
    ],

    [
        "Цемент М400 50 кг",
        "Стройматериалы",
        52000,
        "images/159.jpg",
        "цемент м400"
    ],

    [
        "Кирпич красный строительный",
        "Стройматериалы",
        1800,
        "images/red-brick.jpg",
        "кирпич красный"
    ],

    [
        "Кирпич облицовочный",
        "Стройматериалы",
        3200,
        "images/facing-brick.jpg",
        "кирпич фасад"
    ],

    [
        "Газоблок 600×300×200",
        "Стройматериалы",
        14500,
        "images/gas-block.jpg",
        "газоблок блок"
    ],

    [
        "Газоблок 600×250×200",
        "Стройматериалы",
        13200,
        "images/gas-block-2.jpg",
        "газоблок"
    ],

    [
        "Шпаклёвка финишная 20 кг",
        "Стройматериалы",
        72000,
        "images/putty.jpg",
        "шпаклевка"
    ],

    [
        "Гипсокартон 12.5 мм",
        "Стройматериалы",
        58000,
        "images/drywall.jpg",
        "гипсокартон гкл"
    ],

    [
        "Монтажная пена 750 мл",
        "Стройматериалы",
        42000,
        "images/mounting-foam.jpg",
        "пена монтажная"
    ],

    [
        "Грунтовка 10 л",
        "Стройматериалы",
        89000,
        "images/primer.jpg",
        "грунтовка"
    ],


    // ИНСТРУМЕНТЫ

    [
        "Перфоратор 850 Вт",
        "Инструменты",
        749000,
        "images/perforator-850.jpg",
        "перфоратор дрель"
    ],

    [
        "Перфоратор 1200 Вт",
        "Инструменты",
        899000,
        "images/perforator-1200.jpg",
        "перфоратор"
    ],

    [
        "Шуруповёрт аккумуляторный",
        "Инструменты",
        599000,
        "images/screwdriver.jpg",
        "шуруповерт"
    ],

    [
        "Дрель ударная 750 Вт",
        "Инструменты",
        389000,
        "images/drill.jpg",
        "дрель"
    ],

    [
        "Болгарка 125 мм",
        "Инструменты",
        429000,
        "images/grinder.jpg",
        "болгарка ушм"
    ],

    [
        "Электролобзик 700 Вт",
        "Инструменты",
        379000,
        "images/jigsaw.jpg",
        "лобзик"
    ],

    [
        "Молоток 500 г",
        "Инструменты",
        59000,
        "images/hammer.jpg",
        "молоток"
    ],

    [
        "Рулетка 5 метров",
        "Инструменты",
        39000,
        "images/tape-measure.jpg",
        "рулетка"
    ],

    [
        "Уровень строительный 600 мм",
        "Инструменты",
        85000,
        "images/level.jpg",
        "уровень"
    ],

    [
        "Набор отвёрток 12 шт.",
        "Инструменты",
        129000,
        "images/screwdrivers.jpg",
        "отвертки набор"
    ],

    [
        "Набор ключей 12 шт.",
        "Инструменты",
        159000,
        "images/wrench-set.jpg",
        "ключи"
    ],

    [
        "Плоскогубцы",
        "Инструменты",
        49000,
        "images/pliers.jpg",
        "плоскогубцы"
    ],

    [
        "Кусачки",
        "Инструменты",
        45000,
        "images/cutters.jpg",
        "кусачки"
    ],

    [
        "Строительный нож",
        "Инструменты",
        29000,
        "images/construction-knife.jpg",
        "нож"
    ],


    // ОТДЕЛКА

    [
        "Краска интерьерная 10 л",
        "Отделка",
        189000,
        "images/interior-paint.jpg",
        "краска интерьер"
    ],

    [
        "Краска фасадная 10 л",
        "Отделка",
        229000,
        "images/facade-paint.jpg",
        "краска фасад"
    ],

    [
        "Керамическая плитка",
        "Отделка",
        89000,
        "images/ceramic-tile.jpg",
        "плитка кафель"
    ],

    [
        "Ламинат 33 класс",
        "Отделка",
        139000,
        "images/laminate-33.jpg",
        "ламинат"
    ],

    [
        "Ламинат 32 класс",
        "Отделка",
        119000,
        "images/laminate-32.jpg",
        "ламинат"
    ],

    [
        "Обои виниловые",
        "Отделка",
        119000,
        "images/vinyl-wallpaper.jpg",
        "обои"
    ],

    [
        "Обои флизелиновые",
        "Отделка",
        139000,
        "images/non-woven-wallpaper.jpg",
        "обои"
    ],

    [
        "Клей для плитки 25 кг",
        "Отделка",
        45000,
        "images/tile-glue.jpg",
        "клей плитка"
    ],

    [
        "Затирка для швов",
        "Отделка",
        39000,
        "images/grout.jpg",
        "затирка"
    ],

    [
        "Плинтус напольный",
        "Отделка",
        29000,
        "images/skirting.jpg",
        "плинтус"
    ],


    // ЭЛЕКТРИКА

    [
        "Кабель ВВГ 3×2.5",
        "Электрика",
        12500,
        "images/cable-3x2-5.jpg",
        "кабель провод"
    ],

    [
        "Кабель ВВГ 3×1.5",
        "Электрика",
        8900,
        "images/cable-3x1-5.jpg",
        "кабель"
    ],

    [
        "LED-светильник 24 Вт",
        "Электрика",
        79000,
        "images/led-light.jpg",
        "лампа светильник"
    ],

    [
        "LED-лампа 12 Вт",
        "Электрика",
        25000,
        "images/led-lamp.jpg",
        "лампа"
    ],

    [
        "Розетка с заземлением",
        "Электрика",
        29000,
        "images/socket.jpg",
        "розетка"
    ],

    [
        "Выключатель одноклавишный",
        "Электрика",
        22000,
        "images/switch-single.jpg",
        "выключатель"
    ],

    [
        "Выключатель двухклавишный",
        "Электрика",
        29000,
        "images/switch-double.jpg",
        "выключатель"
    ],

    [
        "Автомат 16A",
        "Электрика",
        35000,
        "images/breaker-16a.jpg",
        "автомат"
    ],

    [
        "Автомат 25A",
        "Электрика",
        39000,
        "images/breaker-25a.jpg",
        "автомат"
    ],

    [
        "Удлинитель 5 метров",
        "Электрика",
        59000,
        "images/extension.jpg",
        "удлинитель"
    ],


    // САНТЕХНИКА

    [
        "Смеситель для кухни",
        "Сантехника",
        289000,
        "images/kitchen-faucet.jpg",
        "смеситель кран кухня"
    ],

    [
        "Смеситель для ванной",
        "Сантехника",
        349000,
        "images/bathroom-faucet.jpg",
        "смеситель"
    ],

    [
        "Гибкий шланг 50 см",
        "Сантехника",
        29000,
        "images/flexible-hose-50.jpg",
        "шланг"
    ],

    [
        "Гибкий шланг 80 см",
        "Сантехника",
        35000,
        "images/flexible-hose-80.jpg",
        "шланг"
    ],

    [
        "Труба полипропиленовая 20 мм",
        "Сантехника",
        17000,
        "images/pipe-20.jpg",
        "труба вода"
    ],

    [
        "Труба полипропиленовая 25 мм",
        "Сантехника",
        22000,
        "images/pipe-25.jpg",
        "труба"
    ],

    [
        "Шаровой кран 1/2",
        "Сантехника",
        38000,
        "images/ball-valve.jpg",
        "кран"
    ],

    [
        "Сифон для раковины",
        "Сантехника",
        55000,
        "images/siphon.jpg",
        "сифон"
    ],

    [
        "Унитаз компакт",
        "Сантехника",
        899000,
        "images/toilet.jpg",
        "унитаз"
    ],

    [
        "Душевая лейка",
        "Сантехника",
        79000,
        "images/shower-head.jpg",
        "душ лейка"
    ]

];


/* =========================================================
   LOCAL STORAGE
   ========================================================= */

function loadJSON(key, fallback) {

    try {

        const value =
            localStorage.getItem(key);

        if (!value) {
            return fallback;
        }

        const parsed =
            JSON.parse(value);

        return parsed ?? fallback;

    } catch (error) {

        console.warn(
            `Не удалось прочитать ${key} из localStorage`,
            error
        );

        return fallback;
    }
}


function createDefaultProducts() {

    return DEFAULT_PRODUCTS.map(
        (p, index) => ({

            id: index + 1,

            name: p[0],

            category: p[1],

            price: p[2],

            image: p[3] || "",

            keywords: p[4],

            rating:
                Number(
                    (
                        4.3 +
                        Math.random() * 0.7
                    ).toFixed(1)
                ),

            reviews:
                Math.floor(
                    Math.random() * 100
                ) + 5

        })
    );
}


let products =
    loadJSON(
        "stroy_products",
        null
    );


if (
    !Array.isArray(products) ||
    !products.length
) {

    products =
        createDefaultProducts();

}


/*
    Совместимость со старыми товарами.

    Если раньше товар имел icon,
    теперь автоматически создаём image.
*/

products =
    products.map(product => ({

        ...product,

        image:
            product.image ||
            ""

    }));


let cart =
    loadJSON(
        "stroy_cart",
        []
    );


let favorites =
    loadJSON(
        "stroy_favorites",
        []
    );


let orders =
    loadJSON(
        "stroy_orders",
        []
    );


if (!Array.isArray(cart)) {
    cart = [];
}

if (!Array.isArray(favorites)) {
    favorites = [];
}

if (!Array.isArray(orders)) {
    orders = [];
}


cart = cart.filter(item => {

    return (
        item &&
        Number.isInteger(Number(item.id)) &&
        Number(item.qty) > 0 &&
        products.some(
            product =>
                product.id ===
                Number(item.id)
        )
    );

});


favorites = [

    ...new Set(

        favorites
            .map(Number)
            .filter(id =>
                products.some(
                    product =>
                        product.id === id
                )
            )

    )

];


let selectedCategory = "Все";

let currentSort = "popular";


/* =========================================================
   STORAGE
   ========================================================= */

function saveData() {

    try {

        localStorage.setItem(
            "stroy_products",
            JSON.stringify(products)
        );

        localStorage.setItem(
            "stroy_cart",
            JSON.stringify(cart)
        );

        localStorage.setItem(
            "stroy_favorites",
            JSON.stringify(favorites)
        );

        localStorage.setItem(
            "stroy_orders",
            JSON.stringify(orders)
        );

    } catch (error) {

        console.error(
            "Ошибка сохранения данных:",
            error
        );

        showToast(
            "Не удалось сохранить данные"
        );
    }
}


/* =========================================================
   HELPERS
   ========================================================= */

function money(value) {

    return (
        Number(value || 0)
            .toLocaleString("ru-RU") +
        " сум"
    );
}


function normalize(text) {

    return String(text || "")
        .toLowerCase()
        .replace(/ё/g, "е")
        .trim();
}


function escapeHTML(value) {

    return String(value ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}


function getElement(id) {

    return document.getElementById(id);
}


function showToast(message) {

    const toast =
        getElement("toast");

    if (!toast) {

        console.log(message);

        return;
    }

    toast.textContent = message;

    toast.classList.add("show");

    clearTimeout(
        window.toastTimer
    );

    window.toastTimer =
        setTimeout(() => {

            toast.classList.remove(
                "show"
            );

        }, 2200);
}


function openModal(id) {

    const modal =
        getElement(id);

    if (modal) {

        modal.classList.add("show");

    }
}


function closeModal(id) {

    const modal =
        getElement(id);

    if (modal) {

        modal.classList.remove("show");

    }
}


/* =========================================================
   ФОТО ТОВАРА
   ========================================================= */

function productImage(product, className = "") {

    const image =
        String(
            product?.image || ""
        ).trim();


    if (!image) {

        return `
            <div
                class="${className} product-image-empty"
            >
                📦
            </div>
        `;
    }


    return `
        <img
            class="${className}"
            src="${escapeHTML(image)}"
            alt="${escapeHTML(product.name)}"
            loading="lazy"
            onerror="
                this.style.display='none';
                this.nextElementSibling.style.display='flex';
            "
        >

        <div
            class="${className} product-image-empty"
            style="display:none;"
        >
            📦
        </div>
    `;
}


/* =========================================================
   CATEGORIES
   ========================================================= */

const categoryData = [

    ["Все", "🏪"],

    ["Стройматериалы", "🧱"],

    ["Инструменты", "🔨"],

    ["Отделка", "🎨"],

    ["Электрика", "⚡"],

    ["Сантехника", "🚿"]

];


function renderCategories() {

    const container =
        getElement("categories");

    if (!container) return;


    container.innerHTML =
        categoryData
            .map(
                ([name, icon]) => {

                    const count =
                        name === "Все"
                            ? products.length
                            : products.filter(
                                p =>
                                    p.category ===
                                    name
                            ).length;


                    return `
                        <button
                            class="category ${
                                selectedCategory === name
                                    ? "active"
                                    : ""
                            }"
                            data-category="${escapeHTML(name)}"
                        >

                            <div class="category-icon">
                                ${icon}
                            </div>

                            <b>
                                ${escapeHTML(name)}
                            </b>

                            <small>
                                ${count} товаров
                            </small>

                        </button>
                    `;
                }
            )
            .join("");


    container
        .querySelectorAll(
            ".category"
        )
        .forEach(button => {

            button.onclick = () => {

                selectedCategory =
                    button.dataset.category;

                renderCategories();

                renderProducts();

            };

        });
}


/* =========================================================
   SEARCH
   ========================================================= */

function searchProducts(query) {

    const q =
        normalize(query);

    if (!q) {

        return products.slice();

    }


    return products.filter(
        product => {

            const searchableText =
                normalize(
                    [
                        product.name,
                        product.category,
                        product.keywords
                    ].join(" ")
                );


            return searchableText.includes(q);

        }
    );
}


function getFilteredProducts() {

    const input =
        getElement("searchInput");


    const query =
        input
            ? input.value
            : "";


    let result =
        searchProducts(query);


    if (
        selectedCategory !==
        "Все"
    ) {

        result =
            result.filter(
                product =>
                    product.category ===
                    selectedCategory
            );
    }


    result = [...result];


    switch (currentSort) {

        case "cheap":

            result.sort(
                (a, b) =>
                    a.price - b.price
            );

            break;


        case "expensive":

            result.sort(
                (a, b) =>
                    b.price - a.price
            );

            break;


        case "rating":

            result.sort(
                (a, b) =>
                    b.rating - a.rating
            );

            break;


        case "name":

            result.sort(
                (a, b) =>
                    a.name.localeCompare(
                        b.name,
                        "ru"
                    )
            );

            break;


        case "popular":

        default:

            result.sort(
                (a, b) =>
                    b.reviews - a.reviews
            );

            break;

    }


    return result;
}


/* =========================================================
   SEARCH DROPDOWN
   ========================================================= */

function renderSearchResults() {

    const input =
        getElement("searchInput");

    const box =
        getElement("searchResults");

    if (!input || !box) return;


    const query =
        normalize(input.value);


    if (!query) {

        box.classList.remove(
            "show"
        );

        box.innerHTML = "";

        return;
    }


    const result =
        searchProducts(query)
            .slice(0, 7);


    if (!result.length) {

        box.innerHTML = `

            <div class="search-result">

                🔎

                <div>

                    <b>
                        Ничего не найдено
                    </b>

                    <small>
                        Попробуйте другое название
                    </small>

                </div>

            </div>

        `;

        box.classList.add("show");

        return;
    }


    box.innerHTML =
        result
            .map(product => `

                <div
                    class="search-result"
                    data-product-id="${product.id}"
                >

                    <div class="search-result-icon">

                        ${
                            product.image
                                ? `
                                    <img
                                        src="${escapeHTML(product.image)}"
                                        alt="${escapeHTML(product.name)}"
                                    >
                                `
                                : "📦"
                        }

                    </div>


                    <div class="search-result-info">

                        <b>
                            ${escapeHTML(
                                product.name
                            )}
                        </b>

                        <span>
                            ${money(
                                product.price
                            )}
                        </span>

                    </div>

                </div>

            `)
            .join("");


    box.classList.add("show");


    box
        .querySelectorAll(
            "[data-product-id]"
        )
        .forEach(item => {

            item.onclick = () => {

                const id =
                    Number(
                        item.dataset.productId
                    );

                openProduct(id);

                box.classList.remove(
                    "show"
                );

            };

        });
}


/* =========================================================
   PRODUCTS
   ========================================================= */

function renderProducts() {

    const container =
        getElement("products");

    if (!container) return;


    const result =
        getFilteredProducts();


    const count =
        getElement("productsCount");


    if (count) {

        count.textContent =
            `Найдено товаров: ${result.length}`;

    }


    const input =
        getElement("searchInput");


    const search =
        normalize(
            input
                ? input.value
                : ""
        );


    const activeFilters =
        getElement("activeFilters");


    if (activeFilters) {

        activeFilters.innerHTML = `

            ${
                search
                    ? `
                        <span class="filter-tag">

                            Поиск:
                            ${escapeHTML(search)}

                            <button
                                id="clearSearch"
                                type="button"
                            >
                                ×
                            </button>

                        </span>
                    `
                    : ""
            }


            ${
                selectedCategory !== "Все"
                    ? `
                        <span class="filter-tag">

                            ${escapeHTML(
                                selectedCategory
                            )}

                            <button
                                id="clearCategory"
                                type="button"
                            >
                                ×
                            </button>

                        </span>
                    `
                    : ""
            }

        `;


        const clearSearch =
            getElement(
                "clearSearch"
            );


        if (clearSearch) {

            clearSearch.onclick = () => {

                if (input) {
                    input.value = "";
                }

                renderProducts();

                renderSearchResults();

            };
        }


        const clearCategory =
            getElement(
                "clearCategory"
            );


        if (clearCategory) {

            clearCategory.onclick = () => {

                selectedCategory =
                    "Все";

                renderCategories();

                renderProducts();

            };
        }
    }


    if (!result.length) {

        container.innerHTML = `

            <div class="no-products">

                <div>🔎</div>

                <h2>
                    Товаров не найдено
                </h2>

                <p>
                    Попробуйте изменить
                    поисковый запрос.
                </p>

                <button
                    class="primary-btn"
                    id="resetSearch"
                    type="button"
                >
                    Показать все товары
                </button>

            </div>

        `;


        const reset =
            getElement(
                "resetSearch"
            );


        if (reset) {

            reset.onclick = () => {

                if (input) {
                    input.value = "";
                }

                selectedCategory =
                    "Все";

                renderCategories();

                renderProducts();

                renderSearchResults();

            };
        }

        return;
    }


    container.innerHTML =
        result
            .map(product => {

                const favorite =
                    favorites.includes(
                        product.id
                    );


                return `

                    <article
                        class="product"
                        data-id="${product.id}"
                    >

                        <button
                            class="
                                product-favorite
                                ${
                                    favorite
                                        ? "active"
                                        : ""
                                }
                            "
                            data-favorite="${product.id}"
                            type="button"
                            aria-label="Избранное"
                        >
                            ${
                                favorite
                                    ? "❤️"
                                    : "♡"
                            }
                        </button>


                        <div
                            class="product-image"
                            data-open-product="${product.id}"
                        >

                            ${
                                product.image
                                    ? `
                                        <img
                                            src="${escapeHTML(product.image)}"
                                            alt="${escapeHTML(product.name)}"
                                            loading="lazy"
                                            onerror="
                                                this.style.display='none';
                                                this.parentElement.classList.add('image-error');
                                            "
                                        >
                                    `
                                    : `
                                        <div class="product-image-empty">
                                            📦
                                        </div>
                                    `
                            }

                        </div>


                        <div class="product-info">

                            <div class="product-category">

                                ${escapeHTML(
                                    product.category
                                )}

                            </div>


                            <div
                                class="product-name"
                                data-open-product="${product.id}"
                            >

                                ${escapeHTML(
                                    product.name
                                )}

                            </div>


                            <div class="rating">

                                ★★★★★

                                <span>

                                    ${product.rating}

                                    (${product.reviews})

                                </span>

                            </div>


                            <div class="price">

                                ${money(
                                    product.price
                                )}

                            </div>


                            <div class="product-buttons">

                                <button
                                    class="add-cart"
                                    data-add-cart="${product.id}"
                                    type="button"
                                >
                                    🛒 В корзину
                                </button>


                                <button
                                    class="quick-view"
                                    data-open-product="${product.id}"
                                    type="button"
                                    aria-label="Подробнее"
                                >
                                    👁
                                </button>

                            </div>

                        </div>

                    </article>

                `;

            })
            .join("");


    container
        .querySelectorAll(
            "[data-add-cart]"
        )
        .forEach(button => {

            button.onclick = () => {

                addToCart(
                    Number(
                        button.dataset.addCart
                    )
                );

            };

        });


    container
        .querySelectorAll(
            "[data-favorite]"
        )
        .forEach(button => {

            button.onclick = () => {

                toggleFavorite(
                    Number(
                        button.dataset.favorite
                    )
                );

            };

        });


    container
        .querySelectorAll(
            "[data-open-product]"
        )
        .forEach(element => {

            element.onclick = () => {

                openProduct(
                    Number(
                        element.dataset.openProduct
                    )
                );

            };

        });
}


/* =========================================================
   CART
   ========================================================= */

function addToCart(id) {

    const product =
        products.find(
            p => p.id === id
        );


    if (!product) {

        showToast(
            "Товар не найден"
        );

        return;
    }


    const item =
        cart.find(
            item =>
                item.id === id
        );


    if (item) {

        item.qty =
            Number(item.qty) + 1;

    } else {

        cart.push({
            id,
            qty: 1
        });

    }


    saveData();

    updateCart();

    showToast(
        "Товар добавлен в корзину 🛒"
    );
}


function changeQuantity(
    id,
    amount
) {

    const item =
        cart.find(
            item =>
                item.id === id
        );


    if (!item) return;


    item.qty =
        Number(item.qty) +
        Number(amount);


    if (item.qty <= 0) {

        cart =
            cart.filter(
                item =>
                    item.id !== id
            );
    }


    saveData();

    renderCart();

    updateCart();
}


function removeFromCart(id) {

    cart =
        cart.filter(
            item =>
                item.id !== id
        );


    saveData();

    renderCart();

    updateCart();
}


function getCartItems() {

    return cart
        .map(item => {

            const product =
                products.find(
                    p =>
                        p.id ===
                        Number(item.id)
                );


            if (!product) {
                return null;
            }


            const qty =
                Math.max(
                    1,
                    Number(item.qty) || 1
                );


            return {
                ...product,
                qty
            };

        })
        .filter(Boolean);
}


function getCartTotal() {

    return getCartItems()
        .reduce(
            (sum, item) =>
                sum +
                Number(item.price) *
                Number(item.qty),
            0
        );
}


function renderCart() {

    const container =
        getElement(
            "cartItems"
        );


    if (!container) return;


    const items =
        getCartItems();


    if (!items.length) {

        container.innerHTML = `

            <div class="no-products">

                <div>🛒</div>

                <h3>
                    Корзина пустая
                </h3>

                <p>
                    Добавьте товары из каталога.
                </p>

            </div>

        `;

    } else {

        container.innerHTML =
            items
                .map(item => `

                    <div class="cart-item">

                        <div class="cart-item-image">

                            ${
                                item.image
                                    ? `
                                        <img
                                            src="${escapeHTML(item.image)}"
                                            alt="${escapeHTML(item.name)}"
                                        >
                                    `
                                    : "📦"
                            }

                        </div>


                        <div class="cart-item-info">

                            <b>
                                ${escapeHTML(
                                    item.name
                                )}
                            </b>


                            <span>
                                ${money(
                                    item.price
                                )}
                            </span>


                            <div class="qty">

                                <button
                                    data-minus="${item.id}"
                                    type="button"
                                >
                                    −
                                </button>


                                <strong>
                                    ${item.qty}
                                </strong>


                                <button
                                    data-plus="${item.id}"
                                    type="button"
                                >
                                    +
                                </button>


                                <button
                                    class="remove-cart"
                                    data-remove="${item.id}"
                                    type="button"
                                >
                                    Удалить
                                </button>

                            </div>

                        </div>

                    </div>

                `)
                .join("");


        container
            .querySelectorAll(
                "[data-minus]"
            )
            .forEach(button => {

                button.onclick = () => {

                    changeQuantity(
                        Number(
                            button.dataset.minus
                        ),
                        -1
                    );

                };

            });


        container
            .querySelectorAll(
                "[data-plus]"
            )
            .forEach(button => {

                button.onclick = () => {

                    changeQuantity(
                        Number(
                            button.dataset.plus
                        ),
                        1
                    );

                };

            });


        container
            .querySelectorAll(
                "[data-remove]"
            )
            .forEach(button => {

                button.onclick = () => {

                    removeFromCart(
                        Number(
                            button.dataset.remove
                        )
                    );

                };

            });

    }


    const total =
        getElement(
            "cartTotal"
        );


    if (total) {

        total.textContent =
            money(
                getCartTotal()
            );

    }
}


function updateCart() {

    const count =
        cart.reduce(
            (sum, item) =>
                sum +
                Math.max(
                    0,
                    Number(item.qty) || 0
                ),
            0
        );


    const cartCount =
        getElement(
            "cartCount"
        );


    if (cartCount) {

        cartCount.textContent =
            count;

    }


    const favoriteCount =
        getElement(
            "favoriteCount"
        );


    if (favoriteCount) {

        favoriteCount.textContent =
            favorites.length;

    }
}


/* =========================================================
   FAVORITES
   ========================================================= */

function toggleFavorite(id) {

    const productExists =
        products.some(
            product =>
                product.id === id
        );


    if (!productExists) {

        showToast(
            "Товар не найден"
        );

        return;
    }


    if (
        favorites.includes(id)
    ) {

        favorites =
            favorites.filter(
                x => x !== id
            );

        showToast(
            "Удалено из избранного"
        );

    } else {

        favorites.push(id);

        showToast(
            "Добавлено в избранное ❤️"
        );

    }


    saveData();

    updateCart();

    renderProducts();
}


function showFavorites() {

    const favoriteProducts =
        products.filter(
            product =>
                favorites.includes(
                    product.id
                )
        );


    if (!favoriteProducts.length) {

        showToast(
            "Избранное пока пустое"
        );

        return;
    }


    const input =
        getElement(
            "searchInput"
        );


    if (input) {
        input.value = "";
    }


    selectedCategory =
        "Все";


    const container =
        getElement(
            "products"
        );


    if (!container) return;


    const count =
        getElement(
            "productsCount"
        );


    if (count) {

        count.textContent =
            `Избранное: ${favoriteProducts.length}`;

    }


    const activeFilters =
        getElement(
            "activeFilters"
        );


    if (activeFilters) {
        activeFilters.innerHTML = "";
    }


    container.innerHTML =
        favoriteProducts
            .map(product => `

                <article
                    class="product"
                    data-id="${product.id}"
                >

                    <button
                        class="product-favorite active"
                        data-favorite="${product.id}"
                        type="button"
                        aria-label="Удалить из избранного"
                    >
                        ❤️
                    </button>


                    <div
                        class="product-image"
                        data-open-product="${product.id}"
                    >

                        ${
                            product.image
                                ? `
                                    <img
                                        src="${escapeHTML(product.image)}"
                                        alt="${escapeHTML(product.name)}"
                                        loading="lazy"
                                    >
                                `
                                : `
                                    <div class="product-image-empty">
                                        📦
                                    </div>
                                `
                        }

                    </div>


                    <div class="product-info">

                        <div class="product-category">

                            ${escapeHTML(
                                product.category
                            )}

                        </div>


                        <div
                            class="product-name"
                            data-open-product="${product.id}"
                        >

                            ${escapeHTML(
                                product.name
                            )}

                        </div>


                        <div class="rating">

                            ★★★★★

                            <span>

                                ${product.rating}

                                (${product.reviews})

                            </span>

                        </div>


                        <div class="price">

                            ${money(
                                product.price
                            )}

                        </div>


                        <button
                            class="add-cart"
                            data-add-cart="${product.id}"
                            style="width:100%"
                            type="button"
                        >
                            🛒 В корзину
                        </button>

                    </div>

                </article>

            `)
            .join("");


    container
        .querySelectorAll(
            "[data-add-cart]"
        )
        .forEach(button => {

            button.onclick = () => {

                addToCart(
                    Number(
                        button.dataset.addCart
                    )
                );

            };

        });


    container
        .querySelectorAll(
            "[data-favorite]"
        )
        .forEach(button => {

            button.onclick = () => {

                toggleFavorite(
                    Number(
                        button.dataset.favorite
                    )
                );

            };

        });


    container
        .querySelectorAll(
            "[data-open-product]"
        )
        .forEach(element => {

            element.onclick = () => {

                openProduct(
                    Number(
                        element.dataset.openProduct
                    )
                );

            };

        });
}


/* =========================================================
   PRODUCT MODAL
   ========================================================= */

function openProduct(id) {

    const product =
        products.find(
            p => p.id === id
        );


    if (!product) {

        showToast(
            "Товар не найден"
        );

        return;
    }


    const details =
        getElement(
            "productDetails"
        );


    if (!details) return;


    details.innerHTML = `

        <div
            class="product-modal-grid"
            style="
                display:grid;
                grid-template-columns:
                    minmax(0, 1fr)
                    minmax(0, 1fr);
                gap:25px;
                align-items:center;
            "
        >

            <div
                style="
                    background:#f0f1f2;
                    min-height:300px;
                    display:flex;
                    align-items:center;
                    justify-content:center;
                    border-radius:12px;
                    overflow:hidden;
                "
            >

                ${
                    product.image
                        ? `
                            <img
                                src="${escapeHTML(product.image)}"
                                alt="${escapeHTML(product.name)}"
                                style="
                                    width:100%;
                                    height:300px;
                                    object-fit:contain;
                                    display:block;
                                "
                            >
                        `
                        : `
                            <div
                                style="
                                    font-size:100px;
                                "
                            >
                                📦
                            </div>
                        `
                }

            </div>


            <div>

                <small>
                    ${escapeHTML(
                        product.category
                    )}
                </small>


                <h1>
                    ${escapeHTML(
                        product.name
                    )}
                </h1>


                <div class="rating">

                    ★★★★★

                    ${product.rating}

                    (${product.reviews})

                </div>


                <h2>

                    ${money(
                        product.price
                    )}

                </h2>


                <p>

                    Качественный товар для
                    строительных и ремонтных работ.

                </p>


                <button
                    class="primary-btn full"
                    id="modalAddCart"
                    type="button"
                >
                    🛒 Добавить в корзину
                </button>

            </div>

        </div>

    `;


    const modalAddCart =
        getElement(
            "modalAddCart"
        );


    if (modalAddCart) {

        modalAddCart.onclick = () => {

            addToCart(
                product.id
            );

            closeModal(
                "productModal"
            );

        };
    }


    openModal(
        "productModal"
    );
}


/* =========================================================
   CHECKOUT
   ========================================================= */

function submitOrder(event) {

    event.preventDefault();


    const items =
        getCartItems();


    if (!items.length) {

        showToast(
            "Корзина пустая"
        );

        return;
    }


    const name =
        getElement(
            "customerName"
        );

    const phone =
        getElement(
            "customerPhone"
        );

    const address =
        getElement(
            "customerAddress"
        );

    const payment =
        getElement(
            "paymentMethod"
        );


    if (
        !name ||
        !phone ||
        !address ||
        !payment
    ) {

        showToast(
            "Ошибка формы заказа"
        );

        return;
    }


    const order = {

        id:
            "ST-" +
            Math.floor(
                100000 +
                Math.random() *
                900000
            ),

        date:
            new Date()
                .toLocaleString(
                    "ru-RU"
                ),

        customer: {

            name:
                name.value.trim(),

            phone:
                phone.value.trim(),

            address:
                address.value.trim()

        },

        payment:
            payment.value,

        items,

        total:
            getCartTotal(),

        status:
            "Новый"

    };


    orders.unshift(
        order
    );


    cart = [];


    saveData();

    updateCart();


    closeModal(
        "checkoutModal"
    );


    const form =
        getElement(
            "checkoutForm"
        );


    if (form) {
        form.reset();
    }


    showToast(
        `Заказ ${order.id} принят 🎉`
    );
}


/* =========================================================
   INITIALIZATION
   ========================================================= */

function initStore() {

    renderCategories();

    renderProducts();

    updateCart();


    const searchInput =
        getElement(
            "searchInput"
        );


    if (searchInput) {

        searchInput.addEventListener(
            "input",
            () => {

                renderSearchResults();

                renderProducts();

            }
        );


        searchInput.addEventListener(
            "keydown",
            event => {

                if (
                    event.key ===
                    "Enter"
                ) {

                    renderSearchResults();

                    renderProducts();


                    const catalog =
                        getElement(
                            "catalog"
                        );


                    if (catalog) {

                        catalog.scrollIntoView({
                            behavior:
                                "smooth"
                        });

                    }
                }

            }
        );

    }


    const searchButton =
        getElement(
            "searchButton"
        );


    if (searchButton) {

        searchButton.onclick = () => {

            renderSearchResults();

            renderProducts();


            const catalog =
                getElement(
                    "catalog"
                );


            if (catalog) {

                catalog.scrollIntoView({
                    behavior:
                        "smooth"
                });

            }

        };

    }


    const sortSelect =
        getElement(
            "sortSelect"
        );


    if (sortSelect) {

        sortSelect.addEventListener(
            "change",
            event => {

                currentSort =
                    event.target.value;

                renderProducts();

            }
        );

    }


    const cartButton =
        getElement(
            "cartButton"
        );


    if (cartButton) {

        cartButton.onclick = () => {

            renderCart();

            openModal(
                "cartModal"
            );

        };

    }


    const favoriteButton =
        getElement(
            "favoriteButton"
        );


    if (favoriteButton) {

        favoriteButton.onclick =
            showFavorites;

    }


    const catalogButton =
        getElement(
            "catalogButton"
        );


    if (catalogButton) {

        catalogButton.onclick = () => {

            const catalog =
                getElement(
                    "catalog"
                );


            if (catalog) {

                catalog.scrollIntoView({
                    behavior:
                        "smooth"
                });

            }

        };

    }


    const checkoutButton =
        getElement(
            "checkoutButton"
        );


    if (checkoutButton) {

        checkoutButton.onclick = () => {

            if (
                !getCartItems().length
            ) {

                showToast(
                    "Сначала добавьте товар"
                );

                return;
            }


            closeModal(
                "cartModal"
            );


            openModal(
                "checkoutModal"
            );

        };

    }


    document
        .querySelectorAll(
            "[data-close]"
        )
        .forEach(button => {

            button.onclick = () => {

                closeModal(
                    button.dataset.close
                );

            };

        });


    const checkoutForm =
        getElement(
            "checkoutForm"
        );


    if (checkoutForm) {

        checkoutForm.addEventListener(
            "submit",
            submitOrder
        );

    }


    document.addEventListener(
        "click",
        event => {

            const box =
                document.querySelector(
                    ".search-box"
                );


            const results =
                getElement(
                    "searchResults"
                );


            if (
                box &&
                results &&
                !box.contains(
                    event.target
                )
            ) {

                results.classList.remove(
                    "show"
                );

            }

        }
    );


    const adminButton =
        getElement(
            "adminButton"
        );


    if (adminButton) {

        adminButton.onclick = () => {

            openModal(
                "adminLoginModal"
            );

        };

    }

}


/* =========================================================
   START
   ========================================================= */

if (
    document.readyState ===
    "loading"
) {

    document.addEventListener(
        "DOMContentLoaded",
        initStore
    );

} else {

    initStore();

}