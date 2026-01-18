
        // بيانات المنتجات (يجب أن تتطابق مع بيانات index.html)
    const products = [
    {
        id: 1,
    name: "هاتف ذكي",
    price: 2500,
    img: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
    category: "إلكترونيات",
    discount: 15,
    description: "هاتف ذكي بشاشة 6.7 بوصة AMOLED، كاميرا خلفية ثلاثية بدقة 108 ميجابكسل، معالج ثماني النواة، ذاكرة 256 جيجابايت، بطارية 5000 مللي أمبير تدوم ليوم كامل.",
    specs: {
        "الشاشة": "6.7 بوصة AMOLED",
    "الكاميرا": "108 ميجابكسل",
    "الذاكرة": "256 جيجابايت",
    "المعالج": "ثماني النواة",
    "البطارية": "5000 مللي أمبير"
                },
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
    specs: {
        "الشاشة": "15.6 بوصة 4K",
    "المعالج": "Intel Core i7",
    "الذاكرة": "16 جيجابايت RAM",
    "التخزين": "1 تيرابايت SSD",
    "كارت الشاشة": "NVIDIA GTX 1650"
                },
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
    specs: {
        "التقنية": "بلوتوث 5.0",
    "إلغاء الضوضاء": "نعم",
    "مدة البطارية": "30 ساعة",
    "المقاومة": "ماء وعرق",
    "الملحقات": "حقيبة وشاحن سريع"
                },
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
    specs: {
        "الشاشة": "1.3 بوصة AMOLED",
    "المقاومة": "ماء حتى 50 متر",
    "التتبع": "لياقة بدنية ونوم",
    "القياسات": "نبضات القلب",
    "التوافق": "iOS وAndroid"
                },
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
    specs: {
        "الخامة": "قطن 100%",
    "المقاسات": "S, M, L, XL",
    "الألوان": "أبيض, أسود, أزرق, رمادي",
    "النوع": "تيشرت دائري الرقبة",
    "الغسيل": "آمن للغسالة"
                },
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
    specs: {
        "الخامة": "شيفون",
    "المقاسات": "XS, S, M, L",
    "النوع": "فستان مناسبات",
    "التفاصيل": "دانتيل وتطريز",
    "العناية": "تنظيف جاف"
                },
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
    specs: {
        "النوع": "قهوة عربية",
    "الوزن": "500 جرام",
    "المنشأ": "اليمن",
    "التحميص": "متوسط",
    "التخزين": "مكان بارد وجاف"
                },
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
    specs: {
        "النوع": "تمر مجدول",
    "الوزن": "1 كيلو جرام",
    "المنشأ": "السعودية",
    "الجودة": "عالي الجودة",
    "التخزين": "مكان بارد وجاف"
                },
    images: [
    "https://images.unsplash.com/photo-1597318181409-cf64d0b5d8a2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
    "https://images.unsplash.com/photo-1595102925958-5a5a2b5b5b5b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    "https://images.unsplash.com/photo-1603729367921-1f3c3b3b3b3b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    "https://images.unsplash.com/photo-1595102925958-5a5a2b5b5b5b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    ]
            }
    ];

    let currentProduct = null;
    let quantity = 1;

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

    // تحميل وتفاصيل المنتج من localStorage أو الرابط
    function loadProductFromStorage() {
            try {
                // محاولة الحصول على معرف المنتج من الرابط
                const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');

    if (productId) {
        currentProduct = products.find(p => p.id == productId);
                }

    // إذا لم يتم العثور على المنتج من الرابط، جرب الكوكيز
    if (!currentProduct) {
                    const productData = getCookie('selectedProduct');
    if (productData) {
        currentProduct = JSON.parse(productData);
                    }
                }

                if (!currentProduct && products.length > 0) {
        currentProduct = products[0];
                }
            } catch (error) {
        console.error("خطأ في تحميل المنتج:", error);
                if (products.length > 0) {
        currentProduct = products[0];
                }
            }
        }

    // عرض تفاصيل المنتج
    function displayProductDetails() {
        loadProductFromStorage();

    if (!currentProduct) {
        document.getElementById('productDetails').innerHTML = `
                    <div style="grid-column: 1/-1; text-align: center; padding: 4rem;">
                        <h2 style="color: var(--danger); margin-bottom: 1rem;">المنتج غير موجود</h2>
                        <p style="margin-bottom: 2rem;">عذراً، المنتج الذي تبحث عنه غير متوفر حالياً.</p>
                        <a href="index.html" class="back-btn">
                            <i class="fas fa-arrow-right"></i> العودة للمتجر
                        </a>
                    </div>
                `;
    return;
            }

    const container = document.getElementById('productDetails');
    const finalPrice = currentProduct.discount ?
    Math.round(currentProduct.price * (1 - currentProduct.discount / 100)) :
    currentProduct.price;

    const images = currentProduct.images || [currentProduct.img];

    container.innerHTML = `
    <div class="product-images">
        <div class="main-image">
            <img id="mainImage" src="${images[0]}" alt="${currentProduct.name}">
        </div>
        <div class="thumbnail-images">
            ${images.map((img, index) => `
                            <div class="thumbnail ${index === 0 ? 'active' : ''}" onclick="changeImage('${img}', this)">
                                <img src="${img}" alt="${currentProduct.name}">
                            </div>
                        `).join('')}
        </div>
    </div>
    <div class="product-info">
        ${currentProduct.discount ? `<span class="product-badge">خصم ${currentProduct.discount}%</span>` : ""}
        <h1 class="product-title">${currentProduct.name}</h1>
        <div class="product-price">
            <span class="current-price">${finalPrice} ج.م</span>
            ${currentProduct.discount ? `<span class="old-price">${currentProduct.price} ج.م</span>` : ""}
        </div>
        <p class="product-description">${currentProduct.description || "لا يوجد وصف متوفر"}</p>

        <div class="product-specs">
            ${currentProduct.specs ? Object.entries(currentProduct.specs).map(([key, value]) => `
                            <div class="spec-item">
                                <span class="spec-label">${key}</span>
                                <span class="spec-value">${value}</span>
                            </div>
                        `).join('') : "<p>لا توجد مواصفات متاحة</p>"}
        </div>

        <div class="quantity-selector">
            <span style="font-weight: 600; color: var(--text-color);">الكمية:</span>
            <div class="quantity-control">
                <button onclick="changeQuantity(-1)">-</button>
                <span id="quantityValue">${quantity}</span>
                <button onclick="changeQuantity(1)">+</button>
            </div>
        </div>

        <div class="product-actions">
            <button class="add-to-cart-btn" onclick="addToCart()">
                <i class="fas fa-shopping-cart"></i> أضف إلى العربة
            </button>
            <button class="buy-now-btn" onclick="buyNow()">
                <i class="fas fa-bolt"></i> شراء الآن
            </button>
            <a href="index.html" class="back-btn">
                <i class="fas fa-arrow-right"></i> العودة للمتجر
            </a>
        </div>
    </div>
    `;
        }

    // تغيير الصورة الرئيسية
    function changeImage(imgSrc, element) {
        document.getElementById('mainImage').src = imgSrc;
            document.querySelectorAll('.thumbnail').forEach(thumb => {
        thumb.classList.remove('active');
            });
    element.classList.add('active');
        }

    // تغيير الكمية
    function changeQuantity(change) {
        quantity += change;
    if (quantity < 1) quantity = 1;
            if (quantity > 99) quantity = 99;
    const quantityElement = document.getElementById('quantityValue');
    if (quantityElement) {
        quantityElement.textContent = quantity;
            }
        }

    // إضافة منتج إلى السلة
    function addToCart() {
            if (!currentProduct) {
        showNotification("لم يتم تحديد منتج", "error");
    return;
            }

    const cart = getCart();
            const existingItem = cart.find(item => item.id === currentProduct.id);

    const finalPrice = currentProduct.discount ?
    Math.round(currentProduct.price * (1 - currentProduct.discount / 100)) :
    currentProduct.price;

    if (existingItem) {
        existingItem.quantity += quantity;
            } else {
        cart.push({
            id: currentProduct.id,
            name: currentProduct.name,
            price: finalPrice,
            originalPrice: currentProduct.price,
            img: currentProduct.images ? currentProduct.images[0] : currentProduct.img,
            quantity: quantity,
            discount: currentProduct.discount || 0,
            category: currentProduct.category
        });
            }

    saveCart(cart);
    updateCartCount();
    showNotification(`تم إضافة ${quantity} من ${currentProduct.name} إلى السلة بنجاح!`);

            // الانتقال إلى صفحة السلة بعد ثانية واحدة
            setTimeout(() => {
        window.location.href = 'checkout.html';
            }, 1000);

    quantity = 1;
    const quantityElement = document.getElementById('quantityValue');
    if (quantityElement) {
        quantityElement.textContent = quantity;
            }
        }

    // شراء الآن
    function buyNow() {
        addToCart();
            // سيتم الانتقال إلى صفحة السلة تلقائياً من خلال دالة addToCart
        }

    // عرض المنتجات ذات الصلة
    function displayRelatedProducts() {
            if (!currentProduct) return;

            const related = products.filter(p =>
    p.id !== currentProduct.id &&
    p.category === currentProduct.category
    ).slice(0, 4);

    const container = document.getElementById('relatedProducts');
    if (!container) return;

    container.innerHTML = '';

    if (related.length === 0) {
        container.innerHTML = '<p style="text-align: center; grid-column: 1 / -1; color: var(--gray);">لا توجد منتجات ذات صلة متاحة حالياً</p>';
    return;
            }

            related.forEach(product => {
                const finalPrice = product.discount ?
    Math.round(product.price * (1 - product.discount / 100)) :
    product.price;

    const card = document.createElement("div");
    card.className = "product-card";
                card.onclick = () => {
        setCookie('selectedProduct', JSON.stringify(product), 1);
    window.location.href = `product-details.html?id=${product.id}`;
                };

    card.innerHTML = `
    ${product.discount ? `<div class="product-badge-small">خصم ${product.discount}%</div>` : ""}
    <div class="product-img">
        <img src="${product.images ? product.images[0] : product.img}" alt="${product.name}">
    </div>
    <div class="product-info-small">
        <h3>${product.name}</h3>
        <div class="product-price-small">
            <span class="current-price-small">${finalPrice} ج.م</span>
            ${product.discount ? `<span class="old-price-small">${product.price} ج.م</span>` : ""}
        </div>
        <button style="background-color: var(--primary); color: white; border: none; padding: 0.7rem 1.5rem; border-radius: 50px; cursor: pointer; width: 100%;">
            <i class="fas fa-eye"></i> عرض التفاصيل
        </button>
    </div>
    `;
    container.appendChild(card);
            });
        }

    // الاشتراك في النشرة البريدية
    function subscribeNewsletter() {
            const emailInput = document.getElementById('newsletter-email');
    if (!emailInput) return;

    const email = emailInput.value.trim();

    if (!email) {
        showNotification('يرجى إدخال بريد إلكتروني صحيح', 'error');
    emailInput.focus();
    return;
            }

    if (!validateEmail(email)) {
        showNotification('يرجى إدخال بريد إلكتروني صحيح', 'error');
    emailInput.focus();
    return;
            }

    showNotification('تم الاشتراك في النشرة البريدية بنجاح!', 'success');
    emailInput.value = '';

    const subscriptionsData = getCookie('newsletterSubscriptions');
    const subscriptions = subscriptionsData ? JSON.parse(subscriptionsData) : [];
    subscriptions.push({
        email: email,
    date: new Date().toISOString()
            });
    setCookie('newsletterSubscriptions', JSON.stringify(subscriptions), 365);
        }

    // التحقق من صحة البريد الإلكتروني
    function validateEmail(email) {
            const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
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

                document.querySelectorAll('#mainNav a').forEach(link => {
        link.addEventListener('click', () => {
            mainNav.classList.remove('active');
            menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
        });
                });
            }
        }

        // التحميل الأولي
        document.addEventListener("DOMContentLoaded", () => {
        setupDarkMode();
    setupMobileMenu();
    displayProductDetails();
    displayRelatedProducts();
    updateCartCount();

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

    // إضافة حدث للنشرة البريدية
    const subscribeBtn = document.getElementById('subscribe-btn');
    if (subscribeBtn) {
        subscribeBtn.addEventListener('click', subscribeNewsletter);
            }
        });
