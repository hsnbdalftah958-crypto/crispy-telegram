/**
 * نظام GDO - واجهة التجارة الإلكترونية الاحترافية
 * GDO - Professional E-commerce Engine
 *
 */

const EcommerceApp = {
    cart: [], // سلة التسوق المؤقتة
    wishlist: [], // ميزة 1: قائمة الأمنيات
    compareList: [], // ميزة 1: مقارنة المنتجات
    appliedPromo: null, // ميزة 4: الكود المطبق
    currency: 'EGP',
    exchangeRate: 0.021, // محاكاة سعر الصرف

    async init() {
        // تهيئة DataManager لجلب المنتجات
        await DataManager.init();
        this.loadProducts();
        this.loadCategories();
        this.loadCart();
        this.loadWishlist();
        this.loadRecentlyViewed();
        this.updateCartDisplay();
        this.updateAuthUI();
        this.startFlashSale();
        
        // إضافة تأثير ترحيبي بسيط (اختياري - يجعله "ينطق" بالترحيب)
        setTimeout(() => {
            if (!sessionStorage.getItem('inv_is_authenticated')) {
                UI.st('مرحباً بك في عالم GDO.. استكشف مجموعتنا الحصرية', 'info');
            }
        }, 1500);
    },

    // ميزة 79: مؤقت العروض الحصرية
    startFlashSale() {
        const timer = document.getElementById('flash-sale-timer');
        if (!timer) return;
        timer.style.display = 'block';
        let timeLeft = 3600; // ساعة واحدة
        const clock = document.getElementById('timer-clock');
        setInterval(() => {
            timeLeft--;
            const h = Math.floor(timeLeft / 3600);
            const m = Math.floor((timeLeft % 3600) / 60);
            const s = timeLeft % 60;
            clock.textContent = `${h.toString().padStart(2,'0')}:${m.toString().padStart(2,'0')}:${s.toString().padStart(2,'0')}`;
        }, 1000);
    },

    changeCurrency(val) {
        this.currency = val;
        this.loadProducts();
        this.updateCartDisplay();
    },

    updateAuthUI() {
        const statusContainer = document.getElementById('user-auth-status');
        const userEmail = sessionStorage.getItem('inv_user_email');
        if (userEmail) {
            statusContainer.innerHTML = `
                <span style="color: var(--primary-color); font-size: 0.8rem; cursor: pointer; margin-left:15px;" onclick="EcommerceApp.showCustomerDashboard()">📋 طلباتي</span>
                <span style="color: #fff; font-size: 0.8rem; cursor: pointer;" onclick="EcommerceApp.handleLogout()">👤 خروج</span>`;
        } else {
            statusContainer.innerHTML = `<button class="btn btn-sm btn-primary" onclick="EcommerceApp.showAuthModal()">تسجيل الدخول</button>`;
        }
    },

    // تحميل وعرض المنتجات
    loadProducts(categoryId = null) {
        let products = DataManager.getProducts();
        // ميزة: إخفاء المنتجات التي نفدت كميتها من المخزن فوراً
        products = products.filter(p => p.quantity > 0);

        if (categoryId) {
            products = products.filter(p => p.categoryId === categoryId);
        }

        const container = document.getElementById('products-container');
        if (!container) return;

        container.innerHTML = products.map(product => `
            <div class="product-card" data-aos="fade-up" data-tilt data-tilt-max="10" data-tilt-speed="400" data-tilt-perspective="1000">
                <div class="wishlist-btn" onclick="EcommerceApp.toggleWishlist('${product.id}')" style="position:absolute; top:15px; right:15px; z-index:10; color:${this.wishlist.includes(product.id) ? 'var(--danger-color)' : '#fff'}; font-size:1.2rem;">❤</div>
                <div class="compare-btn" onclick="EcommerceApp.toggleCompare('${product.id}')" style="position:absolute; top:45px; right:15px; z-index:10; font-size:1rem; opacity:0.7">🔄</div>
                <div class="img-container">
                    <img src="${product.image || 'https://via.placeholder.com/400x400?text=Royal+Product'}" alt="${product.name}">
                </div>
                <div class="product-info">
                    <h3>${product.name}</h3>
                    <div style="color:#ffc107; font-size:0.8rem; margin-bottom:5px;">⭐⭐⭐⭐⭐ (5)</div>
                    <div class="product-price">${this.formatPrice(product.salePrice)}</div>
                    <button class="buy-btn" onclick="EcommerceApp.viewProduct('${product.id}'); event.stopPropagation();">عرض وإضافة</button>
                </div>
            </div>
        `).join('');
        
        // تهيئة التفاعلات 3D بعد التحميل
        if (window.VanillaTilt) {
            VanillaTilt.init(document.querySelectorAll(".product-card"));
        }
        if (window.AOS) AOS.refresh();
    },

    formatPrice(val) {
        if (this.currency === 'USD') {
            return `$ ${(val * this.exchangeRate).toFixed(2)} دولار`;
        }
        return `${val.toFixed(2)} ج.م`;
    },

    // تحميل التصنيفات
    loadCategories() {
        const cats = DataManager.getCategories();
        const container = document.getElementById('categories-container');
        if (!container) return;

        container.innerHTML = `
            <div class="cat-badge active" onclick="EcommerceApp.filterByCat(null, this)">الكل</div>
            ${cats.map(c => `<div class="cat-badge" onclick="EcommerceApp.filterByCat('${c.id}', this)">${c.name}</div>`).join('')}
        `;
    },

    filterByCat(catId, element) {
        document.querySelectorAll('.cat-badge').forEach(b => b.classList.remove('active'));
        element.classList.add('active');
        this.loadProducts(catId);
    },

    // ميزة 1: نظام المقارنة
    toggleCompare(id) {
        const index = this.compareList.indexOf(id);
        if (index > -1) this.compareList.splice(index, 1);
        else if (this.compareList.length < 3) this.compareList.push(id);
        else return alert('يمكنك مقارنة 3 منتجات بحد أقصى');
        
        document.getElementById('compare-count').textContent = this.compareList.length;
        UI.st('تم تحديث قائمة المقارنة', 'info');
    },

    showCompareModal() {
        if (this.compareList.length < 2) return alert('اختر منتجين على الأقل للمقارنة');
        const products = this.compareList.map(id => DataManager.getProductById(id));
        const html = `
            <div style="display:flex; gap:10px; overflow-x:auto; padding:10px;">
                ${products.map(p => `<div style="flex:1; border:1px solid #333; padding:10px; text-align:center"><img src="${p.image}" style="width:80px"><h4>${p.name}</h4><p>${this.formatPrice(p.salePrice)}</p></div>`).join('')}
            </div>
        `;
        this.sm('مقارنة المنتجات', html);
    },

    // ميزة 16: المنتجات التي تم عرضها مؤخراً
    viewProduct(productId) {
        let viewed = JSON.parse(localStorage.getItem('gdo_viewed') || '[]');
        viewed = viewed.filter(id => id !== productId);
        viewed.unshift(productId);
        localStorage.setItem('gdo_viewed', JSON.stringify(viewed.slice(0, 5)));
        this.addToCart(productId); 
        this.loadRecentlyViewed();
    },

    loadRecentlyViewed() {
        const viewedIds = JSON.parse(localStorage.getItem('gdo_viewed') || '[]');
        const container = document.getElementById('recently-viewed-container');
        if (!container || viewedIds.length === 0) return;
        
        const products = viewedIds.map(id => DataManager.getProductById(id)).filter(Boolean);
        container.innerHTML = products.map(p => `
            <div class="viewed-item" onclick="EcommerceApp.loadProducts(null, '${p.id}')">
                <img src="${p.image || 'https://via.placeholder.com/50'}" style="width:40px;height:40px;border-radius:5px;">
            </div>
        `).join('');
    },

    // ميزة 5: البحث الذكي مع الاقتراحات الفورية
    handleSearch(query) {
        if (query.length < 2) { document.getElementById('search-suggestions').style.display = 'none'; return; }
        const suggestions = DataManager.searchProducts(query).slice(0, 5);
        const container = document.getElementById('search-suggestions');
        container.innerHTML = suggestions.map(p => `<div onclick="EcommerceApp.loadProducts(null, '${p.id}')">${p.name}</div>`).join('');
        container.style.display = 'block';
    },

    // ميزة 1: منطق قائمة الأمنيات
    toggleWishlist(productId) {
        const index = this.wishlist.indexOf(productId);
        if (index > -1) this.wishlist.splice(index, 1);
        else this.wishlist.push(productId);
        sessionStorage.setItem('gdo_wishlist', JSON.stringify(this.wishlist));
        this.loadProducts(); // تحديث الأيقونات
        UI.st('تم تحديث قائمة الأمنيات', 'info');
    },
    loadWishlist() {
        const saved = sessionStorage.getItem('gdo_wishlist');
        if (saved) this.wishlist = JSON.parse(saved);
    },

    // إضافة منتج للسلة
    addToCart(productId) {
        const product = DataManager.getProductById(productId);
        if (!product) return;

        const existingItem = this.cart.find(item => item.id === productId);
        if (existingItem) {
            existingItem.quantity++;
        } else {
            this.cart.push({
                id: product.id,
                name: product.name,
                image: product.image,
                price: product.salePrice,
                quantity: 1
            });
        }
        this.saveCart();
        this.updateCartDisplay();
        UI.st(`تم إضافة ${product.name} إلى مجموعتك`, 'success');
    },

    // حفظ السلة في sessionStorage (مؤقتة)
    saveCart() {
        sessionStorage.setItem('ecommerce_cart', JSON.stringify(this.cart));
    },

    // تحميل السلة من sessionStorage
    loadCart() {
        const savedCart = sessionStorage.getItem('ecommerce_cart');
        if (savedCart) {
            this.cart = JSON.parse(savedCart);
        }
    },

    // تحديث عرض السلة وعدد المنتجات
    updateCartDisplay() {
        const cartCount = document.getElementById('cart-count');
        const cartItemsContainer = document.getElementById('cart-items');
        const cartTotalElement = document.getElementById('cart-total');
        
        let subtotal = 0;
        if (cartItemsContainer) {
            cartItemsContainer.innerHTML = this.cart.map(item => {
                subtotal += item.price * item.quantity;
                return `
                    <div style="display:flex; gap:15px; margin-bottom:20px; align-items:center; border-bottom:1px solid rgba(255,255,255,0.05); padding-bottom:15px;">
                        <img src="${item.image || 'https://via.placeholder.com/60x60'}" style="width:60px; height:60px; object-fit:cover;">
                        <div style="flex:1">
                            <h4 style="margin:0; font-size:0.9rem;">${item.name}</h4>
                            <p style="margin:5px 0; color:var(--primary-color); font-weight:bold;">${item.price.toFixed(2)} ج.م</p>
                            <div style="display:flex; align-items:center; gap:10px;">
                                <small>الكمية: ${item.quantity}</small>
                                <span style="color:#ff4d4d; cursor:pointer; font-size:0.7rem;" onclick="EcommerceApp.removeFromCart('${item.id}')">حذف</span>
                            </div>
                        </div>
                    </div>
                `;
            }).join('');
        }
        
        let discount = this.appliedPromo ? (subtotal * (this.appliedPromo.percent / 100)) : 0;
        let giftFee = document.getElementById('gift-wrap')?.checked ? 50 : 0;
        let total = subtotal - discount + giftFee;

        if (cartCount) cartCount.textContent = this.cart.reduce((sum, item) => sum + item.quantity, 0);
        if (cartTotalElement) cartTotalElement.textContent = total.toFixed(2); // التوتال يظل ج.م للتوافق مع addSale
    },

    // إزالة منتج من السلة
    removeFromCart(productId) {
        this.cart = this.cart.filter(item => item.id !== productId);
        this.saveCart();
        this.updateCartDisplay();
    },

    // ميزة 4: تطبيق كود الخصم
    applyPromo() {
        const code = document.getElementById('promo-input').value;
        const promo = DataManager.validatePromo(code);
        if (promo) {
            this.appliedPromo = promo;
            UI.st(`تم تطبيق خصم ${promo.percent}% بنجاح!`, 'success');
            this.updateCartDisplay();
        } else alert('كود الخصم غير صالح أو منتهي الصلاحية');
    },

    // فتح/إغلاق نافذة السلة
    openCart() { document.getElementById('cart-modal').classList.add('active'); },
    closeCart() { document.getElementById('cart-modal').classList.remove('active'); },

    handleLogout() {
        sessionStorage.clear();
        location.reload();
    },

    // محاكاة عملية الشراء (تتطلب Backend حقيقي)
    checkout() {
        if (this.cart.length === 0) {
            alert('سلة التسوق فارغة!');
            return;
        }

        // التحقق من تسجيل الدخول قبل الشراء
        const userEmail = sessionStorage.getItem('inv_user_email');
        if (!userEmail) {
            alert('مرحباً بك في GDO! يرجى تسجيل الدخول أو إنشاء حساب لإتمام عملية الشراء');
            this.showAuthModal();
            return;
        }
        
        // إعادة تصفير الواجهة لتظهر بيانات البطاقة أولاً
        document.getElementById('payment-card-section').style.display = 'block';
        document.getElementById('payment-otp-section').style.display = 'none';
        // فتح واجهة الدفع أونلاين
        document.getElementById('payment-modal').style.display = 'flex';
    },

    processPayment() {
        UI.st('جاري الاتصال بالبنك المصدر...', 'info');
        
        // محاكاة طلب الـ OTP من البنك
        setTimeout(() => {
            document.getElementById('payment-card-section').style.display = 'none';
            document.getElementById('payment-otp-section').style.display = 'block';
            UI.st('تم إرسال رمز التحقق (OTP) بنجاح 📱', 'success');
            console.log('Simulated OTP: 123456 - ecommerce.js:324'); // للتشغيل التجريبي
        }, 1500);
    },

    verifyOTP() {
        const otp = document.getElementById('otp-input').value;
        if (otp === '123456') { // رمز ثابت للمحاكاة
            UI.st('تم التحقق بنجاح! جاري إتمام الطلب...', 'success');
            setTimeout(() => {
                this.finalizeSale();
            }, 1000);
        } else {
            UI.st('رمز التحقق غير صحيح، يرجى المحاولة مرة أخرى', 'error');
            document.getElementById('otp-input').style.borderColor = 'var(--danger-color)';
        }
    },

    // ميزة 8: لوحة تحكم العميل وتتبع الطلبات
    showCustomerDashboard() {
        const userEmail = sessionStorage.getItem('inv_user_email');
        const myOrders = DataManager.getSales().filter(s => s.userEmail === userEmail);
        
        const html = `
            <div style="padding:20px; color:#fff;">
                <h2 style="color:var(--primary-color)">لوحة تحكم GDO للعملاء</h2>
                <p>مرحباً: ${userEmail}</p>
                <div class="card" style="margin-top:20px">
                    <h4>📦 طلباتي الأخيرة وتتبع الحالة</h4>
                    ${myOrders.map(o => `
                        <div style="display:flex; justify-content:space-between; padding:10px; border-bottom:1px solid #333">
                            <span>#${o.serialNumber}</span>
                            <span class="badge" style="background:var(--primary-color); color:#000">${o.trackingStatus || 'قيد التجهيز'}</span>
                            <span>${o.total.toFixed(2)} ج.م</span>
                        </div>
                    `).join('')}
                </div>
                <button class="btn btn-primary" style="margin-top:20px" onclick="EcommerceApp.closeDashboard()">إغلاق</button>
            </div>
        `;
        this.sm('حسابي', html);
    },

    closeDashboard() {
        const modal = document.getElementById('payment-modal');
        if (modal) modal.style.display = 'none';
    },

    sm(title, content) {
        const modal = document.getElementById('payment-modal');
        modal.querySelector('.modal-content').innerHTML = content;
        modal.style.display = 'flex';
    },

    finalizeSale() {
        // تحويل محتويات السلة إلى فاتورة حقيقية في النظام
        const total = this.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        
        const saleData = {
            id: 'WEB-' + Date.now(),
            date: new Date().toISOString(),
            items: this.cart.map(item => ({
                productId: item.id,
                productName: item.name,
                quantity: item.quantity,
                price: item.price,
                total: item.price * item.quantity
            })),
            total: total,
            paid: total,
            status: 'paid',
            trackingStatus: 'جاري التجهيز', // ميزة 3: تتبع الطلب
            userEmail: sessionStorage.getItem('inv_user_email'),
            sellerName: 'طلبية من متجر GDO'
        };

        // حفظ الفاتورة وتوليد الـ S/N المكون من 7 أرقام
        saleData.referralCode = sessionStorage.getItem('gdo_referral');
        const savedSale = DataManager.addSale(saleData);

        UI.st(`🚀 تم الدفع بنجاح! رقم الفاتورة: ${savedSale.serialNumber}`, 'success');

        this.cart = []; // تفريغ السلة بعد "الشراء الوهمي"
        this.saveCart();
        this.updateCartDisplay();
        this.closeCart();
        document.getElementById('payment-modal').style.display = 'none';
        
        // تحديث المنتجات لإخفاء ما نفد بعد الشراء
        this.loadProducts();
    },

    // ميزة: تسجيل الدخول الاجتماعي الحقيقي عبر Firebase
    async loginWithProvider(providerName) {
        if (typeof auth === 'undefined' || !auth) return UI.st('Firebase غير مهيأ.', 'error');
        
        let provider;
        try {
            if (providerName === 'google') {
                provider = new firebase.auth.GoogleAuthProvider();
            } else if (providerName === 'facebook') {
                provider = new firebase.auth.FacebookAuthProvider();
            }

            // فتح نافذة تسجيل الدخول المنبثقة (Real Social Login)
            const result = await auth.signInWithPopup(provider);
            const user = result.user;
            
            // حفظ بيانات المستخدم في نظام GDO إذا كان جديداً (واقعية الربط بين الأنظمة)
            const users = DataManager.getAll('inv_users');
            const existingUser = users.find(u => u.email.toLowerCase() === user.email.toLowerCase());
            
            if (!existingUser) {
                users.push({
                    id: user.uid,
                    email: user.email.toLowerCase(),
                    name: user.displayName || 'عميل GDO',
                    phone: user.phoneNumber || '',
                    image: user.photoURL || '',
                    role: 'customer',
                    provider: providerName,
                    createdAt: new Date().toISOString()
                });
                DataManager.save('inv_users', users);
            }

            // حفظ بيانات المستخدم في الجلسة
            sessionStorage.setItem('inv_user_email', user.email);
            sessionStorage.setItem('inv_is_authenticated', 'true');
            sessionStorage.setItem('inv_role', 'customer');
            
            const authModal = document.getElementById('store-auth-modal');
            if (authModal) authModal.remove();
            
            UI.st(`مرحباً بك ${user.displayName || user.email}`, 'success');
            this.updateAuthUI();
            if (this.cart.length > 0) this.checkout(); 
        } catch (error) {
            UI.st('خطأ في تسجيل الدخول: ' + error.message, 'error');
        }
    },

    // نظام تسجيل الدخول والاشتراك لـ GDO
    showAuthModal() {
        const modalHtml = `
        <div id="store-auth-modal" style="position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.95); z-index:10000; display:flex; align-items:center; justify-content:center; color:#fff; font-family:'Cairo', sans-serif;">
            <div id="auth-content" style="background:#080808; padding:30px; border-radius:15px; border:2px solid #d4af37; width:450px; box-shadow:0 0 30px rgba(212,175,55,0.2);">
                <div style="text-align:center; margin-bottom:20px;">
                    <h2 style="color:#d4af37; margin:0;">⚡ GDO STORE</h2>
                    <p id="auth-title" style="margin-top:5px; opacity:0.8;">تسجيل الدخول</p>
                </div>
                <div style="display:flex; gap:10px; margin-bottom:20px;">
                    <button class="btn btn-sm" style="flex:1; background:#fff; color:#000" onclick="EcommerceApp.loginWithProvider('google')">G جوجل</button>
                    <button class="btn btn-sm" style="flex:1; background:#3b5998; color:#fff" onclick="EcommerceApp.loginWithProvider('facebook')">F فيسبوك</button>
                </div>

                <div id="login-fields">
                    <input type="email" id="storeEmail" class="form-input" placeholder="الجيميل (Gmail)" style="margin-bottom:15px; text-align:center; background:#000; color:#fff; border:1px solid #333;">
                    <input type="password" id="storePass" class="form-input" placeholder="كلمة المرور" style="margin-bottom:20px; text-align:center; background:#000; color:#fff; border:1px solid #333;">
                    <button class="btn btn-primary" style="width:100%; margin-bottom:15px; font-weight:bold;" onclick="EcommerceApp.handleLogin()">دخول</button>
                    <p style="text-align:center; font-size:0.9rem;">ليس لديك حساب؟ <a href="#" onclick="EcommerceApp.toggleAuth(true)" style="color:#d4af37; text-decoration:none;">إنشاء حساب GDO جديد</a></p>
                </div>

                <div id="register-fields" style="display:none;">
                    <div class="form-group"><label style="font-size:0.7rem; color:#aaa;">البريد الإلكتروني (Gmail)</label><input type="email" id="regEmail" class="form-input" style="background:#000; color:#fff; border:1px solid #333; margin-bottom:10px;"></div>
                    <div style="display:flex; gap:10px;">
                        <div style="flex:1"><label style="font-size:0.7rem; color:#aaa;">رقم الهاتف</label><input type="tel" id="regPhone" class="form-input" style="background:#000; color:#fff; border:1px solid #333; margin-bottom:10px;"></div>
                        <div style="flex:1"><label style="font-size:0.7rem; color:#aaa;">الدولة</label><input type="text" id="regCountry" class="form-input" style="background:#000; color:#fff; border:1px solid #333; margin-bottom:10px;"></div>
                    </div>
                    <div class="form-group"><label style="font-size:0.7rem; color:#aaa;">الجنسية</label><input type="text" id="regNat" class="form-input" style="background:#000; color:#fff; border:1px solid #333; margin-bottom:10px;"></div>
                    <div class="form-group"><label style="font-size:0.7rem; color:#aaa;">أنشئ كلمة مرور</label><input type="password" id="regPass" class="form-input" style="background:#000; color:#fff; border:1px solid #333; margin-bottom:15px;"></div>
                    <div class="form-group"><label style="font-size:0.7rem; color:#d4af37;">كود الدعوة (اختياري)</label><input type="text" id="regReferral" class="form-input" style="background:#111; color:#fff; border:1px solid #d4af37; margin-bottom:15px;" placeholder="مثال: GDO_VIP"></div>
                    <button class="btn btn-primary" style="width:100%; margin-bottom:15px; font-weight:bold;" onclick="EcommerceApp.handleRegister()">تأكيد حساب GDO</button>
                    <p style="text-align:center; font-size:0.9rem;"><a href="#" onclick="EcommerceApp.toggleAuth(false)" style="color:#d4af37; text-decoration:none;">العودة لتسجيل الدخول</a></p>
                </div>
                
                <button class="btn btn-secondary" style="width:100%; margin-top:10px; opacity:0.6;" onclick="document.getElementById('store-auth-modal').remove()">إغلاق</button>
            </div>
        </div>`;
        document.body.insertAdjacentHTML('beforeend', modalHtml);
    },

    toggleAuth(isRegister) {
        document.getElementById('login-fields').style.display = isRegister ? 'none' : 'block';
        document.getElementById('register-fields').style.display = isRegister ? 'block' : 'none';
        document.getElementById('auth-title').textContent = isRegister ? 'إنشاء حساب GDO جديد' : 'تسجيل الدخول لـ GDO';
    },

    async handleRegister() {
        const email = document.getElementById('regEmail').value.trim();
        const phone = document.getElementById('regPhone').value.trim();
        const country = document.getElementById('regCountry').value.trim();
        const nationality = document.getElementById('regNat').value.trim();
        const password = document.getElementById('regPass').value;
        const referral = document.getElementById('regReferral').value.trim();

        if (!email || !password || !phone) return alert('يرجى ملء كافة البيانات الأساسية');
        if (!email.includes('@')) return alert('يرجى إدخال بريد إلكتروني (Gmail) صحيح');

        if (typeof auth !== 'undefined' && auth) {
            try {
                // إنشاء حساب حقيقي في Firebase
                const userCredential = await auth.createUserWithEmailAndPassword(email, password);
                const user = userCredential.user;
                
                // إرسال بريد تفعيل حقيقي للمستخدم
                await user.sendEmailVerification();

                // حفظ البيانات الإضافية (تليفون، بلد، إلخ) في قاعدة البيانات
                const users = DataManager.getAll('inv_users');
                users.push({ 
                    id: user.uid,
                    email: email.toLowerCase(), 
                    phone, country, nationality, referral,
                    role: 'customer' 
                });
                DataManager.save('inv_users', users);

                UI.st('تم إنشاء الحساب بنجاح! يرجى تفعيل حسابك من خلال الرابط المرسل إلى بريدك الإلكتروني.', 'success');
                this.toggleAuth(false);
            } catch (error) {
                UI.st('خطأ في التسجيل: ' + error.message, 'error');
            }
        } else {
            // نظام محاكي (Offline) فقط في حال لم يتم إدخال API Keys الخاصة بـ Firebase
            UI.st('تنبيه: Firebase غير مهيأ. سيتم التسجيل محلياً فقط.', 'warning');
            const users = DataManager.getAll('inv_users');
            if (users.find(u => u.email.toLowerCase() === email.toLowerCase())) return alert('هذا البريد مسجل مسبقاً!');

            const newUser = { 
                id: Date.now().toString(),
                email: email.toLowerCase(), 
                phone, country, nationality, password, referral,
                role: 'customer' 
            };
            users.push(newUser);
            DataManager.save('inv_users', users);
            UI.st('تم التسجيل بنجاح (وضع الأوفلاين). يمكنك الدخول الآن.', 'success');
            this.toggleAuth(false);
        }
    },

    async handleLogin() {
        const email = document.getElementById('storeEmail').value.trim().toLowerCase();
        const pass = document.getElementById('storePass').value;

        if (typeof auth !== 'undefined' && auth) {
            try {
                // تسجيل دخول حقيقي عبر Firebase
                const userCredential = await auth.signInWithEmailAndPassword(email, pass);
                const user = userCredential.user;

                if (!user.emailVerified) {
                    UI.st('يرجى تفعيل بريدك الإلكتروني أولاً.', 'warning');
                    // اختياري: يمكنك منعه من الدخول هنا لو التفعيل إلزامي
                }

                sessionStorage.setItem('inv_user_email', email);
                sessionStorage.setItem('inv_is_authenticated', 'true');
                sessionStorage.setItem('inv_role', 'customer');
                
                document.getElementById('store-auth-modal').remove();
                this.checkout();
            } catch (error) {
                UI.st('بيانات الدخول غير صحيحة أو الحساب غير موجود.', 'error');
            }
        } else {
            // نظام محلي (Offline)
            const users = DataManager.getAll('inv_users');
            const user = users.find(u => u.email.toLowerCase() === email && u.password === pass);

            if (user) {
                sessionStorage.setItem('inv_user_email', email);
                sessionStorage.setItem('inv_is_authenticated', 'true');
                sessionStorage.setItem('inv_role', 'customer');
                document.getElementById('store-auth-modal').remove();
                this.checkout();
            } else {
                alert('بيانات الدخول غير صحيحة!');
            }
        }
    }
};

// تهيئة التطبيق عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', () => {
    EcommerceApp.init();
});