let productsList = [];
let cart = JSON.parse(localStorage.getItem('myTravelCart')) || [];

// Загрузка из JSON
async function loadTours() {
    try {
        const response = await fetch('products.json');
        if (!response.ok) throw new Error(`Ошибка сети: ${response.status}`);
        
        productsList = await response.json();
        console.log("Данные успешно загружены:", productsList);
        
        renderCatalog();
        renderCart();
    } catch (error) {
        console.error("Критическая ошибка при загрузке каталога:", error);
    }
}

function renderCatalog() {
    const catalogEl = document.getElementById("catalog");
    if (!catalogEl) {
        console.warn("Элемент #catalog не найден на странице!");
        return;
    }
    
    // Отрисовка карточек товаров
    catalogEl.innerHTML = productsList.map(tour => `
        <div style="border: 1px solid #ddd; padding: 15px; border-radius: 10px; text-align: center; background: white; transition: 0.3s;">
            <img src="${tour.img}" alt="${tour.name}" style="width: 100%; height: 120px; object-fit: cover; border-radius: 5px;">
            <h4 style="margin: 10px 0; font-size: 16px;">${tour.name}</h4>
            <p style="color: #1A3E3E; font-weight: bold;">${tour.price.toLocaleString()} ₽</p>
            <button onclick="addToCart(${tour.id})" style="background: #1A3E3E; color: white; border: none; padding: 8px; cursor: pointer; width: 100%; border-radius: 5px;">Выбрать</button>
        </div>
    `).join('');
}

// Функции корзины остаются прежними
function addToCart(id) {
    const tour = productsList.find(p => p.id === id);
    const itemInCart = cart.find(item => item.id === id);
    
    if (itemInCart) {
        itemInCart.qty++;
    } else {
        cart.push({ ...tour, qty: 1 });
    }
    
    localStorage.setItem('myTravelCart', JSON.stringify(cart));
    renderCart();
}

function renderCart() {
    const cartEl = document.getElementById("cart");
    const totalEl = document.getElementById("cartTotal");
    if (!cartEl) return;

    if (cart.length === 0) {
        cartEl.innerHTML = "<p>Корзина пуста</p>";
        if (totalEl) totalEl.textContent = "";
        return;
    }

    cartEl.innerHTML = cart.map(item => `
        <div style="display: flex; justify-content: space-between; margin-bottom: 5px; border-bottom: 1px inset #eee; padding-bottom: 5px;">
            <span>${item.name} x${item.qty}</span>
            <span>${(item.price * item.qty).toLocaleString()} ₽</span>
        </div>
    `).join('');

    const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    if (totalEl) totalEl.textContent = `Итого к оплате: ${total.toLocaleString()} ₽`;
}

function clearCart() {
    cart = [];
    localStorage.removeItem('myTravelCart');
    renderCart();
}

// Инициализация
document.addEventListener("DOMContentLoaded", loadTours);
