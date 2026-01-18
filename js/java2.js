
        // وظائف إدارة الكوكيز
    function setCookie(name, value, days) {
            const d = new Date();
    d.setTime(d.getTime() + (days * 24 * 60 * 60 * 1000));
    const expires = "expires=" + d.toUTCString();
    document.cookie = name + "=" + value + ";" + expires + ";path=/";
        }

    function getCookie(name) {
            const nameEQ = name + "=";
    const ca = document.cookie.split(';');
    for (let i = 0; i < ca.length; i++) {
        let c = ca[i];
    while (c.charAt(0) == ' ') c = c.substring(1, c.length);
    if (c.indexOf(nameEQ) == 0) return c.substring(nameEQ.length, c.length);
            }
    return null;
        }

    // وظيفة الحصول على سلة التسوق من الكوكيز
    function getCart() {
            try {
                const cartData = getCookie('cart');
    if (!cartData) return [];
    return JSON.parse(cartData);
            } catch (error) {
        console.error('خطأ في قراءة سلة الشراء:', error);
    return [];
            }
        }

    // وظيفة حفظ سلة التسوق إلى الكوكيز
    function saveCart(cartData) {
            try {
        setCookie('cart', JSON.stringify(cartData), 7);
            } catch (error) {
        alert('خطأ في حفظ السلة: ' + error.message);
    console.error('خطأ في حفظ سلة الشراء:', error);
            }
        }

    // تحديث عدد العناصر في السلة
    function updateCartCount() {
            const cartCount = document.querySelector('.cart-count');
    if (cartCount) {
                const cart = getCart();
                const totalItems = cart.reduce((total, item) => total + (item.quantity || 1), 0);
    cartCount.textContent = totalItems;
            }
        }

    // تحديث سلة الشراء
    function updateCheckout() {
            const container = document.getElementById("checkoutItems");
    if (!container) return;

    container.innerHTML = "";
    const cart = getCart();
    let subtotal = 0;

    if (cart.length === 0) {
        container.innerHTML = `
                    <div class="empty-cart">
                        <i class="fas fa-shopping-cart"></i>
                        <p>سلة الشراء فارغة</p>
                        <p>قم بإضافة بعض المنتجات من المتجر</p>
                        <a href="index.html" class="cta-btn">
                            ابدأ التسوق الآن
                            <i class="fas fa-arrow-left"></i>
                        </a>
                    </div>
                `;
    return;
            }

    // إنشاء جدول سلة الشراء
    const table = document.createElement("table");
    table.innerHTML = `
    <thead>
        <tr>
            <th>المنتج</th>
            <th>السعر</th>
            <th>الكمية</th>
            <th>الإجمالي</th>
            <th>إجراء</th>
        </tr>
    </thead>
    <tbody id="cartBody"></tbody>
    `;
    container.appendChild(table);

    const cartBody = document.getElementById("cartBody");
    cartBody.innerHTML = "";

            // إضافة العناصر إلى الجدول
            cart.forEach((item, index) => {
                const itemTotal = item.price * item.quantity;
    subtotal += itemTotal;

    const row = document.createElement("tr");
    row.innerHTML = `
    <td>
        <div class="product-cell">
            <img src="${item.img || 'https://via.placeholder.com/60'}" alt="${item.name}">
                <span>${item.name}</span>
        </div>
    </td>
    <td>${item.price} ج.م</td>
    <td>
        <div class="quantity-control">
            <button onclick="updateQuantity(${index}, ${item.quantity - 1})">-</button>
            <span>${item.quantity}</span>
            <button onclick="updateQuantity(${index}, ${item.quantity + 1})">+</button>
        </div>
    </td>
    <td>${itemTotal} ج.م</td>
    <td>
        <button class="remove-btn" onclick="removeFromCart(${index})">
            <i class="fas fa-trash"></i> حذف
        </button>
    </td>
    `;
    cartBody.appendChild(row);
            });

            // حساب تكلفة الشحن
            const shippingCost = subtotal > 1000 ? 0 : 50;
    const total = subtotal + shippingCost;

    // إضافة صف الإجمالي
    const totalRow = document.createElement("tr");
    totalRow.innerHTML = `
    <td colspan="5">
        <div class="checkout-summary">
            <div class="summary-row">
                <span>المجموع الجزئي:</span>
                <span>${subtotal} ج.م</span>
            </div>
            <div class="summary-row">
                <span>التوصيل:</span>
                <span>${shippingCost === 0 ? 'مجاناً' : shippingCost + ' ج.م'}</span>
            </div>
            <div class="summary-row total">
                <span>الإجمالي:</span>
                <span>${total} ج.م</span>
            </div>
        </div>
    </td>
    `;
    cartBody.appendChild(totalRow);
        }

    // تحديث كمية المنتج
    function updateQuantity(index, newQuantity) {
            if (newQuantity < 1) {
        removeFromCart(index);
    return;
            }

    const cart = getCart();
            if (index >= 0 && index < cart.length) {
        cart[index].quantity = newQuantity;
    saveCart(cart);
    updateCheckout();
    updateCartCount();
    showNotification("تم تحديث الكمية بنجاح");
            }
        }

    // حذف منتج من السلة
    function removeFromCart(index) {
            const cart = getCart();
            if (index >= 0 && index < cart.length) {
                const removedProduct = cart[index];
    cart.splice(index, 1);
    saveCart(cart);
    updateCheckout();
    updateCartCount();
    showNotification(`تم حذف ${removedProduct.name} من السلة`);
            }
        }

    // إفراغ السلة
    function clearCart() {
            const cart = getCart();
    if (cart.length === 0) {
        showNotification("سلة الشراء فارغة بالفعل", "error");
    return;
            }

    if (confirm("هل أنت متأكد من إفراغ سلة الشراء؟")) {
        saveCart([]);
    updateCheckout();
    updateCartCount();
    showNotification("تم إفراغ سلة الشراء بنجاح");
            }
        }

    // إتمام عملية الشراء
    function proceedToCheckout() {
            const cart = getCart();
    if (cart.length === 0) {
        showNotification("سلة الشراء فارغة. أضف منتجات قبل إتمام الشراء", "error");
    return;
            }

            const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            const shippingCost = subtotal > 1000 ? 0 : 50;
    const total = subtotal + shippingCost;

    // حفظ بيانات الشراء للاستخدام لاحقاً
    purchaseData = {subtotal, shippingCost, total, cart};

    // عرض مودال التأكيد
    showConfirmModal(total, cart.length, shippingCost);
        }

    // عرض إشعار
    function showNotification(message, type = "success") {
            const existingNotifications = document.querySelectorAll('.notification');
            existingNotifications.forEach(notif => notif.remove());

    const notification = document.createElement("div");
    notification.className = `notification ${type}`;
    notification.textContent = message;

    document.body.appendChild(notification);

            setTimeout(() => {
        notification.classList.add("show");
            }, 10);

            setTimeout(() => {
        notification.classList.remove("show");
                setTimeout(() => {
                    if (notification.parentNode) {
        document.body.removeChild(notification);
                    }
                }, 300);
            }, 3000);
        }

    // إعداد الوضع الليلي
    function setupDarkMode() {
            const darkModeToggle = document.getElementById('dark-mode-toggle');
    const body = document.body;

    if (darkModeToggle) {
                if (getCookie('darkMode') === 'enabled') {
        body.classList.add('dark-mode');
    darkModeToggle.innerHTML = '<i class="fas fa-sun"></i>';
                }

                darkModeToggle.addEventListener('click', () => {
        body.classList.toggle('dark-mode');

    if (body.classList.contains('dark-mode')) {
        setCookie('darkMode', 'enabled', 30);
    darkModeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    showNotification("تم تفعيل الوضع الليلي", "success");
                    } else {
        setCookie('darkMode', 'disabled', 30);
    darkModeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    showNotification("تم تعطيل الوضع الليلي", "success");
                    }
                });
            }
        }

    // إعداد القائمة المتحركة للجوال
    function setupMobileMenu() {
            const menuToggle = document.getElementById('menuToggle');
    const mainNav = document.getElementById('mainNav');

    if (menuToggle && mainNav) {
        menuToggle.addEventListener('click', () => {
            mainNav.classList.toggle('active');
            menuToggle.innerHTML = mainNav.classList.contains('active')
                ? '<i class="fas fa-times"></i>'
                : '<i class="fas fa-bars"></i>';
        });

                // إغلاق القائمة عند النقر على رابط
                document.querySelectorAll('#mainNav a').forEach(link => {
        link.addEventListener('click', () => {
            mainNav.classList.remove('active');
            menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
        });
                });
            }
        }

    // إعداد نموذج الاشتراك
    function setupNewsletterForm() {
            const newsletterForm = document.querySelector('.footer-form');
    if (!newsletterForm) return;

    const emailInput = document.getElementById('footer-email');
    const subscribeBtn = document.getElementById('footer-subscribe-btn');

    if (emailInput && subscribeBtn) {
        subscribeBtn.addEventListener('click', function (e) {
            e.preventDefault();

            if (!emailInput.value.trim()) {
                showNotification("يرجى إدخال البريد الإلكتروني", "error");
                emailInput.focus();
                return;
            }

            if (!validateEmail(emailInput.value)) {
                showNotification("يرجى إدخال بريد إلكتروني صحيح", "error");
                emailInput.focus();
                return;
            }

            showNotification("شكراً لك! تم تسجيل اشتراكك بنجاح", "success");
            emailInput.value = "";
        });

    // السماح بالضغط على Enter للإرسال
    emailInput.addEventListener('keypress', function (e) {
                    if (e.key === 'Enter') {
        e.preventDefault();
    subscribeBtn.click();
                    }
                });
            }
        }

    // التحقق من صحة البريد الإلكتروني
    function validateEmail(email) {
            const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
        }

    // فتح نافذة تسجيل الدخول
    function openLoginModal() {
        showNotification("هذه ميزة تجريبية. في التطبيق الحقيقي، ستفتح نافذة تسجيل الدخول.", "success");
        }

        // التحميل الأولي
        document.addEventListener("DOMContentLoaded", () => {
        // إعداد الوضع الليلي
        setupDarkMode();

    // إعداد القائمة المتحركة للجوال
    setupMobileMenu();

    // إعداد نموذج الاشتراك
    setupNewsletterForm();

    // تحديث سلة الشراء وعرضها
    updateCheckout();
    updateCartCount();

            // تأثير التمرير للرأس
            window.addEventListener("scroll", () => {
                const header = document.getElementById("header");
    if (header) {
                    if (window.scrollY > 50) {
        header.classList.add("scrolled");
                    } else {
        header.classList.remove("scrolled");
                    }
                }
            });
        });

    // مودال التأكيد
    const confirmModal = document.createElement('div');
    confirmModal.className = 'confirm-modal';
    confirmModal.innerHTML = `
    <div class="confirm-modal-content">
        <div class="confirm-modal-icon">🛒</div>
        <h2 class="confirm-modal-title">تأكيد عملية الشراء</h2>
        <div class="confirm-modal-details">
            <p><strong>إجمالي المبلغ:</strong> <span id="confirm-total">0</span> ج.م</p>
            <p><strong>عدد المنتجات:</strong> <span id="confirm-items">0</span></p>
            <p><strong>الشحن:</strong> <span id="confirm-shipping">0</span> ج.م</p>
        </div>
        <p style="color: #6c757d; margin-bottom: 1rem;">هل تريد إتمام عملية الشراء؟</p>
        <div class="confirm-modal-buttons">
            <button class="confirm-modal-btn cancel" onclick="closeConfirmModal()">إلغاء</button>
            <button class="confirm-modal-btn confirm" onclick="confirmPurchase()">تأكيد الشراء</button>
        </div>
    </div>
    `;
    document.body.appendChild(confirmModal);

    let purchaseData = null;

    function showConfirmModal(total, itemsCount, shipping) {
        document.getElementById('confirm-total').textContent = total;
    document.getElementById('confirm-items').textContent = itemsCount;
    document.getElementById('confirm-shipping').textContent = shipping;
    confirmModal.classList.add('show');
        }

    function closeConfirmModal() {
        confirmModal.classList.remove('show');
    purchaseData = null;
        }

    function confirmPurchase() {
            if (purchaseData) {
                const {subtotal, shippingCost, total, cart} = purchaseData;

    showNotification("تمت عملية الشراء بنجاح! سيتم التواصل معك قريباً لتأكيد الطلب.", "success");

    // حفظ معلومات الطلب
    const order = {
        id: Date.now(),
    date: new Date().toISOString(),
    items: [...cart],
    subtotal: subtotal,
    shipping: shippingCost,
    total: total,
    status: 'pending'
                };

    // حفظ الطلب في الكوكيز
    const ordersData = getCookie('orders');
    const orders = ordersData ? JSON.parse(ordersData) : [];
    orders.push(order);
    setCookie('orders', JSON.stringify(orders), 30);

    // تفريغ السلة بعد الشراء
    saveCart([]);
    updateCheckout();
    updateCartCount();

    closeConfirmModal();
            }
        }
