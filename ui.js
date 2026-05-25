/**
 * نظام إدارة المخزون والمبيعات - واجهة المستخدم
 */

const UI = {
    // نظام الترجمة العالمي
    I18N: {
        ar: {
            dashboard: "لوحة تحكم GDO", sales: "المبيعات", purchases: "المشتريات", products: "المنتجات",
            customers: "العملاء", suppliers: "الموردين", settings: "الإعدادات", lang: "اللغة",
            totalSales: "إجمالي المبيعات", profit: "صافي الربح", lowStock: "النواقص", stockValue: "قيمة المخزن",
            expenses: "المصروفات", recentLogs: "آخر العمليات", save: "حفظ", cancel: "إلغاء",
            add: "إضافة", search: "بحث...", edit: "تعديل", delete: "حذف", view: "عرض",
            pos: "نقطة البيع", categories: "التصنيفات", returns: "المرتجعات", reports: "التقارير",
            barcode: "الباركود", name: "الاسم", quantity: "الكمية", price: "السعر", actions: "الإجراءات", image: "الصورة",
            allCats: "كل التصنيفات", productMgmt: "إدارة المنتجات", newProd: "منتج جديد", selectProd: "اختر المنتج",
            unknown: "غير معروف", imgTooLarge: "الصورة كبيرة جداً", accessDenied: "وصول غير مصرح",
            noSales: "لا توجد فواتير", invoiceNum: "رقم الفاتورة", paid: "المدفوع", status: "الحالة",
            seller: "البائع", paidFull: "مدفوعة", partial: "جزئي", address: "العنوان", date: "التاريخ",
            phone: "الهاتف", email: "البريد", password: "كلمة المرور", tax: "الضريبة", purchases: "شراء",
            total: "الإجمالي", net: "الصافي", remaining: "المتبقي", type: "النوع",
            backup: "تصدير", restore: "استيراد", login: "دخول", loginTitle: "GDO Inventory",
            welcome: "أهلاً بك", logout: "خروج", companyName: "اسم المؤسسة", currency: "العملة",
            lowStockThreshold: "حد الطلب", commissionRate: "نسبة العمولة",
            mgmtPurchases: "إدارة المشتريات", newPurchase: "فاتورة شراء جديدة", supplier: "المورد",
            mgmtCustomers: "إدارة العملاء", newCustomer: "عميل جديد", loyaltyPoints: "نقاط الولاء",
            mgmtSuppliers: "إدارة الموردين", newSupplier: "مورد جديد", mgmtCategories: "التصنيفات",
            newCat: "تصنيف جديد", catName: "اسم التصنيف", description: "الوصف",
            mgmtLogs: "سجل عمليات النظام", clear: "مسح", user: "المستخدم", details: "التفاصيل",
            mgmtReturns: "إدارة المرتجعات", newReturn: "مرتجع جديد", returnSale: "مرتجع مبيعات", returnPurchase: "مرتجع مشتريات",
            mgmtExpenses: "إدارة المصروفات", newExpense: "تسجيل مصروف", amount: "المبلغ",
            expenseAnalysis: "تحليل المصروفات", activitySummary: "ملخص النشاط", avgInv: "متوسط الفاتورة",
            profitMargin: "هامش الربح", employeeSales: "مبيعات الموظفين", settleComm: "تسجيل العمولات",
            backupRestore: "النسخ الاحتياطي", exportJSON: "تصدير (JSON)", importJSON: "استيراد",
            appearance: "المظهر", selectCustomer: "اختر العميل", selectSupplier: "اختر المورد",
            financialReports: "التحليلات المالية", updateReport: "تحديث التقرير", 
            sendEmail: "إرسال إيميل", whatsapp: "واتساب", expenseAnalysis: "تحليل المصروفات",
            activitySummary: "ملخص النشاط", employeeSales: "مبيعات الموظفين", settleComm: "تسجيل العمولات",
            confirmDelete: "هل أنت متأكد من الحذف؟", loginWelcome: "تسجيل الدخول للنظام",
            admin: "مدير النظام", cashier: "كاشير مبيعات", warehouse: "أمين مخزن",
            defaultPass: "كلمة المرور الافتراضية", wrongPass: "كلمة المرور غير صحيحة!", notAllowed: "غير مسموح",
            subtotal: "الإجمالي الفرعي", pointsAvailable: "النقاط المتاحة",
            selectProduct: "اختر المنتج",
            highContrast: "التباين العالي",
            mouseSettingsTitle: "✨ تخصيص الماوس والمؤثرات الملكية",
            cursorStyle: "🖱️ شكل الماوس",
            followerStyle: "🔱 شكل الكرة الملاحقة",
            enableFollower: "✨ تفعيل الكرة الملاحقة",
            on: "تشغيل ✅",
            off: "إيقاف ❌",
            followerColor: "🎨 لون الكرة الملاحقة",
            cursorColor: "🎨 لون الماوس",
            darkMode: "الوضع الليلي",
            lightMode: "الوضع النهاري"
        },
        en: {
            dashboard: "Royal Dashboard", sales: "Sales", purchases: "Purchases", products: "Products",
            customers: "Customers", suppliers: "Suppliers", settings: "Settings", lang: "Language",
            totalSales: "Total Sales", profit: "Net Profit", lowStock: "Low Stock", stockValue: "Stock Value",
            expenses: "Expenses", recentLogs: "Recent Activities", save: "Save", cancel: "Cancel",
            add: "Add New", search: "Search...", edit: "Edit", delete: "Delete", view: "View",
            pos: "POS System", categories: "Categories", returns: "Returns", reports: "Reports",
            barcode: "Barcode", name: "Name", quantity: "Qty", price: "Price", actions: "Actions", image: "Image",
            allCats: "All Categories", productMgmt: "Products", newProd: "New Product", selectProd: "Select Product",
            unknown: "Unknown", imgTooLarge: "Image too large", accessDenied: "Access Denied",
            noSales: "No Invoices", invoiceNum: "Invoice #", paid: "Paid", status: "Status",
            seller: "Seller", paidFull: "Paid", partial: "Partial", address: "Address", date: "Date",
            phone: "Phone", email: "Email", password: "Password", tax: "Tax", purchases: "Purchase",
            total: "Total", net: "Net", remaining: "Remaining", type: "Type",
            backup: "Backup", restore: "Restore", login: "Login", loginTitle: "GDO Inventory",
            welcome: "Welcome", logout: "Logout", companyName: "Company Name", currency: "$",
            lowStockThreshold: "Low Stock Alert", commissionRate: "Commission %",
            mgmtPurchases: "Purchases Management", newPurchase: "New Purchase Invoice", supplier: "Supplier",
            mgmtCustomers: "Customers Management", newCustomer: "New Customer", loyaltyPoints: "Loyalty Points",
            mgmtSuppliers: "Suppliers", newSupplier: "New Supplier", mgmtCategories: "Categories",
            newCat: "New Category", catName: "Category Name", description: "Description",
            mgmtLogs: "System Audit Logs", clear: "Clear", user: "User", details: "Details",
            mgmtReturns: "Returns", newReturn: "New Return", returnSale: "Sale Return", returnPurchase: "Purchase Return",
            mgmtExpenses: "Expenses Management", newExpense: "New Expense", amount: "Amount",
            expenseAnalysis: "Expense Analysis", activitySummary: "Activity Summary", avgInv: "Avg. Invoice",
            profitMargin: "Profit Margin", employeeSales: "Employee Sales", settleComm: "Settle Commissions",
            backupRestore: "Backup & Restore", exportJSON: "Export (JSON)", importJSON: "Import",
            appearance: "Theme", selectCustomer: "Select Customer", selectSupplier: "Select Supplier",
            financialReports: "Financial Analytics", updateReport: "Update Report",
            sendEmail: "Send Email", whatsapp: "WhatsApp", expenseAnalysis: "Expense Analysis",
            activitySummary: "Activity Summary", employeeSales: "Employee Sales", settleComm: "Settle Commissions",
            confirmDelete: "Are you sure you want to delete?", loginWelcome: "System Login",
            admin: "Admin", cashier: "Cashier", warehouse: "Warehouse Manager",
            defaultPass: "Default Password", wrongPass: "Wrong Password!", notAllowed: "Not Allowed",
            subtotal: "Subtotal", pointsAvailable: "Points Available",
            selectProduct: "Select Product",
            highContrast: "High Contrast",
            mouseSettingsTitle: "✨ Royal Mouse & Effects",
            cursorStyle: "🖱️ Cursor Style",
            followerStyle: "🔱 Follower Shape",
            enableFollower: "✨ Enable Follower",
            on: "On ✅",
            off: "Off ❌",
            followerColor: "🎨 Ball Color",
            cursorColor: "🎨 Cursor Color",
            darkMode: "Dark Mode",
            lightMode: "Light Mode"
        },
        fr: {
            dashboard: "Tableau de Bord", sales: "Ventes", purchases: "Achats", products: "Produits",
            customers: "Clients", suppliers: "Fournisseurs", settings: "Paramètres", lang: "Langue",
            totalSales: "Total des Ventes", profit: "Bénéfice Net", lowStock: "Stock Faible", stockValue: "Valeur du Stock",
            expenses: "Dépenses", recentLogs: "Activités Récentes", save: "Enregistrer", cancel: "Annuler",
            add: "Ajouter", search: "Chercher...", edit: "Modifier", delete: "Supprimer", view: "Voir",
            pos: "Point de Vente", categories: "Catégories", returns: "Retours", reports: "Rapports",
            barcode: "Code-barres", name: "Nom", quantity: "Qté", price: "Prix", actions: "Actions", image: "Image",
            allCats: "Toutes Catégories", productMgmt: "Produits", newProd: "Nouveau Produit", selectProd: "Choisir Produit",
            unknown: "Inconnu", imgTooLarge: "Image trop grande", accessDenied: "Accès refusé",
            noSales: "Pas de factures", invoiceNum: "Facture #", paid: "Payé", status: "Statut",
            seller: "Vendeur", paidFull: "Payé", partial: "Partiel", address: "Adresse", date: "Date",
            phone: "Téléphone", email: "Email", password: "Mot de passe", tax: "Taxe", purchases: "Achat",
            total: "Total", net: "Net", remaining: "Restant", type: "Type",
            backup: "Sauvegarde", restore: "Restaurer", login: "Connexion", loginTitle: "Inventaire Royal",
            welcome: "Bienvenue", logout: "Déconnexion", companyName: "Nom de l'entreprise", currency: "Devise",
            lowStockThreshold: "Alerte de stock", commissionRate: "Commission %",
            mgmtPurchases: "Gestion des Achats", newPurchase: "Nouvelle Facture d'Achat", supplier: "Fournisseur",
            mgmtCustomers: "Gestion des Clients", newCustomer: "Nouveau Client", loyaltyPoints: "Points de Fidélité",
            mgmtSuppliers: "Gestion des Fournisseurs", newSupplier: "Nouveau Fournisseur", mgmtCategories: "Catégories",
            newCat: "Nouvelle Catégorie", catName: "Nom de la Catégorie", description: "Description",
            mgmtLogs: "Journaux d'Audit", clear: "Effacer", user: "Utilisateur", details: "Détails",
            mgmtReturns: "Gestion des Retours", newReturn: "Nouveau Retour", returnSale: "Retour Vente", returnPurchase: "Retour Achat",
            mgmtExpenses: "Gestion des Dépenses", newExpense: "Nouvelle Dépense", amount: "Montant",
            expenseAnalysis: "Analyse des Dépenses", activitySummary: "Résumé d'Activité", avgInv: "Facture Moy.",
            profitMargin: "Marge de Profit", employeeSales: "Ventes Employés", settleComm: "Régler Commissions",
            backupRestore: "Sauvegarde", exportJSON: "Exporter (JSON)", importJSON: "Importer",
            appearance: "Thème", selectCustomer: "Choisir Client", selectSupplier: "Choisir Fournisseur",
            financialReports: "Analyses Financières", updateReport: "Mettre à jour",
            sendEmail: "Envoyer un e-mail", whatsapp: "WhatsApp", expenseAnalysis: "Analyse des Dépenses",
            activitySummary: "Résumé d'Activité", employeeSales: "Ventes des Employés", settleComm: "Régler Commissions",
            confirmDelete: "Êtes-vous sûr de vouloir supprimer ?", loginWelcome: "Connexion Système",
            admin: "Administrateur", cashier: "Caissier", warehouse: "Magasiner",
            defaultPass: "Mot de passe par défaut", wrongPass: "Mot de passe incorrect!", notAllowed: "Non autorisé",
            subtotal: "Sous-total", pointsAvailable: "Points Disponibles",
            selectProduct: "Choisir Produit",
            highContrast: "Contraste Élevé",
            darkMode: "Mode Sombre",
            lightMode: "Mode Clair"
        },
        hi: {
            dashboard: "डैशबोर्ड", sales: "बिक्री", purchases: "खरीद", products: "उत्पाद",
            customers: "ग्राहक", suppliers: "आपूर्तिकर्ता", settings: "सेटिंग्स", lang: "भाषा",
            totalSales: "कुल बिक्री", profit: "लाभ", lowStock: "कम स्टॉक", stockValue: "स्टॉक मूल्य",
            expenses: "खर्च", recentLogs: "हाल के लॉग", save: "सहेजें", cancel: "रद्द करें",
            add: "जोड़ें", search: "खोजें...", edit: "संपादित करें", delete: "हटाएं", view: "देखें",
            pos: "बिक्री केंद्र", categories: "श्रेणियां", returns: "वापसी", reports: "रिपोर्ट",
            barcode: "बारकोड", name: "नाम", quantity: "मात्रा", price: "कीमत", actions: "कार्रवाई",
            allCats: "सभी श्रेणियां", productMgmt: "उत्पाद प्रबंधन", newProd: "नया उत्पाद",
            unknown: "अज्ञात", imgTooLarge: "छवि बहुत बड़ी है", accessDenied: "पहुँच वर्जित",
            noSales: "कोई बिक्री नहीं", invoiceNum: "बीजक संख्या", paid: "भुगतान किया", status: "स्थिति",
            seller: "विक्रेता", paidFull: "पूर्ण भुगतान", partial: "आंशिक", address: "पता",
            phone: "फ़ोन", email: "ईमेल", password: "पासवर्ड", tax: "कर",
            backup: "बैकअप", restore: "पुनर्स्थापित करें", login: "लॉगिन", loginTitle: "रॉयल इन्वेंटरी",
            welcome: "स्वागत है", logout: "लॉग आउट", companyName: "कंपनी का नाम", currency: "मुद्रा",
            lowStockThreshold: "न्यूनतम स्टॉक", commissionRate: "कमीशन दर",
            mgmtPurchases: "खरीद प्रबंधन", newPurchase: "नया खरीद बीजक", supplier: "आपूर्तिकर्ता",
            mgmtCustomers: "ग्राहक प्रबंधन", newCustomer: "नया ग्राहक", loyaltyPoints: "लॉयल्टी पॉइंट्स",
            mgmtSuppliers: "आपूर्तिकर्ता प्रबंधन", newSupplier: "नया आपूर्तिकर्ता", mgmtCategories: "श्रेणियां",
            newCat: "नई श्रेणी", catName: "श्रेणी का नाम", description: "विवरण",
            mgmtLogs: "ऑडिट लॉग", clear: "साफ़ करें", user: "उपयोगकर्ता", details: "विवरण",
            mgmtReturns: "वापसी प्रबंधन", newReturn: "नई वापसी", type: "प्रकार",
            mgmtExpenses: "खर्च प्रबंधन", newExpense: "नया खर्च", amount: "राशि",
            financialReports: "वित्तीय विश्लेषण", updateReport: "अपडेट करें",
            sendEmail: "ईमेल भेजें", whatsapp: "व्हाट्सएप", expenseAnalysis: "खर्च विश्लेषण",
            activitySummary: "गतिविधि सारांश", employeeSales: "कर्मचारी बिक्री", settleComm: "कमीशन दर्ज करें",
            confirmDelete: "क्या आप वाकई हटाना चाहते हैं?", loginWelcome: "सिस्टम लॉगिन",
            admin: "व्यवस्थापक", cashier: "कैशियर", warehouse: "स्टोरकीपर",
            defaultPass: "डिफ़ॉल्ट पासवर्ड", wrongPass: "गलत पासवर्ड!",
            subtotal: "उप-योग", remaining: "शेष", pointsAvailable: "उपलब्ध अंक",
            selectCustomer: "ग्राहक चुनें", selectSupplier: "आपूर्तिकर्ता चुनें", selectProduct: "उत्पाद चुनें",
            highContrast: "उच्च कंट्रास्ट", darkMode: "डार्क मोड", lightMode: "लाइट मोड"
        },
        it: {
            dashboard: "Cruscotto", sales: "Vendite", purchases: "Acquisti", products: "Prodotti",
            customers: "Clienti", suppliers: "Fornitori", settings: "Impostazioni", lang: "Lingua",
            totalSales: "Vendite Totali", profit: "Profitto", lowStock: "Scorte Basse", stockValue: "Valore Magazzino",
            expenses: "Spese", recentLogs: "Log Recenti", save: "Salva", cancel: "Annulla",
            add: "Aggiungi", search: "Cerca...", edit: "Modifica", delete: "Elimina", view: "Visualizza",
            pos: "Punto Vendita", categories: "Categorie", returns: "Resi", reports: "Rapporti",
            barcode: "Codice a barre", name: "Nome", quantity: "Quantità", price: "Prezzo", actions: "Azioni",
            allCats: "Tutte le categorie", productMgmt: "Gestione Prodotti", newProd: "Nuovo Prodotto",
            unknown: "Sconosciuto", imgTooLarge: "Immagine troppo grande", accessDenied: "Accesso negato",
            noSales: "Nessuna vendita", invoiceNum: "Fattura n.", paid: "Pagato", status: "Stato",
            seller: "Venditore", paidFull: "Pagato", partial: "Parziale", address: "Indirizzo",
            phone: "Telefono", email: "Email", password: "Password", tax: "Tasse",
            backup: "Backup", restore: "Ripristina", login: "Login", loginTitle: "Inventario Reale",
            welcome: "Benvenuto", logout: "Esci", companyName: "Nome Azienda", currency: "€",
            lowStockThreshold: "Soglia scorte", commissionRate: "Tasso commissione",
            mgmtPurchases: "Gestione Acquisti", newPurchase: "Nuovo Acquisto", supplier: "Fornitore",
            mgmtCustomers: "Gestione Clienti", newCustomer: "Nuovo Cliente", loyaltyPoints: "Punti Fedeltà",
            mgmtSuppliers: "Gestione Fornitori", newSupplier: "Nuovo Fornitore", mgmtCategories: "Categorie",
            newCat: "Nuova Categoria", catName: "Nome Categoria", description: "Descrizione",
            mgmtLogs: "Log di Audit", clear: "Cancella", user: "Utente", details: "Dettagli",
            mgmtReturns: "Gestione Resi", newReturn: "Nuovo Reso", type: "Tipo",
            mgmtExpenses: "Gestione Spese", newExpense: "Nuova Spesa", amount: "Importo",
            financialReports: "Rapporti Finanziari", updateReport: "Aggiorna Rapporto",
            sendEmail: "Invia Email", whatsapp: "WhatsApp", expenseAnalysis: "Analisi Spese",
            activitySummary: "Riepilogo Attività", employeeSales: "Vendite Dipendenti", settleComm: "Commissioni",
            confirmDelete: "Sei sicuro di voler eliminare?", loginWelcome: "Accesso al sistema",
            admin: "Amministratore", cashier: "Cassiere", warehouse: "Magazziniere",
            defaultPass: "Password predefinita", wrongPass: "Password errata!",
            subtotal: "Subtotale", remaining: "Rimanente", pointsAvailable: "Punti disponibili",
            selectCustomer: "Seleziona Cliente", selectSupplier: "Seleziona Fornitore", selectProduct: "Seleziona Prodotto",
            highContrast: "Alto Contrasto", darkMode: "Modalità Scura", lightMode: "Modalità Chiara"
        },
        es: {
            dashboard: "Panel Real", sales: "Ventas", purchases: "Compras", products: "Productos",
            customers: "Clientes", suppliers: "Proveedores", settings: "Ajustes", lang: "Idioma",
            totalSales: "Ventas Totales", profit: "Beneficio Neto", lowStock: "Stock Bajo", stockValue: "Valor de Almacén",
            expenses: "Gastos", recentLogs: "Actividades Recientes", save: "Guardar", cancel: "Cancelar",
            add: "Añadir", search: "Buscar...", edit: "Editar", delete: "Eliminar", view: "Ver",
            pos: "Venta POS", categories: "Categorías", returns: "Devoluciones", reports: "Informes",
            barcode: "Código", name: "Nombre", quantity: "Cant", price: "Precio", actions: "Acciones",
            allCats: "Todas las Categorías", productMgmt: "Gestión de Productos", newProd: "Nuevo Producto",
            unknown: "Desconocido", imgTooLarge: "Imagen muy grande", accessDenied: "Acceso denegado",
            noSales: "Sin facturas", invoiceNum: "Factura #", paid: "Pagado", status: "Estado",
            seller: "Vendedor", paidFull: "Pagado", partial: "Parcial", address: "Dirección",
            phone: "Teléfono", email: "Correo", password: "Contraseña", tax: "Impuesto",
            backup: "Respaldo", restore: "Restaurar", login: "Entrar", loginTitle: "Inventario Real",
            welcome: "Bienvenido", logout: "Salir", companyName: "Empresa", currency: "Moneda",
            lowStockThreshold: "Alerta Stock", commissionRate: "Comisión %",
            highContrast: "Alto Contraste",
            darkMode: "Modo Oscuro",
            lightMode: "Modo Claro"
        },
        de: {
            dashboard: "Königliches Dashboard", sales: "Verkäufe", purchases: "Einkäufe", products: "Produkte",
            customers: "Kunden", suppliers: "Lieferanten", settings: "Einstellungen", lang: "Sprache",
            totalSales: "Gesamtumsatz", profit: "Nettogewinn", lowStock: "Niedriger Bestand", stockValue: "Lagerwert",
            expenses: "Ausgaben", recentLogs: "Letzte Aktivitäten", save: "Speichern", cancel: "Abbrechen",
            add: "Hinzufügen", search: "Suchen...", edit: "Bearbeiten", delete: "Löschen", view: "Ansehen",
            pos: "Kassensystem", categories: "Kategorien", returns: "Retouren", reports: "Berichte",
            barcode: "Barcode", name: "Name", quantity: "Menge", price: "Preis", actions: "Aktionen",
            allCats: "Alle Kategorien", productMgmt: "Produktverwaltung", newProd: "Neues Produkt",
            unknown: "Unbekannt", imgTooLarge: "Bild zu groß", accessDenied: "Zugriff verweigert",
            noSales: "Keine Rechnungen", invoiceNum: "Rechnung #", paid: "Bezahlt", status: "Status",
            seller: "Verkäufer", paidFull: "Bezahlt", partial: "Teilweise", address: "Adresse",
            phone: "Telefon", email: "E-Mail", password: "Passwort", tax: "Steuer",
            backup: "Sicherung", restore: "Wiederherstellen", login: "Login", loginTitle: "Königlicher Bestand",
            welcome: "Willkommen", logout: "Abmelden", companyName: "Firma", currency: "Währung",
            lowStockThreshold: "Bestandswarnung", commissionRate: "Provision %",
            highContrast: "Hoher Kontrast",
            darkMode: "Dunkelmodus",
            lightMode: "Lichtmodus"
        },
        tr: {
            dashboard: "Kraliyet Paneli", sales: "Satışlar", purchases: "Alımlar", products: "Ürünler",
            customers: "Müşteriler", suppliers: "Tedarikçiler", settings: "Ayarlar", lang: "Dil",
            totalSales: "Toplam Satış", profit: "Net Kar", lowStock: "Düşük Stok", stockValue: "Stok Değeri",
            expenses: "Giderler", recentLogs: "Son İşlemler", save: "Kaydet", cancel: "İptal",
            add: "Ekle", search: "Ara...", edit: "Düzenle", delete: "Sil", view: "Görüntüle",
            pos: "Satış Noktası", categories: "Kategoriler", returns: "İadeler", reports: "Raporlar",
            barcode: "Barkod", name: "Ad", quantity: "Adet", price: "Fiyat", actions: "İşlemler",
            allCats: "Tüm Kategoriler", productMgmt: "Ürün Yönetimi", newProd: "Yeni Ürün",
            unknown: "Bilinmeyen", imgTooLarge: "Resim çok büyük", accessDenied: "Yetki yok",
            noSales: "Fatura yok", invoiceNum: "Fatura #", paid: "Ödenen", status: "Durum",
            seller: "Satıcı", paidFull: "Ödendi", partial: "Kısmi", address: "Adres",
            phone: "Telefon", email: "E-posta", password: "Şifre", tax: "Vergi",
            backup: "Yedekle", restore: "Yükle", login: "Giriş", loginTitle: "Kraliyet Envanteri",
            welcome: "Hoş geldiniz", logout: "Çıkış", companyName: "Şirket Adı", currency: "Para Birimi",
            lowStockThreshold: "Stok Uyarısı", commissionRate: "Komisyon %",
            highContrast: "Yüksek Kontrast",
            darkMode: "Karanlık Mod",
            lightMode: "Aydınlık Mod"
        },
        ru: {
            dashboard: "Королевская панель", sales: "Продажи", purchases: "Закупки", products: "Товары",
            customers: "Клиенты", suppliers: "Поставщики", settings: "Настройки", lang: "Язык",
            totalSales: "Общие продажи", profit: "Чистая прибыль", lowStock: "Мало на складе", stockValue: "Стоимость склада",
            expenses: "Расходы", recentLogs: "Последние действия", save: "Сохранить", cancel: "Отмена",
            add: "Добавить", search: "Поиск...", edit: "Изменить", delete: "Удалить", view: "Смотреть",
            pos: "Торговая точка", categories: "Категории", returns: "Возвраты", reports: "Отчеты",
            barcode: "Штрих-код", name: "Имя", quantity: "Кол-во", price: "Цена", actions: "Действия",
            allCats: "Все категории", productMgmt: "Товары", newProd: "Новый товар",
            unknown: "Неизвестно", imgTooLarge: "Фото слишком большое", accessDenied: "Нет доступа",
            noSales: "Нет счетов", invoiceNum: "Счет №", paid: "Оплачено", status: "Статус",
            seller: "Продавец", paidFull: "Оплачено", partial: "Частично", address: "Адрес",
            phone: "Телефон", email: "Почта", password: "Пароль", tax: "Налог",
            backup: "Резерв", restore: "Восстановить", login: "Войти", loginTitle: "Склад Короля",
            welcome: "Добро пожаловать", logout: "Выйти", companyName: "Компания", currency: "Валюта",
            lowStockThreshold: "Порог запасов", commissionRate: "Комиссия %",
            highContrast: "Высокий контраст",
            darkMode: "Темный режим",
            lightMode: "Светлый режим"
        },
        zh: {
            dashboard: "皇家仪表板", sales: "销售", purchases: "采购", products: "产品",
            customers: "客户", suppliers: "供应商", settings: "设置", lang: "语言",
            totalSales: "总销售额", profit: "净利润", lowStock: "库存不足", stockValue: "库存价值",
            expenses: "费用", recentLogs: "近期活动", save: "保存", cancel: "取消",
            add: "新增", search: "搜索...", edit: "编辑", delete: "删除", view: "查看",
            pos: "销售终端", categories: "类别", returns: "退货", reports: "报告",
            barcode: "条码", name: "名称", quantity: "数量", price: "价格", actions: "操作",
            allCats: "所有类别", productMgmt: "产品管理", newProd: "新产品",
            unknown: "未知", imgTooLarge: "图片太大", accessDenied: "访问被拒绝",
            noSales: "无发票", invoiceNum: "订单号", paid: "已付", status: "状态",
            seller: "销售员", paidFull: "已结清", partial: "部分付款", address: "地址",
            phone: "电话", email: "电子邮件", password: "密码", tax: "税率",
            backup: "备份", restore: "恢复", login: "登录", loginTitle: "皇家仓库",
            welcome: "欢迎", logout: "登出", companyName: "公司名称", currency: "货币",
            lowStockThreshold: "库存预警", commissionRate: "佣金 %",
            highContrast: "高对比度",
            darkMode: "深色模式",
            lightMode: "浅色模式"
        }
    },

    // دالة جلب النص المترجم
    t(key) {
        const lang = DataManager.getSettings().language || 'ar';
        return this.I18N[lang][key] || key;
    },

    // تطبيق اتجاه الصفحة واللغة
    al() {
        const lang = DataManager.getSettings().language || 'ar';
        const ltrLangs = ['en', 'fr', 'es', 'de', 'tr', 'ru', 'zh'];
        document.documentElement.lang = lang;
        document.documentElement.dir = ltrLangs.includes(lang) ? 'ltr' : 'rtl';
        // تحديث نصوص القائمة الجانبية إذا كانت موجودة في الـ DOM
        document.querySelectorAll('.nav-link').forEach(link => {
            const page = link.getAttribute('data-page');
            if (page && this.I18N[lang][page]) {
                const span = link.querySelector('span:last-child');
                if (span) span.textContent = this.I18N[lang][page];
            }
        });
    },

    // تهيئة الواجهة
    init() {
        this.lt(); // تحميل الثيم المفضل عند بدء التشغيل
        this.it(); // إضافة تأثيرات الانتقال السلس
        this.applyContrast(); // تطبيق وضع التباين
        this.al(); // تطبيق اللغة والاتجاه
        this.showPage('dashboard');
        this.initCursorSettings(); // تهيئة الماوس والكرة
        this.ssb(); // إعداد زر التبديل للقائمة الجانبية
        this.updateDate();
        setInterval(() => this.updateDate(), 1000);
        // مصفوفة مؤقتة للأصناف داخل الفاتورة الحالية
        this.tempItems = [];
        // إعدادات الكرة الملاحقة
        this.mX = 0; this.mY = 0;
        this.fX = 0; this.fY = 0;
        // تحديد الدور الحالي من الجلسة
        this.role = sessionStorage.getItem('inv_role') || 'admin';
    },

    // إعداد القائمة الجانبية للهاتف
    ssb() {
        if (!document.querySelector('.sidebar-overlay')) {
            const o = document.createElement('div');
            o.className = 'sidebar-overlay';
            o.onclick = () => this.tsb();
            document.body.appendChild(o);
        }
        const tb = document.querySelector('.top-bar');
        if (tb && !document.querySelector('.menu-toggle')) {
            const btn = document.createElement('button');
            btn.className = 'menu-toggle';
            btn.innerHTML = '☰';
            btn.onclick = (e) => { e.preventDefault(); this.tsb(); };
            tb.prepend(btn);
        }
    },

    // تبديل ظهور القائمة الجانبية
    tsb() {
        const sidebar = document.querySelector('.sidebar');
        const overlay = document.querySelector('.sidebar-overlay');
        const btn = document.querySelector('.menu-toggle');

        sidebar?.classList.toggle('active');
        overlay?.classList.toggle('active');
        if (btn) {
            btn.classList.toggle('active');
            btn.innerHTML = sidebar?.classList.contains('active') ? '✕' : '☰';
        }
    },

    // دالة لتأمين النصوص ومنع حقن الأكواد الضارة (XSS Protection)
    e(s) {
        if (s === null || s === undefined || s === '') return `<span style="opacity:0.5">${this.t('unknown')}</span>`;
        return String(s)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#039;');
    },

    // دالة لتبديل رؤية كلمة المرور
    tp(id) {
        const input = document.getElementById(id);
        if (input) {
            input.type = input.type === 'password' ? 'text' : 'password';
        }
    },

    // تهيئة نظام الماوس والكرة الملاحقة
    initCursorSettings() {
        const s = DataManager.getSettings();
        const fColor = s.followerColor || '#d4af37';
        const cColor = s.cursorColor || '#d4af37';
        const encodedCColor = encodeURIComponent(cColor);

        // تطبيق الألوان عبر متغيرات CSS
        document.body.style.setProperty('--custom-follower-color', fColor);
        document.body.style.setProperty('--custom-cursor-color', cColor);
        document.body.setAttribute('data-cursor', s.cursorShape || 'default');

        // تحديث أنماط الماوس ديناميكياً لتشمل اللون المختار
        let styleTag = document.getElementById('dynamic-cursor-style');
        if (!styleTag) {
            styleTag = document.createElement('style');
            styleTag.id = 'dynamic-cursor-style';
            document.head.appendChild(styleTag);
        }
        
        styleTag.textContent = `
            body { cursor: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="${encodedCColor}" stroke="black" stroke-width="0.5"><path d="M5.5 3.21l.06 17.6c0 .44.53.66.84.34l4.84-4.83 3.06 7.44c.13.29.46.43.76.31l2.36-.97c.3-.12.44-.46.32-.76l-3.04-7.4 6.36-.1c.32 0 .48-.39.25-.61L6.35 2.85a.5.5 0 0 0-.85.36z"/></svg>'), auto !important; }
            button, a, .btn, .nav-link, select { cursor: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="${encodedCColor}" stroke="black" stroke-width="0.5"><path d="M12 2l2.4 7.4h7.6l-6 4.4 2.4 7.4-6.4-4.6-6.4 4.6 2.4-7.4-6-4.4h7.6z"/></svg>'), pointer !important; }
            body[data-cursor="gold"] { cursor: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="${encodedCColor}"><path d="M7 2l12 11.2l-5.8 0.8l3.3 7.5l-2.1 1l-3.3-7.5l-4.1 4z"/></svg>'), auto !important; }
            body[data-cursor="royal"] { cursor: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="${encodedCColor}"><path d="M12 2L4.5 20.29L5.21 21L12 18L18.79 21L19.5 20.29L12 2Z"/></svg>'), auto !important; }
            body[data-cursor="diamond"] { cursor: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="${encodedCColor}"><path d="M12 2L2 12L12 22L22 12L12 2Z"/></svg>'), auto !important; }
            body[data-cursor="neon"] { cursor: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="${encodedCColor}"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>'), auto !important; }
            body[data-cursor="galaxy"] { cursor: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="${encodedCColor}"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>'), auto !important; }
            body[data-cursor="sword"] { cursor: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="${encodedCColor}"><path d="M21 3L3 21l2 2l4-4l4 4l2-2l-4-4l11-11V3z"/></svg>'), auto !important; }
            body[data-cursor="wand"] { cursor: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="${encodedCColor}"><path d="M13.13 14.56l-1.43-1.43L3 21.86L2.14 21L10.87 12.27l-1.43-1.43L11.56 8.71l1.43 1.43l3.29-3.29l-1.43-1.43l2.12-2.12l4.24 4.24l-2.12 2.12l-1.43-1.43l-3.29 3.29l1.43 1.43l-2.85 2.85z"/></svg>'), auto !important; }
            body[data-cursor="default"] { cursor: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="${encodedCColor}" stroke="black" stroke-width="0.5"><path d="M5.5 3.21l.06 17.6c0 .44.53.66.84.34l4.84-4.83 3.06 7.44c.13.29.46.43.76.31l2.36-.97c.3-.12.44-.46.32-.76l-3.04-7.4 6.36-.1c.32 0 .48-.39.25-.61L6.35 2.85a.5.5 0 0 0-.85.36z"/></svg>'), auto !important; }
        `;
        
        if (s.showFollower) {
            if (!document.getElementById('follower')) {
                const f = document.createElement('div');
                f.id = 'follower';
                f.className = `follower-${s.followerShape || 'crown'}`;
                document.body.appendChild(f);
                
                // إضافة قطع الذيل (Tail)
                for(let i=0; i<12; i++) {
                    const t = document.createElement('div');
                    t.className = 'follower-tail';
                    document.body.appendChild(t);
                }
            }
            
            this.history = [];
            document.onmousemove = (e) => {
                this.mX = e.clientX;
                this.mY = e.clientY;
            };
            
            const animate = () => {
                const speed = s.followerSpeed || 0.1;
                this.fX += (this.mX - this.fX) * speed;
                this.fY += (this.mY - this.fY) * speed;
                
                this.history.unshift({x: this.fX, y: this.fY});
                if (this.history.length > 50) this.history.pop();

                const follower = document.getElementById('follower');
                if (follower) {
                    follower.style.transform = `translate3d(${this.fX}px, ${this.fY}px, 0) translate(-50%, -50%)`;
                    
                    const tails = document.querySelectorAll('.follower-tail');
                    tails.forEach((t, i) => {
                        const posIdx = (i + 1) * 3;
                        const pos = this.history[posIdx] || this.history[this.history.length - 1];
                        if (pos) {
                            t.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%) scale(${1 - (i / tails.length)})`;
                            t.style.opacity = (0.7 - (i / tails.length)).toString();
                        }
                    });
                }
                requestAnimationFrame(animate);
            };
            animate();
        } else {
            const f = document.getElementById('follower');
            if (f) f.remove();
            document.querySelectorAll('.follower-tail').forEach(t => t.remove());
        }
    },

    // عرض صورة المنتج بملاء الشاشة
    vpi(src, title = '') {
        const overlay = document.createElement('div');
        overlay.style = "position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.9); z-index:9999; display:flex; flex-direction:column; align-items:center; justify-content:center; cursor:zoom-out;";
        overlay.innerHTML = `
            <img src="${src}" style="max-width:90%; max-height:85%; border:2px solid #d4af37; box-shadow:0 0 50px rgba(212,175,55,0.5); margin-bottom: 20px; transition: transform 0.3s;">
            ${title ? `<h2 style="color:#d4af37; font-family:'Cairo'; text-shadow:0 0 10px rgba(0,0,0,0.5);">${this.e(title)}</h2>` : ''}
        `;
        overlay.onclick = () => overlay.remove();
        document.body.appendChild(overlay);
    },

    // معالجة معاينة الشعار عند الرفع
    ulp(e) {
        const file = e.target.files[0];
        if (!file) return;
        if (file.size > 1024 * 1024 * 1024) { // تم رفع الحد لـ 1 جيجا برمجياً
            this.st(this.t('imgTooLarge'), 'error');
            e.target.value = '';
            return;
        }
        const reader = new FileReader();
        reader.onload = (ev) => {
            const dataUrl = ev.target.result;
            document.getElementById('logoData').value = dataUrl;
            const preview = document.getElementById('logoPreview');
            if (preview) preview.innerHTML = `<img src="${dataUrl}" style="height: 50px; border-radius: 4px; border: 1px solid var(--border-color); margin-top: 5px;">`;
        };
        reader.readAsDataURL(file);
    },

    // حذف الشعار من المعاينة قبل الحفظ
    rlp() {
        const logoData = document.getElementById('logoData');
        const preview = document.getElementById('logoPreview');
        const input = document.getElementById('companyLogoInput');
        if (logoData) logoData.value = '';
        if (preview) preview.innerHTML = '';
        if (input) input.value = '';
    },

    // معالجة معاينة صورة المنتج عند الرفع
    upip(e) {
        const file = e.target.files[0];
        if (!file) return;
        if (file.size > 1024 * 1024 * 1024) {
            this.st(this.t('imgTooLarge'), 'error');
            e.target.value = '';
            return;
        }
        const reader = new FileReader();
        reader.onload = (ev) => {
            const dataUrl = ev.target.result;
            document.getElementById('prodImageData').value = dataUrl;
            const preview = document.getElementById('prodImagePreview');
            if (preview) preview.innerHTML = `<img src="${dataUrl}" style="height: 60px; border-radius: 4px; border: 1px solid var(--border-color); margin-top: 5px;">`;
        };
        reader.readAsDataURL(file);
    },

    // معالجة معاينة صورة العميل عند الرفع
    ucip(e) {
        const file = e.target.files[0];
        if (!file) return;
        if (file.size > 1024 * 1024 * 1024) {
            this.st(this.t('imgTooLarge'), 'error');
            e.target.value = '';
            return;
        }
        const reader = new FileReader();
        reader.onload = (ev) => {
            const dataUrl = ev.target.result;
            document.getElementById('custImageData').value = dataUrl;
            const preview = document.getElementById('custImagePreview');
            if (preview) preview.innerHTML = `<img src="${dataUrl}" style="height: 60px; width: 60px; object-fit: cover; border-radius: 50%; border: 1px solid var(--border-color);">`;
        };
        reader.readAsDataURL(file);
    },

    // تنقل بين الصفحات
    showPage(page, p1 = null, p2 = null) {
        const container = document.getElementById('contentArea');
        if (!container) return;

        // إغلاق القائمة الجانبية في الهاتف عند اختيار صفحة
        if (window.innerWidth <= 992) {
            const sidebar = document.querySelector('.sidebar');
            if (sidebar && sidebar.classList.contains('active')) this.tsb();
        }

        // إضافة تأثير الاختفاء التدريجي قبل تغيير المحتوى
        container.style.opacity = '0';
        container.style.transform = 'translateY(10px)';

        // تحديث القائمة الجانبية (Active class)
        const links = document.querySelectorAll('.nav-link');
        links.forEach(link => {
            if (link.getAttribute('data-page') === page) link.classList.add('active');
            else link.classList.remove('active');
        });

        // نظام الصلاحيات: تقييد الوصول لبعض الصفحات
        if (this.role === 'cashier' && !['pos', 'sales', 'customers', 'dashboard'].includes(page)) return this.st(this.t('accessDenied'), 'error');
        if (this.role === 'warehouse' && !['products', 'purchases', 'suppliers', 'categories', 'dashboard'].includes(page)) return this.st(this.t('accessDenied'), 'error');

        switch (page) {
            case 'dashboard':
                container.innerHTML = this.rd(); 
                this.initDashboardCharts(); // تشغيل الرسم البياني فوراً
                break;
            case 'pos': container.innerHTML = this.rpos(); break;
            case 'products': container.innerHTML = this.rp('', p1 === 'lowStock'); break; 
            case 'sales':
                if(this.role === 'warehouse') return this.st(this.t('notAllowed'), 'error');
                container.innerHTML = this.rs(p1, p2); // p1 = startDate, p2 = endDate
                break;
            case 'purchases': container.innerHTML = this.rpur(); break;
            case 'customers': container.innerHTML = this.rc(); break;
            case 'suppliers': container.innerHTML = this.rsup(); break;
            case 'categories': container.innerHTML = this.rcat(); break;
            case 'returns': container.innerHTML = this.rr(); break;
            case 'expenses': container.innerHTML = this.re(); break;
            case 'reports': container.innerHTML = this.rrep(); break;
            case 'settings': container.innerHTML = this.rset(); break;
            case 'logs': container.innerHTML = this.rlg(p1); break; // إضافة صفحة السجلات مع دعم الفلتر
        }

        // إظهار المحتوى الجديد بسلاسة
        setTimeout(() => {
            container.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
            container.style.opacity = '1';
            container.style.transform = 'translateY(0)';
        }, 50);
    },

    // إضافة CSS للانتقالات السلسة برمجياً لضمان تجربة مستخدم مريحة
    it() {
        const s = document.createElement('style');
        s.textContent = `
            @import url('https://fonts.googleapis.com/css2?family=Cairo:wght@300;400;600;700;900&display=swap');

            /* إعدادات المظهر العام: الخط، مؤشر الفارة، ومؤشر النصوص */
            :root {
                --primary-color: #d4af37;
                --bg-color: #f4f7f6;
                --card-bg: #ffffff;
                --text-color: #1a1a1a;
                --border-color: #e2e8f0;
                --success-color: #10b981;
                --danger-color: #ef4444;
            }

            body {
                font-family: 'Cairo', sans-serif;
                background-color: var(--bg-color);
                color: var(--text-color);
            }
            input, button, select, textarea, .nav-link, .card-title, .stat-card h3, .stat-card p, h1, h2, h3, h4, .badge, .toast {
                font-family: 'Cairo', sans-serif !important;
            }
            input, textarea, select, [contenteditable] {
                caret-color: #8b0000 !important;
            }
            
            /* أنماط الماوس الجديدة */
            
            /* أنماط الكرة الملاحقة والذيل */
            #follower {
                position: fixed; top: 0; left: 0; width: 20px; height: 20px; background: var(--custom-follower-color, var(--primary-color));
                border-radius: 50%; pointer-events: none; z-index: 10000; 
                box-shadow: 0 0 15px var(--custom-follower-color, var(--primary-color)), 5px 5px 15px rgba(0,0,0,0.5); 
                transition: width 0.2s, height 0.2s;
            }
            .follower-tail {
                position: fixed; top: 0; left: 0; width: 8px; height: 8px; background: var(--custom-follower-color, var(--primary-color));
                border-radius: 50%; pointer-events: none; z-index: 9999; 
                filter: blur(2px);
                box-shadow: 2px 2px 5px rgba(0,0,0,0.3);
            }
            .follower-star { clip-path: polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%); }
            .follower-crown { border-radius: 0 !important; background: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%23d4af37"><path d="M5 16L3 5L8.5 10L12 4L15.5 10L21 5L19 16H5M19 19C19 19.55 18.55 20 18 20H6C5.45 20 5 19.55 5 19V18H19V19Z"/></svg>') no-repeat center/contain !important; width: 30px !important; height: 30px !important; box-shadow: none !important; }
            .follower-heart { clip-path: path('M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z'); }
            .follower-fire { background: linear-gradient(to bottom, #ff4500, #ff8c00) !important; box-shadow: 0 0 20px #ff4500, 0 0 40px #ff8c00 !important; clip-path: polygon(50% 0%, 100% 100%, 80% 80%, 50% 100%, 20% 80%, 0% 100%); }
            .follower-ghost { background: rgba(255,255,255,0.8) !important; box-shadow: 0 0 15px #fff !important; border-radius: 50% 50% 10% 10% !important; opacity: 0.6; }
            .follower-diamond { clip-path: polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%); background: linear-gradient(135deg, #fff, #00ffff) !important; }
            .follower-sparkle { clip-path: polygon(50% 0%, 60% 40%, 100% 50%, 60% 60%, 50% 100%, 40% 60%, 0% 50%, 40% 40%); background: #fff !important; box-shadow: 0 0 20px #fff !important; }

            body, .card, .stat-card, .sidebar, .modal-content, .data-table, .form-input, .form-select, .nav-link, .badge, .toast, .table-container, .btn, .invoice-preview {
                transition: background-color 0.5s ease, color 0.5s ease, border-color 0.5s ease, box-shadow 0.5s ease, backdrop-filter 0.5s ease, transform 0.3s ease;
            }
            
            /* تحسينات الاستجابة للهواتف والشاشات الصغيرة */
            @media (max-width: 992px) {
                .sidebar {
                    position: fixed !important;
                    top: 0;
                    right: -280px !important;
                    width: 280px !important;
                    height: 100vh !important;
                    z-index: 2000 !important;
                    transition: right 0.3s ease !important;
                    display: flex !important;
                    flex-direction: column !important;
                    box-shadow: -5px 0 15px rgba(0,0,0,0.5);
                }
                html[dir="ltr"] .sidebar { right: auto !important; left: -280px !important; transition: left 0.3s ease !important; }
                .sidebar.active { right: 0 !important; }
                html[dir="ltr"] .sidebar.active { left: 0 !important; }

                .sidebar-overlay {
                    display: none;
                    position: fixed;
                    top: 0; left: 0; width: 100vw; height: 100vh;
                    background: rgba(0,0,0,0.7);
                    z-index: 1999;
                    backdrop-filter: blur(4px);
                }
                .sidebar-overlay.active { display: block; }

                .nav-menu { flex-direction: column !important; overflow-x: visible !important; }
                .sidebar .logo h1 { font-size: 1.2rem; }
                .sidebar-footer { display: none; }
                .main-content { margin-right: 0 !important; margin-left: 0 !important; width: 100% !important; padding: 10px !important; }
                .top-bar { padding: 10px; flex-wrap: wrap; gap: 10px; }
                .dashboard-grid { grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)) !important; gap: 10px !important; }
                .menu-toggle { display: flex !important; cursor: pointer; background: none; border: none; font-size: 1.5rem; color: var(--primary-color); margin-inline-end: 15px; align-items: center; transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1) !important; }
                .menu-toggle.active { transform: rotate(180deg); }
            }

            @media (max-width: 768px) {
                .form-row { flex-direction: column !important; gap: 10px !important; }
                .form-row > * { width: 100% !important; margin: 0 !important; }
                .card-header { flex-direction: column; align-items: flex-start !important; gap: 10px; }
                .card-header .d-flex { width: 100%; flex-wrap: wrap; }
                .card-header .form-input, .card-header .form-select, .card-header .btn { flex: 1; min-width: 120px; }
                .modal-content { width: 95% !important; padding: 10px !important; }
            }

            @media (max-width: 480px) {
                .dashboard-grid { grid-template-columns: 1fr 1fr !important; }
                .stat-card { padding: 8px !important; }
                .stat-card h3 { font-size: 0.75rem !important; }
                .stat-card p { font-size: 0.9rem !important; }
                .top-bar h2 { font-size: 1rem; }
                #currentDate { display: none; }
                .table-container { overflow-x: auto; -webkit-overflow-scrolling: touch; }
            }

            @media (min-width: 993px) {
                .menu-toggle { display: none !important; }
                .sidebar-overlay { display: none !important; }
            }

            /* تخصيص الوضع الليلي: أسود ملكي وذهبي متوهج */
            body.dark-theme {
                --bg-color: #000000;
                --card-bg: #080808;
                --text-color: #ffffff;
                --border-color: #d4af37;
                --primary-color: #d4af37;
            }

            /* تحسين شكل القائمة الجانبية عند التمرير */
            .nav-link {
                position: relative;
                overflow: hidden;
            }
            .nav-link::after {
                content: '';
                position: absolute;
                bottom: 0; left: 0; width: 0; height: 2px;
                background: var(--primary-color);
                transition: width 0.3s ease;
            }
            .nav-link:hover::after, .nav-link.active::after { width: 100%; }

            body.dark-theme .card, body.dark-theme .stat-card, body.dark-theme .modal-content {
                background: rgba(8, 8, 8, 0.9) !important;
                backdrop-filter: blur(12px);
                -webkit-backdrop-filter: blur(12px);
                border: 1px solid rgba(212, 175, 55, 0.3) !important;
                color: #ffffff !important;
            }
            body.dark-theme .form-input, body.dark-theme .form-select {
                background: #000;
                color: #fff;
                border: 1px solid rgba(212, 175, 55, 0.4);
            }
            body.dark-theme .form-input:focus {
                border-color: #d4af37;
                box-shadow: 0 0 10px rgba(212, 175, 55, 0.3);
            }

            /* وضع التباين العالي الأصلي - الأسود والأصفر الفاقع */
            body.high-contrast {
                --bg-color: #000 !important;
                --text-color: #fff !important;
                --primary-color: #ffff00 !important;
                --border-color: #fff !important;
                background-color: #000 !important;
            }
            body.high-contrast * {
                background-color: #000 !important;
                color: #fff !important;
                border-color: #fff !important;
                box-shadow: none !important;
                text-shadow: none !important;
                transition: none !important;
                font-weight: 900 !important;
            }
            body.high-contrast .btn, body.high-contrast .nav-link.active, body.high-contrast .badge {
                background-color: #ffff00 !important;
                color: #000 !important;
                border: 4px solid #fff !important;
            }
            body.high-contrast .card, body.high-contrast .stat-card, body.high-contrast .modal-content {
                border: 5px solid #fff !important;
            }
            
            @keyframes hc-btn-flash {
                0%, 100% { background-color: #ffff00 !important; color: #000 !important; }
                50% { background-color: #ffffff !important; color: #000 !important; }
            }
            body.high-contrast .btn:hover {
                animation: hc-btn-flash 0.4s infinite !important;
            }

             /* تظليل ذهبي خفيف لصف المنتجات عند التمرير */
            body.dark-theme .data-table tbody tr:hover {
                background-color: rgba(212, 175, 55, 0.35) !important;
                color: #ffffff !important;
                box-shadow: inset 0 0 30px rgba(212, 175, 55, 0.5), 0 0 20px rgba(212, 175, 55, 0.3);
                transform: scale(1.01);
                z-index: 10;
            }
            /* مقبض التحكم في الحجم للفواتير */
            .modal-content::-webkit-resizer {
                background: linear-gradient(135deg, transparent 50%, #d4af37 50%);
            }
            
            @keyframes clockPulse {
                0% { box-shadow: 0 0 15px rgba(212, 175, 55, 0.3), inset 0 0 10px rgba(0,0,0,0.5); transform: scale(1); }
                50% { box-shadow: 0 0 35px rgba(212, 175, 55, 0.7), inset 0 0 5px rgba(212, 175, 55, 0.2); transform: scale(1.04); border-color: #fff; }
                100% { box-shadow: 0 0 15px rgba(212, 175, 55, 0.3), inset 0 0 10px rgba(0,0,0,0.5); transform: scale(1); }
            }

            @keyframes pulseGlow {
                0% { box-shadow: 0 0 15px rgba(212, 175, 55, 0.4); border-color: rgba(212, 175, 55, 0.5); }
                50% { box-shadow: 0 0 60px rgba(212, 175, 55, 1), 0 0 20px rgba(255, 255, 255, 0.2); border-color: #ffffff; filter: brightness(1.5); }
                100% { box-shadow: 0 0 15px rgba(212, 175, 55, 0.4); border-color: rgba(212, 175, 55, 0.5); }
            }
            body.dark-theme .btn:hover, body.dark-theme .stat-card:hover, body.dark-theme .card:hover {
                animation: pulseGlow 1.5s infinite ease-in-out;
                transform: translateY(-5px) scale(1.02);
                text-shadow: 0 0 8px rgba(212, 175, 55, 0.8);
                animation: pulseGlow 1.2s infinite ease-in-out;
            }
            .stat-card { transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1); }
            .stat-card:hover {
                transform: translateY(-10px) scale(1.03) !important;
                box-shadow: 0 20px 40px rgba(212, 175, 55, 0.5), 0 0 20px rgba(212, 175, 55, 0.2) !important;
                border-color: #d4af37 !important;
                background: linear-gradient(145deg, rgba(212, 175, 55, 0.1), transparent) !important;
            }
            
            /* تحسين شكل الجداول والروابط */
            body.dark-theme .data-table th { background-color: #1a1a1a; color: #d4af37; border-bottom: 2px solid #d4af37; }
            body.dark-theme .data-table td { border-bottom: 1px solid #1a1a1a; }
            body.dark-theme .sidebar { background-color: #000; border-left: 1px solid rgba(212, 175, 55, 0.4); }
            body.dark-theme .nav-link.active { background-color: #d4af37; color: #000 !important; }
            body.dark-theme .modal-title { color: #d4af37; border-bottom: 1px solid rgba(212, 175, 55, 0.3); padding-bottom: 10px; }

            /* التنسيق الذكي للفواتير الملكية عند التمديد */
            .invoice-modal { container-type: inline-size; }
            @container (min-width: 500px) {
                .invoice-modal .form-label { font-size: clamp(0.55rem, 1cqw, 0.95rem) !important; }
                .invoice-modal .form-input, .invoice-modal .form-select { 
                    height: clamp(24px, 4cqw, 34px) !important; 
                    font-size: clamp(0.7rem, 1.4cqw, 1.2rem) !important; 
                }
                .invoice-modal .btn-success, .invoice-modal .btn-primary { 
                    height: clamp(24px, 4.5cqw, 36px) !important; 
                    font-size: clamp(0.75rem, 1.5cqw, 1.1rem) !important; 
                }
                .invoice-modal .data-table { font-size: clamp(0.7rem, 1.2cqw, 1rem) !important; }
                .invoice-modal .data-table th, .invoice-modal .data-table td { padding: 0.8cqw !important; }
                .invoice-modal #pto { font-size: clamp(1.5rem, 6cqw, 4.5rem) !important; line-height: 1; }
            }

            /* تنسيق الساعة والتاريخ الملكي */
            #currentDate {
                display: inline-flex;
                align-items: center;
                gap: 15px;
                color: #d4af37;
                background: radial-gradient(circle at center, #1a1a1a 0%, #000 100%);
                padding: 6px 20px;
                border-radius: 12px;
                border: 2px solid #d4af37;
                box-shadow: 0 8px 25px rgba(0, 0, 0, 0.6);
                animation: clockPulse 2.5s infinite ease-in-out;
            }
            #currentDate .time-box {
                font-family: 'monospace';
                font-size: 1.1rem;
                font-weight: 900;
                color: #fff;
                text-shadow: 0 0 8px rgba(212, 175, 55, 0.6);
                letter-spacing: 1px;
            }
            #currentDate .date-box {
                font-size: 0.75rem;
                opacity: 0.8;
                border-left: 1px solid rgba(212, 175, 55, 0.3);
                padding-left: 12px;
                margin-left: 2px;
            }
        `;
        document.head.appendChild(s);
    },

    // تحميل الثيم المفضل من التخزين المحلي وتطبيقه
    lt() {
        const theme = localStorage.getItem('inv_theme') || 'light';
        document.body.classList.toggle('dark-theme', theme === 'dark');
    },

    // وظيفة تبديل الوضع الليلي/النهاري
    tdm() {
        const isDark = document.body.classList.toggle('dark-theme');
        localStorage.setItem('inv_theme', isDark ? 'dark' : 'light');
        
        // تحديث الماوس لأنه يعتمد على ألوان الثيم
        this.initCursorSettings();
        
        // تحديث الرسم البياني فقط إذا كان موجوداً لتجنب اختفاء الصفحة
        if (document.getElementById('salesChart')) {
            this.initDashboardCharts();
        }

        this.st(isDark ? this.t('darkMode') : this.t('lightMode'), 'info');
    },

    // تبديل وضع التباين العالي
    thc() {
        const settings = DataManager.getSettings();
        settings.highContrast = !settings.highContrast;
        DataManager.saveSettings(settings);
        this.applyContrast();
        this.st(settings.highContrast ? 'تم تفعيل التباين العالي' : 'تم إيقاف التباين العالي', 'info');
    },

    applyContrast() {
        const isHighContrast = DataManager.getSettings().highContrast;
        document.body.classList.toggle('high-contrast', isHighContrast);
    },

    // عرض لوحة التحكم
    rd() {
        const s = DataManager.getDashboardStats();
        const isDark = document.body.classList.contains('dark-theme');
        const themeBtnText = isDark ? this.t('lightMode') : this.t('darkMode');
        return `
        <div class="d-flex" style="justify-content: space-between; align-items: center; margin-bottom: 20px;">
            <h2 style="margin:0">${this.t('dashboard')}</h2>
            <div class="d-flex gap-2">
                <button class="btn btn-secondary" onclick="UI.tdm()">${this.t(isDark ? 'lightMode' : 'darkMode')}</button>
                <button class="btn btn-primary" onclick="UI.showPage('pos')">⚡ ${this.t('pos')}</button>
            </div>
        </div>
        <div class="dashboard-grid">
            <div class="stat-card clickable" style="border-inline-start: 4px solid #d4af37" onclick="UI.showAllSales()"><h3>${this.t('totalSales')}</h3><p>${this.e(this.fm(s.totalSales))}</p></div>
            <div class="stat-card clickable" style="border-inline-start: 4px solid #ef4444" onclick="UI.showPage('purchases')"><h3>${this.t('purchases')}</h3><p>${this.e(this.fm(s.totalPurchases))}</p></div>
            <div class="stat-card clickable" style="border-inline-start: 4px solid #f59e0b" onclick="UI.showPage('expenses')"><h3>${this.t('expenses')}</h3><p>${this.e(this.fm(s.totalExpenses))}</p></div>
            <div class="stat-card" style="border-inline-start: 4px solid #10b981"><h3>${this.t('profit')}</h3><p style="color:#10b981">${this.e(this.fm(s.profit))}</p></div>
            <div class="stat-card clickable" onclick="UI.showAllProducts()"><h3>${this.t('products')}</h3><p>${s.totalProducts}</p></div>
            <div class="stat-card clickable" onclick="UI.showLowStockProducts()"><h3>${this.t('lowStock')}</h3><p style="color:var(--danger-color)">${s.lowStockCount}</p></div>
            <div class="stat-card"><h3>${this.t('customers')}</h3><p>${s.totalCustomers}</p></div>
            <div class="stat-card"><h3>${this.t('stockValue')}</h3><p style="color:#d4af37">${this.e(this.fm(DataManager.getProductStockValue()))}</p></div>
        </div>
        <div class="form-row" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 20px; margin-top: 20px;">
            <div class="card" style="padding:15px; min-height:350px; border: 1px solid var(--border-color);">
                <h3 style="color:var(--primary-color); margin-bottom: 10px; font-size: 1rem;">${this.t('reports')} (7 Days)</h3>
                <div style="height: 300px;"><canvas id="salesChart"></canvas></div>
            </div>
            <div class="card" style="padding:15px; border: 1px solid var(--border-color); overflow: hidden;">
                <h3 style="color:var(--primary-color); margin-bottom: 10px; font-size: 1rem;">📜 ${this.t('recentLogs')}</h3>
                <div style="font-size: 0.75rem;">${DataManager.getLogs().reverse().slice(0, 10).map(l => `<div style="padding: 5px 0; border-bottom: 1px solid rgba(212,175,55,0.1)"><b>${l.action}:</b> ${l.details}</div>`).join('')}</div>
            </div>
        </div>`;
    },

    // عرض المنتجات
    rp(filterText = '', lowStockOnly = false, categoryId = '') {
        let p = DataManager.getProducts();
        const cats = DataManager.getCategories();

        if (filterText) {
            const q = filterText.toLowerCase();
            p = p.filter(x => x.name.toLowerCase().includes(q) || String(x.code).includes(q));
        }
        if (lowStockOnly) {
            p = p.filter(x => x.quantity <= (x.minStock || DataManager.getSettings().lowStockThreshold));
        }
        if (categoryId) {
            p = p.filter(x => x.categoryId === categoryId);
        }

        return `<div class="card">
            <div class="card-header d-flex" style="justify-content: space-between; align-items: center;"> 
                <h3 class="card-title">${this.t('productMgmt')}</h3>
                <div class="d-flex gap-2">
                    <input type="text" id="prodSearch" class="form-input" placeholder="${this.t('search')}" value="${filterText}" oninput="UI.ufp()">
                    <select id="prodCatFilter" class="form-select" onchange="UI.ufp()"> <!-- categoryId filter is removed from rp, but kept in ufp -->
                        <option value="">${this.t('allCats')}</option>
                        ${cats.map(c => `<option value="${c.id}" ${categoryId === c.id ? 'selected' : ''}>${c.name}</option>`).join('')}
                    </select>
                    <button class="btn btn-primary" onclick="UI.op()">+ ${this.t('newProd')}</button>
                </div>
            </div>
            <div class="table-container"><table class="data-table"><thead><tr><th>${this.t('image')}</th><th>${this.t('barcode')}</th><th>${this.t('name')}</th><th>${this.t('quantity')}</th><th>${this.t('price')}</th><th>${this.t('actions')}</th></tr></thead>
            <tbody>${p.map(x => {
                const isLowStock = x.quantity <= (x.minStock || DataManager.getDefaultSettings().lowStockThreshold); // This is used for rowClass
                const rowClass = isLowStock ? 'low-stock' : '';
                return `<tr class="${rowClass}">
                <td>${x.image ? `<img src="${this.e(x.image)}" onclick="UI.vpi(this.src, '${this.e(x.name)}')" style="height: 35px; width: 35px; object-fit: cover; border-radius: 4px; vertical-align: middle; border: 1px solid #eee; cursor:zoom-in;">` : '<span style="color:#ccc; font-size:1.2rem">🖼️</span>'}</td>
                <td>${this.e(x.code)}</td><td>${this.e(x.name)}</td><td>${x.quantity}</td><td>${this.e(this.fm(x.salePrice))}</td><td>
                <button class="btn btn-sm btn-primary" onclick="UI.op('${this.e(x.id)}')">${this.t('edit')}</button>
                <button class="btn btn-sm btn-danger" onclick="UI.dp('${this.e(x.id)}')">${this.t('delete')}</button>
            </td></tr>`;
            }).join('')}</tbody></table></div></div>`;
    },

    // تحديث فلتر المنتجات من الواجهة
    ufp() {
        clearTimeout(this._searchTimer);
        this._searchTimer = setTimeout(() => {
            const q = document.getElementById('prodSearch')?.value || '';
            const c = document.getElementById('prodCatFilter')?.value || '';
            const container = document.getElementById('contentArea');
            if (container) container.innerHTML = this.rp(q, false, c);
        }, 250);
    },
    
    // وظائف مساعدة للنقر على إحصائيات لوحة التحكم
    showAllProducts() {
        this.showPage('products', null, false);
    },
    showLowStockProducts() {
        this.showPage('products', 'lowStock', true);
    },
    showAllSales() {
        this.showPage('sales', null, null);
    },
    showTodaySales() {
        const today = new Date().toISOString().split('T')[0];
        this.showPage('sales', today, today);
    },

    // عرض المبيعات
    rs(filterStartDate = null, filterEndDate = null, limit = 40) {
        // تحسين الفرز عبر استخدام القيم الزمنية مباشرة بدلاً من إنشاء كائنات تاريخ جديدة
        let s = DataManager.getSales().sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
        const totalInvoices = s.length;

        if (filterStartDate && filterEndDate && filterStartDate !== 'all' && filterStartDate !== 'all') {
            const start = new Date(filterStartDate);
            const end = new Date(filterEndDate);
            end.setHours(23, 59, 59, 999); // Include the whole end day
            s = s.filter(sale => {
                const saleDate = new Date(sale.date);
                return !isNaN(saleDate.getTime()) && saleDate >= start && saleDate <= end;
            });
        }
        
        if (s.length === 0) {
            return `<div class="card"><div class="card-header"><h3 class="card-title">${this.t('sales')}</h3><button class="btn btn-primary" onclick="UI.os()">+ ${this.t('add')}</button></div><div class="p-4 text-center">${this.t('noSales')}</div></div>`;
        }

        // تحديد عدد النتائج المعروضة لتسريع الرندرة
        if (!filterStartDate) s = s.slice(0, limit);

        // تجميع الفواتير حسب التاريخ
        const groups = {};
        s.forEach(sale => {
            const dateKey = this.fd(sale.date);
            if (!groups[dateKey]) groups[dateKey] = [];
            groups[dateKey].push(sale);
        });

        let html = `
        <div class="d-flex" style="justify-content: space-between; align-items: center; margin-bottom: 25px;">
            <h2 style="margin:0">🧾 ${this.t('sales')} <small style="font-size:0.5em; opacity:0.6">(${s.length} من ${totalInvoices})</small></h2>
            <button class="btn btn-primary" onclick="UI.os()">+ ${this.t('add')}</button>
        </div>`;

        for (const date in groups) {
            html += `
            <div class="card mb-4" style="border-right: 4px solid var(--primary-color); overflow: hidden;">
                <div class="card-header" style="background: rgba(212, 175, 55, 0.05); border-bottom: 1px solid rgba(212, 175, 55, 0.1);">
                    <h3 class="card-title" style="color: var(--primary-color)">📅 ${this.t('date')}: ${this.e(date)}</h3>
                    <span class="badge" style="background: var(--primary-color); color: #000; font-weight: bold;">${groups[date].length} فاتورة</span>
                </div>
                <div class="table-container">
                    <table class="data-table">
                        <thead>
                            <tr>
                                <th>${this.t('invoiceNum')}</th>
                                <th>${this.t('total')}</th>
                                <th>${this.t('paid')}</th>
                                <th>${this.t('status')}</th>
                                <th style="text-align: center;">الإجراءات</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${groups[date].map(x => `
                                <tr>
                                    <td>#${this.e(x.id)}</td>
                                    <td style="font-weight: bold;">${this.e(this.fm(x.total))}</td>
                                    <td style="color: var(--success-color)">${this.e(this.fm(x.paid))}</td>
                                    <td><span class="badge" style="background: ${x.status === 'paid' ? 'rgba(40, 167, 69, 0.2)' : 'rgba(255, 193, 7, 0.2)'}; color: ${x.status === 'paid' ? '#28a745' : '#ffc107'}">${this.e(x.status === 'paid' ? this.t('paidFull') : this.t('partial'))}</span></td>
                                    <td>
                                        <div class="d-flex gap-2" style="justify-content: center;">
                                            <button class="btn btn-sm btn-primary" onclick="UI.vs('${this.e(x.id)}')">👁️ ${this.t('view')}</button>
                                            <button class="btn btn-sm btn-danger" onclick="UI.ds('${this.e(x.id)}')">🗑️ ${this.t('delete')}</button>
                                        </div>
                                    </td>
                                </tr>`).join('')}
                        </tbody>
                    </table>
                </div>
            </div>`;
        }

        // إضافة زر "عرض الكل" إذا كان هناك المزيد من البيانات
        if (totalInvoices > s.length && !filterStartDate) {
            html += `<div style="text-align:center; padding: 20px;"><button class="btn btn-secondary" onclick="UI.showPage('sales', 'all', 'all')">عرض كافة الفواتير القديمة</button></div>`;
        }

        return html;
    },

    // 8. حاسبة هامش الربح التلقائية
    umc() {
        const pur = parseFloat(document.getElementById('p_pur').value) || 0;
        const sal = parseFloat(document.getElementById('p_sal').value) || 0;
        const margin = pur > 0 ? (((sal - pur) / pur) * 100).toFixed(1) : 0;
        document.getElementById('p_margin').textContent = `${this.t('profit')}: ${margin}%`;
    },

    // ميزة 91: محاكي الذكاء الاصطناعي لوصف المنتج
    generateAIDescription() {
        const name = document.querySelector('[name="name"]').value;
        if (!name) return alert('يرجى كتابة اسم المنتج أولاً');
        const descInput = document.querySelector('[name="description"]');
        if (descInput) descInput.value = `هذا المنتج "${name}" هو أحد أرقى إصدارات GDO، صُمم بعناية فائقة ليجمع بين الجمال الوظيفي والجودة الملكية التي تليق بك.`;
    },

    op(i) {
        const p = i ? DataManager.getProductById(i) : null;
        const cats = DataManager.getCategories();
        this.sm(i ? this.t('edit') : this.t('newProd'), `
            <form onsubmit="UI.sp(event)" style="padding: 2px;">
                <input type="hidden" name="id" value="${i || ''}">
                <div class="form-row" style="margin-bottom: 6px; gap: 5px; align-items:center;">
                    <input type="text" name="name" class="form-input" placeholder="${this.t('name')}" value="${p ? this.e(p.name) : ''}" required style="flex: 3;">
                    <input type="text" name="code" class="form-input" placeholder="${this.t('barcode')}" value="${p ? this.e(p.code) : ''}" required style="flex: 1.5;">
                    <button type="button" class="btn btn-sm btn-primary" onclick="UI.generateAIDescription()" title="توليد وصف بالذكاء الاصطناعي">🤖 AI</button>
                </div>
                <div class="form-row" style="gap: 5px; align-items: center;">
                    <input type="number" name="quantity" class="form-input" placeholder="${this.t('quantity')}" value="${p ? p.quantity : 0}" required style="flex: 0.8;">
                    <input type="number" name="purchasePrice" class="form-input" placeholder="${this.t('purchases')}" step="0.01" value="${p ? p.purchasePrice : ''}" required>
                    <input type="number" name="salePrice" class="form-input" placeholder="${this.t('sales')}" step="0.01" value="${p ? p.salePrice : ''}" required>
                    <input type="number" name="minStock" class="form-input" placeholder="${this.t('lowStockThreshold')}" value="${p ? p.minStock : 10}" style="flex: 0.8;">
                    <div class="d-flex align-center gap-1" style="flex: 1.5; border: 1px solid var(--border-color); border-radius: 4px; padding: 2px; height: 35px;"><input type="file" accept="image/*" onchange="UI.upip(event)" style="font-size: 0.6rem; width: 60px;"><div id="prodImagePreview">${p && p.image ? `<img src="${this.e(p.image)}" style="height: 25px; border-radius: 2px;">` : '🖼️'}</div></div>
                    <input type="hidden" name="image" id="prodImageData" value="${p ? this.e(p.image || '') : ''}">
                </div>
                <div class="d-flex gap-2" style="justify-content:flex-end;margin-top:8px"><button type="button" class="btn btn-sm btn-secondary" onclick="UI.cm()">${this.t('cancel')}</button><button type="submit" class="btn btn-sm btn-primary">${this.t('save')}</button></div>
            </form>
        `);
    },
    sp(e) {
        e.preventDefault();
        const f = e.target, i = f.id.value;

        // 1. نظام التحقق من بيانات المنتج
        if (!f.name.value.trim()) return this.st(this.t('name'), 'error');
        if (!f.code.value.trim()) return this.st(this.t('barcode'), 'error');
        
        const purPrice = Number(f.purchasePrice.value);
        const salPrice = Number(f.salePrice.value);
        const qty = Number(f.quantity.value);

        if (purPrice < 0 || salPrice < 0) return this.st(this.t('price'), 'error');
        if (qty < 0) return this.st(this.t('quantity'), 'error');
        
        // تنبيه اختياري: إذا كان سعر البيع أقل من الشراء
        if (salPrice < purPrice) {
            if (!confirm('تنبيه: سعر البيع أقل من سعر الشراء، هل تريد الاستمرار؟')) return;
        }

        const d = {
            code: f.code.value.trim(), name: f.name.value.trim(), 
            quantity: qty, purchasePrice: purPrice,
            salePrice: salPrice, minStock: Number(f.minStock.value),
            image: f.image.value
        };

        if (i) DataManager.updateProduct(i, d);
        else DataManager.addProduct(d);
        this.st(this.t('save'), 'success');
        this.cm(); this.showPage('products');
    },
    dp(i) { if (confirm(this.t('confirmDelete'))) { DataManager.deleteProduct(i); this.st(this.t('delete'), 'success'); this.showPage('products'); } },

os(items = null){
    if (!items) this.tempItems = [];
    else this.tempItems = items;
    const c=DataManager.getCustomers(),p=DataManager.getProducts();
    const sellers = [...new Set(DataManager.getSales().map(s => s.sellerName).filter(Boolean))];

    this.sm('🛒 ' + this.t('newPurchase'), `
        <div class="d-flex" style="justify-content: flex-end; margin-bottom: 2px;">
            <button type="button" class="btn btn-sm btn-secondary" style="border: 1px solid var(--border-color); font-weight:bold;" onclick="UI.tfs()">🖥️</button>
        </div>
        <form onsubmit="UI.ss(event)" style="padding: 2px;">
            <!-- بيانات الفاتورة الأساسية - صف واحد مضغوط -->
            <div class="form-row" style="background: rgba(212, 175, 55, 0.05); padding: 5px; border-radius: 8px; border: 1px dashed var(--border-color); margin-bottom: 8px; display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: 10px;">
                <div class="form-group"><label class="form-label" style="font-size:0.65rem">🔍 ${this.t('barcode')}</label><input type="text" class="form-input" oninput="UI.hb(event)" autofocus style="height:24px; font-size:0.8rem; padding: 2px;"></div>
                <div class="form-group"><label class="form-label" style="font-size:0.65rem">👤 ${this.t('seller')}</label><input type="text" name="sellerName" list="sellersList" class="form-input" style="height:24px; font-size:0.8rem; padding: 2px;"></div>
                <div class="form-group">
                    <label class="form-label" style="font-size:0.65rem">👥 ${this.t('customers')}</label>
                    <input type="text" name="customerInput" list="customersList" class="form-input" oninput="UI.ucp(this)" placeholder="${this.t('search')}" style="height:24px; font-size:0.8rem; padding: 2px;">
                </div>
                <div class="form-group"><label class="form-label" style="font-size:0.65rem">📅 ${this.t('date')}</label><input type="date" name="date" class="form-input" value="${new Date().toISOString().split('T')[0]}" required style="height:24px; font-size:0.8rem; padding: 2px;"></div>
            </div>

            <!-- إضافة منتج - صف واحد تفاعلي -->
            <div class="form-row" style="background: var(--card-bg); padding: 5px; border-radius: 8px; margin-bottom: 8px; border: 1px solid rgba(212, 175, 55, 0.2); display: flex; align-items: flex-end; gap: 5px;">
                <div id="spImage" style="width:30px; height:30px; border:1px solid var(--border-color); border-radius:4px; display:flex; align-items:center; justify-content:center; overflow:hidden; background:var(--bg-color);">🖼️</div>
                <div style="flex: 2; min-width: 120px;"><label class="form-label" style="font-size:0.6rem">${this.t('search')}</label><input type="text" class="form-input" list="prodNamesList" oninput="UI.pns(this.value, 'sale')" style="height:24px; font-size:0.8rem; padding: 2px;"></div>
                <div style="flex: 2;"><label class="form-label" style="font-size:0.6rem">${this.t('products')}</label><select class="form-select" id="spid" onchange="UI.usp()" style="height:24px; font-size:0.8rem; padding: 2px;"><option value="">${this.t('selectProd')}</option>${p.map(x=>`<option value="${this.e(x.id)}" data-price="${x.salePrice}" data-img="${this.e(x.image||'')}">${this.e(x.name)} (${this.t('quantity')}:${x.quantity})</option>`).join('')}</select></div>
                <div style="width: 50px;"><label class="form-label" style="font-size:0.6rem">${this.t('quantity')}</label><input type="number" class="form-input" id="sq" value="1" min="1" style="height:24px; font-size:0.8rem; padding: 2px;"></div>
                <div style="width: 70px;"><label class="form-label" style="font-size:0.6rem">${this.t('price')}</label><input type="number" class="form-input" id="spr" step="0.01" style="height:24px; font-size:0.8rem; padding: 2px;"></div>
                <button type="button" class="btn btn-success" style="height: 24px; padding: 0 10px; font-size: 0.7rem;" onclick="UI.ai('sale')">➕ أضف</button>
            </div>

            <!-- الجدول والملخص المالي - تقسيم عرضي -->
            <div class="form-row" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 15px; align-items: start;">
                <!-- الجدول -->
                <div id="saleItemsTable" class="table-container" style="max-height: 200px; overflow-y: auto; border: 1px solid var(--border-color); border-radius: 8px; background: #000;">
                    <table class="data-table" style="font-size: 0.75rem;"><thead style="position: sticky; top: 0; z-index: 1;"><tr><th>${this.t('name')}</th><th style="width:50px">${this.t('quantity')}</th><th>${this.t('total')}</th><th></th></tr></thead><tbody></tbody></table>
                </div>

                <!-- الملخص -->
                <div style="background: rgba(212, 175, 55, 0.05); padding: 4px; border-radius: 8px; border: 1px solid var(--border-color);">
                    <div id="custPointsDisplay" style="font-size:0.55rem; color:var(--primary-color); margin-bottom:2px; text-align:center; font-weight:bold;"></div>
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 5px; margin-bottom: 3px;">
                        <div class="form-group"><label class="form-label" style="font-size:0.6rem">⭐ ${this.t('loyaltyPoints')}</label><input type="number" name="pointsUsed" id="redeemPoints" class="form-input" value="0" oninput="UI.rit('sale')" style="height:22px; font-size:0.7rem"></div>
                        <div class="form-group"><label class="form-label" style="font-weight:bold; color:var(--primary-color); font-size:0.6rem">💰 ${this.t('total')}</label><input type="number" name="total" class="form-input" id="sto2" readonly style="font-weight:900; color:var(--primary-color); background:transparent; border:none; text-align:center; font-size:1.1rem; height:22px"></div>
                    </div>
                    <div style="display: grid; grid-template-columns: 1.2fr 1fr; gap: 5px; margin-bottom: 3px;">
                        <div class="form-group"><label class="form-label" style="font-size:0.65rem">💵 ${this.t('paid')}</label><input type="number" name="paid" class="form-input" id="spa2" required style="font-size:1rem; text-align:center; background: #000; color:#fff; border: 1px solid var(--border-color); height:26px" oninput="UI.checkPaymentStatus()"></div>
                        <div class="form-group">
                            <label class="form-label" style="font-size:0.65rem">${this.t('status')}</label>
                            <select name="paymentType" id="paymentType" class="form-select" style="height:26px; font-size:0.75rem; padding: 0 2px;">
                                <option value="cash">${this.t('paidFull')}</option>
                                <option value="installment">${this.t('partial')}</option>
                            </select>
                        </div>
                    </div>
                    <div class="d-flex gap-2" style="margin-top: 5px;">
                        <button type="submit" class="btn btn-primary" style="flex:2; padding: 4px; font-weight:bold; font-size:0.8rem;">💾 ${this.t('save')}</button>
                        <button type="button" class="btn btn-secondary" style="flex:1; padding: 4px; font-size:0.8rem;" onclick="UI.cm()">${this.t('cancel')}</button>
                    </div>
                </div>
            </div>
            <!-- قوائم تكملة النص الذكية -->
            <datalist id="sellersList">${sellers.map(s => `<option value="${this.e(s)}">`).join('')}</datalist>
            <datalist id="prodNamesList">${p.map(x => `<option value="${this.e(x.name)}">`).join('')}</datalist>
            <datalist id="customersList">${c.map(x => `<option value="${this.e(x.name)}">`).join('')}</datalist>
        </form>`)
},

    // تحديث حجم المودال ليكون أوسع في حالة الفواتير
    sm(t, c) {
        const m = document.getElementById('modal'), mt = document.getElementById('modalTitle'), mb = document.getElementById('modalBody');
        if (m) {
            mt.textContent = t;
            mb.innerHTML = c;
            const content = m.querySelector('.modal-content');
            
            // تصفير إعدادات الحجم والوضع القديمة لضمان عدم حدوث تداخل
            content.style.borderRadius = '16px';
            content.style.boxShadow = '0 25px 50px -12px rgba(0, 0, 0, 0.25)';
            content.style.border = '1px solid var(--border-color)';
            content.style.animation = 'modalSlideIn 0.3s ease-out';
            content.style.resize = 'none'; content.style.overflow = 'visible'; content.style.height = 'auto'; content.style.margin = 'auto';
            content.classList.remove('is-fullscreen');

            if (content && mb) { // التأكد من وجود جسم المودال للتحكم في ارتفاعه
                // إذا كانت فاتورة مبيعات أو مشتريات، نجعل العرض أكبر
                if (t.includes('فاتورة')) {
                    content.style.containerType = 'inline-size';
                    content.classList.add('invoice-modal');
                    content.style.setProperty('width', '90%', 'important');
                    content.style.setProperty('max-width', '1100px', 'important');
                    content.style.resize = 'both'; content.style.overflow = 'hidden'; // تمكين التحكم بالحجم
                    mb.style.setProperty('max-height', '80vh', 'important'); // السماح بالنمو الرأسي الكبير
                    mb.style.setProperty('overflow-y', 'auto', 'important');
                    mb.style.setProperty('padding', '2px', 'important');
                } else {
                    content.style.width = window.innerWidth < 768 ? '95%' : '500px';
                    content.style.maxWidth = '90%';
                    mb.style.maxHeight = 'unset'; // إعادة ضبط الارتفاع التلقائي للمودالات الأخرى
                    mb.style.overflowY = 'unset'; // إزالة التمرير
                    mb.style.padding = '15px'; // إعادة البادينج الافتراضي
                }
                content.style.borderRadius = '16px';
            }
            m.style.display = 'flex';
            m.style.backdropFilter = 'blur(4px)';
            m.style.backgroundColor = 'rgba(0,0,0,0.4)';
        }
    },

    // وظيفة تبديل وضع ملء الشاشة للنافذة
    tfs() {
        const m = document.getElementById('modal');
        const content = m.querySelector('.modal-content');
        const mb = document.getElementById('modalBody');
        if (!content || !mb) return;

        const isFs = content.classList.toggle('is-fullscreen');
        
        if (isFs) {
            // حفظ القيم الحالية للعودة إليها لاحقاً
            content.dataset.prevWidth = content.style.width;
            content.dataset.prevMaxWidth = content.style.maxWidth;
            content.dataset.prevMaxHeight = mb.style.maxHeight;

            // تطبيق وضع ملء الشاشة
            content.style.width = '100vw'; content.style.maxWidth = '100vw';
            content.style.height = '100vh'; content.style.margin = '0';
            content.style.borderRadius = '0';
            mb.style.maxHeight = 'calc(100vh - 100px)';
        } else {
            // العودة للوضع الطبيعي
            content.style.width = content.dataset.prevWidth || '90%';
            content.style.maxWidth = content.dataset.prevMaxWidth || '1100px';
            content.style.height = 'auto'; content.style.margin = 'auto';
            content.style.borderRadius = '16px';
            mb.style.maxHeight = content.dataset.prevMaxHeight || '220px';
        }
    },

    // وظيفة معالجة "تكملة النص" لاختيار المنتج بالاسم
    pns(val, type) {
        const p = DataManager.getProducts().find(x => x.name === val);
        if (p) {
            const sid = type === 'sale' ? 'spid' : 'ppid';
            document.getElementById(sid).value = p.id;
            type === 'sale' ? this.usp() : this.upp();
        }
        this.fps(val, type); // الاستمرار في تصفية القائمة المنسدلة أيضاً
    },

hb(e){const q=e.target.value;if(!q)return;const p=DataManager.getProducts().find(x=>x.code===q);if(p){const s=document.getElementById('spid');s.value=p.id;this.usp();e.target.value='';document.getElementById('sq').focus()}},
// وظيفة لتحديث النقاط المتاحة للعميل المختار عند اختياره من القائمة
ucp(input) {
    const val = input.value;
    const customers = DataManager.getCustomers();
    const customer = customers.find(x => x.name === val || (x.phone && x.phone.trim() === val));
    const pointsDisplay = document.getElementById('custPointsDisplay');
    const redeemInput = document.getElementById('redeemPoints');
    
    if (customer) {
        const points = parseInt(customer.points) || 0;
        pointsDisplay.textContent = points > 0 ? `${this.t('pointsAvailable')}: ${points}` : '';
        if(redeemInput) { redeemInput.max = points; if(parseInt(redeemInput.value) > points) redeemInput.value = 0; }
    } else {
        pointsDisplay.textContent = '';
        if(redeemInput) { redeemInput.value = 0; redeemInput.max = 0; }
    }
    this.rit('sale');
},
fps(q,t){const is=t==='sale',sid=is?'spid':'ppid',s=document.getElementById(sid);if(!s)return;const p=DataManager.getProducts(),query=q.toLowerCase();s.innerHTML=`<option value="">${this.t('selectProduct')}</option>`;p.forEach(x=>{if(x.name.toLowerCase().includes(query)||x.code.toLowerCase().includes(query)){const o=document.createElement('option');o.value=x.id;o.dataset.price=is?x.salePrice:x.purchasePrice;o.dataset.img=x.image||'';o.textContent=is?`${x.name} (${this.t('quantity')}:${x.quantity})` : x.name;s.appendChild(o)}})},
usp(){const s=document.getElementById('spid'),o=s.selectedOptions[0],pr=parseFloat(o.dataset.price)||0;document.getElementById('spr').value=pr;const im=document.getElementById('spImage');if(im){const url=o.dataset.img;im.innerHTML=url?`<img src="${url}" style="max-width:100%;max-height:100%;object-fit:cover">`:'🖼️'}},
cst(){},

// إضافة صنف للجدول المؤقت
ai(type) {
    const isSale = type === 'sale';
    const pId = document.getElementById(isSale ? 'spid' : 'ppid').value;
    const qInput = document.getElementById(isSale ? 'sq' : 'pq');
    const qty = parseInt(qInput.value);
    const price = parseFloat(document.getElementById(isSale ? 'spr' : 'ppr').value);

    if(!pId || qty <= 0) return this.st('يرجى اختيار المنتج وتحديد الكمية', 'error');

    const prod = DataManager.getProductById(pId);
    if(isSale && prod.quantity < qty) return this.st('الكمية المطلوبة غير متوفرة في المخزن!', 'error');

    // التحقق إذا كان المنتج مضاف مسبقاً في نفس الفاتورة
    const existing = this.tempItems.find(x => x.productId === pId);
    if(existing) {
        existing.quantity += qty;
        existing.total = existing.quantity * existing.price;
    } else {
        this.tempItems.push({
            productId: pId,
            productName: prod.name,
            quantity: qty,
            price: price,
            total: qty * price
        });
    }

    if (type === 'pos') this.upv();
    else this.rit(type);
    qInput.value = 1;
},

// حذف صنف من الجدول المؤقت
ri(index, type) {
    this.tempItems.splice(index, 1);
    this.rit(type);
},

// تحديث كمية صنف من داخل الجدول مباشرة
uiq(i, type, q) {
    const qty = parseInt(q);
    if (isNaN(qty) || qty <= 0) return this.rit(type);

    const item = this.tempItems[i];
    if (type === 'sale') {
        const prod = DataManager.getProductById(item.productId);
        if (prod && prod.quantity < qty) {
            this.st('الكمية المطلوبة غير متوفرة في المخزن!', 'error');
            return this.rit(type);
        }
    }

    item.quantity = qty;
    item.total = item.quantity * item.price;
    this.rit(type);
},

// تحديث عرض جدول الأصناف في المودال
rit(type) {
    const container = document.getElementById(type + 'ItemsTable').querySelector('tbody');
    container.innerHTML = this.tempItems.map((x, i) => `
        <tr>
            <td style="font-weight: 500;">${this.e(x.productName)}</td>
            <td>
                <input type="number" class="form-input" style="width: 70px; text-align: center; padding: 2px; height: 30px; margin: 0 auto;" 
                    value="${x.quantity}" min="1" onchange="UI.uiq(${i}, '${type}', this.value)">
            </td>
            <td style="font-weight: bold;">${this.fm(x.total)}</td>
            <td><button type="button" class="btn btn-sm btn-danger" onclick="UI.ri(${i}, '${type}')">🗑️</button></td>
        </tr>
    `).join('');

    const total = this.tempItems.reduce((sum, item) => sum + item.total, 0);
    const totalInput = document.getElementById(type === 'sale' ? 'sto2' : 'pto');
    const paidInput = document.getElementById(type === 'sale' ? 'spa2' : null);
    
    let finalTotal = total;
    if (type === 'sale') {
        const redeemInput = document.getElementById('redeemPoints');
        const pointsUsed = parseInt(redeemInput?.value) || 0;
        const discount = pointsUsed / 10; // معدل التحويل: كل 10 نقاط تساوي 1 وحدة عملة
        finalTotal = Math.max(0, total - discount);
    }

    if(totalInput) totalInput.value = finalTotal.toFixed(2);
    if(paidInput && (!paidInput.value || paidInput.value == (finalTotal - (this.tempItems[this.tempItems.length-1]?.total || 0)).toFixed(2))) {
        paidInput.value = finalTotal.toFixed(2);
    }
    this.checkPaymentStatus(); // تحديث حالة الدفع بعد كل تغيير
},

// وظيفة لتحديد حالة الدفع بناءً على المدفوع والإجمالي ونوع الدفع
checkPaymentStatus() {
    const paid = parseFloat(document.getElementById('spa2')?.value) || 0;
    const total = parseFloat(document.getElementById('sto2')?.value) || 0;
    const paymentTypeSelect = document.getElementById('paymentType');
    if (!paymentTypeSelect) return;
    
    if (paid >= total) {
        paymentTypeSelect.value = 'cash';
        paymentTypeSelect.disabled = true;
    } else {
        paymentTypeSelect.disabled = false;
        if (paymentTypeSelect.value === 'cash') { // إذا كان نقداً والمبلغ غير كافٍ، نغيره لجزئي تلقائياً
             // لا نغيره تلقائياً لكي يختار المستخدم بين أقساط وشيك
        }
    }
},

ss(e){
    e.preventDefault();
    
    // 2. التحقق من بيانات الفاتورة
    if(this.tempItems.length === 0) return this.st(this.t('noSales'), 'error');
    
    const f=e.target, customerInput = f.customerInput.value.trim();
    if(!customerInput) return this.st(this.t('selectCustomer'), 'error');

    let customer = DataManager.getCustomers().find(x => x.name === customerInput || (x.phone && x.phone.trim() === customerInput));
    if(!customer) {
        customer = DataManager.addCustomer({ name: customerInput, phone: (customerInput.startsWith('0') && customerInput.length >= 10 && !isNaN(customerInput)) ? customerInput : '' , points: 0 }); // Attempt to save as phone if it looks like one
        this.st(this.t('add'), 'info');
    }

    const finalTot=parseFloat(f.total.value), pd=parseFloat(f.paid.value)||0, sellerName=f.sellerName.value;
    const paymentType = f.paymentType.value;

    if (pd < 0) return this.st(this.t('paid'), 'error');

    // خطوة تأكيد مخصصة بناءً على نوع الدفع
    if (!this.confirmSale(finalTot, pd, paymentType)) return;

    const pointsUsed = parseInt(f.pointsUsed?.value) || 0;
    const discount = pointsUsed / 10;
    const subtotal = this.tempItems.reduce((sum, item) => sum + item.total, 0);

    const sale = DataManager.addSale({
        customerId:customer.id,
        sellerName,
        date:new Date(f.date.value).toISOString(),
        items:this.tempItems,
        subtotal:subtotal,
        tax:0,
        discount:discount,
        total:finalTot,
        paid:pd,
        status: (pd >= finalTot) ? 'paid' : (paymentType === 'installment' || paymentType === 'check' ? 'installment' : 'partial'), // تحديث الحالة
        paymentType: paymentType, // إضافة نوع الدفع
        pointsUsed: pointsUsed,
        pointsGenerated: Math.floor(finalTot / 10)
    });
    this.st(this.t('save'),'success');
    this.cm();
    this.showPage('sales');
    // طباعة الفاتورة تلقائياً فور الحفظ
    if(sale && sale.id) PrintManager.pi(sale.id, 'sale');
},

// نافذة تأكيد الحفظ المخصصة
confirmSale(total, paid, paymentType) {
    let msg = `${this.t('save')}?\n`;
    msg += `${this.t('totalSales')}: ${this.fm(total)}\n`;
    msg += `${this.t('paid')}: ${this.fm(paid)}\n`;
    if (paid < total) {
        msg += `${this.t('remaining')}: ${this.fm(total - paid)}\n`;
        msg += `${this.t('type')}: ${paymentType}\n`;
    }
    return confirm(msg);
},
    vs(i) {
        const s = DataManager.getSaleById(i); if (!s) return;
        const c = DataManager.getCustomerById(s.customerId);
        this.sm('📜 عرض فاتورة المبيعات الملكية', `
            <div class="d-flex" style="justify-content: flex-end; margin-bottom: 2px;">
                <button type="button" class="btn btn-sm btn-secondary" onclick="UI.tfs()">🖥️</button>
            </div>
            <div class="invoice-preview" style="background: var(--card-bg); color: var(--text-color); border: 1px solid var(--border-color); padding: 8px; border-radius: 6px; position: relative; overflow: hidden; font-size: 0.65rem;">
                <div style="position: absolute; top: -40px; left: -40px; width: 100px; height: 100px; background: var(--primary-color); opacity: 0.05; border-radius: 50%;"></div>
                <div class="invoice-header" style="border-bottom: 1px solid var(--primary-color); padding-bottom: 5px; margin-bottom: 8px; display: flex; justify-content: space-between; align-items: flex-end;">
                    <div><h3 style="color: var(--primary-color); margin: 0; font-size: 0.9rem;">فاتورة مبيعات ملكية</h3><p style="margin: 0; opacity: 0.7; font-size: 0.6rem;">S/N: <b>${this.e(s.serialNumber || '-------')}</b> | رقم: #${this.e(s.id)}</p></div>
                    <div style="text-align: left;"><p style="margin: 0; font-weight: bold; font-size: 0.75rem;">${this.e(this.fd(s.date))}</p></div>
                </div>
                <div style="margin-bottom:8px; display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 6px;">
                    <div style="background: rgba(255,255,255,0.02); padding: 4px; border-radius: 4px; border: 1px solid rgba(212,175,55,0.05);"><h5 style="color: var(--primary-color); margin: 0; font-size: 0.55rem;">العميل</h5><p style="margin: 0; font-size: 0.8rem; font-weight: 600;">${c ? this.e(c.name) : 'نقدي'}</p></div>
                    <div style="background: rgba(255,255,255,0.02); padding: 4px; border-radius: 4px; border: 1px solid rgba(212,175,55,0.05);"><h5 style="color: var(--primary-color); margin: 0; font-size: 0.55rem;">البائع</h5><p style="margin: 0; font-size: 0.8rem; font-weight: 600;">${this.e(s.sellerName || 'النظام')}</p></div>
                    <div style="background: rgba(255,255,255,0.02); padding: 4px; border-radius: 4px; border: 1px solid rgba(212,175,55,0.05);"><h5 style="color: var(--primary-color); margin: 0; font-size: 0.55rem;">الدفع</h5><p style="margin: 0; font-size: 0.8rem; font-weight: 600;">${s.paymentType === 'installment' ? 'أقساط' : (s.paymentType === 'check' ? 'شيك' : 'نقداً')}</p></div>
                </div>
                <div style="max-height: 25vh; overflow-y: auto; border: 1px solid rgba(212,175,55,0.1); border-radius: 6px; margin-bottom: 8px; background: #000;">
                    <table class="data-table" style="width: 100%; font-size: 0.7rem;">
                        <thead style="background: var(--primary-color); color: #000; position: sticky; top: 0;"><tr><th>#</th><th>المنتج</th><th>الكمية</th><th>السعر</th><th>الإجمالي</th></tr></thead>
                        <tbody>${s.items.map((x, idx) => `<tr style="border-bottom: 1px solid rgba(212,175,55,0.05);"><td style="padding: 3px;">${idx + 1}</td><td style="padding: 3px; font-weight: 500;">${this.e(x.productName)}</td><td style="padding: 3px;">${x.quantity}</td><td style="padding: 3px;">${this.e(this.fm(x.price))}</td><td style="padding: 3px; font-weight: bold;">${this.e(this.fm(x.total))}</td></tr>`).join('')}</tbody>
                    </table>
                </div>
                <div style="display: flex; justify-content: flex-end;">
                    <div style="min-width: 150px; background: rgba(212, 175, 55, 0.03); padding: 5px; border-radius: 5px; border: 1px solid var(--border-color); font-size: 0.7rem;">
                        <div style="display: flex; justify-content: space-between; margin-bottom: 2px;"><span>الإجمالي:</span><span style="font-weight: bold;">${this.e(this.fm(s.subtotal))}</span></div>
                        <div style="display: flex; justify-content: space-between; margin-bottom: 2px; color: var(--success-color);"><span>المدفوع:</span><span style="font-weight: bold;">${this.e(this.fm(s.paid))}</span></div>
                        <div style="display: flex; justify-content: space-between; padding-top: 4px; border-top: 1px solid var(--border-color); color: var(--primary-color); font-weight: bold; font-size: 0.9rem;"><span>الصافي:</span><span>${this.e(this.fm(s.total))}</span></div>
                        ${s.paymentType === 'installment' || s.paymentType === 'check' ? `<div style="display: flex; justify-content: space-between; margin-top: 2px; color: var(--danger-color);"><span>المتبقي:</span><span style="font-weight: bold;">${this.e(this.fm(s.total - s.paid))}</span></div>` : ''}
                    </div>
                </div>
            </div>
            <div class="d-flex gap-2" style="justify-content:center;margin-top:10px">
                <button class="btn btn-sm btn-primary" style="padding: 4px 15px; font-weight: bold; font-size: 0.75rem;" onclick="PrintManager.pi('${this.e(s.id)}','sale')">🖨️ طباعة</button>
                <button class="btn btn-sm btn-secondary" style="padding: 4px 15px; font-size: 0.75rem;" onclick="UI.cm()">إغلاق</button>
            </div>`)
    },
ds(i){if(confirm(this.t('confirmDelete'))){DataManager.deleteSale(i);this.st(this.t('delete'),'success');this.showPage('sales')}},
    rpur() {
    const p = DataManager.getPurchases().sort((a, b) => new Date(b.date) - new Date(a.date));
    const s = DataManager.getSuppliers();
    return `<div class="card">
            <div class="card-header"><h3 class="card-title">🧾 ${this.t('mgmtPurchases')}</h3><button class="btn btn-primary" onclick="UI.opur()">+ ${this.t('newPurchase')}</button></div>
            <div class="table-container"><table class="data-table"><thead><tr><th>${this.t('invoiceNum')}</th><th>${this.t('supplier')}</th><th>${this.t('date')}</th><th>${this.t('total')}</th><th>${this.t('actions')}</th></tr></thead>
            <tbody>${p.map(x => { const u = s.find(y => y.id === x.supplierId); return `<tr><td>#${this.e(x.id)}</td><td>${u ? this.e(u.name) : '-'}</td><td>${this.e(this.fd(x.date))}</td><td style="font-weight:bold;">${this.e(this.fm(x.total))}</td><td>
                <button class="btn btn-sm btn-primary" onclick="UI.vpur('${this.e(x.id)}')">${this.t('view')}</button>
                <button class="btn btn-sm btn-danger" onclick="UI.dpur('${this.e(x.id)}')">${this.t('delete')}</button>
        </td></tr>` }).join('')}</tbody></table></div></div>`;
},
opur(){
    this.tempItems = [];
    const s=DataManager.getSuppliers(),p=DataManager.getProducts();
        this.sm('📥 ' + this.t('newPurchase'), `
        <div class="d-flex" style="justify-content: flex-end; margin-bottom: 2px;">
            <button type="button" class="btn btn-sm btn-secondary" style="border: 1px solid var(--border-color); font-weight:bold;" onclick="UI.tfs()">🖥️</button>
        </div>
        <form onsubmit="UI.spur(event)" style="padding: 2px;">
            <div class="form-row" style="background: rgba(212, 175, 55, 0.03); padding: 6px; border-radius: 8px; border: 1px dashed var(--border-color); margin-bottom: 8px; display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 10px;">
                    <div class="form-group"><label class="form-label" style="font-size: 0.5rem">🔍 ${this.t('barcode')}</label><input type="text" class="form-input" oninput="UI.hbp(event)" autofocus style="height: 22px; font-size: 0.7rem;"></div>
                    <div class="form-group"><label class="form-label" style="font-size: 0.5rem">🏭 ${this.t('supplier')}</label><select name="supplierId" class="form-select" required style="height: 22px; font-size: 0.7rem;"><option value="">${this.t('selectSupplier')}</option>${s.map(x => `<option value="${this.e(x.id)}">${this.e(x.name)}</option>`).join('')}</select></div>
                    <div class="form-group"><label class="form-label" style="font-size: 0.5rem">📅 ${this.t('date')}</label><input type="date" name="date" class="form-input" value="${new Date().toISOString().split('T')[0]}" required style="height: 22px; font-size: 0.7rem;"></div>
            </div>
            <div class="form-row" style="background: var(--card-bg); padding: 6px; border-radius: 8px; margin-bottom: 8px; border: 1px solid rgba(212, 175, 55, 0.05); display: flex; align-items: flex-end; gap: 6px;">
                <div id="ppImage" style="width:35px; height:35px; border:1px solid var(--border-color); border-radius:4px; display:flex; align-items:center; justify-content:center; overflow:hidden; background:var(--bg-color);">🖼️</div>
                    <div style="flex: 2;"><label class="form-label" style="font-size: 0.5rem">${this.t('name')}</label><input type="text" class="form-input" list="prodNamesList" oninput="UI.pns(this.value, 'purchase')" style="height: 22px; font-size: 0.7rem;"></div>
                    <div style="flex: 2;"><label class="form-label" style="font-size: 0.5rem">${this.t('products')}</label><select class="form-select" id="ppid" onchange="UI.upp()" style="height: 22px; font-size: 0.7rem;"><option value="">${this.t('selectProd')}</option>${p.map(x => `<option value="${this.e(x.id)}" data-price="${x.purchasePrice}" data-img="${this.e(x.image || '')}">${this.e(x.name)}</option>`).join('')}</select></div>
                    <div style="width: 60px;"><label class="form-label" style="font-size: 0.5rem">${this.t('quantity')}</label><input type="number" class="form-input" id="pq" value="1" min="1" style="height: 22px; font-size: 0.7rem;"></div>
                    <div style="width: 80px;"><label class="form-label" style="font-size: 0.5rem">${this.t('price')}</label><input type="number" class="form-input" id="ppr" step="0.01" style="height: 22px; font-size: 0.7rem;"></div>
                <button type="button" class="btn btn-success" style="height: 22px; padding: 0 8px; font-size: 0.65rem;" onclick="UI.ai('purchase')">➕</button>
            </div>
            <div class="form-row" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 20px;">
                <div id="purchaseItemsTable" class="table-container" style="max-height: 200px; overflow-y: auto; border: 1px solid var(--border-color); border-radius: 8px; background: #000;">
                        <table class="data-table" style="font-size: 0.65rem;"><thead style="position: sticky; top: 0; z-index: 1;"><tr><th>${this.t('name')}</th><th style="width: 60px;">${this.t('quantity')}</th><th>${this.t('total')}</th><th></th></tr></thead><tbody></tbody></table>
                </div>
                <div style="background: rgba(212, 175, 55, 0.02); padding: 8px; border-radius: 8px; border: 1px solid var(--border-color); display: flex; flex-direction: column; justify-content: space-between;">
                        <div class="form-group"><label class="form-label" style="font-weight:bold; color:var(--primary-color); font-size: 0.65rem; display:block; text-align:center;">💰 ${this.t('total')}</label><input type="number" name="total" class="form-input" id="pto" readonly style="font-weight:900; color:var(--primary-color); background:transparent; border:none; text-align:center; font-size: 1.8rem; width:100%;"></div>
                        <div class="d-flex gap-2" style="margin-top: 8px;"><button type="submit" class="btn btn-primary" style="flex:2; font-weight:bold; font-size: 0.75rem; padding: 6px;">💾 ${this.t('save')}</button><button type="button" class="btn btn-secondary" style="flex:1; font-size: 0.7rem;" onclick="UI.cm()">${this.t('cancel')}</button></div>
                </div>
            </div>
            <datalist id="prodNamesList">${p.map(x => `<option value="${this.e(x.name)}">`).join('')}</datalist>
        </form>`)
},
upp(){const s=document.getElementById('ppid'),o=s.selectedOptions[0],pr=parseFloat(o.dataset.price)||0;document.getElementById('ppr').value=pr;const im=document.getElementById('ppImage');if(im){const url=o.dataset.img;im.innerHTML=url?`<img src="${url}" style="max-width:100%;max-height:100%;object-fit:cover">`:'🖼️'}},
hbp(e){const q=e.target.value;if(!q)return;const p=DataManager.getProducts().find(x=>x.code===q);if(p){const s=document.getElementById('ppid');s.value=p.id;this.upp();e.target.value='';document.getElementById('pq').focus()}},
spur(e){
    e.preventDefault();
    if(this.tempItems.length === 0) return this.st(this.t('productMgmt'), 'error');
    const f=e.target, tot=parseFloat(f.total.value);
    DataManager.addPurchase({supplierId:f.supplierId.value,date:new Date(f.date.value).toISOString(),items:this.tempItems,total:tot,status:'paid'});
    this.st(this.t('save'),'success');
    this.cm();
    this.showPage('purchases');
},
    vpur(i) {
        const p = DataManager.getPurchaseById(i); if (!p) return;
        const s = DataManager.getSupplierById(p.supplierId);
        this.sm('📜 عرض فاتورة الشراء الملكية', `
            <div class="d-flex" style="justify-content: flex-end; margin-bottom: 2px;">
                <button type="button" class="btn btn-sm btn-secondary" style="border: 1px solid var(--border-color); font-weight:bold; font-size: 0.55rem; padding: 1px 6px;" onclick="UI.tfs()">🖥️</button>
            </div>
            <div class="invoice-preview" style="background: var(--card-bg); color: var(--text-color); border: 1px solid var(--border-color); padding: 10px; border-radius: 8px; position: relative; overflow: hidden;">
                <div style="position: absolute; top: -40px; right: -40px; width: 100px; height: 100px; background: var(--primary-color); opacity: 0.06; border-radius: 50%;"></div>
                <div class="invoice-header" style="border-bottom: 1px solid var(--primary-color); padding-bottom: 6px; margin-bottom: 10px; display: flex; justify-content: space-between; align-items: flex-end;">
                    <div><h3 style="color: var(--primary-color); margin: 0; font-size: 1rem;">فاتورة شراء ملكية</h3><p style="margin: 0; opacity: 0.7; font-size: 0.65rem;">رقم: #${this.e(p.id)}</p></div>
                    <div style="text-align: left;"><p style="margin: 0; font-weight: bold; font-size: 0.8rem;">${this.e(this.fd(p.date))}</p></div>
                </div>
                <div style="margin-bottom:8px; background: rgba(212, 175, 55, 0.03); padding: 5px; border-radius: 6px; border: 1px solid rgba(212,175,55,0.1);"><h5 style="color: var(--primary-color); margin: 0; font-size: 0.6rem;">المورد</h5><p style="margin: 0; font-size: 0.9rem; font-weight: 600;">${s ? this.e(s.name) : '-'}</p></div>
                <div style="max-height: 30vh; overflow-y: auto; border: 1px solid rgba(212,175,55,0.1); border-radius: 6px; margin-bottom: 10px; background: #000;">
                    <table class="data-table" style="width: 100%; font-size: 0.75rem;">
                        <thead style="background: var(--primary-color); color: #000; position: sticky; top: 0;"><tr><th>#</th><th>المنتج</th><th>الكمية</th><th>السعر</th><th>الإجمالي</th></tr></thead>
                        <tbody>${p.items.map((x, idx) => `<tr style="border-bottom: 1px solid rgba(212,175,55,0.05);"><td style="padding: 4px;">${idx + 1}</td><td style="padding: 4px; font-weight: 500;">${this.e(x.productName)}</td><td style="padding: 4px;">${x.quantity}</td><td style="padding: 4px;">${this.e(this.fm(x.price))}</td><td style="padding: 4px; font-weight: bold;">${this.e(this.fm(x.total))}</td></tr>`).join('')}</tbody>
                    </table>
                </div>
                <div style="display: flex; justify-content: flex-end;">
                    <div style="min-width: 120px; background: rgba(212, 175, 55, 0.03); padding: 6px; border-radius: 6px; border: 1px solid var(--border-color); text-align: center;">
                        <span style="display: block; font-size: 0.6rem; color: #fff; margin-bottom: 2px;">إجمالي المشتريات</span>
                        <span style="display: block; color: var(--primary-color); font-weight: 900; font-size: 1.5rem; line-height: 1;">${this.e(this.fm(p.total))}</span>
                    </div>
                </div>
            </div>
            <div class="d-flex gap-3" style="justify-content:center;margin-top:12px">
                <button class="btn btn-sm btn-primary" style="padding: 5px 20px; font-weight: bold; font-size: 0.8rem;" onclick="PrintManager.pi('${this.e(p.id)}','purchase')">🖨️ طباعة</button>
                <button class="btn btn-sm btn-secondary" style="padding: 5px 20px; font-size: 0.8rem;" onclick="UI.cm()">إغلاق</button>
            </div>`)
    },
dpur(i){if(confirm('هل أنت متأكد من حذف هذه الفاتورة؟')){DataManager.deletePurchase(i);this.st('تم حذف الفاتورة بنجاح','success');this.showPage('purchases')}},
rc(){
    const c = DataManager.getCustomers();
    return `<div class="card">
            <div class="card-header"><h3 class="card-title">👥 إدارة العملاء</h3><button class="btn btn-primary" onclick="UI.oc()">+ عميل جديد</button></div>
            <div class="table-container"><table class="data-table"><thead><tr><th>${this.t('image')}</th><th>الاسم</th><th>رقم الهاتف</th><th>نقاط الولاء</th><th>الإجراءات</th></tr></thead>
        <tbody>${c.map(x=>`<tr>
                <td>${x.image ? `<img src="${this.e(x.image)}" onclick="UI.vpi(this.src, '${this.e(x.name)}')" style="height: 35px; width: 35px; object-fit: cover; border-radius: 50%; vertical-align: middle; border: 1px solid var(--border-color); cursor:zoom-in;">` : '👤'}</td>
                <td>${this.e(x.name)}</td><td>${this.e(x.phone)||'-'}</td><td><span class="badge" style="background:#d4af37; color:#000;">⭐ ${x.points || 0}</span></td><td>
                <button class="btn btn-sm btn-primary" onclick="UI.oc('${this.e(x.id)}')">تعديل</button>
                <button class="btn btn-sm btn-danger" onclick="UI.dc('${this.e(x.id)}')">حذف</button>
        </td></tr>`).join('')}</tbody></table></div></div>`;
},
oc(i){
    const c = i ? DataManager.getCustomerById(i) : null;
        // تعديل أبعاد النافذة للعملاء لتكون أوسع وأكثر تنظيماً
        this.sm(i ? '👤 تعديل بيانات العميل' : '👤 إضافة عميل جديد', `
        <form onsubmit="UI.sc(event)" style="min-width: 600px; padding: 10px;">
            <input type="hidden" name="id" value="${this.e(i||'')}">
                <div class="form-group"><label class="form-label">الاسم الكامل</label><input type="text" name="name" class="form-input" value="${c?this.e(c.name):''}" required style="font-size: 1.1rem; font-weight: bold;"></div>
            <div class="form-group">
                <label class="form-label">🖼️ صورة العميل</label>
                <div class="d-flex align-center gap-3" style="background: rgba(255,255,255,0.02); padding: 10px; border-radius: 8px; border: 1px dashed var(--border-color);">
                    <div id="custImagePreview" style="min-width: 60px; height: 60px; border-radius: 50%; overflow: hidden; display: flex; align-items: center; justify-content: center; background: #000; border: 1px solid var(--primary-color);">${c && c.image ? `<img src="${this.e(c.image)}" style="width:100%; height:100%; object-fit:cover;">` : '👤'}</div>
                    <input type="file" accept="image/*" class="form-input" onchange="UI.ucip(event)">
                    <input type="hidden" name="image" id="custImageData" value="${c ? this.e(c.image || '') : ''}">
                </div>
            </div>
            <div class="form-row">
                    <div class="form-group"><label class="form-label">رقم الهاتف</label><input type="text" name="phone" class="form-input" value="${c?this.e(c.phone):''}"></div>
                    <div class="form-group"><label class="form-label">البريد الإلكتروني</label><input type="email" name="email" class="form-input" value="${c?this.e(c.email):''}"></div>
            </div>
                <div class="form-group"><label class="form-label">العنوان</label><input type="text" name="address" class="form-input" value="${c?this.e(c.address):''}"></div>
                <div class="d-flex gap-2" style="justify-content:flex-end;margin-top:20px"><button type="button" class="btn btn-secondary" onclick="UI.cm()">إلغاء</button><button type="submit" class="btn btn-primary">حفظ البيانات</button></div>
        </form>
    `);
},
sc(e){
    e.preventDefault();
    const f=e.target, i=f.id.value;
    
    // 3. التحقق من بيانات العميل
    if (!f.name.value.trim()) return this.st(this.t('name'), 'error');

    const d={
        name:f.name.value.trim(),
        phone:f.phone.value.trim(),
        email:f.email.value.trim(),
        address:f.address.value.trim(),
        image: f.image.value
    };
    if(i) DataManager.updateCustomer(i,d);
    else DataManager.addCustomer(d);
    this.st(this.t('save'),'success');
    this.cm(); 
    this.showPage('customers');
},
dc(i){if(confirm(this.t('confirmDelete'))){DataManager.deleteCustomer(i);this.st(this.t('delete'),'success');this.showPage('customers')}},
rsup(){
    const s = DataManager.getSuppliers();
    return `<div class="card">
            <div class="card-header"><h3 class="card-title">إدارة الموردين</h3><button class="btn btn-primary" onclick="UI.osup()">+ مورد جديد</button></div>
            <div class="table-container"><table class="data-table"><thead><tr><th>الاسم</th><th>رقم الهاتف</th><th>العنوان</th><th>الإجراءات</th></tr></thead>
        <tbody>${s.map(x=>`<tr><td>${this.e(x.name)}</td><td>${this.e(x.phone)||'-'}</td><td>${this.e(x.address)||'-'}</td><td>
                <button class="btn btn-sm btn-primary" onclick="UI.osup('${this.e(x.id)}')">تعديل</button>
                <button class="btn btn-sm btn-danger" onclick="UI.dsup('${this.e(x.id)}')">حذف</button>
        </td></tr>`).join('')}</tbody></table></div></div>`;
},
osup(i){
    const s = i ? DataManager.getSupplierById(i) : null;
        this.sm(i ? 'تعديل بيانات المورد' : 'إضافة مورد جديد', `
        <form onsubmit="UI.ssup(event)">
            <input type="hidden" name="id" value="${this.e(i||'')}">
                <div class="form-group"><label class="form-label">اسم المورد</label><input type="text" name="name" class="form-input" value="${s?this.e(s.name):''}" required></div>
            <div class="form-row">
                    <div class="form-group"><label class="form-label">رقم الهاتف</label><input type="text" name="phone" class="form-input" value="${s?this.e(s.phone):''}"></div>
                    <div class="form-group"><label class="form-label">البريد الإلكتروني</label><input type="email" name="email" class="form-input" value="${s?this.e(s.email):''}"></div>
            </div>
                <div class="form-group"><label class="form-label">العنوان</label><input type="text" name="address" class="form-input" value="${s?this.e(s.address):''}"></div>
                <div class="d-flex gap-2" style="justify-content:flex-end;margin-top:20px"><button type="button" class="btn btn-secondary" onclick="UI.cm()">إلغاء</button><button type="submit" class="btn btn-primary">حفظ البيانات</button></div>
        </form>
    `);
},
ssup(e){
    e.preventDefault();
    const f=e.target, i=f.id.value, d={name:f.name.value,phone:f.phone.value,email:f.email.value,address:f.address.value};
    if(i) DataManager.updateSupplier(i,d);
    else DataManager.addSupplier(d);
    this.st(this.t('save'),'success');
    this.cm(); 
    this.showPage('suppliers');
},
dsup(i){if(confirm(this.t('confirmDelete'))){DataManager.deleteSupplier(i);this.st(this.t('delete'),'success');this.showPage('suppliers')}},

// تفعيل صفحة التصنيفات بالكامل
rcat() {
    const cats = DataManager.getCategories();
    return `<div class="card">
            <div class="card-header"><h3 class="card-title">🏷️ تصنيفات المنتجات</h3><button class="btn btn-primary" onclick="UI.ocat()">+ تصنيف جديد</button></div>
            <div class="table-container"><table class="data-table"><thead><tr><th>اسم التصنيف</th><th>الوصف</th><th>الإجراءات</th></tr></thead>
        <tbody>${cats.map(x => `<tr><td>${this.e(x.name)}</td><td>${this.e(x.description || '-')}</td><td>
                <button class="btn btn-sm btn-primary" onclick="UI.ocat('${this.e(x.id)}')">تعديل</button>
                <button class="btn btn-sm btn-danger" onclick="UI.dcat('${this.e(x.id)}')">حذف</button>
        </td></tr>`).join('')}</tbody></table></div></div>`;
},
ocat(id) {
    const c = id ? DataManager.getCategoryById(id) : null;
        this.sm(id ? 'تعديل تصنيف' : 'إضافة تصنيف جديد', `
        <form onsubmit="UI.scat(event)">
            <input type="hidden" name="id" value="${id || ''}">
                <div class="form-group"><label class="form-label">اسم التصنيف</label><input type="text" name="name" class="form-input" value="${c ? this.e(c.name) : ''}" required></div>
                <div class="form-group"><label class="form-label">الوصف</label><input type="text" name="description" class="form-input" value="${c ? this.e(c.description) : ''}"></div>
                <div class="d-flex gap-2" style="justify-content:flex-end;margin-top:15px"><button type="button" class="btn btn-secondary" onclick="UI.cm()">إلغاء</button><button type="submit" class="btn btn-primary">حفظ</button></div>
        </form>
    `);
},
scat(e) {
    e.preventDefault();
    const f = e.target, id = f.id.value, d = { name: f.name.value, description: f.description.value };
    if (id) DataManager.updateCategory(id, d); else DataManager.addCategory(d);
    this.st(this.t('save'), 'success'); this.cm(); this.showPage('categories');
},
dcat(id) { if (confirm(this.t('confirmDelete'))) { DataManager.deleteCategory(id); this.st(this.t('delete'), 'success'); this.showPage('categories'); } },

// عرض سجل العمليات بالكامل
rlg(filter = '') {
    let logs = DataManager.getLogs().reverse();
    
    if (filter) {
        const q = filter.toLowerCase();
        logs = logs.filter(l => 
            l.action.toLowerCase().includes(q) || 
            l.details.toLowerCase().includes(q) || 
            l.user.toLowerCase().includes(q)
        );
    }

    return `<div class="card">
        <div class="card-header">
                <h3 class="card-title">📜 سجل عمليات النظام (${logs.length})</h3>
            <div class="d-flex gap-2">
                    <input type="text" id="logSearch" class="form-input" placeholder="بحث في السجلات..." 
                    value="${this.e(filter)}" oninput="UI.uflg()" style="width: 250px; height: 30px; font-size: 0.8rem;">
                    <button class="btn btn-sm btn-danger" onclick="if(confirm('سيتم مسح كافة السجلات، هل أنت متأكد؟')){localStorage.removeItem('inv_audit_logs'); UI.showPage('logs');}">🗑️ مسح</button>
            </div>
        </div>
        <div class="table-container">
            <table class="data-table" style="font-size: 0.75rem;">
                    <thead><tr><th>التاريخ</th><th>المستخدم</th><th>العملية</th><th>التفاصيل</th></tr></thead>
                <tbody>${logs.map(l => `<tr>
                        <td>${this.fd(l.time)} <small opacity="0.5">${new Date(l.time).toLocaleTimeString('ar-EG', {hour:'2-digit', minute:'2-digit'})}</small></td>
                        <td><span class="badge" style="background:#222; border:1px solid #444">${l.user ? this.e(l.user) : '👤 غير معروف'}</span></td>
                    <td><span class="badge" style="background:${l.action === 'حذف' ? '#ef4444' : '#d4af37'}; color:#000;">${l.action}</span></td>
                    <td>${this.e(l.details)}</td>
                </tr>`).join('')}</tbody>
            </table>
        </div>
    </div>`;
},

uflg() {
    const q = document.getElementById('logSearch')?.value || '';
    this.showPage('logs', q);
},

rr() {
    const r = DataManager.getReturns();
    return `<div class="card">
            <div class="card-header"><h3 class="card-title">إدارة المرتجعات</h3><button class="btn btn-primary" onclick="UI.or()">+ مرتجع جديد</button></div>
            <div class="table-container"><table class="data-table"><thead><tr><th>رقم المرتجع</th><th>النوع</th><th>رقم الفاتورة</th><th>التاريخ</th><th>الإجمالي</th><th>الإجراءات</th></tr></thead>
            <tbody>${r.map(x => `<tr><td>#${this.e(x.id)}</td><td>${x.type === 'sale' ? 'مبيعات' : 'مشتريات'}</td><td>#${this.e(x.invoiceId)}</td><td>${this.e(this.fd(x.date))}</td><td>${this.e(this.fm(x.total))}</td><td>
                <button class="btn btn-sm btn-danger" onclick="UI.dr('${this.e(x.id)}')">حذف</button>
        </td></tr>`).join('')}</tbody></table></div></div>`;
},
or() {
    this.sm('إضافة مرتجع جديد', `
        <form onsubmit="UI.sr(event)">
            <div class="form-group">
                <label class="form-label">نوع المرتجع</label>
                <select name="type" class="form-select" onchange="UI.lri(this.value)" required>
                    <option value="">اختر النوع</option>
                    <option value="sale">مرتجع مبيعات (من فاتورة بيع)</option>
                    <option value="purchase">مرتجع مشتريات (إلى مورد)</option>
                </select>
            </div>
            <div id="invoiceSelectContainer"></div>
            <div id="itemsReturnContainer"></div>
            <div class="d-flex gap-2" style="justify-content:flex-end;margin-top:20px">
                <button type="button" class="btn btn-secondary" onclick="UI.cm()">إلغاء</button>
                <button type="submit" class="btn btn-primary">حفظ المرتجع</button>
            </div>
        </form>
    `);
},
lri(type) {
    const invoices = type === 'sale' ? DataManager.getSales() : DataManager.getPurchases();
    const container = document.getElementById('invoiceSelectContainer');
    if (!container) return;
    container.innerHTML = `
        <div class="form-group">
            <label class="form-label">الفاتورة الأصلية</label>
            <select name="invoiceId" class="form-select" onchange="UI.sri('${type}', this.value)" required>
                <option value="">اختر الفاتورة</option>
                ${invoices.map(i => `<option value="${i.id}">فاتورة #${i.id} - بتاريخ ${this.fd(i.date)}</option>`).join('')}
            </select>
        </div>
    `;
    document.getElementById('itemsReturnContainer').innerHTML = '';
},
sri(type, invoiceId) {
    if (!invoiceId) return;
    const invoice = type === 'sale' ? DataManager.getSaleById(invoiceId) : DataManager.getPurchaseById(invoiceId);
    const container = document.getElementById('itemsReturnContainer');
    if (!container) return;
    container.innerHTML = `
        <table class="data-table" style="margin-top:15px">
            <thead><tr><th>المنتج</th><th>الكمية</th><th>كمية المرتجع</th></tr></thead>
            <tbody>
                ${invoice.items.map((item, idx) => `
                    <tr>
                        <td>${this.e(item.productName)}</td>
                        <td>${item.quantity}</td>
                        <td>
                            <input type="number" name="qty_${idx}" class="form-input" min="0" max="${item.quantity}" value="0">
                            <input type="hidden" name="pid_${idx}" value="${this.e(item.productId)}">
                            <input type="hidden" name="pname_${idx}" value="${this.e(item.productName)}">
                            <input type="hidden" name="price_${idx}" value="${item.price}">
                        </td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
        <input type="hidden" name="itemsCount" value="${invoice.items.length}">
    `;
},
sr(e) {
    e.preventDefault();
    const f = e.target, type = f.type.value, invoiceId = f.invoiceId.value, itemsCount = parseInt(f.itemsCount.value);
    const items = [];
    let total = 0;
    for (let i = 0; i < itemsCount; i++) {
        const qty = parseInt(f[`qty_${i}`].value);
        if (qty > 0) {
            const price = parseFloat(f[`price_${i}`].value);
            items.push({ productId: f[`pid_${i}`].value, productName: f[`pname_${i}`].value, quantity: qty, price: price, total: qty * price });
            total += qty * price;
        }
    }
    if (items.length === 0) return this.st(this.t('quantity'), 'error');
    DataManager.addReturn({ type, invoiceId, date: new Date().toISOString(), items, total });
    this.st(this.t('save'), 'success');
    this.cm();
    this.showPage('returns');
},
dr(id) {
    if (confirm(this.t('confirmDelete'))) {
        DataManager.deleteReturn(id);
        this.st(this.t('delete'), 'success');
        this.showPage('returns');
    }
},
re() {
    const expenses = DataManager.getExpenses();
        const settings = DataManager.getSettings();
    return `<div class="card">
            <div class="card-header"><h3 class="card-title">${this.t('mgmtExpenses')}</h3><button class="btn btn-primary" onclick="UI.oe()">+ ${this.t('newExpense')}</button></div>
            <div class="table-container"><table class="data-table"><thead><tr><th>${this.t('date')}</th><th>${this.t('categories')}</th><th>${this.t('amount')}</th><th>${this.t('description')}</th><th>${this.t('actions')}</th></tr></thead>
            <tbody>${expenses.map(x => `<tr><td>${this.e(this.fd(x.date))}</td><td><span class="badge">${this.e(x.category)}</span></td><td>${this.e(this.fm(x.amount))}</td><td>${this.e(x.description)}</td><td>
                <button class="btn btn-sm btn-primary" onclick="UI.oe('${this.e(x.id)}')">${this.t('edit')}</button>
                <button class="btn btn-sm btn-danger" onclick="UI.de('${this.e(x.id)}')">${this.t('delete')}</button>
        </td></tr>`).join('')}</tbody></table></div></div>`;
},
oe(id) {
    const exp = id ? DataManager.getExpenseById(id) : null;
        // تصنيفات مصروفات مترجمة
        const catsDict = {
            ar: ['إيجار', 'كهرباء', 'رواتب', 'أخرى'],
            en: ['Rent', 'Electricity', 'Salaries', 'Other'],
            fr: ['Loyer', 'Électricité', 'Salaires', 'Autre']
        };
        const lang = DataManager.getSettings().language || 'ar';
        const categories = catsDict[lang] || catsDict['en'];

        this.sm(id ? this.t('edit') : this.t('newExpense'), `
        <form onsubmit="UI.se(event)">
            <input type="hidden" name="id" value="${this.e(id || '')}">
            <div class="form-row">
                    <div class="form-group"><label class="form-label">${this.t('categories')}</label><input type="text" name="category" list="expCats" class="form-input" value="${exp ? this.e(exp.category) : ''}" required><datalist id="expCats">${categories.map(c => `<option value="${c}">`).join('')}</datalist></div>
                    <div class="form-group"><label class="form-label">${this.t('date')}</label><input type="date" name="date" class="form-input" value="${exp ? exp.date.split('T')[0] : new Date().toISOString().split('T')[0]}" required></div>
                </div>
                <div class="form-group"><label class="form-label">${this.t('amount')}</label><input type="number" name="amount" class="form-input" step="0.01" value="${exp ? exp.amount : ''}" required></div>
                <div class="form-group"><label class="form-label">${this.t('description')}</label><textarea name="description" class="form-input" rows="3">${exp ? this.e(exp.description) : ''}</textarea></div>
                <div class="d-flex gap-2" style="justify-content:flex-end;margin-top:20px"><button type="button" class="btn btn-secondary" onclick="UI.cm()">${this.t('cancel')}</button><button type="submit" class="btn btn-primary">${this.t('save')}</button></div>
        </form>
    `);
},
se(ev) {
    ev.preventDefault();
    const f = ev.target, id = f.id.value, data = { category: f.category.value, amount: parseFloat(f.amount.value), date: new Date(f.date.value).toISOString(), description: f.description.value };
    if (id) DataManager.updateExpense(id, data); else DataManager.addExpense(data);
    this.st(this.t('save'), 'success');
    this.cm(); this.showPage('expenses');
},
de(id) { if (confirm(this.t('confirmDelete'))) { DataManager.deleteExpense(id); this.st(this.t('delete'), 'success'); this.showPage('expenses'); } },
rrep(startDate, endDate) {
    const sales = ReportsManager.getSalesReport(startDate, endDate);
    const expenses = ReportsManager.getExpensesReport(startDate, endDate);
    const pl = ReportsManager.getProfitLossReport(startDate, endDate);
    const employeeSales = ReportsManager.getEmployeeSalesReport(startDate, endDate);
    const categorySales = ReportsManager.getSalesByCategoryReport(startDate, endDate);

    return `
        <div class="card">
            <div class="card-header">
                    <h3 class="card-title">${this.t('financialReports')}</h3>
                <div class="d-flex gap-2 align-items-center">
                    <input type="date" id="repStart" class="form-input" value="${startDate || ''}">
                    <input type="date" id="repEnd" class="form-input" value="${endDate || ''}">
                    <div class="d-flex gap-1" style="flex-wrap: wrap;">
                            <button class="btn btn-primary" onclick="UI.urp()">${this.t('updateReport')}</button>
                            <button class="btn btn-secondary" onclick="ReportsManager.sendEmailReport(document.getElementById('repStart').value, document.getElementById('repEnd').value)">📧 ${this.t('sendEmail')}</button>
                            <button class="btn btn-success" onclick="ReportsManager.shareWhatsAppReport(document.getElementById('repStart').value, document.getElementById('repEnd').value)">📱 ${this.t('whatsapp')}</button>
                    </div>
                </div>
            </div>

            <div class="dashboard-grid" style="margin-top:20px">
                    <div class="stat-card"><h3>إجمالي المبيعات</h3><p>${this.e(this.fm(sales.total))}</p></div>
                    <div class="stat-card"><h3>إجمالي المصروفات</h3><p style="color:var(--danger-color)">${this.e(this.fm(expenses.total))}</p></div>
                    <div class="stat-card"><h3>صافي الربح</h3><p style="color:${pl.netProfit >= 0 ? 'var(--success-color)' : 'var(--danger-color)'}">${this.e(this.fm(pl.netProfit))}</p></div>
            </div>

            <div class="form-row" style="display:grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap:20px; margin-top:20px">
                <div class="card">
                        <div class="card-header"><h4>تحليل المصروفات حسب التصنيف</h4></div>
                        <table class="data-table">
                            <thead><tr><th>التصنيف</th><th>المبلغ</th></tr></thead>
                        <tbody>
                            ${Object.entries(expenses.byCategory).length > 0 ? 
                                Object.entries(expenses.byCategory).map(([cat, amount]) => `<tr><td>${this.e(cat)}</td><td>${this.e(this.fm(amount))}</td></tr>`).join('') :
                                '<tr><td colspan="2">لا توجد بيانات</td></tr>'}
                        </tbody>
                    </table>
                </div>
                <div class="card">
                        <div class="card-header"><h4>ملخص نشاط المبيعات</h4></div>
                    <div style="padding: 20px;">
                            <p style="margin-bottom:10px"><strong>عدد الفواتير الصادرة:</strong> ${sales.count}</p>
                            <p style="margin-bottom:10px"><strong>متوسط قيمة الفاتورة:</strong> ${this.e(this.fm(sales.average))}</p>
                            <p style="margin-bottom:10px"><strong>عدد العملاء الذين تم خدمتهم:</strong> ${sales.customers}</p>
                            <p><strong>نسبة الربح من المبيعات:</strong> ${pl.margin}%</p>
                    </div>
                </div>
            </div>

            <div class="card" style="margin-top:20px">
                <div class="card-header">
                        <h4>مبيعات الموظفين / البائعين</h4>
                        <button class="btn btn-sm btn-success" onclick="UI.sce('${startDate || ''}', '${endDate || ''}')">💸 تسجيل العمولات كمصروف</button>
                </div>
                <table class="data-table">
                    <thead>
                        <tr>
                                <th>اسم الموظف</th>
                                <th>عدد الفواتير</th>
                                <th>إجمالي المبيعات</th>
                                <th>العمولة المستحقة</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${Object.entries(employeeSales).length > 0 ? 
                            Object.entries(employeeSales).map(([name, stat]) => `<tr><td>${this.e(name)}</td><td>${stat.count}</td><td>${this.e(this.fm(stat.total))}</td><td>${this.e(this.fm(stat.commission))}</td></tr>`).join('') :
                                '<tr><td colspan="4" style="text-align:center">لا توجد بيانات بائعين مسجلة</td></tr>'}
                    </tbody>
                </table>
            </div>

            <div class="card" style="margin-top:20px">
                <div class="card-header">
                        <h4>مبيعات المنتجات حسب التصنيف</h4>
                        <button class="btn btn-sm btn-primary" onclick="PrintManager.printCategorySales('${startDate || ''}', '${endDate || ''}')">🖨️</button>
                </div>
                <div class="table-container">
                    <table class="data-table">
                        <thead>
                            <tr>
                                    <th>التصنيف / المنتج</th>
                                    <th>الكمية المباعة</th>
                                    <th>إجمالي المبيعات</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${Object.entries(categorySales).length > 0 ? 
                                Object.entries(categorySales).map(([id, data]) => `
                                    <tr style="background: #f8fafc; font-weight: bold;">
                                        <td colspan="2">${this.e(data.name)}</td>
                                        <td>${this.e(this.fm(data.total))}</td>
                                    </tr>
                                    ${Object.values(data.products).map(p => `
                                        <tr>
                                            <td style="padding-right: 30px;">- ${this.e(p.name)}</td>
                                            <td>${p.qty}</td>
                                            <td>${this.e(this.fm(p.total))}</td>
                                        </tr>
                                    `).join('')}
                                `).join('') :
                                '<tr><td colspan="3" style="text-align:center">لا توجد مبيعات في هذه الفترة</td></tr>'}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>`;
},
urp() {
    const start = document.getElementById('repStart').value;
    const end = document.getElementById('repEnd').value;
    const container = document.getElementById('contentArea');
    if (container) container.innerHTML = this.rrep(start, end);
},
// تسجيل العمولات كمصروف (Settle Commissions as Expense)
sce(start, end) {
    const stats = ReportsManager.getEmployeeSalesReport(start, end);
    const totalComm = Object.values(stats).reduce((sum, s) => sum + (s.commission || 0), 0);

    if (totalComm <= 0) {
        this.st('لا توجد عمولات مستحقة لتسجيلها في هذه الفترة', 'warning');
        return;
    }

    if (confirm(`${this.t('confirmDelete')}?`)) {
        const description = `${this.t('employeeSales')} [${start || '...'} - ${end || '...'}]`;
        
        DataManager.addExpense({
            category: this.t('commissionRate'),
            amount: totalComm,
            date: new Date().toISOString(),
            description: description
        });

        this.st(this.t('save'), 'success');
        this.showPage('expenses');
    }
},
rset() {
    const s = DataManager.getSettings();
    return `<div class="card" style="max-width: 900px; margin: 0 auto;">
        <div class="card-header"><h3 class="card-title">⚙️ ${this.t('settings')}</h3></div>
        <div class="card-body" style="padding: 25px;">
            <form onsubmit="UI.sset(event)">
                
                <!-- القسم الأول: معلومات المؤسسة -->
                <div style="margin-bottom: 30px;">
                    <h4 style="color: var(--primary-color); border-bottom: 1px solid var(--border-color); padding-bottom: 8px; margin-bottom: 15px;">🏢 ${this.t('companyName')}</h4>
                    <div class="form-row">
                        <div class="form-group" style="flex: 1;">
                            <label class="form-label">🌐 ${this.t('lang')}</label>
                            <select name="language" class="form-select">
                                <option value="ar" ${s.language === 'ar' ? 'selected' : ''}>العربية (Arabic)</option>
                                <option value="en" ${s.language === 'en' ? 'selected' : ''}>English</option>
                                <option value="fr" ${s.language === 'fr' ? 'selected' : ''}>Français</option>
                                <option value="es" ${s.language === 'es' ? 'selected' : ''}>Español</option>
                                <option value="it" ${s.language === 'it' ? 'selected' : ''}>Italiano</option>
                            </select>
                        </div>
                        <div class="form-group" style="flex: 2;">
                            <label class="form-label">🏷️ ${this.t('companyName')}</label>
                            <input type="text" name="companyName" class="form-input" value="${this.e(s.companyName || '')}" required>
                        </div>
                    </div>
                    
                    <div class="form-group">
                        <label class="form-label">🖼️ ${this.t('image')} (الشعار)</label>
                        <div class="d-flex align-center gap-3" style="background: rgba(255,255,255,0.02); padding: 10px; border-radius: 8px; border: 1px dashed var(--border-color);">
                            <div id="logoPreview" style="min-width: 60px; height: 60px; display: flex; align-items: center; justify-content: center; background: #000; border-radius: 4px;">
                                ${s.logo ? `<img src="${this.e(s.logo)}" style="max-height: 50px;">` : '🖼️'}
                            </div>
                            <div style="flex: 1;">
                                <input type="file" id="companyLogoInput" class="form-input" accept="image/*" onchange="UI.ulp(event)">
                                <input type="hidden" name="logo" id="logoData" value="${this.e(s.logo || '')}">
                            </div>
                            ${s.logo ? `<button type="button" class="btn btn-danger" onclick="UI.rlp()">🗑️</button>` : ''}
                        </div>
                    </div>
                </div>

                <!-- القسم الثاني: بيانات الاتصال -->
                <div style="margin-bottom: 30px;">
                    <h4 style="color: var(--primary-color); border-bottom: 1px solid var(--border-color); padding-bottom: 8px; margin-bottom: 15px;">📞 ${this.t('address')} والاتصال</h4>
                    <div class="form-row">
                        <div class="form-group"><label class="form-label">${this.t('phone')}</label><input type="text" name="companyPhone" class="form-input" value="${this.e(s.companyPhone || '')}"></div>
                        <div class="form-group"><label class="form-label">${this.t('email')}</label><input type="email" name="companyEmail" class="form-input" value="${this.e(s.companyEmail || '')}"></div>
                    </div>
                    <div class="form-group">
                        <label class="form-label">${this.t('address')}</label>
                        <input type="text" name="companyAddress" class="form-input" value="${this.e(s.companyAddress || '')}">
                    </div>
                </div>

                <!-- القسم الثالث: الإعدادات المالية -->
                <div style="margin-bottom: 30px;">
                    <h4 style="color: var(--primary-color); border-bottom: 1px solid var(--border-color); padding-bottom: 8px; margin-bottom: 15px;">💰 الإعدادات المالية والعمولات</h4>
                    <div class="form-row">
                        <div class="form-group"><label class="form-label">${this.t('currency')}</label><input type="text" name="currency" class="form-input" value="${this.e(s.currency || '')}" required></div>
                        <div class="form-group"><label class="form-label">${this.t('tax')} (%)</label><input type="number" name="taxRate" class="form-input" value="${s.taxRate || 0}" step="0.01" required></div>
                    </div>
                    <div class="form-row">
                        <div class="form-group"><label class="form-label">📉 ${this.t('lowStockThreshold')}</label><input type="number" name="lowStockThreshold" class="form-input" value="${s.lowStockThreshold || 10}" required></div>
                        <div class="form-group"><label class="form-label">💹 ${this.t('commissionRate')} (%)</label><input type="number" name="defaultCommissionRate" class="form-input" value="${s.defaultCommissionRate || 0}" step="0.01" required></div>
                    </div>
                </div>

                <!-- القسم الرابع: الأمان -->
                <div style="margin-bottom: 30px;">
                    <h4 style="color: var(--primary-color); border-bottom: 1px solid var(--border-color); padding-bottom: 8px; margin-bottom: 15px;">🔒 ${this.t('password')} والوصول</h4>
                    <div class="form-group" style="max-width: 400px; position: relative;">
                        <label class="form-label">${this.t('password')} الدخول</label>
                        <input type="password" id="settingsPass" name="password" class="form-input" value="${this.e(s.password || '1234')}" required style="padding-left: 45px; font-size: 1.2rem; letter-spacing: 2px;">
                        <span onclick="UI.tp('settingsPass')" style="position: absolute; left: 12px; top: 38px; cursor: pointer; font-size: 1.2rem;" title="إظهار/إخفاء">👁️</span>
                    </div>
                </div>

                <!-- القسم الخامس: الماوس والمؤثرات (المربع الذهبي الموحد) -->
                <div class="form-group" style="background: rgba(212, 175, 55, 0.08); padding: 20px; border-radius: 15px; border: 2px solid var(--primary-color); margin: 25px 0; box-shadow: 0 10px 30px rgba(0,0,0,0.1);">
                    <h4 style="color: var(--primary-color); margin-bottom: 20px; display: flex; align-items: center; gap: 12px; font-size: 1.1rem; border-bottom: 1px solid rgba(212,175,55,0.2); padding-bottom: 10px;">${this.t('mouseSettingsTitle')}</h4>
                    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 15px;">
                        <div class="form-group">
                            <label class="form-label">${this.t('enableFollower')}</label>
                            <select name="showFollower" class="form-select">
                                <option value="true" ${s.showFollower ? 'selected' : ''}>${this.t('on')}</option>
                                <option value="false" ${!s.showFollower ? 'selected' : ''}>${this.t('off')}</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label class="form-label">${this.t('followerStyle')}</label>
                            <select name="followerShape" class="form-select">
                                <option value="circle" ${s.followerShape === 'circle' ? 'selected' : ''}>⭕ دائرة ملكية</option>
                                <option value="star" ${s.followerShape === 'star' ? 'selected' : ''}>⭐ نجمة متوهجة</option>
                                <option value="crown" ${s.followerShape === 'crown' ? 'selected' : ''}>👑 التاج الملكي</option>
                                <option value="heart" ${s.followerShape === 'heart' ? 'selected' : ''}>❤️ قلب نابض</option>
                                <option value="fire" ${s.followerShape === 'fire' ? 'selected' : ''}>🔥 كرة لهب</option>
                                <option value="ghost" ${s.followerShape === 'ghost' ? 'selected' : ''}>👻 الشبح المرح</option>
                                <option value="diamond" ${s.followerShape === 'diamond' ? 'selected' : ''}>💎 ماسة براقة</option>
                                <option value="sparkle" ${s.followerShape === 'sparkle' ? 'selected' : ''}>🎆 وميض سحري</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label class="form-label">${this.t('cursorStyle')}</label>
                            <select name="cursorShape" class="form-select">
                                <option value="default" ${s.cursorShape === 'default' ? 'selected' : ''}>🖱️ المؤشر الافتراضي</option>
                                <option value="gold" ${s.cursorShape === 'gold' ? 'selected' : ''}>👑 السهم الذهبي</option>
                                <option value="royal" ${s.cursorShape === 'royal' ? 'selected' : ''}>⚔️ السهم الملكي</option>
                                <option value="diamond" ${s.cursorShape === 'diamond' ? 'selected' : ''}>💎 المؤشر الماسي</option>
                                <option value="neon" ${s.cursorShape === 'neon' ? 'selected' : ''}>⚡ صاعقة النيون</option>
                                <option value="galaxy" ${s.cursorShape === 'galaxy' ? 'selected' : ''}>🌌 النجم الكوني</option>
                                <option value="sword" ${s.cursorShape === 'sword' ? 'selected' : ''}>⚔️ السيف الملكي</option>
                                <option value="wand" ${s.cursorShape === 'wand' ? 'selected' : ''}>🪄 العصا السحرية</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label class="form-label">${this.t('followerColor')}</label>
                            <input type="color" name="followerColor" class="form-input" value="${s.followerColor || '#d4af37'}" style="height:35px; padding:2px; cursor:pointer;">
                        </div>
                        <div class="form-group">
                            <label class="form-label">${this.t('cursorColor')}</label>
                            <input type="color" name="cursorColor" class="form-input" value="${s.cursorColor || '#d4af37'}" style="height:35px; padding:2px; cursor:pointer;">
                        </div>
                    </div>
                </div>

                <!-- القسم السادس: النسخ الاحتياطي والنظام -->
                <div class="form-row" style="background: rgba(255,255,255,0.03); padding: 20px; border-radius: 12px; border: 1px solid var(--border-color); margin-top: 20px; align-items: center;">
                    <div style="flex: 1;">
                        <h4 style="margin: 0; color: #fff;">💾 ${this.t('backupRestore')}</h4>
                        <p style="font-size: 0.8rem; opacity: 0.7; margin-top: 5px;">احتفظ بنسخة من بياناتك أو استعدها من ملف خارجي.</p>
                    </div>
                    <div class="d-flex gap-2">
                        <button type="button" class="btn btn-success" onclick="UI.eb()">📥 ${this.t('backup')}</button>
                        <button type="button" class="btn btn-danger" onclick="document.getElementById('importInput').click()">📤 ${this.t('restore')}</button>
                        <input type="file" id="importInput" style="display:none" accept=".json" onchange="UI.ib(event)">
                    </div>
                </div>

                <div style="margin-top: 30px; border-top: 1px solid var(--border-color); padding-top: 20px; text-align: center;">
                    <button type="submit" class="btn btn-primary" style="padding: 12px 60px; font-size: 1.1rem; font-weight: bold;">💾 ${this.t('save')} الإعدادات</button>
                </div>
            </form>
        </div>
    </div>`;
},
sset(e) {
    e.preventDefault();
    const f = e.target;
    const settings = {
        ...DataManager.getSettings(),
        logo: f.logo.value,
        companyName: f.companyName.value,
        language: f.language.value,
        showFollower: f.showFollower.value === 'true',
        followerShape: f.followerShape.value,
        cursorShape: f.cursorShape.value,
        followerColor: f.followerColor.value,
        cursorColor: f.cursorColor.value,
        currency: f.currency.value,
        taxRate: parseFloat(f.taxRate.value),
        password: f.password.value,
        lowStockThreshold: parseInt(f.lowStockThreshold.value),
        defaultCommissionRate: parseFloat(f.defaultCommissionRate.value),
        companyAddress: f.companyAddress.value,
        companyPhone: f.companyPhone.value,
        companyEmail: f.companyEmail.value
    };
    DataManager.saveSettings(settings);
    this.st('تم حفظ الإعدادات بنجاح', 'success');
    setTimeout(() => location.reload(), 1000);
},
// تصدير البيانات (Export Backup)
eb() {
    const data = {};
    for(let i=0; i<localStorage.length; i++){
        const k = localStorage.key(i);
        data[k] = localStorage.getItem(k);
    }
    const blob = new Blob([JSON.stringify(data)], {type: 'application/json'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `backup_${new Date().toISOString().split('T')[0]}.json`;
    a.click();
},
// استيراد البيانات (Import Backup)
ib(e) {
    const file = e.target.files[0];
    if(!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
        try {
            const data = JSON.parse(ev.target.result);
            if(confirm('سيتم استبدال جميع البيانات الحالية بالنسخة الاحتياطية، هل أنت متأكد؟')) {
                localStorage.clear();
                for(const k in data) localStorage.setItem(k, data[k]);
                location.reload();
            }
        } catch (err) {
            this.st('ملف غير صالح', 'error');
    }
}
    reader.readAsText(file);
},

// واجهة البيع السريع (Express POS)
rpos(filter = '', catId = '') {
    let p = DataManager.getProducts().filter(x => x.quantity > 0);
    const cats = DataManager.getCategories();

    if (filter) {
        const q = filter.toLowerCase();
        p = p.filter(x => x.name.toLowerCase().includes(q) || x.code.toLowerCase().includes(q));
    }
    if (catId) p = p.filter(x => x.categoryId === catId);

    return `
    <div class="form-row" style="display: flex; height: calc(100vh - 120px); gap: 20px;">
        <div class="card" style="flex: 2; min-width: 300px; display: flex; flex-direction: column;">
            <div class="card-header">
                <h3>⚡ نقطة البيع السريع</h3>
                <div class="d-flex gap-2">
                    <input type="text" class="form-input" placeholder="بحث بالاسم أو الكود..." oninput="UI.ufpos(this.value)" style="width:200px">
                    <select class="form-select" onchange="UI.ufpos(null, this.value)" style="width:150px">
                        <option value="">كل التصنيفات</option>
                        ${cats.map(c => `<option value="${c.id}">${c.name}</option>`).join('')}
                    </select>
                </div>
            </div>
            <div class="pos-product-grid" style="overflow-y: auto;">
                ${p.map(x => `
                    <div class="stat-card" style="padding: 10px; cursor: pointer; text-align: center;" onclick="UI.apos('${x.id}')">
                        ${x.image ? `<img src="${x.image}" style="width:100%; height:70px; object-fit:cover; border-radius:4px;">` : '<div style="height:70px; display:flex; align-items:center; justify-content:center; background:#111; border-radius:4px;">🖼️</div>'}
                        <div style="font-size: 0.8rem; margin-top: 5px; font-weight: bold; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${x.name}</div>
                        <div style="color: var(--primary-color); font-size: 0.8rem;">${this.fm(x.salePrice)}</div>
                    </div>`).join('')}
            </div>
        </div>
        <div class="card" style="flex: 1; min-width: 280px; display: flex; flex-direction: column;">
            <div class="card-header"><h4>🛒 سلة المبيعات</h4> <button class="btn btn-sm btn-danger" onclick="UI.tempItems=[];UI.upv();">🗑️</button></div>
            <div id="posItems" style="flex: 1; overflow-y: auto; padding: 10px;"></div>
            <div style="padding: 15px; background: rgba(212,175,55,0.05);">
                <div class="d-flex" style="justify-content: space-between; margin-bottom: 10px;"><strong>الإجمالي:</strong> <span id="posTotal" style="color:var(--primary-color); font-size: 1.5rem; font-weight:bold;">0.00</span></div>
                <button class="btn btn-primary" style="width: 100%; padding: 12px; font-weight:bold;" onclick="UI.os(UI.tempItems)">إتمام عملية البيع</button>
            </div>
        </div>
    </div>`;
},
// تحديث فلتر POS
ufpos(q, c) {
    const search = q !== null ? q : document.querySelector('.pos-product-grid').parentElement.querySelector('input').value;
    const cat = c !== undefined ? c : document.querySelector('.pos-product-grid').parentElement.querySelector('select').value;
    document.getElementById('contentArea').innerHTML = this.rpos(search, cat);
},
// إضافة منتج في POS السريع
apos(id) {
    const p = DataManager.getProductById(id);
    const existing = this.tempItems.find(item => item.productId === id);
    if (existing) {
        if (existing.quantity < p.quantity) {
            existing.quantity++;
            existing.total = existing.quantity * existing.price;
        } else {
            return this.st(this.t('lowStock'), 'warning');
        }
    } else {
        this.tempItems.push({
            productId: p.id,
            productName: p.name,
            quantity: 1,
            price: p.salePrice,
            total: p.salePrice
        });
    }
    this.upv();
},
// تحديث عرض السلة في POS
upv() {
    const container = document.getElementById('posItems');
    if (!container) return;
    container.innerHTML = this.tempItems.map((item, idx) => `
        <div class="pos-cart-item">
            <div style="flex:1">
                <div style="font-weight:bold; font-size:0.9rem">${item.productName}</div>
                <div style="font-size:0.8rem; color:var(--primary-color)">${this.fm(item.price)}</div>
            </div>
            <div class="d-flex align-center gap-1">
                <button class="btn btn-sm btn-secondary" style="padding:2px 8px" onclick="UI.upiq_pos(${idx}, -1)">-</button>
                <span style="min-width:20px; text-align:center">${item.quantity}</span>
                <button class="btn btn-sm btn-secondary" style="padding:2px 8px" onclick="UI.upiq_pos(${idx}, 1)">+</button>
                <button class="btn btn-sm btn-danger" style="margin-left:5px; padding:2px 5px" onclick="UI.tempItems.splice(${idx},1);UI.upv();">×</button>
            </div>
        </div>
    `).join('');
    
    const total = this.tempItems.reduce((sum, i) => sum + i.total, 0);
    document.getElementById('posTotal').textContent = this.fm(total);
},
// تعديل الكمية في POS السريع
upiq_pos(idx, delta) {
    const item = this.tempItems[idx];
    const p = DataManager.getProductById(item.productId);
    const newQty = item.quantity + delta;
    if (newQty > 0 && newQty <= p.quantity) {
        item.quantity = newQty;
        item.total = item.quantity * item.price;
        this.upv();
    } else if (newQty > p.quantity) {
        this.st(this.t('lowStock'), 'warning');
    }
},
// وظيفة تشغيل الرسوم البيانية
    initDashboardCharts() {
        try {
            const canvas = document.getElementById('salesChart');
            if (!canvas || typeof Chart === 'undefined') return;

            if (this.dashboardChart) this.dashboardChart.destroy();

            const computedStyle = getComputedStyle(document.body);
            const currentTextColor = computedStyle.getPropertyValue('--text-color').trim() || '#000000';
            let currentGridColor = computedStyle.getPropertyValue('--border-color').trim() || 'rgba(0,0,0,0.1)';
            if (currentGridColor.includes('rgb')) currentGridColor = currentGridColor.replace('rgb', 'rgba').replace(')', ', 0.2)');

    const sales = DataManager.getSales();
    const purchases = DataManager.getPurchases();

    // استخراج آخر 7 أيام
    const last7Days = Array.from({length: 7}, (_, i) => {
        const d = new Date();
        d.setDate(d.getDate() - (6 - i));
        return d.toISOString().split('T')[0];
    });

    // تجميع بيانات المبيعات
    const salesData = last7Days.map(date => {
        const daySales = sales.filter(s => s.date.startsWith(date));
        return daySales.reduce((sum, s) => sum + (s.total || 0), 0);
    });

    // تجميع بيانات المشتريات
    const purchasesData = last7Days.map(date => {
        const dayPurchases = purchases.filter(p => p.date.startsWith(date));
        return dayPurchases.reduce((sum, p) => sum + (p.total || 0), 0);
    });

    const labels = last7Days.map(d => new Date(d).toLocaleDateString('ar-EG', {weekday: 'short'}));

            this.dashboardChart = new Chart(canvas, {
                type: 'line',
                data: {
                    labels: labels,
                    datasets: [{
                        label: 'إجمالي المبيعات',
                        data: salesData,
                        borderColor: '#d4af37', // اللون الذهبي
                        backgroundColor: 'rgba(212, 175, 55, 0.1)',
                        borderWidth: 3,
                        fill: true,
                        tension: 0.4
                    }, {
                        label: 'إجمالي المشتريات',
                        data: purchasesData,
                        borderColor: '#ef4444', // اللون الأحمر للمشتريات
                        backgroundColor: 'rgba(239, 68, 68, 0.05)',
                        borderWidth: 2,
                        borderDash: [5, 5],
                        fill: false,
                        tension: 0.4
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: { labels: { color: currentTextColor, font: { family: 'Cairo' } } }
                    },
                    scales: {
                        y: { ticks: { color: currentTextColor }, grid: { color: currentGridColor } },
                        x: { ticks: { color: currentTextColor }, grid: { color: currentGridColor } }
                    }
                }
            });
        } catch (err) {
            console.error('initDashboardCharts error: - ui.js:2505', err);
            console.error('initDashboardCharts error: - ui.js:2506', err);
        }
    },
cm() {
    const m = document.getElementById('modal');
    if (m) {
        const content = m.querySelector('.modal-content');
        if(content) content.style.animation = 'modalSlideOut 0.2s ease-in';
        if(content) content.classList.remove('is-fullscreen'); // تصفير الحالة عند الإغلاق
        setTimeout(() => { m.style.display = 'none'; }, 150);
    }
},
st(m,t='info'){
    const container = document.getElementById('toastContainer');
    if(!container) return alert(m);
    const toast = document.createElement('div');
    toast.className = `toast ${t}`;
    toast.innerHTML = `${this.e(m)}`;
    container.appendChild(toast);
    setTimeout(()=>toast.remove(), 3000);
},
fm(v){const s=DataManager.getSettings();return Number(v||0).toFixed(2)+' '+(s.currency||'')},
fd(d){
    const lang = DataManager.getSettings().language || 'ar';
    const locales = { ar: 'ar-EG', en: 'en-US', fr: 'fr-FR', es: 'es-ES', de: 'de-DE', tr: 'tr-TR', ru: 'ru-RU', zh: 'zh-CN', hi: 'hi-IN', it: 'it-IT' };
    return d ? new Date(d).toLocaleDateString(locales[lang] || 'en-US') : '-';
},
    updateDate() {
        const e = document.getElementById('currentDate');
        if (e) {
            const now = new Date();
            const lang = DataManager.getSettings().language || 'ar';
            const locales = { ar: 'ar-EG', en: 'en-US', fr: 'fr-FR', es: 'es-ES', de: 'de-DE', tr: 'tr-TR', ru: 'ru-RU', zh: 'zh-CN', hi: 'hi-IN', it: 'it-IT' };
            const locale = locales[lang] || 'en-US';
            
            const dateStr = now.toLocaleDateString(locale, { weekday: 'short', day: '2-digit', month: 'short' });
            const timeStr = now.toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit', second: '2-digit' });
            
            e.innerHTML = `
                <span class="time-box">🕒 ${timeStr}</span>
                <span class="date-box">${dateStr}</span>
            `;
        }
    },

// عرض شاشة تسجيل الدخول
rl() {
    document.body.innerHTML = `
        <div class="login-screen">
            <div class="login-box">
                <div class="logo"><h1>⚡ GDO SYSTEM</h1></div>
                <p class="mb-3">تسجيل الدخول للنظام</p>
                <form onsubmit="UI.hl(event)">
                    <div class="form-group">
                        <select id="loginRole" class="form-select" style="margin-bottom: 10px; text-align: center;">
                            <option value="admin">👨‍💼 مدير النظام</option>
                            <option value="cashier">💰 كاشير مبيعات</option>
                            <option value="warehouse">📦 أمين مخزن</option>
                        </select>
                    </div>
                    <div class="form-group" style="position: relative;">
                        <input type="password" id="loginPass" class="form-input" placeholder="كلمة المرور" autofocus required style="text-align:center; font-size:1.5rem; padding-left: 40px;">
                        <span onclick="UI.tp('loginPass')" style="position: absolute; left: 10px; top: 50%; transform: translateY(-50%); cursor: pointer; font-size: 1.2rem;" title="إظهار/إخفاء">👁️</span>
                    </div>
                    <button type="submit" class="btn btn-primary" style="width:100%">دخول</button>
                </form>
                <div style="margin-top: 15px;">
                    <a href="#" onclick="UI.rfp()" style="color: var(--primary-color); text-decoration: none; font-size: 0.85rem;">نسيت كلمة المرور؟</a>
                </div>
            </div>
        </div>`;
},
// استعادة كلمة المرور
rfp() {
    const email = prompt("يرجى إدخال البريد الإلكتروني المسجل للمدير في النظام:");
    if (!email) return;
    
    const settings = DataManager.getSettings();
    const correctEmail = settings.companyEmail;
    
    if (correctEmail && email.trim().toLowerCase() === correctEmail.trim().toLowerCase()) {
        alert(`تم التحقق بنجاح!\nكلمة المرور الخاصة بك هي: ${settings.password}`);
    } else {
        alert("البريد الإلكتروني غير صحيح أو غير مسجل في النظام!");
    }
},
// معالجة تسجيل الدخول
hl(e) {
    e.preventDefault();
    const pass = document.getElementById('loginPass').value;
    const role = document.getElementById('loginRole').value;
    const settings = DataManager.getSettings();
    
    if (pass === settings.password) {
        sessionStorage.setItem('inv_is_authenticated', 'true');
        sessionStorage.setItem('inv_role', role);
        location.reload();
    } else {
        alert('كلمة المرور غير صحيحة!');
    }
}
};
