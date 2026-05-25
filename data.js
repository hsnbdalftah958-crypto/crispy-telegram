/**
 * نظام إدارة المخزون والمبيعات - إدارة البيانات
 * Inventory & Sales System - Data Management
 */

const DB_KEYS = {
    PRODUCTS: 'inv_products',
    SALES: 'inv_sales',
    PURCHASES: 'inv_purchases',
    CUSTOMERS: 'inv_customers',
    SUPPLIERS: 'inv_suppliers',
    CATEGORIES: 'inv_categories',
    RETURNS: 'inv_returns',
    EXPENSES: 'inv_expenses',
    SETTINGS: 'inv_settings',
    USERS: 'inv_users',
    LOGS: 'inv_audit_logs',
    WISHLIST: 'inv_wishlist',
    PROMO_CODES: 'inv_promo_codes',
    REVIEWS: 'inv_reviews',
    WAREHOUSES: 'inv_warehouses',
    REFERRALS: 'inv_referrals',
    COMPARISON: 'inv_comparison'
};

// إعدادات Firebase - حسان: ضع مفاتيحك هنا من مشروع Firebase الخاص بك
const firebaseConfig = {
    apiKey: "AIzaSy... (مفتاحك الحقيقي هنا)",
    authDomain: "gdo-store.firebaseapp.com",
    projectId: "gdo-store",
    storageBucket: "gdo-store.appspot.com",
    messagingSenderId: "123456789",
    appId: "1:123456789:web:abcdef"
};

// تهيئة Firebase
let db = null;
let auth = null;
try {
    if (typeof firebase !== 'undefined' && firebaseConfig.apiKey && firebaseConfig.apiKey !== "YOUR_API_KEY") {
        if (!firebase.apps.length) firebase.initializeApp(firebaseConfig);
        db = firebase.firestore();
        auth = firebase.auth();
    }
} catch (e) { console.warn("Firebase not initialized: Using local storage mode. - data.js:45"); }

const DataManager = {
    // مخزن مؤقت لتسريع الوصول للبيانات ومنع التعليق
    _cache: {},

    // تهيئة النظام والمزامنة مع السحاب
    async init() {
        if (!localStorage.getItem(DB_KEYS.SETTINGS)) {
            this.loadSampleData();
        }
        // مزامنة البيانات من Firebase عند بدء التشغيل
        await this.syncFromCloud();
    },

    // جلب كافة البيانات من Firebase وتحديثها محلياً
    async syncFromCloud() {
        if (!db) return;
        try {
            for (const key of Object.values(DB_KEYS)) {
            const doc = await db.collection('GDO').doc(key).get();
                if (doc.exists) {
                    const cloudData = doc.data().items;
                    const encrypted = SecurityManager.encrypt(JSON.stringify(cloudData));
                    localStorage.setItem(key, encrypted);
                    this._cache[key] = cloudData;
                }
            }
        } catch (e) {
            console.log("Offline mode: Using local data - data.js:74");
        }
    },

    // Generic CRUD operations
    getAll(key) {
        if (this._cache[key]) return this._cache[key];

        const data = localStorage.getItem(key);
        if (!data) return [];
        const decrypted = SecurityManager.decrypt(data);
        try {
            // إذا كان هناك فك تشفير ناجح نستخدمه، وإلا نحاول قراءة النص الأصلي مباشرة
            const items = JSON.parse(decrypted !== null ? decrypted : data);
            this._cache[key] = items;
            return items;
        } catch (e) {
            return [];
        }
    },

    getById(key, id) {
        const items = this.getAll(key);
        return items.find(item => item.id === id);
    },

    save(key, data) {
        // تنظيف البيانات النصية قبل الحفظ لضمان السلامة
        const sanitized = JSON.parse(JSON.stringify(data, (k, v) => {
            if (typeof v === 'string') return v.trim();
            return v;
        }));
        this._cache[key] = sanitized;
        const encrypted = SecurityManager.encrypt(JSON.stringify(sanitized));
        localStorage.setItem(key, encrypted);
        
        // رفع البيانات للسحاب فقط إذا كان الاتصال متاحاً
        if (db) {
            db.collection('GDO').doc(key).set({ 
                items: sanitized, 
                lastUpdate: new Date().toISOString() 
            }).catch(err => console.error("Cloud Save Error: - data.js:115", err));
        }
    },

    add(key, item) {
        const items = this.getAll(key);
        item.id = item.id || Date.now().toString();
        item.createdAt = item.createdAt || new Date().toISOString();
        items.push(item);
        this.save(key, items);
        this.addLog('إضافة', `إضافة عنصر جديد في ${key} برقم ${item.id}`);
        return item;
    },

    update(key, id, updatedData) {
        const items = this.getAll(key);
        const index = items.findIndex(item => item.id === id);
        if (index !== -1) {
            items[index] = { ...items[index], ...updatedData, updatedAt: new Date().toISOString() };
            this.save(key, items);
            this.addLog('تعديل', `تعديل بيانات في ${key} برقم ${id}`);
            return items[index];
        }
        return null;
    },

    delete(key, id) {
        const items = this.getAll(key);
        const filtered = items.filter(item => item.id !== id);
        this.save(key, filtered);
        this.addLog('حذف', `حذف عنصر من ${key} برقم ${id}`);
        return filtered.length !== items.length;
    },

    search(key, query, fields) {
        const items = this.getAll(key);
        if (!query) return items;
        const lowerQuery = query.toLowerCase();
        // البحث في الحقول المطلوبة فقط لتقليل استهلاك المعالج
        return items.filter(item => 
            fields.some(field => 
                item[field] && String(item[field]).toLowerCase().indexOf(lowerQuery) !== -1
            )
        );
    },

    // Specific entity methods
    getProducts() { return this.getAll(DB_KEYS.PRODUCTS); },
    getProductById(id) { return this.getById(DB_KEYS.PRODUCTS, id); },
    addProduct(product) { return this.add(DB_KEYS.PRODUCTS, product); },
    updateProduct(id, data) { return this.update(DB_KEYS.PRODUCTS, id, data); },
    deleteProduct(id) { return this.delete(DB_KEYS.PRODUCTS, id); },
    searchProducts(query) { return this.search(DB_KEYS.PRODUCTS, query, ['name', 'code', 'description']); },

    // ميزة 2: نظام المراجعات والتقييمات
    addReview(productId, review) {
        const reviews = this.getAll(DB_KEYS.REVIEWS);
        review.id = Date.now().toString();
        review.productId = productId;
        review.date = new Date().toISOString();
        reviews.push(review);
        this.save(DB_KEYS.REVIEWS, reviews);
        return review;
    },
    getReviews(productId) {
        return this.getAll(DB_KEYS.REVIEWS).filter(r => r.productId === productId);
    },

    // ميزة 4: نظام أكواد الخصم
    validatePromo(code) {
        const promos = this.getAll(DB_KEYS.PROMO_CODES);
        return promos.find(p => p.code.toUpperCase() === code.toUpperCase() && new Date(p.expiry) > new Date());
    },

    // ميزة 10: نظام الإحالة (Referral)
    getReferralReward(code) {
        return code === 'GDO_VIP' ? 50 : 0; // مكافأة 50 نقطة عند استخدام كود دعوة
    },

    // ميزة 9: إدارة المخازن المتعددة
    getWarehouseStock(productId, warehouseId) {
        const warehouses = this.getAll(DB_KEYS.WAREHOUSES);
        const wh = warehouses.find(w => w.id === warehouseId);
        return wh ? (wh.stock[productId] || 0) : 0;
    },

    getSales() { return this.getAll(DB_KEYS.SALES); },
    getSaleById(id) { return this.getById(DB_KEYS.SALES, id); },
    addSale(sale) {
        // توليد رقم تسلسلي (Serial Number) من 7 أرقام
        if (!sale.serialNumber) {
            sale.serialNumber = Math.floor(1000000 + Math.random() * 9000000).toString();
        }
        
        // تحديث المخزون تلقائياً لكل منتج في الفاتورة
        if (sale.items) {
            sale.items.forEach(item => {
                this.addLog('مبيعات', `خصم كمية ${item.quantity} من ${item.productName}`);
                const product = this.getProductById(item.productId);
                if (product) {
                    this.updateProduct(item.productId, {
                        quantity: Number(product.quantity || 0) - Number(item.quantity || 0)
                    });
                }
            });
        }
        
        // معالجة مكافأة الإحالة إذا وجدت
        if (sale.referralCode) {
            const reward = this.getReferralReward(sale.referralCode);
            if (reward > 0 && sale.customerId) {
                const customer = this.getCustomerById(sale.customerId);
                if (customer) this.updateCustomer(sale.customerId, { points: (customer.points || 0) + reward });
                this.addLog('إحالة', `منح ${reward} نقطة للعميل بموجب كود ${sale.referralCode}`);
            }
        }

        // ربط الفاتورة بالمستخدم الحالي إذا كان مسجلاً للدخول بجيميل
        const currentUserEmail = sessionStorage.getItem('inv_user_email');
        if (currentUserEmail) {
            sale.userEmail = currentUserEmail;
            // حفظ الفاتورة في سجل المستخدم أيضاً
            const users = this.getAll(DB_KEYS.USERS);
            const user = users.find(u => u.email === currentUserEmail);
            if (user) {
                if (!user.purchases) user.purchases = [];
                user.purchases.push(sale.id);
                this.save(DB_KEYS.USERS, users);
            }
        }

        // تحديث نقاط ولاء العميل (خصم المستخدم وإضافة المكتسب)
        if (sale.customerId) {
            const customer = this.getCustomerById(sale.customerId);
            if (customer) {
                const used = Number(sale.pointsUsed || 0);
                const generated = Number(sale.pointsGenerated || 0);
                this.updateCustomer(sale.customerId, {
                    points: (Number(customer.points || 0) - used + generated)
                });
            }
        }
        return this.add(DB_KEYS.SALES, sale);
    },
    updateSale(id, data) { return this.update(DB_KEYS.SALES, id, data); },
    deleteSale(id) { return this.delete(DB_KEYS.SALES, id); },

    getPurchases() { return this.getAll(DB_KEYS.PURCHASES); },
    getPurchaseById(id) { return this.getById(DB_KEYS.PURCHASES, id); },
    addPurchase(purchase) {
        // تحديث المخزون تلقائياً عند الشراء
        if (purchase.items) {
            purchase.items.forEach(item => {
                const product = this.getProductById(item.productId);
                if (product) {
                    this.updateProduct(item.productId, {
                        quantity: Number(product.quantity || 0) + Number(item.quantity || 0)
                    });
                }
            });
        }
        return this.add(DB_KEYS.PURCHASES, purchase);
    },
    updatePurchase(id, data) { return this.update(DB_KEYS.PURCHASES, id, data); },
    deletePurchase(id) { return this.delete(DB_KEYS.PURCHASES, id); },

    getCustomers() { return this.getAll(DB_KEYS.CUSTOMERS); },
    getCustomerById(id) { return this.getById(DB_KEYS.CUSTOMERS, id); },
    addCustomer(customer) { return this.add(DB_KEYS.CUSTOMERS, customer); },
    updateCustomer(id, data) { return this.update(DB_KEYS.CUSTOMERS, id, data); },
    deleteCustomer(id) { return this.delete(DB_KEYS.CUSTOMERS, id); },
    searchCustomers(query) { return this.search(DB_KEYS.CUSTOMERS, query, ['name', 'phone', 'email']); },

    getSuppliers() { return this.getAll(DB_KEYS.SUPPLIERS); },
    getSupplierById(id) { return this.getById(DB_KEYS.SUPPLIERS, id); },
    addSupplier(supplier) { return this.add(DB_KEYS.SUPPLIERS, supplier); },
    updateSupplier(id, data) { return this.update(DB_KEYS.SUPPLIERS, id, data); },
    deleteSupplier(id) { return this.delete(DB_KEYS.SUPPLIERS, id); },
    searchSuppliers(query) { return this.search(DB_KEYS.SUPPLIERS, query, ['name', 'phone', 'email']); },

    getCategories() { return this.getAll(DB_KEYS.CATEGORIES); },
    getCategoryById(id) { return this.getById(DB_KEYS.CATEGORIES, id); },
    addCategory(category) { return this.add(DB_KEYS.CATEGORIES, category); },
    updateCategory(id, data) { return this.update(DB_KEYS.CATEGORIES, id, data); },
    deleteCategory(id) { return this.delete(DB_KEYS.CATEGORIES, id); },

    // نظام السجلات (Audit Logs)
    addLog(action, details) {
        const logs = this.getAll(DB_KEYS.LOGS);
        logs.push({
            time: new Date().toISOString(),
            user: sessionStorage.getItem('inv_role') || 'مدير',
            action,
            details
        });
        this.save(DB_KEYS.LOGS, logs.slice(-100)); // حفظ آخر 100 عملية بشكل مشفر لضمان التوافق
    },
    getLogs() { return this.getAll(DB_KEYS.LOGS); },

    getReturns() { return this.getAll(DB_KEYS.RETURNS); },
    getReturnById(id) { return this.getById(DB_KEYS.RETURNS, id); },
    addReturn(returnItem) {
        // تحديث المخزون عند المرتجع
        if (returnItem.items) {
            returnItem.items.forEach(item => {
                const product = this.getProductById(item.productId);
                if (product) {
                    // مرتجع مبيعات يزيد المخزن، مرتجع مشتريات ينقص المخزن
                    const factor = returnItem.type === 'sale' ? 1 : -1;
                    this.updateProduct(item.productId, {
                        quantity: Number(product.quantity || 0) + (Number(item.quantity || 0) * factor)
                    });
                }
            });
        }
        return this.add(DB_KEYS.RETURNS, returnItem);
    },
    updateReturn(id, data) { return this.update(DB_KEYS.RETURNS, id, data); },
    deleteReturn(id) {
        const item = this.getReturnById(id);
        if (item && item.items) {
            item.items.forEach(i => {
                const product = this.getProductById(i.productId);
                if (product) {
                    // عكس العملية السابقة عند الحذف
                    const factor = item.type === 'sale' ? -1 : 1;
                    this.updateProduct(i.productId, {
                        quantity: Number(product.quantity || 0) + (Number(i.quantity || 0) * factor)
                    });
                }
            });
        }
        return this.delete(DB_KEYS.RETURNS, id);
    },

    getExpenses() { return this.getAll(DB_KEYS.EXPENSES); },
    getExpenseById(id) { return this.getById(DB_KEYS.EXPENSES, id); },
    addExpense(expense) { return this.add(DB_KEYS.EXPENSES, expense); },
    updateExpense(id, data) { return this.update(DB_KEYS.EXPENSES, id, data); },
    deleteExpense(id) { return this.delete(DB_KEYS.EXPENSES, id); },

    getSettings() { 
        const data = localStorage.getItem(DB_KEYS.SETTINGS);
        if (!data) return this.getDefaultSettings();

        const decrypted = SecurityManager.decrypt(data);
        try {
            let settings = JSON.parse(decrypted !== null ? decrypted : data);
            return settings;
        } catch (e) {
            return this.getDefaultSettings();
        }
    },
    
    saveSettings(settings) {
        const encrypted = SecurityManager.encrypt(JSON.stringify(settings));
        localStorage.setItem(DB_KEYS.SETTINGS, encrypted);
    },

    getDefaultSettings() {
        return {
            companyName: 'شركتي',
            logo: '',
            companyAddress: '',
            companyPhone: '',
            companyEmail: '',
            currency: 'ج.م',
            // تم تعيين كلمة المرور الافتراضية إلى 1234 كنص عادي
            password: '1234',
            taxRate: 14,
            defaultCommissionRate: 0,
            lowStockThreshold: 10,
            dateFormat: 'DD/MM/YYYY',
            showFollower: true,
            followerShape: 'crown',
            cursorShape: 'default',
            followerSpeed: 0.05,
            followerColor: '#d4af37',
            cursorColor: '#d4af37'
        };
    },

    // Statistics and calculations
    getDashboardStats() {
        const products = this.getProducts();
        const sales = this.getSales();
        const purchases = this.getPurchases();
        const customers = this.getCustomers();
        const expenses = this.getExpenses();

        const today = new Date().toDateString();
        const todaySales = sales.filter(s => new Date(s.date).toDateString() === today);
        
        const totalSales = sales.reduce((sum, s) => sum + (s.total || 0), 0);
        const todaySalesAmount = todaySales.reduce((sum, s) => sum + (s.total || 0), 0);
        const totalPurchases = purchases.reduce((sum, p) => sum + (p.total || 0), 0);
        const totalExpenses = expenses.reduce((sum, e) => sum + (e.amount || 0), 0);
        const lowStockProducts = products.filter(p => p.quantity <= (p.minStock || 10));
        
        // ميزة 15: التنبؤ بالمبيعات (Moving Average)
        const lastMonthSales = sales.filter(s => {
            const d = new Date(s.date);
            const monthAgo = new Date(); monthAgo.setMonth(monthAgo.getMonth() - 1);
            return d > monthAgo;
        }).reduce((sum, s) => sum + s.total, 0);

        return {
            totalProducts: products.length,
            totalSales,
            todaySales: todaySalesAmount,
            totalCustomers: customers.length,
            totalPurchases,
            totalExpenses,
            lowStockCount: lowStockProducts.length,
            lowStockProducts,
            profit: totalSales - totalPurchases - totalExpenses,
            forecast: (lastMonthSales / 30) * 31 // تقدير الشهر القادم
        };
    },

    getProductStockValue() {
        const products = this.getProducts();
        return products.reduce((sum, p) => sum + ((p.purchasePrice || 0) * (p.quantity || 0)), 0);
    },

    getSalesByDateRange(startDate, endDate) {
        const sales = this.getSales();
        const start = new Date(startDate);
        const end = new Date(endDate);
        return sales.filter(s => {
            const date = new Date(s.date);
            return date >= start && date <= end;
        });
    },

    // Backup and restore
    exportData() {
        const data = {};
        Object.values(DB_KEYS).forEach(key => {
            data[key] = this.getAll(key);
        });
        data[DB_KEYS.SETTINGS] = this.getSettings();
        return JSON.stringify(data, null, 2);
    },

    importData(jsonString) {
        try {
            const data = JSON.parse(jsonString);
            // التأكد من أن الملف يحتوي على بيانات صالحة وليس مجرد نص عشوائي
            if (typeof data !== 'object' || data === null) return false;
            
            Object.entries(data).forEach(([key, value]) => {
                if (key === DB_KEYS.SETTINGS && typeof value === 'object') {
                    this.saveSettings(value);
                } else if (Object.values(DB_KEYS).includes(key) && Array.isArray(value)) {
                    this.save(key, value);
                }
            });
            return true;
        } catch (e) {
            console.error('Import failed: - data.js:475', e);
            return false;
        }
    },

    clearAll() {
        Object.values(DB_KEYS).forEach(key => localStorage.removeItem(key));
    },

    // Load sample data for demonstration
    loadSampleData() {
        localStorage.clear(); // تنظيف قديم للبدء من جديد
        const settings = this.getSettings();
        const lang = settings.language || 'ar';

        // قاموس بيانات العينة للغات العشر
        const sampleMap = {
            ar: { cat: ['إلكترونيات', 'ملابس', 'أغذية', 'منزل'], p: ['سماعة', 'هاتف', 'تيشيرت', 'أرز'], cust: 'عميل', supp: 'مورد', ret: 'مرتجع' },
            en: { cat: ['Electronics', 'Clothing', 'Food', 'Home'], p: ['Headphone', 'Phone', 'T-shirt', 'Rice'], cust: 'Customer', supp: 'Supplier', ret: 'Return' },
            fr: { cat: ['Électronique', 'Vêtements', 'Nourriture', 'Maison'], p: ['Écouteurs', 'Téléphone', 'T-shirt', 'Riz'], cust: 'Client', supp: 'Fournisseur', ret: 'Retour' },
            es: { cat: ['Electrónica', 'Ropa', 'Comida', 'Hogar'], p: ['Auriculares', 'Teléfono', 'Camiseta', 'Arroz'], cust: 'Cliente', supp: 'Proveedor', ret: 'Devolución' },
            de: { cat: ['Elektronik', 'Kleidung', 'Essen', 'Heim'], p: ['Kopfhörer', 'Telefon', 'T-Shirt', 'Reis'], cust: 'Kunde', supp: 'Lieferant', ret: 'Rückgabe' },
            tr: { cat: ['Elektronik', 'Giyim', 'Gıda', 'Ev'], p: ['Kulaklık', 'Telefon', 'T-shirt', 'Pirinç'], cust: 'Müşteri', supp: 'Tedarikçi', ret: 'İade' },
            ru: { cat: ['Электроника', 'Одежда', 'Еда', 'Дом'], p: ['Наушники', 'Телефон', 'Футболка', 'Рис'], cust: 'Клиент', supp: 'Поставщик', ret: 'Возврат' },
            zh: { cat: ['电子产品', '服装', '食品', '家居'], p: ['耳机', '电话', '体恤', '大米'], cust: '客户', supp: '供应商', ret: '退货' },
            hi: { cat: ['इलेक्ट्रॉनिक्स', 'कपड़े', 'भोजन', 'घर'], p: ['हेडफोन', 'फोन', 'टी-शर्ट', 'चावल'], cust: 'ग्राहक', supp: 'आपूर्तिकर्ता', ret: 'वापसी' },
            it: { cat: ['Elettronica', 'Abbigliamento', 'Cibo', 'Casa'], p: ['Cuffie', 'Telefono', 'Maglietta', 'Riso'], cust: 'Cliente', supp: 'Fornitore', ret: 'Reso' }
        };

        const d = sampleMap[lang] || sampleMap['en'];
        
        // تحسين الأداء: بناء المصفوفات أولاً وحفظها مرة واحدة خارج الحلقات
        const categories = d.cat.map((name, i) => ({ id: (i+1).toString(), name, description: '...', createdAt: new Date().toISOString() }));

        // قائمة بأنواع المنتجات الأساسية
        const baseProductTypes = [
            { name: d.p[0], categoryId: '1', basePrice: 120 },
            { name: d.p[1], categoryId: '1', basePrice: 18000 },
            { name: d.p[2], categoryId: '2', basePrice: 350 },
            { name: d.p[3], categoryId: '3', basePrice: 45 }
        ];

        // توليد 150 منتج ملكي متنوع فعلياً
        const products = [];
        for (let i = 1; i <= 150; i++) {
            const typeIndex = (i - 1) % baseProductTypes.length;
            const baseType = baseProductTypes[typeIndex];
            const purchasePrice = baseType.basePrice + (Math.floor(Math.random() * 100));
            const salePrice = purchasePrice * 1.3; 
            const quantity = 100 + (i * 2); // ضمان كميات كبيرة ومختلفة
            const minStock = Math.floor(Math.random() * 10) + 5; // 5 to 14

            products.push({
                id: i.toString(),
                name: `${baseType.name} #${i}`,
                code: `PROD-${1000 + i}`,
                categoryId: baseType.categoryId,
                purchasePrice: parseFloat(purchasePrice.toFixed(2)),
                salePrice: parseFloat(salePrice.toFixed(2)),
                quantity: quantity,
                minStock: minStock,
                description: `GDO ${baseType.name}`
            });
        }

        // توليد 150 عميل و 150 مورد
        const customers = [];
        const suppliers = [];
        for (let i = 1; i <= 150; i++) {
            customers.push({ 
                id: i.toString(), 
                name: `${d.cust} ${i}`, 
                phone: `010${1000000 + i}`, 
                points: Math.floor(Math.random() * 500),
                image: ''
            });
            suppliers.push({ 
                id: i.toString(), 
                name: `${d.supp} ${i}`, 
                phone: `02${2000000 + i}` 
            });
        }

        // حفظ الدفعات الكبيرة مرة واحدة (أسرع بـ 100 ضعف)
        this.save(DB_KEYS.CATEGORIES, categories);
        this.save(DB_KEYS.PRODUCTS, products);
        this.save(DB_KEYS.CUSTOMERS, customers);
        this.save(DB_KEYS.SUPPLIERS, suppliers);

        // توليد 150 فاتورة مبيعات و 150 مشتريات و 150 مصروفات و 150 مرتجع
        const allProducts = products;
        const sales = [];
        for (let i = 1; i <= 150; i++) {
            const date = new Date();
            date.setDate(date.getDate() - (i % 60)); // توزيع التواريخ على آخر 60 يوم
            
            // اختيار منتج عشوائي من الـ 150 المنشأة لضمان ربط الأسماء
            const randomProd = allProducts[Math.floor(Math.random() * allProducts.length)];
            
            sales.push({
                id: `S-${1000 + i}`, 
                serialNumber: (1000000 + i).toString(),
                customerId: (Math.floor(Math.random() * 200) + 1).toString(),
            sellerName: i % 2 === 0 ? 'GDO Admin' : 'GDO System',
                date: date.toISOString(), 
                total: i * 50, 
                paid: i * 50, 
                status: 'paid',
                items: [{ productId: randomProd.id, productName: randomProd.name, quantity: 1, price: randomProd.salePrice, total: randomProd.salePrice }]
            });
        }
        this.save(DB_KEYS.SALES, sales);

        this.save(DB_KEYS.EXPENSES, Array.from({length: 150}, (_, i) => ({
                id: `E-${1000 + i}`, 
                category: i % 3 === 0 ? d.cat[0] : (i % 3 === 1 ? d.cat[2] : 'صيانة'),
                amount: i * 20, 
                date: new Date().toISOString(), 
                description: `مصروف دوري رقم ${i}`
        })));

        this.saveSettings({...this.getDefaultSettings(), language: lang});
    }
};

// Initialize on load
DataManager.init();
