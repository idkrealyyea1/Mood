// ===== PRODUCTS DATA =====
const products = [
    {
        id: 1,
        name: "KAYALI YUM",
        category: "fresh",
        price: 280,
        image: "images/1000039398.jpg",
        description: "عطر طازج وممتع مع نكهات الفستق واللوز.",
        fullDescription: "عطر KAYALI YUM يجمع بين الرقة والانتعاش، مع نكهات الفستق الحلو واللوز المحمص. رائحة فريدة تعكس الفخامة والذوق الرفيع.",
        concentration: "Eau de Parfum",
        duration: "10-12 ساعة",
        subcategory: "Pistachio Gelato | 33"
    },
    {
        id: 2,
        name: "KAYALI VANILLA",
        category: "floral",
        price: 320,
        image: "images/1000039400.jpg",
        description: "عطر دافئ وحنون بنكهات الفانيليا والعنبر.",
        fullDescription: "KAYALI VANILLA هو عطر دافئ يمنحك الراحة والأمان. يجمع بين رقة الفانيليا الفاخرة وعمق العنبر الذي يستمر طوال اليوم.",
        concentration: "Eau de Parfum",
        duration: "12-14 ساعة",
        subcategory: "Vanilla | 28"
    },
    {
        id: 3,
        name: "LA BELLE",
        category: "floral",
        price: 450,
        image: "images/1000039402.jpg",
        description: "عطر زهري فاخر من جان بول جوتييه.",
        fullDescription: "LA BELLE من جان بول جوتييه هو تحفة عطرية تجمع بين الزهور النبيلة والدفء الحسي. عطر يعكس الجمال والأنوثة بكل درجاتها.",
        concentration: "Le Parfum",
        duration: "14-16 ساعة",
        subcategory: "Jean Paul Gaultier"
    },
    {
        id: 4,
        name: "YSL NOIR",
        category: "woody",
        price: 380,
        image: "images/1000039396.jpg",
        description: "عطر خشبي أنيق وفاخر من ايف سان لوران.",
        fullDescription: "YSL NOIR عطر خشبي عميق يعكس الأناقة والسلطة. برائحة غامضة وفاتنة تترك انطباعاً لا يُنسى.",
        concentration: "Eau de Parfum",
        duration: "13-15 ساعة",
        subcategory: "Yves Saint Laurent"
    },
    {
        id: 5,
        name: "MOOD ESSENCE",
        category: "fresh",
        price: 290,
        image: "images/1000039398.jpg",
        description: "عطر طازج بنكهات الليمون والبرغموت.",
        fullDescription: "MOOD ESSENCE يمنحك الانتعاش والنشاط طوال اليوم. برائحة حمضية طازجة تعكس الحيوية والشباب.",
        concentration: "Eau de Parfum",
        duration: "8-10 ساعات",
        subcategory: "Citrus Blend"
    },
    {
        id: 6,
        name: "MOOD ROYALE",
        category: "woody",
        price: 420,
        image: "images/1000039400.jpg",
        description: "عطر ملكي خشبي مع نكهات التوابل.",
        fullDescription: "MOOD ROYALE يعكس الجرأة والثقة. عطر خشبي عميق مع لمسات من التوابل الشرقية التي تضيف لمسة من الفخامة.",
        concentration: "Eau de Parfum",
        duration: "14-16 ساعة",
        subcategory: "Oriental Wood"
    }
];

// ===== SHOPPING CART =====
let cart = [];
let selectedProduct = null;

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', () => {
    displayProducts(products);
    loadCartFromStorage();
});

// ===== DISPLAY PRODUCTS =====
function displayProducts(productsToShow) {
    const productsGrid = document.getElementById('productsGrid');
    productsGrid.innerHTML = '';

    productsToShow.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
                <div class="product-overlay">
                    <button class="overlay-btn" onclick="viewProduct(${product.id})" title="عرض التفاصيل">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="overlay-btn" onclick="addToCartQuick(${product.id})" title="إضافة للسلة">
                        <i class="fas fa-shopping-bag"></i>
                    </button>
                </div>
            </div>
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-category">${product.subcategory}</p>
                <p class="product-price">${product.price} ر.س</p>
            </div>
        `;
        productsGrid.appendChild(productCard);
    });
}

// ===== FILTER PRODUCTS =====
function filterProducts(category) {
    // Update active filter button
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');

    // Filter and display
    if (category === 'all') {
        displayProducts(products);
    } else {
        const filtered = products.filter(p => p.category === category);
        displayProducts(filtered);
    }
}

// ===== VIEW PRODUCT DETAILS =====
function viewProduct(productId) {
    selectedProduct = products.find(p => p.id === productId);
    
    if (!selectedProduct) return;

    document.getElementById('modalName').textContent = selectedProduct.name;
    document.getElementById('modalCategory').textContent = selectedProduct.subcategory;
    document.getElementById('modalDescription').textContent = selectedProduct.fullDescription;
    document.getElementById('modalImage').src = selectedProduct.image;
    document.getElementById('modalConcentration').textContent = selectedProduct.concentration;
    document.getElementById('modalDuration').textContent = selectedProduct.duration;
    document.getElementById('modalPrice').textContent = selectedProduct.price + ' ر.س';
    document.getElementById('quantity').value = 1;

    document.getElementById('productModal').classList.add('active');
}

// ===== CLOSE PRODUCT MODAL =====
function closeProductModal() {
    document.getElementById('productModal').classList.remove('active');
    selectedProduct = null;
}

// ===== QUANTITY CONTROLS =====
function increaseQty() {
    const input = document.getElementById('quantity');
    input.value = parseInt(input.value) + 1;
}

function decreaseQty() {
    const input = document.getElementById('quantity');
    if (parseInt(input.value) > 1) {
        input.value = parseInt(input.value) - 1;
    }
}

// ===== ADD TO CART =====
function addToCart() {
    if (!selectedProduct) return;

    const quantity = parseInt(document.getElementById('quantity').value);
    addItemToCart(selectedProduct, quantity);
    
    // Show success message
    showNotification(`تم إضافة ${selectedProduct.name} إلى السلة`);
    closeProductModal();
}

function addToCartQuick(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        addItemToCart(product, 1);
        showNotification(`تم إضافة ${product.name} إلى السلة`);
    }
}

function addItemToCart(product, quantity) {
    const existingItem = cart.find(item => item.id === product.id);

    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            ...product,
            quantity: quantity
        });
    }

    updateCartUI();
    saveCartToStorage();
}

// ===== UPDATE CART UI =====
function updateCartUI() {
    // Update cart count
    const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
    document.querySelector('.cart-count').textContent = cartCount;

    // Update cart items display
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');

    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">السلة فارغة</p>';
        cartTotal.style.display = 'none';
    } else {
        let html = '';
        let total = 0;

        cart.forEach(item => {
            const itemTotal = item.price * item.quantity;
            total += itemTotal;
            html += `
                <div class="cart-item">
                    <div>
                        <p class="cart-item-name">${item.name}</p>
                        <p style="font-size: 12px; color: #999;">الكمية: ${item.quantity}</p>
                    </div>
                    <div>
                        <p class="cart-item-price">${itemTotal} ر.س</p>
                        <button onclick="removeFromCart(${item.id})" style="background: none; border: none; color: #d4af37; cursor: pointer; font-size: 12px;">حذف</button>
                    </div>
                </div>
            `;
        });

        cartItems.innerHTML = html;
        document.getElementById('totalPrice').textContent = total;
        cartTotal.style.display = 'block';
    }
}

// ===== REMOVE FROM CART =====
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
    saveCartToStorage();
}

// ===== CART MODAL =====
function toggleCart() {
    const cartModal = document.getElementById('cartModal');
    cartModal.classList.toggle('active');
}

// ===== STORAGE FUNCTIONS =====
function saveCartToStorage() {
    localStorage.setItem('moodCart', JSON.stringify(cart));
}

function loadCartFromStorage() {
    const saved = localStorage.getItem('moodCart');
    if (saved) {
        cart = JSON.parse(saved);
        updateCartUI();
    }
}

// ===== NOTIFICATIONS =====
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        background: #d4af37;
        color: #1a1a1a;
        padding: 15px 25px;
        border-radius: 8px;
        font-weight: 600;
        z-index: 3000;
        animation: slideUp 0.3s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// ===== FORM HANDLING =====
function handleSubmit(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    
    // Simulate form submission
    showNotification('تم استقبال رسالتك بنجاح! شكراً لتواصلك معنا.');
    event.target.reset();
}

function handleNewsletter(event) {
    event.preventDefault();
    
    showNotification('شكراً لاشتراكك في النشرة البريدية!');
    event.target.reset();
}

// ===== MENU TOGGLE (MOBILE) =====
function toggleMenu() {
    const navLinks = document.querySelector('.nav-links');
    if (navLinks) {
        navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
    }
}

// ===== CLOSE MODALS ON OUTSIDE CLICK =====
document.addEventListener('click', (e) => {
    const cartModal = document.getElementById('cartModal');
    const productModal = document.getElementById('productModal');

    if (e.target === cartModal) {
        cartModal.classList.remove('active');
    }

    if (e.target === productModal) {
        closeProductModal();
    }
});

// ===== KEYBOARD SHORTCUTS =====
document.addEventListener('keydown', (e) => {
    // ESC to close modals
    if (e.key === 'Escape') {
        document.getElementById('cartModal').classList.remove('active');
        closeProductModal();
    }
});
