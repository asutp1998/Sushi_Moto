// Menu Data
const menuData = {
    "business": {
        title: "Бизнес-ланч (11:00-16:00)",
        items: [
            { id: 1, name: "Бизнес ланч - 1", price: 65000, description: "Сытный обеденный набор", image: "business1.jpg", isHot: true },
            { id: 2, name: "Бизнес ланч - 2", price: 99000, description: "Расширенный вариант", image: "business2.jpg", isHot: true },
            { id: 3, name: "Бизнес ланч - 3", price: 149000, description: "Премиум бизнес-ланч", image: "business3.jpg" },
            { id: 4, name: "Бизнес ланч - 4", price: 139000, description: "Семейный вариант", image: "business4.jpg" }
        ]
    },
    "rolls": {
        title: "Роллы",
        items: [
            { id: 5, name: "Ролл филадельфия классик", price: 126000, description: "Лосось, сливочный сыр, огурец", image: "philadelphia.jpg", isHot: true },
            { id: 6, name: "Ролл филадельфия с авокадо", price: 135000, description: "Лосось, авокадо, сливочный сыр", image: "philadelphia_avocado.jpg", isHot: true },
            { id: 7, name: "ролл филадельфия полукласика", price: 98000, description: "Лосось, огурец, сыр", image: "philadelphia_half.jpg" },
            { id: 8, name: "Ролл филадельфия с яблоком", price: 75000, description: "Лосось, яблоко, сливочный сыр", image: "philadelphia_apple.jpg" },
            { id: 9, name: "Филадельфия темпура", price: 75000, description: "Запеченный ролл в темпуре", image: "philadelphia_tempura.jpg" },
            { id: 10, name: "Ролл Филадельфия Лайт", price: 65000, description: "Облегченный вариант", image: "philadelphia_light.jpg" },
            { id: 11, name: "Ролл филадельфия люкс", price: 135000, description: "Люкс версия", image: "philadelphia_lux.jpg" },
            { id: 12, name: "Ролл куриный темпура", price: 35000, description: "Курица в темпуре", image: "chicken_tempura.jpg" },
            { id: 13, name: "Калифорния темпура", price: 55000, description: "Краб, авокадо", image: "california_tempura.jpg" }
        ]
    },
    "baked-rolls": {
        title: "Запеченные роллы",
        items: [
            { id: 14, name: "Ролл Верона запеченный", price: 50000, description: "Запеченный с сыром", image: "verona.jpg", isNew: true },
            { id: 15, name: "Ролл запеченный куриный с яблоком", price: 55000, description: "Курица, яблоко, сыр", image: "chicken_apple.jpg" },
            { id: 16, name: "Ролл красный копченый лосось", price: 120000, description: "Копченый лосось, сыр", image: "smoked_salmon.jpg" },
            { id: 17, name: "Сырный Джо", price: 85000, description: "Сырный ролл с креветкой", image: "cheese_joe.jpg" },
            { id: 18, name: "Сырный том", price: 86000, description: "Сырный ролл с лососем", image: "cheese_tom.jpg" },
            { id: 19, name: "Сырный Чак", price: 100000, description: "Сырный ролл с угрем", image: "cheese_chuck.jpg" },
            { id: 20, name: "Ролл запеченный с лососем", price: 72000, description: "Лосось, сыр", image: "baked_salmon.jpg" }
        ]
    },
    "thin-rolls": {
        title: "Тонкие роллы",
        items: [
            { id: 21, name: "Ролл бэби жареный", price: 38000, description: "Хрустящий жареный ролл", image: "baby_fried.jpg" },
            { id: 22, name: "Тонкий ролл с авокадо", price: 25000, description: "Авокадо, огурец", image: "thin_avocado.jpg" },
            { id: 23, name: "Тонкий ролл с креветками", price: 30000, description: "Креветки, авокадо", image: "thin_shrimp.jpg" },
            { id: 24, name: "Тонкий ролл с лососем", price: 35000, description: "Лосось, огурец", image: "thin_salmon.jpg" },
            { id: 25, name: "Тонкий ролл с огурцом", price: 20000, description: "Свежий огурец", image: "thin_cucumber.jpg" },
            { id: 26, name: "Тонкий ролл с тунцом", price: 40000, description: "Тунец, авокадо", image: "thin_tuna.jpg" }
        ]
    },
    "sets": {
        title: "Сеты",
        items: [
            { id: 27, name: "Сет Дубайский", price: 545000, description: "Эксклюзивный сет", image: "dubai_set.jpg", isHot: true },
            { id: 28, name: "Сет Жареный", price: 450000, description: "Жареные роллы", image: "fried_set.png", isHot: true },
            { id: 29, name: "Сет дракон", price: 430000, description: "Сет с угрем", image: "dragon_set.jpg" },
            { id: 30, name: "Сет фила", price: 420000, description: "Сет с филадельфией", image: "phila_set.jpg" },
            { id: 31, name: "Сет микс", price: 355000, description: "Разнообразный сет", image: "mix_set.jpg" },
            { id: 32, name: "Аригато сет", price: 310000, description: "Японский сет", image: "arigato_set.jpg" },
            { id: 33, name: "Сет Сушимото", price: 300000, description: "Фирменный сет", image: "sushimoto_set.jpg" },
            { id: 34, name: "Сет Икигай", price: 255000, description: "Средний сет", image: "ikigai_set.jpg" }
        ]
    },
    "sides": {
        title: "Гарниры / Закуски",
        items: [
            { id: 35, name: "Бургер", price: 75000, description: "Сочный бургер", image: "burger.jpg", isNew: true },
            { id: 36, name: "Говядина в сливочном соусе", price: 80000, description: "Нежная говядина", image: "beef_cream.jpg" },
            { id: 37, name: "Хрустящий лосось", price: 75000, description: "Хрустящий лосось", image: "crispy_salmon.jpg" },
            { id: 38, name: "Стейк лосось", price: 135000, description: "Стейк из лосося", image: "salmon_steak.jpg" },
            { id: 39, name: "Крылья хрустящие", price: 45000, description: "Куриные крылья", image: "crispy_wings.jpg" },
            { id: 40, name: "Картофель айдахо", price: 25000, description: "Запеченный картофель", image: "idaho_potato.jpg" },
            { id: 41, name: "Кампунги", price: 45000, description: "Курица в кляре в соусе", image: "kampungi.jpg" }
        ]
    },
    "udon": {
        title: "Удоны",
        items: [
            { id: 41, name: "Удон с курицей", price: 45000, description: "Лапша с курицей", image: "udon_chicken.jpg" },
            { id: 42, name: "Гречневая лапша с говядиной", price: 83000, description: "Лапша с говядиной", image: "buckwheat_beef.jpg" },
            { id: 43, name: "Гречневая лапша с овощами", price: 35000, description: "Вегетарианская лапша", image: "buckwheat_veg.jpg" },
            { id: 44, name: "Удон с говядиной", price: 85000, description: "Лапша удон с говядиной", image: "udon_beef.jpg" },
            { id: 45, name: "Удон с креветками", price: 68000, description: "Лапша с креветками", image: "udon_shrimp.jpg" }
        ]
    },
    "salads": {
        title: "Салаты",
        items: [
            { id: 46, name: "Поке с креветками", price: 80000, description: "Гавайский салат", image: "poke_shrimp.jpg", isNew: true },
            { id: 47, name: "Цезарь с курицей", price: 50000, description: "Классический цезарь", image: "caesar_chicken.jpg" },
            { id: 48, name: "Цезарь с креветками", price: 70000, description: "Цезарь с креветками", image: "caesar_shrimp.jpg" },
            { id: 49, name: "Поке с лососем", price: 97000, description: "Салат с лососем", image: "poke_salmon.jpg" },
            { id: 50, name: "Салат Буратто", price: 85000, description: "Итальянский салат", image: "buratta_salad.jpg" },
            { id: 51, name: "Салат Азиатский", price: 75000, description: "Азиатский микс", image: "asian_salad.jpg" }
        ]
    },
    "soups": {
        title: "Супы",
        items: [
            { id: 52, name: "Рамен с говядиной", price: 80000, description: "Японский рамен", image: "ramen_beef.jpg", isHot: true },
            { id: 53, name: "Суп по Финский", price: 68000, description: "Финский суп", image: "finnish_soup.jpg" },
            { id: 54, name: "Рамен с курицей", price: 72000, description: "Куриный рамен", image: "ramen_chicken.jpg" },
            { id: 55, name: "Том Ям с морепродуктами", price: 107000, description: "Тайский суп", image: "tom_yam.jpg", isHot: true },
            { id: 56, name: "Мисо суп с лососем", price: 40000, description: "Японский мисо суп", image: "miso_salmon.jpg" }
        ]
    },
    "sushi": {
        title: "Суши",
        items: [
            { id: 57, name: "Суши с авокадо", price: 20000, description: "2 шт", image: "sushi_avocado.jpg" },
            { id: 58, name: "Суши с креветкой", price: 23000, description: "2 шт", image: "sushi_shrimp.jpg" },
            { id: 59, name: "Суши с лососем", price: 25000, description: "2 шт", image: "sushi_salmon.jpg" },
            { id: 60, name: "Суши с тунцом", price: 25000, description: "2 шт", image: "sushi_tuna.jpg" },
            { id: 61, name: "Суши с угрем", price: 25000, description: "2 шт", image: "sushi_eel.jpg" }
        ]
    },
    "gunkan": {
        title: "Гунканы",
        items: [
            { id: 62, name: "Гункан с креветкой", price: 19000, description: "1 шт", image: "gunkan_shrimp.jpg" },
            { id: 63, name: "Гункан с лососем", price: 25000, description: "1 шт", image: "gunkan_salmon.jpg" },
            { id: 64, name: "Гункан с угрем", price: 25000, description: "1 шт", image: "gunkan_eel.jpg" },
            { id: 65, name: "Гункан с чукой", price: 16000, description: "1 шт", image: "gunkan_chuka.jpg" },
            { id: 66, name: "Гункан с крабом", price: 15000, description: "1 шт", image: "gunkan_crab.jpg" }
        ]
    },
    "bread": {
        title: "Хлеб",
        items: [
            { id: 67, name: "Хлеб чесночный", price: 15000, description: "4 шт", image: "garlic_bread.jpg" },
            { id: 68, name: "Хлеб", price: 5000, description: "Свежий хлеб", image: "bread.jpg" },
            { id: 69, name: "Хлеб с семенами льна", price: 45000, description: "Свежий хлеб с семенами льна", image: "bread_flaxseed.jpg" },
            { id: 70, name: "Молочный тост", price: 50000, description: "Свежий молочный тост", image: "milk_toast.jpg" },
            { id: 71, name: "Багет мультигрен", price: 40000, description: "Свежий багет мультигрен", image: "multi_grain_baguette.jpg" }
        ]
    },
    "desserts": {
        title: "Десерты",
        items: [
            { id: 69, name: "Кокосовый рай", price: 100000, description: "Кокосовый десерт", image: "coconut_paradise.jpg", isNew: true },
            { id: 70, name: "Воздушный апельсин", price: 85000, description: "Апельсиновый мусс", image: "air_orange.jpg" },
            { id: 71, name: "Десерт фисташковый", price: 100000, description: "Фисташковый торт", image: "pistachio_dessert.jpg" },
            { id: 72, name: "Чизкейк классический", price: 45000, description: "Классический чизкейк", image: "cheesecake_classic.jpg", isHot: true },
            { id: 73, name: "Чизкейк клубничный", price: 52000, description: "Чизкейк с клубникой", image: "cheesecake_strawberry.jpg" },
            { id: 74, name: "Чизкейк шоколадный", price: 45000, description: "Шоколадный чизкейк", image: "cheesecake_chocolate.jpg" },
            { id: 75, name: "Сансебастян фисташковый", price: 75000, description: "Фисташковый чизкейк", image: "cheesecake_pistachio.jpg" }
        ]
    },
    "hot-drinks": {
        title: "Горячие напитки",
        items: [
            { id: 75, name: "Чай черный", price: 15000, description: "400 мл", image: "black_tea.png" },
            { id: 76, name: "Чай зеленый", price: 15000, description: "400 мл", image: "green_tea.jpg" },
            { id: 77, name: "Чай облепиха-имбирь", price: 60000, description: "Полезный чай", image: "sea_buckthorn_tea.jpg" },
            { id: 78, name: "Чай с лимоном черный", price: 25000, description: "400 мл", image: "black_tea_lemon.jpg" },
            { id: 79, name: "Чай Анчан", price: 40000, description: "Японский чай", image: "anchan_tea.jpg" },
            { id: 80, name: "Чай Имбирный", price: 60000, description: "Согревающий чай", image: "ginger_tea.png" },
            { id: 81, name: "Чай расслабляющий", price: 70000, description: "Расслабляющий чай", image: "relaxing_tea.jpg" }
        ]
    },
    "cold-drinks": {
        title: "Прохладительные напитки",
        items: [
            { id: 81, name: "Cola 1L", price: 18000, description: "1 литр", image: "cola_1l.webp" },
            { id: 82, name: "Пепси 1л", price: 18000, description: "1 литр", image: "pepsi_1l.jpg" },
            { id: 83, name: "Кола/Фанта/Спрайт стекло", price: 12000, description: "355 мл", image: "soda_glass.jpeg" },
            { id: 84, name: "Limonhis", price: 20000, description: "500 мл", image: "limonhis.jpg" },
            { id: 85, name: "Сок рич 1Л", price: 42000, description: "1 литр", image: "rich_juice.jpg" },
            { id: 86, name: "Лимонад Апельсин-маракуя 1 л", price: 70000, description: "1 литр", image: "orange_maracuja.jpg" }
        ]
    },
    "morse": {
        title: "Морс",
        items: [
            { id: 87, name: "Морс черника 1л", price: 50000, description: "1 литр", image: "blueberry_morse.jpg" },
            { id: 88, name: "Морс клюква 1л", price: 70000, description: "1 литр", image: "cranberry_morse.jpg" },
            { id: 89, name: "Морс черника 0.5", price: 25000, description: "500 мл", image: "blueberry_morse_half.jpg" },
            { id: 90, name: "Морс клюква 0.5", price: 35000, description: "500 мл", image: "cranberry_morse_half.jpg" }
        ]
    },
    "coffee": {
        title: "Кофе",
        items: [
            { id: 91, name: "Эспрессо", price: 18000, description: "30 мл", image: "espresso.jpg" },
            { id: 92, name: "Капучино", price: 25000, description: "200 мл", image: "cappuccino.jpg", isHot: true },
            { id: 93, name: "Американо дабл", price: 30000, description: "400 мл", image: "americano_double.jpg" },
            { id: 94, name: "Капучино 2х", price: 30000, description: "400 мл", image: "cappuccino_double.jpg" },
            { id: 95, name: "Раф (медовый)", price: 37000, description: "300 мл", image: "honey_raf.jpg" },
            { id: 96, name: "Латте", price: 20000, description: "300 мл", image: "latte.png" }
        ]
    },
    "milkshakes": {
        title: "Милкшейки",
        items: [
            { id: 97, name: "Банан Шейк (250мл)", price: 42000, description: "Банановый милкшейк", image: "banana_shake.jpg" },
            { id: 98, name: "Сникерс Шейк (250мл)", price: 45000, description: "Шоколадный милкшейк", image: "snickers_shake.jpg", isHot: true },
            { id: 99, name: "Орео Шейк (250мл)", price: 48000, description: "Печенье Oreo", image: "oreo_shake.png" },
            { id: 100, name: "Баунти Шейк (250мл)", price: 50000, description: "Кокосовый милкшейк", image: "bounty_shake.jpg" },
            { id: 101, name: "Клубника Шейк (250мл)", price: 50000, description: "Клубничный милкшейк", image: "strawberry_shake.png" }
        ]
    },
    "fresh": {
        title: "Фреши",
        items: [
            { id: 102, name: "Апельсиновый (200 мл)", price: 55000, description: "Свежевыжатый сок", image: "orange_fresh.jpg" },
            { id: 103, name: "Фреш Яблоко-Морковь (100 мл)", price: 60000, description: "Свежевыжатый сок яблоко-морковь", image: "apple_carrot_fresh.jpg" },
            { id: 104, name: "Фреш Грейпфрут (200 мл)", price: 95000, description: "Свежевыжатый сок грейпфрута", image: "grapefruit_fresh.jpg" },
            { id: 105, name: "Фреш Яблоко-Сельдерей (200 мл)", price: 75000, description: "свежевыжатый сок яблоко-сельдерей", image: "apple_celery_fresh.jpg" }
        ]
        
    }
};

// Cart State
let cart = [];
let currentCategory = 'business';
let selectedTable = 1; // Yangi o'zgaruvchi

// Format price
function formatPrice(price) {
    return new Intl.NumberFormat('ru-RU').format(price) + ' сум';
}

// DOM Elements
const categoryButtons = document.querySelectorAll('.category-btn');
const productsGrid = document.getElementById('productsGrid');
const categoryTitle = document.getElementById('categoryTitle');
const categoryCount = document.getElementById('categoryCount');
const themeToggle = document.getElementById('themeToggle');
const cartModal = document.getElementById('cartModal');
const cartCount = document.querySelector('.cart-count');
const cartBody = document.querySelector('.cart-body');
const totalPrice = document.querySelector('.total-price');
const closeCartBtn = document.querySelector('.close-cart');
const checkoutBtn = document.querySelector('.checkout-btn'); // BU BIRINCHI checkoutBtn
const cartBtn = document.querySelector('.cart-btn');
const searchInput = document.querySelector('.search-box input');

// Order Modal Elements
const orderModal = document.getElementById('orderModal');
const successModal = document.getElementById('successModal');
const closeOrderBtn = document.querySelector('.close-order');
const closeSuccessBtn = document.querySelector('.close-success');
const sendOrderBtn = document.querySelector('.send-order-btn');
const printOrderBtn = document.querySelector('.print-order-btn');
const tableButtons = document.querySelectorAll('.table-btn');
const orderItemsContainer = document.getElementById('orderItems');
const orderTotalEl = document.querySelector('.order-total');
const itemCountEl = document.querySelector('.item-count');
const orderNotes = document.getElementById('orderNotes');
const successMessage = document.getElementById('successMessage');

// ========== FUNCTIONS ==========

// Update cart count
function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
}

// Update cart modal
function updateCartModal() {
    if (cart.length === 0) {
        cartBody.innerHTML = '<p class="empty-cart">Ваша корзина пуста</p>';
        totalPrice.textContent = '0 сум';
        return;
    }

    let cartHTML = '';
    let total = 0;

    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        
        cartHTML += `
            <div class="cart-item">
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <p>${formatPrice(item.price)} × ${item.quantity}</p>
                </div>
                <div class="cart-item-actions">
                    <button class="cart-remove" data-id="${item.id}">×</button>
                    <span class="cart-item-total">${formatPrice(itemTotal)}</span>
                </div>
            </div>
        `;
    });

    cartBody.innerHTML = cartHTML;
    totalPrice.textContent = formatPrice(total);
    
    // Add event listeners to remove buttons
    document.querySelectorAll('.cart-remove').forEach(button => {
        button.addEventListener('click', (e) => {
            const id = parseInt(e.target.dataset.id);
            removeFromCart(id);
        });
    });
}

// Add to cart
function addToCart(product) {
    const existingItem = cart.find(item => item.id === product.id);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: 1,
            image: product.image
        });
    }
    
    updateCartCount();
    updateCartModal();
    
    // Show notification
    showNotification(`${product.name} добавлен в корзину`);
}

// Remove from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartCount();
    updateCartModal();
}

// Show notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.innerHTML = `
        <i class="fas fa-check-circle"></i>
        <span>${message}</span>
    `;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: var(--success-color);
        color: white;
        padding: 15px 20px;
        border-radius: var(--radius-md);
        display: flex;
        align-items: center;
        gap: 10px;
        z-index: 1002;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Update order modal with cart items
function updateOrderModal() {
    console.log('Updating order modal, cart length:', cart.length); // Debug uchun
    
    if (cart.length === 0) {
        orderItemsContainer.innerHTML = '<p class="empty-order">Нет товаров в заказе</p>';
        orderTotalEl.textContent = '0 сум';
        itemCountEl.textContent = '0';
        return;
    }
    
    let orderHTML = '';
    let total = 0;
    let totalItems = 0;
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        totalItems += item.quantity;
        
        orderHTML += `
            <div class="order-item">
                <span class="item-name">${item.name}</span>
                <span class="item-quantity">${item.quantity} шт</span>
                <span class="item-price">${formatPrice(itemTotal)}</span>
            </div>
        `;
    });
    
    orderItemsContainer.innerHTML = orderHTML;
    orderTotalEl.textContent = formatPrice(total);
    itemCountEl.textContent = totalItems;
}

// ========== EVENT LISTENERS ==========

// Table selection
tableButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        tableButtons.forEach(btn => btn.classList.remove('active'));
        // Add active class to clicked button
        button.classList.add('active');
        // Update selected table
        selectedTable = parseInt(button.dataset.table);
    });
});

// Open order modal when checkout is clicked - BU YAGONA LISTENER BO'LISHI KERAK
checkoutBtn.addEventListener('click', () => {
    console.log('Checkout clicked, cart length:', cart.length); // Debug
    
    if (cart.length === 0) {
        showNotification('Корзина пуста! Добавьте товары для заказа.');
        return;
    }
    
    // Update order details
    updateOrderModal();
    
    // Show modal
    orderModal.classList.add('active');
});

// Close order modal
closeOrderBtn.addEventListener('click', () => {
    orderModal.classList.remove('active');
});

// Close success modal
closeSuccessBtn.addEventListener('click', () => {
    successModal.classList.remove('active');
});

// Send order to kitchen
sendOrderBtn.addEventListener('click', () => {
    console.log('Send order clicked, cart length:', cart.length); // Debug
    
    if (cart.length === 0) {
        showNotification('Корзина пуста!');
        return;
    }
    
    // Prepare order data
    const orderData = {
        table: selectedTable,
        items: cart.map(item => ({
            name: item.name,
            quantity: item.quantity,
            price: item.price,
            total: item.price * item.quantity
        })),
        total: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
        notes: orderNotes.value,
        timestamp: new Date().toLocaleString('ru-RU'),
        orderNumber: Math.floor(1000 + Math.random() * 9000)
    };
    
    // In real app, here would be API call to server
    console.log('Order sent to kitchen:', orderData);
    
    // Show success message
    const tableName = document.querySelector(`.table-btn[data-table="${selectedTable}"]`).textContent;
    successMessage.textContent = `Заказ #${orderData.orderNumber} для ${tableName} отправлен на кухню. Сумма: ${formatPrice(orderData.total)}`;
    
    // Show success modal
    orderModal.classList.remove('active');
    successModal.classList.add('active');
    
    // Clear cart AFTER sending to kitchen
    cart = [];
    updateCartCount();
    updateCartModal();
    
    // Clear notes
    orderNotes.value = '';
    
    // Show notification
    showNotification(`Заказ отправлен на кухню! Номер заказа: #${orderData.orderNumber}`);
});

// Print order
printOrderBtn.addEventListener('click', () => {
    console.log('Print clicked, cart length:', cart.length); // Debug
    
    if (cart.length === 0) {
        showNotification('Нет товаров для печати');
        return;
    }
    
    const printContent = generatePrintContent();
    const printWindow = window.open('', '_blank');
    printWindow.document.write(printContent);
    printWindow.document.close();
    printWindow.print();
});

// Generate print content
function generatePrintContent() {
    const tableName = document.querySelector(`.table-btn[data-table="${selectedTable}"]`).textContent;
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const orderNumber = Math.floor(1000 + Math.random() * 9000);
    const now = new Date();
    
    return `
        <!DOCTYPE html>
        <html lang="ru">
        <head>
            <meta charset="UTF-8">
            <title>Заказ #${orderNumber}</title>
            <style>
                body { font-family: Arial, sans-serif; padding: 20px; }
                .header { text-align: center; margin-bottom: 30px; }
                .restaurant-name { font-size: 24px; font-weight: bold; margin-bottom: 5px; }
                .order-info { margin-bottom: 20px; }
                .table-info { font-size: 18px; font-weight: bold; }
                .items-table { width: 100%; border-collapse: collapse; margin: 20px 0; }
                .items-table th { background: #f5f5f5; padding: 10px; text-align: left; border-bottom: 2px solid #ddd; }
                .items-table td { padding: 10px; border-bottom: 1px solid #ddd; }
                .total { text-align: right; font-size: 18px; font-weight: bold; margin-top: 20px; }
                .notes { margin-top: 30px; padding: 10px; background: #f9f9f9; border-radius: 5px; }
                .footer { text-align: center; margin-top: 40px; color: #666; font-size: 12px; }
            </style>
        </head>
        <body>
            <div class="header">
                <div class="restaurant-name">SUSHI MOTO</div>
                <div>Заказ для официанта</div>
            </div>
            
            <div class="order-info">
                <div class="table-info">${tableName}</div>
                <div>Номер заказа: #${orderNumber}</div>
                <div>Время: ${now.toLocaleString('ru-RU')}</div>
            </div>
            
            <table class="items-table">
                <thead>
                    <tr>
                        <th>Блюдо</th>
                        <th>Кол-во</th>
                        <th>Цена</th>
                        <th>Сумма</th>
                    </tr>
                </thead>
                <tbody>
                    ${cart.map(item => `
                        <tr>
                            <td>${item.name}</td>
                            <td>${item.quantity} шт</td>
                            <td>${formatPrice(item.price)}</td>
                            <td>${formatPrice(item.price * item.quantity)}</td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
            
            <div class="total">
                Итого: ${formatPrice(total)}
            </div>
            
            ${orderNotes.value ? `
                <div class="notes">
                    <strong>Примечания:</strong><br>
                    ${orderNotes.value}
                </div>
            ` : ''}
            
            <div class="footer">
                Спасибо за заказ!<br>
                ${now.toLocaleDateString('ru-RU')} ${now.toLocaleTimeString('ru-RU')}
            </div>
        </body>
        </html>
    `;
}

// Load products for category
function loadCategory(categoryId) {
    const category = menuData[categoryId];
    if (!category) return;
    
    currentCategory = categoryId;
    categoryTitle.textContent = category.title;
    categoryCount.textContent = `${category.items.length} товаров`;
    
    let productsHTML = '';
    
    category.items.forEach(product => {
        const cardClass = product.isHot ? 'hot' : product.isNew ? 'new' : '';
        
        productsHTML += `
            <div class="product-card ${cardClass}">
                <div class="product-image">
                    <img src="./images/${product.image}" alt="${product.name}" 
                         onerror="this.onerror=null; this.src='./images/placeholder.jpg';"
                         style="width: 100%; height: 100%; object-fit: cover;">
                </div>
                <div class="product-info">
                    <div class="product-header">
                        <h3 class="product-name">${product.name}</h3>
                        <span class="product-price">${formatPrice(product.price)}</span>
                    </div>
                    <p class="product-description">${product.description}</p>
                    <div class="product-actions">
                        <div class="quantity-control">
                            <button class="qty-btn minus" data-id="${product.id}">-</button>
                            <span class="quantity" id="qty-${product.id}">1</span>
                            <button class="qty-btn plus" data-id="${product.id}">+</button>
                        </div>
                        <button class="add-to-cart" data-id="${product.id}">
                            <i class="fas fa-cart-plus"></i>
                            В корзину
                        </button>
                    </div>
                </div>
            </div>
        `;
    });
    
    productsGrid.innerHTML = productsHTML;
    
    // Add event listeners to new buttons
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', (e) => {
            const productId = parseInt(e.target.closest('.add-to-cart').dataset.id);
            const category = menuData[currentCategory];
            const product = category.items.find(p => p.id === productId);
            if (product) {
                const quantity = parseInt(document.getElementById(`qty-${productId}`).textContent);
                for (let i = 0; i < quantity; i++) {
                    addToCart(product);
                }
            }
        });
    });
    
    document.querySelectorAll('.qty-btn.plus').forEach(button => {
        button.addEventListener('click', (e) => {
            const productId = e.target.closest('.qty-btn').dataset.id;
            const quantityEl = document.getElementById(`qty-${productId}`);
            quantityEl.textContent = parseInt(quantityEl.textContent) + 1;
        });
    });
    
    document.querySelectorAll('.qty-btn.minus').forEach(button => {
        button.addEventListener('click', (e) => {
            const productId = e.target.closest('.qty-btn').dataset.id;
            const quantityEl = document.getElementById(`qty-${productId}`);
            const currentQty = parseInt(quantityEl.textContent);
            if (currentQty > 1) {
                quantityEl.textContent = currentQty - 1;
            }
        });
    });
}

// Initialize the app
function init() {
    // Load initial category
    loadCategory('business');
    
    // Set up category buttons
    categoryButtons.forEach(button => {
        button.addEventListener('click', () => {
            categoryButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            const categoryId = button.dataset.category;
            loadCategory(categoryId);
        });
    });
    
    // Theme toggle
    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark');
        document.body.classList.toggle('light');
        
        const themeLight = document.querySelector('.theme-light');
        if (themeLight) {
            themeLight.classList.toggle('theme-dark');
            themeLight.classList.toggle('theme-light');
        }
        
        const icon = themeToggle.querySelector('i');
        if (document.body.classList.contains('dark')) {
            icon.className = 'fas fa-sun';
        } else {
            icon.className = 'fas fa-moon';
        }
        
        localStorage.setItem('theme', document.body.classList.contains('dark') ? 'dark' : 'light');
    });
    
    // Load saved theme
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark');
        document.body.classList.remove('light');
        themeToggle.querySelector('i').className = 'fas fa-sun';
    }
    
    // Cart modal
    cartBtn.addEventListener('click', () => {
        cartModal.classList.add('active');
        updateCartModal();
    });
    
    closeCartBtn.addEventListener('click', () => {
        cartModal.classList.remove('active');
    });
    
    // Search
    searchInput.addEventListener('input', (e) => {
        searchProducts(e.target.value);
    });
    
    // Close cart on outside click
    document.addEventListener('click', (e) => {
        if (!cartModal.contains(e.target) && !cartBtn.contains(e.target)) {
            cartModal.classList.remove('active');
        }
    });
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', init);

// Search products function
function searchProducts(query) {
    const results = [];
    query = query.toLowerCase().trim();
    
    if (!query) {
        loadCategory(currentCategory);
        return;
    }
    
    Object.values(menuData).forEach(category => {
        category.items.forEach(product => {
            if (product.name.toLowerCase().includes(query) || 
                product.description.toLowerCase().includes(query)) {
                results.push(product);
            }
        });
    });
    
    if (results.length > 0) {
        categoryTitle.textContent = `Результаты поиска: "${query}"`;
        categoryCount.textContent = `${results.length} товаров`;
        
        let productsHTML = '';
        
        results.forEach(product => {
            productsHTML += `
                <div class="product-card">
                    <div class="product-image">
                        <img src="./images/${product.image}" alt="${product.name}" 
                             onerror="this.onerror=null; this.src='./images/placeholder.jpg';"
                             style="width: 100%; height: 100%; object-fit: cover;">
                    </div>
                    <div class="product-info">
                        <div class="product-header">
                            <h3 class="product-name">${product.name}</h3>
                            <span class="product-price">${formatPrice(product.price)}</span>
                        </div>
                        <p class="product-description">${product.description}</p>
                        <div class="product-actions">
                            <button class="add-to-cart" data-id="${product.id}">
                                <i class="fas fa-cart-plus"></i>
                                В корзину
                            </button>
                        </div>
                    </div>
                </div>
            `;
        });
        
        productsGrid.innerHTML = productsHTML;
        
        // Add event listeners
        document.querySelectorAll('.add-to-cart').forEach(button => {
            button.addEventListener('click', (e) => {
                const productId = parseInt(e.target.closest('.add-to-cart').dataset.id);
                const product = results.find(p => p.id === productId);
                if (product) {
                    addToCart(product);
                }
            });
        });
    } else {
        productsGrid.innerHTML = `
            <div class="no-results">
                <i class="fas fa-search"></i>
                <h3>Ничего не найдено</h3>
                <p>Попробуйте изменить поисковый запрос</p>
            </div>
        `;
    }
}

// Close modals when clicking outside
document.addEventListener('click', (e) => {
    if (!orderModal.contains(e.target) && e.target !== checkoutBtn) {
        orderModal.classList.remove('active');
    }
    
    if (!successModal.contains(e.target)) {
        successModal.classList.remove('active');
    }
});

// Add CSS for animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    .cart-item {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 15px 0;
        border-bottom: 1px solid var(--gray-medium);
    }
    
    .cart-item:last-child {
        border-bottom: none;
    }
    
    .cart-item-info h4 {
        font-size: 16px;
        margin-bottom: 5px;
    }
    
    .cart-item-info p {
        color: var(--gray-dark);
        font-size: 14px;
    }
    
    .cart-item-actions {
        display: flex;
        align-items: center;
        gap: 15px;
    }
    
    .cart-remove {
        background: var(--primary-color);
        color: white;
        border: none;
        width: 30px;
        height: 30px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        font-size: 20px;
        transition: var(--transition);
    }
    
    .cart-remove:hover {
        background: var(--primary-dark);
    }
    
    .cart-item-total {
        font-weight: 600;
        color: var(--primary-color);
        min-width: 100px;
        text-align: right;
    }
    
    .no-results {
        grid-column: 1 / -1;
        text-align: center;
        padding: 60px 20px;
    }
    
    .no-results i {
        font-size: 60px;
        color: var(--gray-dark);
        margin-bottom: 20px;
    }
    
    .no-results h3 {
        font-size: 24px;
        margin-bottom: 10px;
    }
    
    .no-results p {
        color: var(--gray-dark);
    }
    
    .empty-order {
        text-align: center;
        color: var(--gray-dark);
        padding: 40px 0;
        font-style: italic;
    }
`;
document.head.appendChild(style);

// Korzina body ga event delegation
cartBody.addEventListener('click', function(e) {
    // Agar cart-remove tugmasiga bosilgan bo'lsa
    if (e.target.classList.contains('cart-remove') || 
        e.target.closest('.cart-remove')) {
        
        const removeButton = e.target.classList.contains('cart-remove') 
            ? e.target 
            : e.target.closest('.cart-remove');
        
        const id = parseInt(removeButton.dataset.id);
        
        // Taomni o'chirish
        cart = cart.filter(item => item.id !== id);
        
        // Yangilash
        updateCartCount();
        updateCartModal();
        
        // Korzina ochiq qolsin
        cartModal.classList.add('active');
        
        // Notification
        showNotification('Товар удален из корзины');
        
        // Event propagation ni to'xtatish
        e.stopPropagation();
        e.preventDefault();
    }
});

// printOrderBtn event listener ni yangilaymiz
printOrderBtn.addEventListener('click', () => {
    console.log('Print clicked, cart length:', cart.length);
    
    if (cart.length === 0) {
        showNotification('Нет товаров для печати');
        return;
    }
    
    const printContent = generatePrintContent();
    const printWindow = window.open('', '_blank');
    printWindow.document.write(printContent);
    printWindow.document.close();
    printWindow.print();
});

// generatePrintContent funksiyasini yangilaymiz
function generatePrintContent() {
    const tableName = document.querySelector(`.table-btn[data-table="${selectedTable}"]`).textContent;
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const orderNumber = Math.floor(1000 + Math.random() * 9000);
    const now = new Date();
    
    // QR code uchun ma'lumot
    const qrData = JSON.stringify({
        restaurant: "SUSHI MOTO",
        orderNumber: orderNumber,
        table: tableName,
        total: total,
        date: now.toISOString(),
        items: cart.map(item => ({
            name: item.name,
            quantity: item.quantity,
            price: item.price
        }))
    });
    
    // QR code generator API (bepul)
    const qrCodeURL = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(qrData)}`;
    
    return `
        <!DOCTYPE html>
        <html lang="ru">
        <head>
            <meta charset="UTF-8">
            <title>Заказ #${orderNumber}</title>
            <style>
                * {
                    margin: 0;
                    padding: 0;
                    box-sizing: border-box;
                    font-family: 'Courier New', monospace;
                }
                
                body {
                    padding: 20px;
                    max-width: 300px;
                    margin: 0 auto;
                }
                
                .receipt {
                    border: 2px solid #000;
                    padding: 15px;
                    position: relative;
                }
                
                .header {
                    text-align: center;
                    margin-bottom: 15px;
                    border-bottom: 1px dashed #000;
                    padding-bottom: 10px;
                }
                
                .restaurant-name {
                    font-size: 18px;
                    font-weight: bold;
                    text-transform: uppercase;
                    margin-bottom: 5px;
                }
                
                .restaurant-info {
                    font-size: 11px;
                    color: #666;
                    margin-bottom: 10px;
                }
                
                .order-info {
                    margin-bottom: 15px;
                    padding-bottom: 10px;
                    border-bottom: 1px dashed #000;
                }
                
                .info-row {
                    display: flex;
                    justify-content: space-between;
                    margin-bottom: 5px;
                    font-size: 12px;
                }
                
                .info-label {
                    font-weight: bold;
                }
                
                .items-table {
                    width: 100%;
                    border-collapse: collapse;
                    margin: 15px 0;
                    font-size: 12px;
                }
                
                .items-table th {
                    text-align: left;
                    border-bottom: 1px solid #000;
                    padding: 5px 0;
                    font-weight: bold;
                }
                
                .items-table td {
                    padding: 4px 0;
                    border-bottom: 1px dashed #ccc;
                }
                
                .items-table tr:last-child td {
                    border-bottom: none;
                }
                
                .item-name {
                    width: 60%;
                }
                
                .item-qty {
                    width: 15%;
                    text-align: center;
                }
                
                .item-price {
                    width: 25%;
                    text-align: right;
                }
                
                .total-section {
                    margin-top: 15px;
                    padding-top: 10px;
                    border-top: 2px solid #000;
                    text-align: right;
                    font-weight: bold;
                }
                
                .total-row {
                    display: flex;
                    justify-content: space-between;
                    margin-bottom: 5px;
                    font-size: 14px;
                }
                
                .grand-total {
                    font-size: 16px;
                    margin-top: 10px;
                    padding-top: 10px;
                    border-top: 1px dashed #000;
                }
                
                .qr-section {
                    text-align: center;
                    margin-top: 20px;
                    padding-top: 15px;
                    border-top: 1px dashed #000;
                }
                
                .qr-code {
                    margin: 10px auto;
                    padding: 5px;
                    border: 1px solid #ccc;
                    display: inline-block;
                }
                
                .qr-note {
                    font-size: 10px;
                    color: #666;
                    margin-top: 5px;
                    max-width: 200px;
                    margin-left: auto;
                    margin-right: auto;
                }
                
                .footer {
                    text-align: center;
                    margin-top: 20px;
                    font-size: 10px;
                    color: #666;
                    padding-top: 10px;
                    border-top: 1px dashed #ccc;
                }
                
                .thank-you {
                    text-align: center;
                    margin: 15px 0;
                    font-weight: bold;
                    font-size: 12px;
                }
                
                .separator {
                    text-align: center;
                    margin: 10px 0;
                    font-size: 20px;
                    letter-spacing: 5px;
                }
                
                @media print {
                    body {
                        padding: 0;
                    }
                    
                    .receipt {
                        border: none;
                        padding: 10px;
                    }
                    
                    .no-print {
                        display: none !important;
                    }
                }
            </style>
        </head>
        <body>
            <div class="receipt">
                <div class="header">
                    <div class="restaurant-name">SUSHI MOTO</div>
                    <div class="restaurant-info">
                        Суши & Роллы<br>
                        г. Кувасай, ул. Мустакиллик, 123<br>
                        Тел: +998 94 393 98 02
                    </div>
                </div>
                
                <div class="order-info">
                    <div class="info-row">
                        <span class="info-label">Чек №:</span>
                        <span>#${orderNumber}</span>
                    </div>
                    <div class="info-row">
                        <span class="info-label">Стол:</span>
                        <span>${tableName}</span>
                    </div>
                    <div class="info-row">
                        <span class="info-label">Дата:</span>
                        <span>${now.toLocaleDateString('ru-RU')}</span>
                    </div>
                    <div class="info-row">
                        <span class="info-label">Время:</span>
                        <span>${now.toLocaleTimeString('ru-RU', {hour: '2-digit', minute:'2-digit'})}</span>
                    </div>
                    <div class="info-row">
                        <span class="info-label">Официант:</span>
                        <span>Админ</span>
                    </div>
                </div>
                
                <div class="separator">-------------------</div>
                
                <table class="items-table">
                    <thead>
                        <tr>
                            <th class="item-name">Наименование</th>
                            <th class="item-qty">Кол.</th>
                            <th class="item-price">Сумма</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${cart.map(item => `
                            <tr>
                                <td class="item-name">${item.name}</td>
                                <td class="item-qty">${item.quantity}</td>
                                <td class="item-price">${formatPrice(item.price * item.quantity)}</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
                
                <div class="separator">===================</div>
                
                <div class="total-section">
                    <div class="total-row">
                        <span>Количество:</span>
                        <span>${cart.reduce((sum, item) => sum + item.quantity, 0)} шт.</span>
                    </div>
                    <div class="total-row">
                        <span>Сумма:</span>
                        <span>${formatPrice(total)}</span>
                    </div>
                    
                    ${orderNotes.value ? `
                    <div class="total-row">
                        <span>Примечание:</span>
                        <span style="font-weight: normal; font-size: 11px;">${orderNotes.value}</span>
                    </div>
                    ` : ''}
                    
                    <div class="total-row grand-total">
                        <span>ИТОГО:</span>
                        <span>${formatPrice(total)}</span>
                    </div>
                </div>
                
                <div class="thank-you">
                    Спасибо за заказ!<br>
                    Приятного аппетита!
                </div>
                
                <div class="qr-section">
                    <div style="font-size: 11px; margin-bottom: 8px; font-weight: bold;">
                        QR-код заказа
                    </div>
                    <div class="qr-code">
                        <img src="${qrCodeURL}" 
                             alt="QR Code Order #${orderNumber}"
                             width="150" 
                             height="150"
                             onerror="this.style.display='none'">
                    </div>
                    <div class="qr-note">
                        Отсканируйте для проверки заказа<br>
                        Номер: #${orderNumber}
                    </div>
                </div>
                
                <div class="footer">
                    Чек распечатан: ${now.toLocaleString('ru-RU')}<br>
                    SUSHI MOTO © 2025
                </div>
            </div>
            
            <div class="no-print" style="margin-top: 20px; text-align: center;">
                <button onclick="window.print()" style="padding: 10px 20px; background: #ff6b6b; color: white; border: none; border-radius: 5px; cursor: pointer;">
                    🖨️ Распечатать чек
                </button>
                <button onclick="window.close()" style="padding: 10px 20px; background: #666; color: white; border: none; border-radius: 5px; cursor: pointer; margin-left: 10px;">
                    ✕ Закрыть
                </button>
            </div>
            
            <script>
                // Автоматическая печать при открытии
                window.onload = function() {
                    setTimeout(() => {
                        window.print();
                    }, 500);
                };
                
                // После печати закрываем окно
                window.onafterprint = function() {
                    setTimeout(() => {
                        window.close();
                    }, 1000);
                };
            </script>
        </body>
        </html>
    `;
}

// formatPrice funksiyasini yangilaymiz (chek uchun maxsus)
function formatPrice(price, forReceipt = false) {
    if (forReceipt) {
        // Chek uchun - barcha raqamlar
        return new Intl.NumberFormat('ru-RU').format(price);
    }
    return new Intl.NumberFormat('ru-RU').format(price) + ' сум';
}

