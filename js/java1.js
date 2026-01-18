
        // بيانات المنتجات (محدثة مع 4 صور لكل منتج)
    const products = [
    {
        id: 1,
    name: "هاتف ذكي",
    price: 2500,
    img: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
    category: "إلكترونيات",
    discount: 15,
    description: "هاتف ذكي بشاشة 6.7 بوصة AMOLED، كاميرا خلفية ثلاثية بدقة 108 ميجابكسل، معالج ثماني النواة، ذاكرة 256 جيجابايت، بطارية 5000 مللي أمبير تدوم ليوم كامل.",
    specs: {"الشاشة": "6.7 بوصة AMOLED", "الكاميرا": "108 ميجابكسل", "الذاكرة": "256 جيجابايت", "المعالج": "ثماني النواة", "البطارية": "5000 مللي أمبير" },
    images: [
    "https://images.unsplash.com/photo-1598327105666-5b89351aff97?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
    "https://images.unsplash.com/photo-1585155770447-2f66e2a397b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    "https://images.unsplash.com/photo-1598327105854-c8674faddf74?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    ]
            },
    {
        id: 2,
    name: "لابتوب",
    price: 4500,
    img: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
    category: "إلكترونيات",
    discount: 10,
    description: "لابتوب بشاشة 15.6 بوصة بدقة 4K، معالج Intel Core i7 الجيل العاشر، ذاكرة وصول عشوائي 16 جيجابايت، قرص صلب SSD بسعة 1 تيرابايت، كارت شاشة NVIDIA GeForce GTX 1650.",
    specs: {"الشاشة": "15.6 بوصة 4K", "المعالج": "Intel Core i7", "الذاكرة": "16 جيجابايت RAM", "التخزين": "1 تيرابايت SSD", "كارت الشاشة": "NVIDIA GTX 1650" },
    images: [
    "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
    "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    "https://images.unsplash.com/photo-1545235617-9465d2a55698?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    ]
            },
    {
        id: 3,
    name: "سماعات لاسلكية",
    price: 800,
    img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
    category: "إلكترونيات",
    discount: 0,
    description: "سماعات لاسلكية بتقنية البلوتوث 5.0، تدعم تقنية إلغاء الضوضاء النشط، بطارية تعمل لمدة 30 ساعة، مقاومة للماء والعرق، مع حقيبة حمل وشاحن سريع.",
    specs: {"التقنية": "بلوتوث 5.0", "إلغاء الضوضاء": "نعم", "مدة البطارية": "30 ساعة", "المقاومة": "ماء وعرق", "الملحقات": "حقيبة وشاحن سريع" },
    images: [
    "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
    "https://images.unsplash.com/photo-1546435770-a3e426bf472b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    "https://images.unsplash.com/photo-1484704849700-f032a568e944?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    "https://images.unsplash.com/photo-1545128485-c400e7702796?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    ]
            },
    {
        id: 4,
    name: "ساعة ذكية",
    price: 1200,
    img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
    category: "إلكترونيات",
    discount: 20,
    description: "ساعة ذكية بشاشة AMOLED دائري 1.3 بوصة، مقاومة للماء حتى 50 متر، تتبع اللياقة البدنية، مراقبة النوم، قياس نبضات القلب، متوافقة مع iOS وAndroid.",
    specs: {"الشاشة": "1.3 بوصة AMOLED", "المقاومة": "ماء حتى 50 متر", "التتبع": "لياقة بدنية ونوم", "القياسات": "نبضات القلب", "التوافق": "iOS وAndroid" },
    images: [
    "https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
    "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    "https://images.unsplash.com/photo-1558126319-c9feecbf57ee?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    ]
            },
    {
        id: 5,
    name: "تيشرت رجالي",
    price: 180,
    img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
    category: "ملابس",
    discount: 5,
    description: "تيشرت رجالي مصنوع من قطن 100% عالي الجودة، تصميم كلاسيكي، متوفر بمقاسات مختلفة وألوان متعددة، مناسب للارتداء اليومي والمناسبات غير الرسمية.",
    specs: {"الخامة": "قطن 100%", "المقاسات": "S, M, L, XL", "الألوان": "أبيض, أسود, أزرق, رمادي", "النوع": "تيشرت دائري الرقبة", "الغسيل": "آمن للغسالة" },
    images: [
    "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
    "https://images.unsplash.com/photo-1507679799987-c73779587ccf?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    "https://images.unsplash.com/photo-1519457431-44ccd64a579b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    ]
            },
    {
        id: 6,
    name: "فستان نسائي",
    price: 350,
    img: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
    category: "ملابس",
    discount: 25,
    description: "فستان نسائي أنيق من chiffon، بتصميم عصري ومناسب للحفلات والمناسبات، مع تفاصيل دانتيل وتطريز يدوي، متوفر بمقاسات مختلفة.",
    specs: {"الخامة": "شيفون", "المقاسات": "XS, S, M, L", "النوع": "فستان مناسبات", "التفاصيل": "دانتيل وتطريز", "العناية": "تنظيف جاف" },
    images: [
    "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
    "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    "https://images.unsplash.com/photo-1520004434532-668416a08753?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    ]
            },
    {
        id: 7,
    name: "قهوة عربية",
    price: 120,
    img: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
    category: "أطعمة",
    discount: 0,
    description: "قهوة عربية أصلية، 500 جرام، من أجود أنواع البن.",
    specs: {"النوع": "قهوة عربية", "الوزن": "500 جرام", "المنشأ": "اليمن", "التحميص": "متوسط", "التخزين": "مكان بارد وجاف" },
    images: [
    "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
    "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    "https://images.unsplash.com/photo-1498804103079-a6351b050096?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    "https://images.unsplash.com/photo-1511537190424-bbbab87ac5eb?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    ]
            },
    {
        id: 8,
    name: "تمور",
    price: 90,
    img: "https://images.unsplash.com/photo-1597318181409-cf64d0b5d8a2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
    category: "أطعمة",
    discount: 10,
    description: "تمور مجدول عالية الجودة، 1 كيلو جرام.",
    specs: {"النوع": "تمر مجدول", "الوزن": "1 كيلو جرام", "المنشأ": "السعودية", "الجودة": "عالي الجودة", "التخزين": "مكان بارد وجاف" },
    images: [
    "https://images.unsplash.com/photo-1597318181409-cf64d0b5d8a2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
    "https://images.unsplash.com/photo-1595102925958-5a5a2b5b5b5b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    "https://images.unsplash.com/photo-1603729367921-1f3c3b3b3b3b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    "https://images.unsplash.com/photo-1595102925958-5a5a2b5b5b5b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    ]
            },
    ];

    let showingAll = false;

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
    return cartData ? JSON.parse(cartData) : [];
            } catch (error) {
        console.error('خطأ في قراءة السلة:', error);
    return [];
            }
        }

    // وظيفة حفظ سلة التسوق إلى الكوكيز
    function saveCart(cartData) {
            try {
        setCookie('cart', JSON.stringify(cartData), 7);
            } catch (error) {
        alert('خطأ في حفظ السلة: ' + error.message);
    console.error('خطأ في حفظ السلة:', error);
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

    // عرض المنتجات
    function renderProducts(filterCategory = "all", search = "") {
            const productList = document.getElementById("productList");
    productList.innerHTML = "";
    const normalizedSearch = search.trim().toLowerCase();

            const filtered = products.filter(p => {
                const matchesCategory = (filterCategory === "all" || p.category === filterCategory);
    const matchesSearch = p.name.toLowerCase().includes(normalizedSearch);
    return matchesCategory && matchesSearch;
            });

    const toShow = showingAll ? filtered : filtered.slice(0, 4);

            toShow.forEach(product => {
                const card = createProductCard(product);
    productList.appendChild(card);
            });

    document.getElementById("toggleBtn").innerText = showingAll ? "عرض أقل" : "عرض المزيد";
        }

    // عرض العروض
    function renderOffers() {
            const offersList = document.getElementById("offersList");
    offersList.innerHTML = "";

            const offerProducts = products.filter(p => p.discount > 0);

            offerProducts.forEach(product => {
                const card = createProductCard(product);
    offersList.appendChild(card);
            });
        }

    // إنشاء بطاقة منتج
    function createProductCard(product) {
            const card = document.createElement("div");
    card.className = "product-card";

    const finalPrice = product.discount ?
    Math.round(product.price * (1 - product.discount / 100)) :
    product.price;

    card.innerHTML = `
    ${product.discount ? `<div class="product-badge">خصم ${product.discount}%</div>` : ""}
    <div class="product-img">
        <img src="${product.img}" alt="${product.name}">
    </div>
    <div class="product-info">
        <h3>${product.name}</h3>
        <div class="product-price">
            <span class="current-price">${finalPrice} ج.م</span>
            ${product.discount ? `<span class="old-price">${product.price} ج.م</span>` : ""}
        </div>
        <div class="product-actions">
            <button onclick='addToCart(${JSON.stringify(product)})'>
                <i class="fas fa-shopping-cart"></i> أضف إلى العربة
            </button>
            <button onclick='viewProductDetails(${product.id})' style="background-color: var(--primary); margin-top: 0.5rem;">
                <i class="fas fa-eye"></i> عرض التفاصيل
            </button>
        </div>
    </div>
    `;
    return card;
        }

    // إضافة منتج إلى السلة
    function addToCart(product) {
            try {
        // تحويل المنتج إلى كائن إذا كان نصاً
        let productObj;
    if (typeof product === 'string') {
        productObj = JSON.parse(product);
                } else {
        productObj = product;
                }

                // حساب السعر النهائي مع الخصم
                const finalPrice = productObj.discount > 0 ?
    Math.round(productObj.price * (1 - productObj.discount / 100)) :
    productObj.price;

    // الحصول على السلة الحالية
    const cart = getCart();

                // التحقق إذا كان المنتج موجود بالفعل في السلة
                const existingItem = cart.find(item => item.id === productObj.id);

    if (existingItem) {
        // زيادة الكمية إذا المنتج موجود بالفعل
        existingItem.quantity += 1;
                } else {
        // إضافة منتج جديد إلى السلة
        cart.push({
            id: productObj.id,
            name: productObj.name,
            price: finalPrice,
            originalPrice: productObj.price,
            img: productObj.images ? productObj.images[0] : productObj.img,
            quantity: 1,
            discount: productObj.discount || 0,
            category: productObj.category
        });
                }

    // حفظ السلة المحدثة
    saveCart(cart);
    updateCartCount();

    // إشعار بإضافة المنتج
    showNotification(`تم إضافة ${productObj.name} إلى السلة بنجاح!`, "success");

                // الانتقال إلى صفحة السلة بعد ثانية واحدة
                setTimeout(() => {
        window.location.href = 'checkout.html';
                }, 1000);

            } catch (error) {
        console.error('خطأ في إضافة المنتج إلى السلة:', error);
    showNotification('حدث خطأ أثناء إضافة المنتج إلى السلة', 'error');
            }
        }

    // عرض تفاصيل المنتج
    function viewProductDetails(productId) {
            const product = products.find(p => p.id === productId);
    if (product) {
                // حفظ المنتج في localStorage مع جميع الصور
                const productWithImages = {
        ...product,
        images: product.images || [product.img]
                };
    setCookie('selectedProduct', JSON.stringify(productWithImages), 1);
    // الانتقال إلى صفحة تفاصيل المنتج
    window.location.href = `product-details.html?id=${productId}`;
            }
        }

    // عرض إشعار
    function showNotification(message, type = "success") {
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
        document.body.removeChild(notification);
                }, 300);
            }, 3000);
        }

    // فتح نافذة تسجيل الدخول
    function openLoginModal() {
        closeAllModals();
    document.getElementById("loginModal").classList.add("active");
        }

    // إغلاق نافذة تسجيل الدخول
    function closeLoginModal() {
        document.getElementById("loginModal").classList.remove("active");
        }

    // فتح نافذة إنشاء حساب جديد
    function openRegisterModal() {
        closeAllModals();
    document.getElementById("registerModal").classList.add("active");
        }

    // إغلاق نافذة إنشاء حساب جديد
    function closeRegisterModal() {
        document.getElementById("registerModal").classList.remove("active");
        }

    // فتح نافذة استعادة كلمة المرور
    function openForgotPasswordModal() {
        closeAllModals();
    document.getElementById("forgotPasswordModal").classList.add("active");
        }

    // إغلاق نافذة استعادة كلمة المرور
    function closeForgotPasswordModal() {
        document.getElementById("forgotPasswordModal").classList.remove("active");
        }

    // إغلاق جميع النوافذ المنبثقة
    function closeAllModals() {
        closeLoginModal();
    closeRegisterModal();
    closeForgotPasswordModal();
        }

    // إعداد الوضع الليلي
    function setupDarkMode() {
            const darkModeToggle = document.getElementById('dark-mode-toggle');
    const body = document.body;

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

    // إعداد القائمة المتحركة للجوال
    function setupMobileMenu() {
            const menuToggle = document.getElementById('menuToggle');
    const mainNav = document.getElementById('mainNav');
    const body = document.body;

            menuToggle.addEventListener('click', (e) => {
        e.stopPropagation();
    mainNav.classList.toggle('active');
    menuToggle.innerHTML = mainNav.classList.contains('active')
    ? '<i class="fas fa-times"></i>'
    : '<i class="fas fa-bars"></i>';

    // إيقاف التمرير عند فتح القائمة
    if (mainNav.classList.contains('active')) {
        body.style.overflow = 'hidden';
                } else {
        body.style.overflow = '';
                }
            });

            // إغلاق القائمة عند النقر خارجها
            document.addEventListener('click', (e) => {
                if (!mainNav.contains(e.target) && !menuToggle.contains(e.target) && mainNav.classList.contains('active')) {
        mainNav.classList.remove('active');
    menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
    body.style.overflow = '';
                }
            });

            // إغلاق القائمة عند النقر على رابط داخلي
            document.querySelectorAll('#mainNav a').forEach(link => {
        link.addEventListener('click', () => {
            mainNav.classList.remove('active');
            menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
            body.style.overflow = '';
        });
            });
        }

        // التحميل الأولي
        document.addEventListener("DOMContentLoaded", () => {
        // إعداد الوضع الليلي
        setupDarkMode();

    // إعداد القائمة المتحركة للجوال
    setupMobileMenu();

    // عرض المنتجات والعروض
    renderProducts();
    renderOffers();
    updateCartCount();

            // تكوين أزرار التبديل
            document.getElementById("toggleBtn").addEventListener("click", () => {
        showingAll = !showingAll;
    renderProducts(
    document.getElementById("categorySelect").value,
    document.getElementById("searchInput").value
    );
            });

            // البحث والفلاتر
            document.getElementById("categorySelect").addEventListener("change", () => {
        renderProducts(
            document.getElementById("categorySelect").value,
            document.getElementById("searchInput").value
        );
            });

            document.getElementById("searchInput").addEventListener("input", () => {
        renderProducts(
            document.getElementById("categorySelect").value,
            document.getElementById("searchInput").value
        );
            });

            // تأثير التمرير للرأس
            window.addEventListener("scroll", () => {
                const header = document.getElementById("header");
                if (window.scrollY > 50) {
        header.classList.add("scrolled");
                } else {
        header.classList.remove("scrolled");
                }
            });

            // إغلاق نافذة تسجيل الدخول بالنقر خارجها
            document.querySelectorAll('.login-modal, .register-modal, .forgot-password-modal').forEach(modal => {
        modal.addEventListener("click", (e) => {
            if (e.target === modal) {
                closeAllModals();
            }
        });
            });

    // نموذج الاتصال
    document.getElementById('contactForm').addEventListener('submit', function (e) {
        e.preventDefault();
    showNotification('تم إرسال رسالتك بنجاح، سنتواصل معك قريباً!', 'success');
    this.reset();
            });

    // نموذج تسجيل الدخول
    document.getElementById('loginForm').addEventListener('submit', function (e) {
        e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    if (email && password) {
        showNotification('تم تسجيل الدخول بنجاح!', 'success');
    closeAllModals();
    this.reset();
                } else {
        showNotification('يرجى ملء جميع الحقول المطلوبة', 'error');
                }
            });

    // نموذج إنشاء حساب جديد
    document.getElementById('registerForm').addEventListener('submit', function (e) {
        e.preventDefault();
    const name = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value;
    const phone = document.getElementById('registerPhone').value;
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('registerConfirmPassword').value;

    if (!name || !email || !phone || !password || !confirmPassword) {
        showNotification('يرجى ملء جميع الحقول المطلوبة', 'error');
    return;
                }

    if (password !== confirmPassword) {
        showNotification('كلمة المرور غير متطابقة', 'error');
    return;
                }

    showNotification('تم إنشاء حسابك بنجاح! يمكنك الآن تسجيل الدخول', 'success');
    closeAllModals();
    openLoginModal();
    this.reset();
            });

    // نموذج استعادة كلمة المرور
    document.getElementById('forgotPasswordForm').addEventListener('submit', function (e) {
        e.preventDefault();
    const email = document.getElementById('forgotEmail').value;

    if (email) {
        showNotification('تم إرسال رابط استعادة كلمة المرور إلى بريدك الإلكتروني', 'info');
    closeAllModals();
    this.reset();
                } else {
        showNotification('يرجى إدخال بريدك الإلكتروني', 'error');
                }
            });
        });
