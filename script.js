/* ДАННЫЕ */
const products = [
    { id: 1, title: "Свитшот уютный", category: "clothes", price: 3500, img: "img/свитшот.jpg", description: "Мягкий, теплый, 100% хлопок." },
    { id: 2, title: "Лежанка для кота", category: "pets", price: 2100, img: "img/лежанка.jpg", description: "Ваш котик будет в восторге!" },
    { id: 3, title: "Капсулы «Вкусно и Чисто»", category: "eat", price: 450, img: "img/стирка.jpg", description: "Теперь это правда конфеты." },
    { id: 4, title: "Мармелад «Всё и сразу»", category: "eat", price: 1200, img: "img/витамин.jpg", description: "Годовой запас здоровья за раз." },
    { id: 5, title: "Энергетик «Сердце»", category: "eat", price: 200, img: "img/энергетик.jpg", description: "100% энергии, 0% сахара." },
    { id: 6, title: "Телепорт v2.0", category: "future", price: 15000000, img: "img/телепорт.jpg", description: "Из спальни в офис за 0.01с." },
    { id: 7, title: "DeLorean", category: "future", price: 99999999, img: "img/время.jpg", description: "Исправь ошибки прошлого." },
    { id: 8, title: "Сигареты «Воздух»", category: "rest", price: 1500, img: "img/сиги.jpg", description: "Выпускают чистый кислород." },
    { id: 9, title: "Пилюли «Чит-код»", category: "beauty", price: 50000, img: "img/читкод.jpg", description: "Красная - похудение, Синяя - удача." },
    { id: 10, title: "Робот NailBot", category: "tech", price: 25000, img: "img/маник.jpg", description: "Любой дизайн за 5 минут." },
    { id: 11, title: "Андроид-двойник", category: "robot", price: 5000000, img: "img/андроид.jpg", description: "Пойдет за вас на работу." },
    { id: 12, title: "AquaSound Pro", category: "tech", price: 8900, img: "img/вода.jpg", description: "Слушай музыку под душем." },
    { id: 13, title: "Линзы «Real Filter»", category: "beauty", price: 15000, img: "img/линзы.jpg", description: "Фильтры в реальной жизни." },
    { id: 14, title: "Костюм-хамелеон", category: "clothes", price: 45000, img: "img/леон.jpg", description: "Меняет цвет через приложение." },
    { id: 15, title: "Робот-помощник", category: "robot", price: 350000, img: "img/robot.jpg", description: "Убирает, готовит, слушает." },
    { id: 16, title: "Набор «0 Калорий»", category: "eat", price: 5000, img: "img/kkal.jpg", description: "Бургеры, от которых худеешь." },
    { id: 17, title: "Путевка «Рай»", category: "rest", price: 777777, img: "img/pyt.jpg", description: "Экскурсия в Рай и Атлантиду." },
    { id: 18, title: "Костюм Mark 85", category: "clothes", price: 100000000, img: "img/toni.jpg", description: "Летает, стреляет, заказывает пиццу." },
    { id: 19, title: "Модем «Галактика»", category: "tech", price: 12000, img: "img/inet.jpg", description: "Ловит даже в бункере." },
    { id: 20, title: "Шар судьбы Wi-Fi", category: "future", price: 9900, img: "img/shar.jpg", description: "Показывает будущее в HD." },
    { id: 21, title: "Спрей «Чистота»", category: "beauty", price: 3200, img: "img/chisto.jpg", description: "Один пшик - голова чистая неделю." },
    { id: 22, title: "Поле «Купол»", category: "insurance", price: 45000, img: "img/pole.jpg", description: "Защита от кражи током." },
    { id: 23, title: "Эликсир молодости", category: "beauty", price: 800000, img: "img/zelie.jpg", description: "Минус 20 лет за глоток." },
    { id: 24, title: "Флешка «Кибер-Щит»", category: "tech", price: 5500, img: "img/kiber.jpg", description: "Хакеры плачут." },
    { id: 25, title: "Очки «Детектор»", category: "tech", price: 29900, img: "img/ochko.jpg", description: "Видят ложь насквозь." },
    { id: 26, title: "Капсула смены пола", category: "beauty", price: 150000, img: "img/car.jpg", description: "Мгновенная смена имиджа." },
    { id: 27, title: "Хроно-регулятор", category: "future", price: 600000, img: "img/srono.jpg", description: "Станьте снова 18-летним." },
    { id: 28, title: "Чип характера", category: "new", price: 75000, img: "img/yyyy.jpg", description: "Добавь уверенности, убавь лень." },
    { id: 29, title: "Карманный судья", category: "insurance", price: 19900, img: "img/karma.jpg", description: "Решит любой спор." },
    { id: 30, title: "Дом-Гений", category: "tech", price: 500000, img: "img/hous.jpg", description: "Сам платит по счетам." }
];

let cart = [];
const grid = document.getElementById('products-grid');

function renderProducts(filter = 'all') {
    const grid = document.getElementById('products-grid');
    grid.innerHTML = '';

    const filtered = filter === 'all' ? products : products.filter(p => p.category === filter);

    filtered.forEach(p => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <div onclick="openProductModal(${p.id})">
                <img src="${p.img}" alt="${p.title}" class="product-img">
                <div class="product-details">
                    <div class="product-category">${getCategoryName(p.category)}</div>
                    <h3 class="product-title">${p.title}</h3>
                    <div class="product-price">
                        ${p.price} UAH
                        <button class="add-btn" onclick="addToCart(${p.id}); event.stopPropagation()">
                            <i class="fas fa-plus"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });
}

function getCategoryName(cat) {
    const names = { 'clothes': 'Одежда', 'pets': 'Животные', 'tech': 'Техника', 'eat': 'Еда', 'robot': 'Роботы', 'beauty': 'Красота', 'rest': 'Отдых', 'future': 'Будущее' };
    return names[cat] || cat;
}

function filterProducts(cat, el) {
    // Управление активными ссылками в меню
    document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
    if (el) el.classList.add('active');

    const grid = document.getElementById('products-grid');

    // ШАГ 1: Добавляем класс скрытия (сетка исчезает)
    grid.classList.add('grid-hidden');

    // ШАГ 2: Ждем 400мс (время анимации в CSS), меняем контент и показываем обратно
    setTimeout(() => {
        renderProducts(cat);
        scrollToShop(); // Скроллим, пока контент скрыт (так мягче)

        // Небольшая пауза, чтобы браузер понял, что контент сменился
        requestAnimationFrame(() => {
            grid.classList.remove('grid-hidden'); // Убираем класс, сетка плавно появляется
        });
    }, 400);

    // Закрываем мобильное меню, если открыто
    const navMenu = document.querySelector('.nav-menu');
    if (navMenu) navMenu.classList.remove('active');
}

function scrollToShop() {
    document.getElementById('shop-section').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function toggleMobileMenu() {
    document.querySelector('.nav-menu').classList.toggle('active');
}

const texts = ["IMAGINATION STORE", "МАГАЗИН БУДУЩЕГО", "SK.FUTURE"];
let textIndex = 0; let charIndex = 0; let isDeleting = false;
const typeTarget = document.getElementById('typewriter');

function typeEffect() {
    const currentText = texts[textIndex];
    if (isDeleting) {
        typeTarget.innerText = currentText.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typeTarget.innerText = currentText.substring(0, charIndex + 1);
        charIndex++;
    }
    let typeSpeed = isDeleting ? 50 : 100;
    if (!isDeleting && charIndex === currentText.length) { typeSpeed = 2000; isDeleting = true; }
    else if (isDeleting && charIndex === 0) { isDeleting = false; textIndex = (textIndex + 1) % texts.length; typeSpeed = 500; }
    setTimeout(typeEffect, typeSpeed);
}

function addToCart(id) {
    cart.push(products.find(p => p.id === id));
    updateCartUI();
    toggleCart(true);
}
function removeFromCart(idx) { cart.splice(idx, 1); updateCartUI(); }

function updateCartUI() {
    document.getElementById('cart-count').innerText = cart.length;
    const container = document.getElementById('cart-items');
    container.innerHTML = '';
    let total = 0;
    if (cart.length === 0) container.innerHTML = '<p style="text-align:center;color:#999">Корзина пуста</p>';
    cart.forEach((item, idx) => {
        total += item.price;
        container.innerHTML += `
            <div class="cart-item">
                <img src="${item.img}">
                <div style="flex:1"><h4>${item.title}</h4><b>${item.price} UAH</b></div>
                <i class="fas fa-trash remove-item" onclick="removeFromCart(${idx})"></i>
            </div>
        `;
    });
    document.getElementById('cart-total').innerText = total + ' UAH';
}

function toggleCart(force) {
    const modal = document.getElementById('cart-modal');
    if (force === true) modal.classList.add('open');
    else if (force === false) modal.classList.remove('open');
    else modal.classList.toggle('open');
}

function toggleDeliveryFields() {
    const val = document.getElementById('delivery-method').value;
    document.getElementById('input-branch').className = (val === 'np') ? '' : 'hidden';
    document.getElementById('input-address').className = (val === 'courier') ? '' : 'hidden';
}

function checkout() {
    if (cart.length === 0) return alert("Корзина пуста");
    document.getElementById('order-total-display').innerText = document.getElementById('cart-total').innerText;
    toggleCart(false);
    document.getElementById('order-modal').classList.add('open');
}

function submitOrder(e) {
    e.preventDefault();
    alert("Заказ принят! Ждите звонка из будущего.");
    closeOrderModal();
    cart = []; updateCartUI();
}

function openProductModal(id) {
    const p = products.find(i => i.id === id);
    document.getElementById('modal-main-img').src = p.img;
    document.getElementById('modal-title').innerText = p.title;
    document.getElementById('modal-desc').innerText = p.description;
    document.getElementById('modal-price').innerText = p.price + ' UAH';
    document.getElementById('modal-category').innerText = getCategoryName(p.category);
    document.getElementById('modal-add-btn').onclick = () => { addToCart(p.id); closeProductModal(); };
    document.getElementById('product-modal').classList.add('open');
}

function closeProductModal() { document.getElementById('product-modal').classList.remove('open'); }
function closeOrderModal() { document.getElementById('order-modal').classList.remove('open'); }

window.onload = function () { renderProducts(); typeEffect(); };

/* --- ВСТАВИТЬ В КОНЕЦ script.js --- */

// 1. Логика закрытия окон при клике на темный фон
window.onclick = function (event) {
    const cartModal = document.getElementById('cart-modal');
    const prodModal = document.getElementById('product-modal');
    const orderModal = document.getElementById('order-modal');

    // Если кликнули по фону корзины
    if (event.target === cartModal) {
        toggleCart(false);
    }
    // Если кликнули по фону товара
    if (event.target === prodModal) {
        closeProductModal();
    }
    // Если кликнули по фону оформления заказа
    if (event.target === orderModal) {
        closeOrderModal();
    }
};

// 2. Функция перехода к оформлению (исправленная)
function checkout() {
    if (cart.length === 0) {
        return alert("Ваша корзина пуста! Добавьте товары из будущего.");
    }

    // Получаем итоговую сумму из корзины
    const totalAmount = document.getElementById('cart-total').innerText;

    // Проверяем, существует ли элемент для вывода суммы в окне заказа (из прошлого шага)
    const orderDisplay = document.getElementById('order-total-display');
    if (orderDisplay) {
        orderDisplay.innerText = totalAmount;
    }

    // Закрываем корзину
    toggleCart(false);

    // Открываем окно оформления с небольшой задержкой для плавности
    setTimeout(() => {
        document.getElementById('order-modal').classList.add('open');
    }, 100);
}

// Ждем полной загрузки страницы (всех ресурсов)
window.addEventListener('load', function () {
    const preloader = document.getElementById('future-preloader');

    // Небольшая задержка для красоты, чтобы пользователь успел насладиться анимацией
    // Если сайт грузится мгновенно. Можно убрать setTimeout, если не нужно.
    setTimeout(() => {
        preloader.classList.add('preloader-hidden');
    }, 800); // 800 миллисекунд задержки
});

