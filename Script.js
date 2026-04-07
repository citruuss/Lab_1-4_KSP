// Ждём загрузки страницы
document.addEventListener("DOMContentLoaded", () => {

    let cart = [];

    // Функция сохранения корзины в LocalStorage
    const saveCartToLocalStorage = () => {
        localStorage.setItem("cart", JSON.stringify(cart));
    };

    // Функция загрузки корзины из LocalStorage
    const loadCartFromLocalStorage = () => {
        const savedCart = localStorage.getItem("cart");
        if (savedCart) {
            cart = JSON.parse(savedCart);
            renderCart(); // отрисовываем загруженную корзину
        }
    };

    // Фильтрация товаров
    const filterProducts = (category) => {
        const products = document.querySelectorAll('.link');
        products.forEach(product => {
            const productCat = product.dataset.category;
            if (category === 'all' || productCat === category) {
                product.style.display = "block";
            } else {
                product.style.display = "none";
            }
        });
    };

    // Фильтр
    const filterSelect = document.querySelector('#category-filter');
    if (filterSelect) {
        filterSelect.addEventListener('change', (e) => {
            filterProducts(e.target.value);
        });
    }

    // Добавление в корзину
    document.querySelectorAll('.addtocart').forEach(button => {
        button.addEventListener('click', (e) => {
            const product = {
                id: e.target.dataset.id,
                name: e.target.dataset.name,
                price: Number(e.target.dataset.price),
                category: e.target.dataset.category
            };
            addToCart(product);
        });
    });

    const addToCart = (product) => {
        const exist = cart.find(item => item.id === product.id);

        if (exist) {
            exist.quantity += 1;
        } else {
            cart.push({ ...product, quantity: 1 });
        }

        renderCart();
        saveCartToLocalStorage();
        alert(`Товар "${product.name}" добавлен в корзину!`);
    };

    // Отрисовка корзины
    const renderCart = () => {
        const cartItems = document.getElementById('cartItems');
        const cartTotal = document.getElementById('cartTotal');

        cartItems.innerHTML = '';

        if (cart.length === 0) {
            cartItems.textContent = "Корзина пуста";
        } else {
            cart.forEach((item, index) => {
                const div = document.createElement('div');

                div.innerHTML = `
                ${item.name} x${item.quantity} — ${item.price * item.quantity} ₽
                <button class="removeBtn" data-index="${index}">Удалить</button>
            `;

                cartItems.appendChild(div);
            });
        }

        cartTotal.textContent = calculateTotal();

        // обработчики удаления
        document.querySelectorAll('.removeBtn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const index = e.target.dataset.index;
                cart.splice(index, 1);
                renderCart();
                saveCartToLocalStorage();
            });
        });
    };


    // Подсчёт суммы
    const calculateTotal = () => {
        let total = 0;
        cart.forEach(item => {
            total += item.price * item.quantity;
        });
        return total;
    };

    // Очистка корзины
    const clearbtn = document.querySelector('#clearCartBtn');
    if (clearbtn) {
        clearbtn.addEventListener('click', () => {
            if (cart.length > 0 && confirm('Очистить корзину?')) {
                cart = [];
                renderCart();
                saveCartToLocalStorage();
            }
        });
    }

    // Оплата
    const handlePayment = () => {
        if (cart.length === 0) {
            alert('Корзина пуста. Добавьте товары.');
            return;
        }

        const total = calculateTotal();
        const confirmPay = confirm(`Оплатить заказ на сумму ${total} руб?`);

        if (confirmPay) {
            alert('Оплата прошла успешно!');
            cart = [];
            renderCart();
            saveCartToLocalStorage(); 
        }
    };

    const paybtn = document.querySelector('#checkoutBtn');
    if (paybtn) {
        paybtn.addEventListener('click', handlePayment);
    }

    loadCartFromLocalStorage();

    // Первый рендер
    renderCart();

});
