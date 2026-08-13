/* =========================================================
   СТРОЙ — АДМИН-ПАНЕЛЬ
   ИСПРАВЛЕННАЯ ВЕРСИЯ
   ========================================================= */

let editingProductId = null;


/* =========================================================
   LOGIN
   ========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        const loginForm =
            document.getElementById(
                "adminLoginForm"
            );

        if (loginForm) {

            loginForm.addEventListener(
                "submit",
                loginAdmin
            );

        }


        document
            .querySelectorAll(
                ".admin-nav"
            )
            .forEach(button => {

                button.addEventListener(
                    "click",
                    () => {

                        document
                            .querySelectorAll(
                                ".admin-nav"
                            )
                            .forEach(
                                b =>
                                    b.classList.remove(
                                        "active"
                                    )
                            );


                        button.classList.add(
                            "active"
                        );


                        renderAdminPage(
                            button.dataset.page
                        );

                    }
                );

            });


        const adminExit =
            document.getElementById(
                "adminExit"
            );


        if (adminExit) {

            adminExit.onclick = () => {

                closeModal(
                    "adminModal"
                );

            };

        }


        const adminClose =
            document.getElementById(
                "adminClose"
            );


        if (adminClose) {

            adminClose.onclick = () => {

                closeModal(
                    "adminModal"
                );

            };

        }

    }
);


/* =========================================================
   LOGIN
   ========================================================= */

function loginAdmin(event) {

    event.preventDefault();


    const usernameInput =
        document.getElementById(
            "adminUsername"
        );


    const passwordInput =
        document.getElementById(
            "adminPassword"
        );


    const loginError =
        document.getElementById(
            "loginError"
        );


    if (
        !usernameInput ||
        !passwordInput
    ) {

        return;
    }


    const username =
        usernameInput.value.trim();


    const password =
        passwordInput.value;


    if (
        username === "admin" &&
        password === "1234"
    ) {

        closeModal(
            "adminLoginModal"
        );


        openModal(
            "adminModal"
        );


        const form =
            document.getElementById(
                "adminLoginForm"
            );


        if (form) {
            form.reset();
        }


        if (loginError) {
            loginError.textContent = "";
        }


        renderAdminPage(
            "dashboard"
        );

    } else {

        if (loginError) {

            loginError.textContent =
                "Неверный логин или пароль";

        }

    }
}


/* =========================================================
   ADMIN PAGES
   ========================================================= */

function renderAdminPage(page) {

    const container =
        document.getElementById(
            "adminPage"
        );


    if (!container) {
        return;
    }


    switch (page) {

        case "dashboard":

            renderDashboard(
                container
            );

            break;


        case "products":

            renderAdminProducts(
                container
            );

            break;


        case "orders":

            renderAdminOrders(
                container
            );

            break;


        case "add-product":

            editingProductId = null;

            renderProductForm(
                container
            );

            break;


        default:

            renderDashboard(
                container
            );

            break;
    }
}


/* =========================================================
   DASHBOARD
   ========================================================= */

function renderDashboard(container) {

    if (!container) {
        return;
    }


    const revenue =
        orders.reduce(
            (sum, order) => {

                return (
                    sum +
                    Number(
                        order?.total || 0
                    )
                );

            },
            0
        );


    const sold =
        orders.reduce(
            (sum, order) => {

                const items =
                    Array.isArray(
                        order?.items
                    )
                        ? order.items
                        : [];


                return (
                    sum +
                    items.reduce(
                        (s, item) =>
                            s +
                            Number(
                                item?.qty || 0
                            ),
                        0
                    )
                );

            },
            0
        );


    container.innerHTML = `

        <div class="admin-header">

            <div>

                <h1>
                    Панель управления
                </h1>

                <p>
                    Добро пожаловать
                    в админ-панель СТРОЙ
                </p>

            </div>

        </div>


        <div class="stats">

            <div class="stat">

                <div class="stat-icon">
                    📦
                </div>

                <div class="stat-title">
                    Товаров
                </div>

                <div class="stat-value">
                    ${products.length}
                </div>

            </div>


            <div class="stat">

                <div class="stat-icon">
                    🛒
                </div>

                <div class="stat-title">
                    Заказов
                </div>

                <div class="stat-value">
                    ${orders.length}
                </div>

            </div>


            <div class="stat">

                <div class="stat-icon">
                    💰
                </div>

                <div class="stat-title">
                    Выручка
                </div>

                <div class="stat-value">
                    ${money(revenue)}
                </div>

            </div>


            <div class="stat">

                <div class="stat-icon">
                    📈
                </div>

                <div class="stat-title">
                    Продано товаров
                </div>

                <div class="stat-value">
                    ${sold}
                </div>

            </div>

        </div>


        <div class="admin-card">

            <h2>
                Последние заказы
            </h2>


            ${
                orders.length
                    ? orders
                        .slice(0, 5)
                        .map(order => {

                            const customerName =
                                order?.customer?.name ||
                                "Без имени";


                            return `
                                <div
                                    style="
                                        padding:15px 0;
                                        border-bottom:
                                        1px solid #eee;
                                    "
                                >

                                    <b>
                                        ${escapeHTML(
                                            order.id ||
                                            "Без номера"
                                        )}
                                    </b>

                                    —

                                    ${escapeHTML(
                                        customerName
                                    )}

                                    <span
                                        style="
                                            float:right;
                                            font-weight:bold;
                                        "
                                    >
                                        ${money(
                                            order.total
                                        )}
                                    </span>

                                    <br>

                                    <small>
                                        ${escapeHTML(
                                            order.date ||
                                            ""
                                        )}
                                    </small>

                                </div>
                            `;

                        })
                        .join("")

                    : `
                        <div class="empty-admin">
                            Заказов пока нет
                        </div>
                    `
            }

        </div>

    `;
}


/* =========================================================
   PRODUCTS
   ========================================================= */

function renderAdminProducts(container) {

    if (!container) {
        return;
    }


    container.innerHTML = `

        <div class="admin-header">

            <div>

                <h1>
                    Товары
                </h1>

                <p>
                    Всего товаров:
                    ${products.length}
                </p>

            </div>


            <button
                class="primary-btn"
                id="adminAddProduct"
                type="button"
            >
                + Добавить
            </button>

        </div>


        <input
            id="adminProductSearch"
            class="admin-search"
            placeholder="Поиск товара..."
        >


        <div
            id="adminProductsTable"
            class="admin-card"
        ></div>

    `;


    const addButton =
        document.getElementById(
            "adminAddProduct"
        );


    if (addButton) {

        addButton.onclick = () => {

            editingProductId = null;

            renderProductForm(
                container
            );

        };
    }


    const searchInput =
        document.getElementById(
            "adminProductSearch"
        );


    if (searchInput) {

        searchInput.addEventListener(
            "input",
            renderAdminProductsTable
        );
    }


    renderAdminProductsTable();
}


/* =========================================================
   PRODUCTS TABLE
   ========================================================= */

function renderAdminProductsTable() {

    const searchInput =
        document.getElementById(
            "adminProductSearch"
        );


    const container =
        document.getElementById(
            "adminProductsTable"
        );


    if (!container) {
        return;
    }


    const query =
        normalize(
            searchInput
                ? searchInput.value
                : ""
        );


    const list =
        products.filter(
            product => {

                const text =
                    normalize(
                        [
                            product.name,
                            product.category,
                            product.keywords
                        ].join(" ")
                    );


                return text.includes(
                    query
                );

            }
        );


    container.innerHTML = `

        <div class="admin-table-wrapper">

            <table class="admin-table">

                <thead>

                    <tr>

                        <th>
                            Товар
                        </th>

                        <th>
                            Категория
                        </th>

                        <th>
                            Цена
                        </th>

                        <th>
                            Рейтинг
                        </th>

                        <th>
                            Действия
                        </th>

                    </tr>

                </thead>


                <tbody>

                    ${
                        list.length
                            ? list
                                .map(
                                    product => `

                                    <tr>

                                        <td>

                                            <span
                                                class="
                                                    admin-product-icon
                                                "
                                            >
                                                ${product.icon}
                                            </span>

                                            <b>
                                                ${escapeHTML(
                                                    product.name
                                                )}
                                            </b>

                                        </td>


                                        <td>
                                            ${escapeHTML(
                                                product.category
                                            )}
                                        </td>


                                        <td>
                                            ${money(
                                                product.price
                                            )}
                                        </td>


                                        <td>
                                            ⭐
                                            ${product.rating}
                                        </td>


                                        <td>

                                            <button
                                                class="
                                                    action-btn
                                                    edit-btn
                                                "
                                                data-edit-product="${product.id}"
                                                type="button"
                                                title="Редактировать"
                                            >
                                                ✏️
                                            </button>


                                            <button
                                                class="
                                                    action-btn
                                                    delete-btn
                                                "
                                                data-delete-product="${product.id}"
                                                type="button"
                                                title="Удалить"
                                            >
                                                🗑️
                                            </button>

                                        </td>

                                    </tr>

                                `
                                )
                                .join("")

                            : `
                                <tr>

                                    <td
                                        colspan="5"
                                        style="
                                            text-align:center;
                                            padding:30px;
                                        "
                                    >
                                        Товары не найдены
                                    </td>

                                </tr>
                            `
                    }

                </tbody>

            </table>

        </div>

    `;


    container
        .querySelectorAll(
            "[data-edit-product]"
        )
        .forEach(button => {

            button.onclick = () => {

                editingProductId =
                    Number(
                        button.dataset
                            .editProduct
                    );


                renderProductForm(
                    document.getElementById(
                        "adminPage"
                    )
                );

            };

        });


    container
        .querySelectorAll(
            "[data-delete-product]"
        )
        .forEach(button => {

            button.onclick = () => {

                deleteAdminProduct(
                    Number(
                        button.dataset
                            .deleteProduct
                    )
                );

            };

        });
}


/* =========================================================
   PRODUCT FORM
   ========================================================= */

function renderProductForm(container) {

    if (!container) {
        return;
    }


    const editing =
        editingProductId !== null;


    const product =
        editing
            ? products.find(
                p =>
                    p.id ===
                    editingProductId
            )
            : null;


    /*
        Если товар для редактирования
        не найден — возвращаемся к списку.
    */

    if (
        editing &&
        !product
    ) {

        editingProductId = null;

        renderAdminProducts(
            container
        );

        showToast(
            "Товар не найден"
        );

        return;
    }


    container.innerHTML = `

        <div class="admin-header">

            <div>

                <h1>

                    ${
                        editing
                            ? "Редактирование товара"
                            : "Добавление товара"
                    }

                </h1>

                <p>
                    Заполните информацию о товаре
                </p>

            </div>


            <button
                class="action-btn"
                id="backProducts"
                type="button"
            >
                ← Назад
            </button>

        </div>


        <form
            id="productForm"
            class="admin-form"
        >

            <div class="form-grid">

                <label>

                    Название

                    <input
                        id="productName"
                        required
                        value="${
                            product
                                ? escapeHTML(
                                    product.name
                                )
                                : ""
                        }"
                    >

                </label>


                <label>

                    Категория

                    <select
                        id="productCategory"
                        required
                    >

                        ${
                            categoryData
                                .slice(1)
                                .map(
                                    ([name]) =>
                                        `
                                        <option
                                            value="${escapeHTML(
                                                name
                                            )}"
                                            ${
                                                product &&
                                                product.category ===
                                                name
                                                    ? "selected"
                                                    : ""
                                            }
                                        >
                                            ${escapeHTML(
                                                name
                                            )}
                                        </option>
                                        `
                                )
                                .join("")
                        }

                    </select>

                </label>

            </div>


            <div class="form-grid">

                <label>

                    Цена

                    <input
                        id="productPrice"
                        type="number"
                        min="1"
                        step="1"
                        required
                        value="${
                            product
                                ? product.price
                                : ""
                        }"
                    >

                </label>


                <label>

                    Старая цена

                    <input
                        id="productOldPrice"
                        type="number"
                        min="0"
                        step="1"
                        value="${
                            product &&
                            product.oldPrice
                                ? product.oldPrice
                                : ""
                        }"
                    >

                </label>

            </div>


            <div class="form-grid">

                <label>

                    Иконка товара

                    <input
                        id="productIcon"
                        value="${
                            product
                                ? escapeHTML(
                                    product.icon
                                )
                                : "📦"
                        }"
                    >

                </label>


                <label>

                    Рейтинг

                    <input
                        id="productRating"
                        type="number"
                        min="1"
                        max="5"
                        step="0.1"
                        value="${
                            product
                                ? product.rating
                                : "5"
                        }"
                    >

                </label>

            </div>


            <label>

                Ключевые слова для поиска

                <input
                    id="productKeywords"
                    placeholder="цемент стройматериал смесь"
                    value="${
                        product
                            ? escapeHTML(
                                product.keywords
                            )
                            : ""
                    }"
                >

            </label>


            <button
                class="primary-btn"
                type="submit"
            >

                ${
                    editing
                        ? "Сохранить изменения"
                        : "Добавить товар"
                }

            </button>

        </form>

    `;


    const backButton =
        document.getElementById(
            "backProducts"
        );


    if (backButton) {

        backButton.onclick = () => {

            editingProductId = null;

            renderAdminProducts(
                container
            );

        };
    }


    const form =
        document.getElementById(
            "productForm"
        );


    if (form) {

        form.addEventListener(
            "submit",
            saveAdminProduct
        );
    }
}


/* =========================================================
   SAVE PRODUCT
   ========================================================= */

function saveAdminProduct(event) {

    event.preventDefault();


    const nameInput =
        document.getElementById(
            "productName"
        );


    const categoryInput =
        document.getElementById(
            "productCategory"
        );


    const priceInput =
        document.getElementById(
            "productPrice"
        );


    const oldPriceInput =
        document.getElementById(
            "productOldPrice"
        );


    const iconInput =
        document.getElementById(
            "productIcon"
        );


    const ratingInput =
        document.getElementById(
            "productRating"
        );


    const keywordsInput =
        document.getElementById(
            "productKeywords"
        );


    if (
        !nameInput ||
        !categoryInput ||
        !priceInput
    ) {

        showToast(
            "Ошибка формы товара"
        );

        return;
    }


    const name =
        nameInput.value.trim();


    const category =
        categoryInput.value;


    const price =
        Number(
            priceInput.value
        );


    const oldPrice =
        oldPriceInput
            ? Number(
                oldPriceInput.value
            ) || 0
            : 0;


    const icon =
        iconInput
            ? iconInput.value.trim() ||
              "📦"
            : "📦";


    let rating =
        ratingInput
            ? Number(
                ratingInput.value
            ) || 5
            : 5;


    const keywords =
        keywordsInput
            ? keywordsInput.value.trim()
            : "";


    /*
        Нормализуем рейтинг.
    */

    rating =
        Math.min(
            5,
            Math.max(
                1,
                rating
            )
        );


    /*
        Проверяем цену.
    */

    if (
        !name ||
        !Number.isFinite(price) ||
        price <= 0
    ) {

        showToast(
            "Введите корректное название и цену"
        );

        return;
    }


    /*
        Старая цена не должна
        быть отрицательной.
    */

    const validOldPrice =
        Math.max(
            0,
            oldPrice
        );


    if (
        editingProductId !== null
    ) {

        const index =
            products.findIndex(
                p =>
                    p.id ===
                    editingProductId
            );


        if (index === -1) {

            showToast(
                "Товар не найден"
            );

            editingProductId = null;

            return;
        }


        products[index] = {

            ...products[index],

            name,
            category,
            price,
            oldPrice: validOldPrice,
            icon,
            rating,
            keywords

        };


        showToast(
            "Товар изменён ✏️"
        );

    } else {

        const id =
            products.length
                ? Math.max(
                    ...products.map(
                        p =>
                            Number(
                                p.id
                            ) || 0
                    )
                ) + 1
                : 1;


        products.push({

            id,

            name,

            category,

            price,

            oldPrice:
                validOldPrice,

            icon,

            rating,

            keywords,

            reviews: 0

        });


        showToast(
            "Товар добавлен 📦"
        );
    }


    saveData();


    /*
        Обновляем магазин.
    */

    renderCategories();

    renderProducts();

    updateCart();


    editingProductId = null;


    const adminPage =
        document.getElementById(
            "adminPage"
        );


    if (adminPage) {

        renderAdminProducts(
            adminPage
        );
    }
}


/* =========================================================
   DELETE PRODUCT
   ========================================================= */

function deleteAdminProduct(id) {

    const product =
        products.find(
            p =>
                p.id === id
        );


    if (!product) {

        showToast(
            "Товар не найден"
        );

        return;
    }


    const confirmed =
        confirm(
            `Удалить товар "${product.name}"?`
        );


    if (!confirmed) {
        return;
    }


    products =
        products.filter(
            p =>
                p.id !== id
        );


    /*
        Удаляем товар из корзины.
    */

    cart =
        cart.filter(
            item =>
                Number(item.id) !== id
        );


    /*
        Удаляем товар из избранного.
    */

    favorites =
        favorites.filter(
            item =>
                Number(item) !== id
        );


    saveData();


    renderCategories();

    renderProducts();

    updateCart();


    const adminPage =
        document.getElementById(
            "adminPage"
        );


    if (adminPage) {

        renderAdminProducts(
            adminPage
        );
    }


    showToast(
        "Товар удалён"
    );
}


/* =========================================================
   ORDERS
   ========================================================= */

function renderAdminOrders(container) {

    if (!container) {
        return;
    }


    container.innerHTML = `

        <div class="admin-header">

            <div>

                <h1>
                    Заказы
                </h1>

                <p>
                    Всего:
                    ${orders.length}
                </p>

            </div>

        </div>


        <input
            id="adminOrderSearch"
            class="admin-search"
            placeholder="Поиск по номеру, имени или телефону..."
        >


        <div
            id="adminOrdersTable"
            class="admin-card"
        ></div>

    `;


    const searchInput =
        document.getElementById(
            "adminOrderSearch"
        );


    if (searchInput) {

        searchInput.addEventListener(
            "input",
            renderAdminOrdersTable
        );
    }


    renderAdminOrdersTable();
}


/* =========================================================
   ORDERS TABLE
   ========================================================= */

function renderAdminOrdersTable() {

    const searchInput =
        document.getElementById(
            "adminOrderSearch"
        );


    const container =
        document.getElementById(
            "adminOrdersTable"
        );


    if (!container) {
        return;
    }


    const query =
        normalize(
            searchInput
                ? searchInput.value
                : ""
        );


    const list =
        orders.filter(
            order => {

                const customer =
                    order?.customer || {};


                const text =
                    normalize(
                        [
                            order?.id,
                            customer.name,
                            customer.phone,
                            customer.address
                        ].join(" ")
                    );


                return text.includes(
                    query
                );
            }
        );


    if (!list.length) {

        container.innerHTML = `
            <div class="empty-admin">
                Заказов не найдено
            </div>
        `;

        return;
    }


    container.innerHTML = `

        <div class="admin-table-wrapper">

            <table class="admin-table">

                <thead>

                    <tr>

                        <th>
                            Заказ
                        </th>

                        <th>
                            Клиент
                        </th>

                        <th>
                            Товары
                        </th>

                        <th>
                            Сумма
                        </th>

                        <th>
                            Статус
                        </th>

                    </tr>

                </thead>


                <tbody>

                    ${
                        list
                            .map(
                                order => {

                                    const customer =
                                        order.customer ||
                                        {};


                                    const items =
                                        Array.isArray(
                                            order.items
                                        )
                                            ? order.items
                                            : [];


                                    const status =
                                        order.status ||
                                        "Новый";


                                    return `

                                        <tr>

                                            <td>

                                                <b>
                                                    ${escapeHTML(
                                                        order.id ||
                                                        "Без номера"
                                                    )}
                                                </b>

                                                <br>

                                                <small>
                                                    ${escapeHTML(
                                                        order.date ||
                                                        ""
                                                    )}
                                                </small>

                                            </td>


                                            <td>

                                                <b>
                                                    ${escapeHTML(
                                                        customer.name ||
                                                        "Без имени"
                                                    )}
                                                </b>

                                                <br>

                                                ${escapeHTML(
                                                    customer.phone ||
                                                    "Телефон не указан"
                                                )}

                                                <br>

                                                <small>
                                                    ${escapeHTML(
                                                        customer.address ||
                                                        ""
                                                    )}
                                                </small>

                                            </td>


                                            <td>

                                                ${
                                                    items.length
                                                        ? items
                                                            .map(
                                                                item =>
                                                                    `
                                                                    ${escapeHTML(
                                                                        item.name ||
                                                                        "Товар"
                                                                    )}
                                                                    ×
                                                                    ${Number(
                                                                        item.qty ||
                                                                        0
                                                                    )}
                                                                    <br>
                                                                    `
                                                            )
                                                            .join("")

                                                        : "Нет товаров"
                                                }

                                            </td>


                                            <td>

                                                <b>
                                                    ${money(
                                                        order.total
                                                    )}
                                                </b>

                                            </td>


                                            <td>

                                                <select
                                                    data-order-status="${escapeHTML(
                                                        order.id ||
                                                        ""
                                                    )}"
                                                >

                                                    ${
                                                        [
                                                            "Новый",
                                                            "В работе",
                                                            "Доставляется",
                                                            "Выполнен",
                                                            "Отменён"
                                                        ]
                                                            .map(
                                                                statusOption =>
                                                                    `
                                                                    <option
                                                                        value="${escapeHTML(
                                                                            statusOption
                                                                        )}"
                                                                        ${
                                                                            status ===
                                                                            statusOption
                                                                                ? "selected"
                                                                                : ""
                                                                        }
                                                                    >
                                                                        ${escapeHTML(
                                                                            statusOption
                                                                        )}
                                                                    </option>
                                                                    `
                                                            )
                                                            .join("")
                                                    }

                                                </select>

                                            </td>

                                        </tr>

                                    `;
                                }
                            )
                            .join("")
                    }

                </tbody>

            </table>

        </div>

    `;


    container
        .querySelectorAll(
            "[data-order-status]"
        )
        .forEach(select => {

            select.onchange = () => {

                changeOrderStatus(
                    select.dataset.orderStatus,
                    select.value
                );

            };

        });
}


/* =========================================================
   CHANGE ORDER STATUS
   ========================================================= */

function changeOrderStatus(
    orderId,
    status
) {

    /*
        БЫЛО:

        contains order =

        ЭТО СИНТАКСИЧЕСКАЯ ОШИБКА.

        Правильно:
    */

    const order =
        orders.find(
            order =>
                String(order.id) ===
                String(orderId)
        );


    if (!order) {

        showToast(
            "Заказ не найден"
        );

        return;
    }


    order.status =
        status;


    saveData();


    showToast(
        "Статус заказа изменён"
    );
}


/* =========================================================
   ADMIN PAGE AUTO REFRESH
   ========================================================= */

window.addEventListener(
    "storage",
    () => {

        /*
            Обновляем основной магазин.
        */

        renderCategories();

        renderProducts();

        updateCart();


        /*
            Если админ-панель открыта,
            обновляем текущую страницу.
        */

        const adminPage =
            document.getElementById(
                "adminPage"
            );


        if (
            adminPage &&
            document.getElementById(
                "adminModal"
            )?.classList.contains("show")
        ) {

            const activeNav =
                document.querySelector(
                    ".admin-nav.active"
                );


            if (activeNav) {

                renderAdminPage(
                    activeNav.dataset.page
                );
            }
        }

    }
);