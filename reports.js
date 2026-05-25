/**
 * نظام إدارة المخزون والمبيعات - التقارير والتحليلات
 * Inventory & Sales System - Reports & Analytics Module
 */

const ReportsManager = {
    // Get current settings
    getSettings() {
        return DataManager.getSettings();
    },

    // Format number as currency
    formatMoney(amount) {
        return Number(amount || 0).toFixed(2);
    },

    // Format date
    formatDate(dateStr) {
        if (!dateStr) return '-';
        const date = new Date(dateStr);
        return date.toLocaleDateString('ar-EG');
    },

    // Get sales report
    getSalesReport(startDate, endDate) {
        let sales = DataManager.getSales();
        
        if (startDate && endDate) {
            const start = new Date(startDate);
            const startTimestamp = start.getTime();
            const end = new Date(endDate);
            end.setHours(23, 59, 59, 999);
            const endTimestamp = end.getTime();
            
            sales = sales.filter(s => {
                const saleDate = new Date(s.date).getTime();
                return saleDate >= startTimestamp && saleDate <= endTimestamp;
            });
        }

        const customers = DataManager.getCustomers();
        const total = sales.reduce((sum, s) => sum + (s.total || 0), 0);
        const paid = sales.reduce((sum, s) => sum + (s.paid || 0), 0);
        const unpaid = total - paid;

        return {
            sales,
            count: sales.length,
            total,
            paid,
            unpaid,
            average: sales.length > 0 ? total / sales.length : 0,
            customers: [...new Set(sales.map(s => s.customerId))].length
        };
    },

    // Get purchases report
    getPurchasesReport(startDate, endDate) {
        let purchases = DataManager.getPurchases();
        
        if (startDate && endDate) {
            const start = new Date(startDate);
            const startTimestamp = start.getTime();
            const end = new Date(endDate);
            end.setHours(23, 59, 59, 999);
            const endTimestamp = end.getTime();
            
            purchases = purchases.filter(p => {
                const purchaseDate = new Date(p.date).getTime();
                return purchaseDate >= startTimestamp && purchaseDate <= endTimestamp;
            });
        }

        const suppliers = DataManager.getSuppliers();
        const total = purchases.reduce((sum, p) => sum + (p.total || 0), 0);

        return {
            purchases,
            count: purchases.length,
            total,
            average: purchases.length > 0 ? total / purchases.length : 0,
            suppliers: [...new Set(purchases.map(p => p.supplierId))].length
        };
    },

    // Get products report
    getProductsReport() {
        const products = DataManager.getProducts();
        const categories = DataManager.getCategories();
        
        const lowStock = products.filter(p => p.quantity <= (p.minStock || 10));
        const outOfStock = products.filter(p => p.quantity <= 0);
        const totalValue = products.reduce((sum, p) => sum + ((p.purchasePrice || 0) * (p.quantity || 0)), 0);
        const totalSaleValue = products.reduce((sum, p) => sum + ((p.salePrice || 0) * (p.quantity || 0)), 0);

        // Group by category
        const byCategory = {};
        categories.forEach(c => {
            const categoryProducts = products.filter(p => p.categoryId === c.id);
            if (categoryProducts.length > 0) {
                byCategory[c.id] = {
                    name: c.name,
                    count: categoryProducts.length,
                    totalQuantity: categoryProducts.reduce((sum, p) => sum + p.quantity, 0),
                    totalValue: categoryProducts.reduce((sum, p) => sum + (p.purchasePrice * p.quantity), 0)
                };
            }
        });

        return {
            products,
            count: products.length,
            lowStock: lowStock.length,
            outOfStock: outOfStock.length,
            totalValue,
            totalSaleValue,
            profit: totalSaleValue - totalValue,
            byCategory
        };
    },

    // Get expenses report
    getExpensesReport(startDate, endDate) {
        let expenses = DataManager.getExpenses();
        
        if (startDate && endDate) {
            const start = new Date(startDate);
            const startTimestamp = start.getTime();
            const end = new Date(endDate);
            end.setHours(23, 59, 59, 999);
            const endTimestamp = end.getTime();
            
            expenses = expenses.filter(e => {
                const expenseDate = new Date(e.date).getTime();
                return expenseDate >= startTimestamp && expenseDate <= endTimestamp;
            });
        }

        const total = expenses.reduce((sum, e) => sum + (e.amount || 0), 0);

        // Group by category
        const byCategory = {};
        expenses.forEach(e => {
            const cat = e.category || 'أخرى';
            if (!byCategory[cat]) {
                byCategory[cat] = 0;
            }
            byCategory[cat] += e.amount || 0;
        });

        return {
            expenses,
            count: expenses.length,
            total,
            average: expenses.length > 0 ? total / expenses.length : 0,
            byCategory
        };
    },

    // Get profit & loss report
    getProfitLossReport(startDate, endDate) {
        const salesReport = this.getSalesReport(startDate, endDate);
        const purchasesReport = this.getPurchasesReport(startDate, endDate);
        const expensesReport = this.getExpensesReport(startDate, endDate);

        const grossProfit = salesReport.total - purchasesReport.total;
        const netProfit = grossProfit - expensesReport.total;

        return {
            sales: salesReport.total,
            purchases: purchasesReport.total,
            expenses: expensesReport.total,
            grossProfit,
            netProfit,
            margin: salesReport.total > 0 ? (netProfit / salesReport.total * 100).toFixed(2) : 0
        };
    },

    // تقرير مبيعات الموظفين / البائعين
    getEmployeeSalesReport(startDate, endDate) {
        const report = this.getSalesReport(startDate, endDate);
        const stats = {};
        const settings = DataManager.getSettings();
        const rate = settings.defaultCommissionRate || 0;

        report.sales.forEach(s => {
            const seller = s.sellerName || 'غير محدد';
            if (!stats[seller]) {
                stats[seller] = { total: 0, count: 0, commission: 0 };
            }
            const total = s.total || 0;
            stats[seller].total += total;
            stats[seller].count += 1;
            stats[seller].commission += (total * rate / 100);
        });

        return stats;
    },

    // تقرير مبيعات المنتجات حسب التصنيف
    getSalesByCategoryReport(startDate, endDate) {
        const report = this.getSalesReport(startDate, endDate);
        const products = DataManager.getProducts();
        const categories = DataManager.getCategories();
        const stats = {};

        report.sales.forEach(s => {
            s.items.forEach(item => {
                const product = products.find(p => p.id === item.productId);
                const catId = product ? product.categoryId : 'other';
                const catName = categories.find(c => c.id === catId)?.name || 'أخرى';

                if (!stats[catId]) {
                    stats[catId] = { name: catName, products: {}, total: 0 };
                }

                if (!stats[catId].products[item.productId]) {
                    stats[catId].products[item.productId] = {
                        name: item.productName,
                        qty: 0,
                        total: 0
                    };
                }

                stats[catId].products[item.productId].qty += item.quantity;
                stats[catId].products[item.productId].total += item.total;
                stats[catId].total += item.total;
            });
        });

        return stats;
    },

    // Get customers report
    getCustomersReport() {
        const customers = DataManager.getCustomers();
        const sales = DataManager.getSales();

        // Calculate total purchases per customer
        const customerStats = {};
        sales.forEach(s => {
            if (!customerStats[s.customerId]) {
                customerStats[s.customerId] = { total: 0, count: 0 };
            }
            customerStats[s.customerId].total += s.total || 0;
            customerStats[s.customerId].count += 1;
        });

        const topCustomers = Object.entries(customerStats)
            .sort((a, b) => b[1].total - a[1].total)
            .slice(0, 10);

        return {
            count: customers.length,
            customerStats,
            topCustomers,
            totalSales: sales.reduce((sum, s) => sum + s.total, 0)
        };
    },

    // Get suppliers report
    getSuppliersReport() {
        const suppliers = DataManager.getSuppliers();
        const purchases = DataManager.getPurchases();

        // Calculate total purchases per supplier
        const supplierStats = {};
        purchases.forEach(p => {
            if (!supplierStats[p.supplierId]) {
                supplierStats[p.supplierId] = { total: 0, count: 0 };
            }
            supplierStats[p.supplierId].total += p.total || 0;
            supplierStats[p.supplierId].count += 1;
        });

        const topSuppliers = Object.entries(supplierStats)
            .sort((a, b) => b[1].total - a[1].total)
            .slice(0, 10);

        return {
            count: suppliers.length,
            supplierStats,
            topSuppliers,
            totalPurchases: purchases.reduce((sum, p) => sum + p.total, 0)
        };
    },

    // Get inventory summary
    getInventorySummary() {
        const products = DataManager.getProducts();
        const categories = DataManager.getCategories();

        const totalItems = products.reduce((sum, p) => sum + p.quantity, 0);
        const totalValue = products.reduce((sum, p) => sum + (p.purchasePrice * p.quantity), 0);
        const totalSaleValue = products.reduce((sum, p) => sum + (p.salePrice * p.quantity), 0);

        return {
            productCount: products.length,
            categoryCount: categories.length,
            totalItems,
            totalCost: totalValue,
            totalSaleValue,
            potentialProfit: totalSaleValue - totalValue
        };
    },

    // Generate daily sales data for chart
    getDailySalesData(days = 30) {
        const sales = DataManager.getSales();
        const data = [];
        const now = new Date();

        for (let i = days - 1; i >= 0; i--) {
            const date = new Date(now);
            date.setDate(date.getDate() - i);
            const dateStr = date.toDateString();
            
            const daySales = sales.filter(s => 
                new Date(s.date).toDateString() === dateStr
            );
            
            data.push({
                date: date.toLocaleDateString('ar-EG'),
                total: daySales.reduce((sum, s) => sum + (s.total || 0), 0),
                count: daySales.length
            });
        }

        return data;
    },

    // Export report data
    exportReport(reportType, format = 'json') {
        let data;
        let filename;

        switch (reportType) {
            case 'sales':
                data = this.getSalesReport();
                filename = 'sales_report';
                break;
            case 'purchases':
                data = this.getPurchasesReport();
                filename = 'purchases_report';
                break;
            case 'products':
                data = this.getProductsReport();
                filename = 'products_report';
                break;
            case 'expenses':
                data = this.getExpensesReport();
                filename = 'expenses_report';
                break;
            case 'profit_loss':
                data = this.getProfitLossReport();
                filename = 'profit_loss_report';
                break;
            default:
                return null;
        }

        if (format === 'json') {
            const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `${filename}_${new Date().toISOString().split('T')[0]}.json`;
            a.click();
            URL.revokeObjectURL(url);
        }

        return data;
    },

    // جلب سجل حركة المخزون لمنتج محدد
    getProductMovement(productId) {
        const sales = DataManager.getSales();
        const purchases = DataManager.getPurchases();
        const returns = DataManager.getReturns();
        const history = [];

        // صادر (مبيعات)
        sales.forEach(s => {
            const item = s.items.find(i => i.productId === productId);
            if (item) history.push({ date: s.date, typeName: 'بيع (فاتورة)', qty: -item.quantity, ref: s.id });
        });

        // وارد (مشتريات)
        purchases.forEach(p => {
            const item = p.items.find(i => i.productId === productId);
            if (item) history.push({ date: p.date, typeName: 'شراء (توفير)', qty: item.quantity, ref: p.id });
        });

        // مرتجعات
        returns.forEach(r => {
            const item = r.items.find(i => i.productId === productId);
            if (item) {
                const isSaleReturn = r.type === 'sale'; // مرتجع مبيعات = وارد للمخزن
                history.push({ 
                    date: r.date, 
                    typeName: isSaleReturn ? 'مرتجع مبيعات' : 'مرتجع مشتريات', 
                    qty: isSaleReturn ? item.quantity : -item.quantity, 
                    ref: r.id 
                });
            }
        });

        return history.sort((a, b) => new Date(b.date) - new Date(a.date));
    },

    // تصدير سجل الحركة إلى ملف CSV
    exportProductMovementCSV(productId) {
        const product = DataManager.getProductById(productId);
        const history = this.getProductMovement(productId);
        if (!product || history.length === 0) return;

        // استخدام \uFEFF لدعم اللغة العربية في Excel
        let csvContent = "\uFEFFالتاريخ,نوع العملية,رقم المرجع,الكمية\n";
        
        history.forEach(h => {
            const date = new Date(h.date).toLocaleDateString('ar-EG');
            csvContent += `${date},${h.typeName},#${h.ref},${h.qty}\n`;
        });

        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.setAttribute("href", url);
        link.setAttribute("download", `حركة_منتج_${product.name}_${new Date().toISOString().split('T')[0]}.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    },

    // إرسال ملخص التقرير عبر البريد الإلكتروني
    sendEmailReport(startDate, endDate) {
        const settings = DataManager.getSettings();
        const sales = this.getSalesReport(startDate, endDate);
        const expenses = this.getExpensesReport(startDate, endDate);
        const pl = this.getProfitLossReport(startDate, endDate);

        const subject = `تقرير مالي: ${settings.companyName} - من ${startDate || 'البداية'} إلى ${endDate || 'اليوم'}`;
        
        let body = `تحية طيبة،\n\n`;
        body += `إليك ملخص التقرير المالي لـ ${settings.companyName}:\n`;
        body += `-------------------------------------------\n`;
        body += `إجمالي المبيعات: ${this.formatMoney(sales.total)} ${settings.currency}\n`;
        body += `إجمالي المصروفات: ${this.formatMoney(expenses.total)} ${settings.currency}\n`;
        body += `صافي الربح: ${this.formatMoney(pl.netProfit)} ${settings.currency}\n`;
        body += `هامش الربح: ${pl.margin}%\n`;
        body += `-------------------------------------------\n`;
        body += `عدد الفواتير الصادرة: ${sales.count}\n`;
        body += `متوسط قيمة الفاتورة: ${this.formatMoney(sales.average)} ${settings.currency}\n`;
        body += `-------------------------------------------\n`;
        body += `تم إنشاء هذا التقرير تلقائياً في: ${new Date().toLocaleString('ar-EG')}\n\n`;
        body += `شكراً لتعاملكم معنا.`;

        // إنشاء رابط mailto وتشفير النصوص لضمان توافق الروابط
        const mailtoUrl = `mailto:${settings.companyEmail || ''}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        
        // فتح تطبيق البريد
        window.location.href = mailtoUrl;
    },

    // مشاركة التقرير عبر واتساب
    shareWhatsAppReport(startDate, endDate) {
        const settings = DataManager.getSettings();
        const sales = this.getSalesReport(startDate, endDate);
        const expenses = this.getExpensesReport(startDate, endDate);
        const pl = this.getProfitLossReport(startDate, endDate);

        const text = `*تقرير مالي: ${settings.companyName}*\n` +
                     `الفترة: من ${startDate || 'البداية'} إلى ${endDate || 'اليوم'}\n` +
                     `---------------------------\n` +
                     `💰 إجمالي المبيعات: ${this.formatMoney(sales.total)} ${settings.currency}\n` +
                     `💸 إجمالي المصروفات: ${this.formatMoney(expenses.total)} ${settings.currency}\n` +
                     `📈 صافي الربح: ${this.formatMoney(pl.netProfit)} ${settings.currency}\n` +
                     `📊 هامش الربح: ${pl.margin}%\n` +
                     `---------------------------\n` +
                     `🧾 عدد الفواتير: ${sales.count}\n` +
                     `---------------------------\n` +
                     `تم الإرسال عبر نظام المخزون`;

        const waUrl = `https://wa.me/?text=${encodeURIComponent(text)}`;
        window.open(waUrl, '_blank');
    }
};

// Make it globally accessible
window.ReportsManager = ReportsManager;
