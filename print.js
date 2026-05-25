/**
 * نظام إدارة المخزون والمبيعات - الطباعة والفواتير
 * Inventory & Sales System - Print & Invoice Module
 */

const PrintManager = {
    // Print invoice by ID and type
    printInvoice(id, type) {
        const printWindow = window.open('', '_blank', 'width=800,height=600');
        if (!printWindow) {
            alert('يرجى السماح بالنوافذ المنبثقة للطباعة');
            return;
        }

        const settings = DataManager.getSettings();
        const currency = settings.currency || 'ج.م';
        
        let invoiceData;
        let title;
        
        if (type === 'sale') {
            invoiceData = DataManager.getSaleById(id);
            title = 'فاتورة مبيعات';
        } else if (type === 'purchase') {
            invoiceData = DataManager.getPurchaseById(id);
            title = 'فاتورة شراء';
        } else {
            printWindow.close();
            return;
        }

        if (!invoiceData) {
            alert('لم يتم العثور على الفاتورة');
            printWindow.close();
            return;
        }

        // Get customer/supplier info
        let entityName = '-';
        if (type === 'sale' && invoiceData.customerId) {
            const customer = DataManager.getCustomerById(invoiceData.customerId);
            entityName = customer ? customer.name : '-';
        } else if (type === 'purchase' && invoiceData.supplierId) {
            const supplier = DataManager.getSupplierById(invoiceData.supplierId);
            entityName = supplier ? supplier.name : '-';
        }

        // Format date
        const formatDate = (dateStr) => {
            const date = new Date(dateStr);
            return date.toLocaleDateString('ar-EG');
        };

        // Format number
        const formatMoney = (num) => {
            return Number(num).toFixed(2);
        };

        // Build items HTML
        const itemsHtml = invoiceData.items.map((item, index) => `
            <tr>
                <td>${index + 1}</td>
                <td>${item.productName}</td>
                <td>${item.quantity}</td>
                <td>${formatMoney(item.price)} ${currency}</td>
                <td>${formatMoney(item.total)} ${currency}</td>
            </tr>
        `).join('');

        // Calculate totals
        const subtotal = invoiceData.subtotal || invoiceData.total || 0;
        const tax = invoiceData.tax || 0;
        const discount = invoiceData.discount || 0;
        const total = invoiceData.total || subtotal;
        const paid = invoiceData.paid || total;

        // توليد بيانات كود QR (رقم الفاتورة، التاريخ، الصافي، واسم الشركة)
        const qrData = `رقم الفاتورة: ${id}\nالتاريخ: ${formatDate(invoiceData.date)}\nالصافي: ${formatMoney(total)} ${currency}\nالمؤسسة: ${settings.companyName || ''}`;
        const qrCodeUrl = `https://chart.googleapis.com/chart?chs=100x100&cht=qr&chl=${encodeURIComponent(qrData)}&choe=UTF-8`;

        // Build the print document
        const html = `
            <!DOCTYPE html>
            <html lang="ar" dir="rtl">
            <head>
                <meta charset="UTF-8">
                <title>${title} - #${id}</title>
                <style>
                    * {
                        margin: 0;
                        padding: 0;
                        box-sizing: border-box;
                    }
                    body {
                        font-family: 'Tahoma', 'Segoe UI', sans-serif;
                        padding: 40px;
                        color: #333;
                    }
                    .invoice {
                        max-width: 800px;
                        margin: 0 auto;
                    }
                    .header {
                        text-align: center;
                        margin-bottom: 30px;
                        color: #000;
                        padding-bottom: 20px;
                        border-bottom: 2px solid #d4af37;
                    }
                    .header h1 {
                        font-size: 28px;
                        color: #d4af37;
                        margin-bottom: 10px;
                    }
                    .header p {
                        font-size: 14px;
                        color: #666;
                    }
                    .company-name {
                        font-size: 24px;
                        font-weight: bold;
                        margin-bottom: 10px;
                    }
                    .invoice-info {
                        display: flex;
                        justify-content: space-between;
                        margin-bottom: 30px;
                    }
                    .invoice-info div {
                        flex: 1;
                    }
                    .invoice-info p {
                        margin-bottom: 8px;
                        font-size: 14px;
                    }
                    .invoice-info strong {
                        color: #333;
                    }
                    table {
                        width: 100%;
                        border-collapse: collapse;
                        margin: 20px 0;
                    }
                    table th,
                    table td {
                        padding: 12px;
                        border: 1px solid #ddd;
                        text-align: center;
                    }
                    table th {
                        background: #f8fafc;
                        font-weight: bold;
                    }
                    .totals {
                        margin-top: 30px;
                        text-align: left;
                    }
                    .totals p {
                        margin-bottom: 8px;
                        font-size: 14px;
                    }
                    .totals .total {
                        font-size: 18px;
                        font-weight: bold;
                        color: #d4af37;
                    }
                    .footer {
                        margin-top: 40px;
                        text-align: center;
                        padding-top: 20px;
                        border-top: 1px solid #ddd;
                    }
                    .footer p {
                        font-size: 12px;
                        color: #666;
                    }
                    @media print {
                        body {
                            padding: 20px;
                        }
                    }
                </style>
            </head>
            <body>
                <div class="invoice">
                    <div class="header">
                        ${settings.logo ? `<img src="${settings.logo}" style="max-height: 80px; margin-bottom: 10px; display: block; margin-left: auto; margin-right: auto;">` : ''}
                        <h1>${settings.companyName || 'نظام المخزون والمبيعات'}</h1>
                        <p>${settings.companyAddress || ''}</p>
                        <p>${settings.companyPhone || ''} - ${settings.companyEmail || ''}</p>
                        <h2 style="margin-top: 20px; font-size: 22px;">${title}</h2>
                    </div>
                    
                    <div class="invoice-info">
                        <div>
                            <p><strong>رقم الفاتورة:</strong> #${id}</p>
                            <p><strong>التاريخ:</strong> ${formatDate(invoiceData.date)}</p>
                            <p><strong>${type === 'sale' ? 'العميل:' : 'المورد:'}</strong> ${entityName}</p>
                        </div>
                    </div>

                    <table>
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>المنتج</th>
                                <th>الكمية</th>
                                <th>السعر</th>
                                <th>الإجمالي</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${itemsHtml}
                        </tbody>
                    </table>

                    <div class="totals" style="display: flex; justify-content: space-between; align-items: flex-end;">
                        <div>
                            <p>الإجمالي: ${formatMoney(subtotal)} ${currency}</p>
                            ${tax > 0 ? `<p>الضريبة (${settings.taxRate || 14}%): ${formatMoney(tax)} ${currency}</p>` : ''}
                            ${discount > 0 ? `<p>الخصم: ${formatMoney(discount)} ${currency}</p>` : ''}
                            <p class="total">الصافي: ${formatMoney(total)} ${currency}</p>
                            ${paid < total ? `<p style="margin-top: 10px; color: #ef4444;">المتبقي: ${formatMoney(total - paid)} ${currency}</p>` : ''}
                        </div>
                        <div style="text-align: center;">
                            <img src="${qrCodeUrl}" width="100" height="100" style="border: 1px solid #eee; padding: 5px;">
                            <p style="font-size: 10px; color: #999; margin-top: 5px;">مسح للتحقق</p>
                        </div>
                    </div>

                    <div class="footer">
                        <p>شكراً لتعاملكم معنا</p>
                        <p>تم الطباعة في: ${new Date().toLocaleString('ar-EG')}</p>
                    </div>
                </div>

                <script>
                    window.onload = function() {
                        window.print();
                        window.close();
                    };
                </script>
            </body>
            </html>
        `;

        printWindow.document.write(html);
        printWindow.document.close();
    },

    // إرسال الفاتورة عبر البريد الإلكتروني (Gmail)
    sendInvoiceEmail(id, type) {
        const settings = DataManager.getSettings();
        const invoiceData = type === 'sale' ? DataManager.getSaleById(id) : DataManager.getPurchaseById(id);
        if (!invoiceData) return;

        // تحديد البريد المستهدف (بريد العميل أو البريد الذي سجل به المستخدم حالياً)
        let targetEmail = '';
        if (type === 'sale') {
            const customer = DataManager.getCustomerById(invoiceData.customerId);
            targetEmail = customer?.email || sessionStorage.getItem('inv_user_email') || '';
        }

        if (!targetEmail) return; // إذا لم يوجد بريد، نتوقف

        const subject = `فاتورة مبيعات رقم #${id} - ${settings.companyName}`;
        let body = `مرحباً،\n\nإليك تفاصيل فاتورتك من ${settings.companyName}:\n`;
        body += `رقم الفاتورة: #${id}\n`;
        body += `الرقم التسلسلي (S/N): ${invoiceData.serialNumber || '---'}\n`;
        body += `التاريخ: ${new Date(invoiceData.date).toLocaleDateString('ar-EG')}\n`;
        body += `---------------------------\n`;
        
        invoiceData.items.forEach(item => {
            body += `${item.productName} x ${item.quantity} = ${item.total} ${settings.currency}\n`;
        });
        
        body += `---------------------------\n`;
        body += `الصافي الإجمالي: ${invoiceData.total} ${settings.currency}\n\n`;
        body += `تم إصدار هذه الفاتورة عبر النظام الملكي.\nشكراً لتعاملكم معنا.`;

        const mailtoUrl = `mailto:${targetEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        window.location.href = mailtoUrl;
    },

    // Quick print method used in UI
    pi(id, type) {
        this.printInvoice(id, type);
    },

    // Print multiple invoices
    printMultiple(ids, type) {
        ids.forEach(id => {
            this.printInvoice(id, type);
        });
    },

    // Export to PDF (using browser print)
    exportToPDF(id, type) {
        this.printInvoice(id, type);
    },

    // Print barcode label for product
    printBarcode(productId) {
        const product = DataManager.getProductById(productId);
        if (!product) {
            alert('لم يتم العثور على المنتج');
            return;
        }

        const printWindow = window.open('', '_blank', 'width=400,height=300');
        if (!printWindow) {
            alert('يرجى السماح بالنوافذ المنبثقة للطباعة');
            return;
        }

        const settings = DataManager.getSettings();
        const currency = settings.currency || 'ج.م';

        printWindow.document.write(`
            <!DOCTYPE html>
            <html dir="rtl">
            <head>
                <title>ملصق barcode - ${product.name}</title>
                <style>
                    body {
                        font-family: Tahoma, sans-serif;
                        display: flex;
                        justify-content: center;
                        align-items: center;
                        height: 100vh;
                        margin: 0;
                    }
                    .label {
                        border: 2px solid #333;
                        padding: 20px;
                        text-align: center;
                        width: 200px;
                    }
                    .name {
                        font-size: 16px;
                        font-weight: bold;
                        margin-bottom: 10px;
                    }
                    .code {
                        font-size: 20px;
                        font-family: 'Courier New', monospace;
                        margin-bottom: 10px;
                    }
                    .price {
                        font-size: 18px;
                        color: #d4af37;
                    }
                </style>
            </head>
            <body>
                <div class="label">
                    <div class="name">${product.name}</div>
                    <div class="code">${product.code}</div>
                    <div class="price">${product.salePrice} ${currency}</div>
                </div>
                <script>
                    window.onload = function() {
                        window.print();
                        window.close();
                    };
                </script>
            </body>
            </html>
        `);
        printWindow.document.close();
    },

    // طباعة سجل حركة المنتج
    printProductMovement(productId) {
        const product = DataManager.getProductById(productId);
        const history = ReportsManager.getProductMovement(productId);
        if (!product) return;

        const printWindow = window.open('', '_blank', 'width=800,height=600');
        const settings = DataManager.getSettings();

        const rowsHtml = history.map(h => `
            <tr>
                <td>${new Date(h.date).toLocaleDateString('ar-EG')}</td>
                <td>${h.typeName}</td>
                <td>#${h.ref}</td>
                <td dir="ltr" style="font-weight:bold; color: ${h.qty > 0 ? '#10b981' : '#ef4444'}">
                    ${h.qty > 0 ? '+' : ''}${h.qty}
                </td>
            </tr>
        `).join('');

        printWindow.document.write(`
            <html lang="ar" dir="rtl">
            <head>
                <title>حركة المنتج - ${product.name}</title>
                <style>
                    body { font-family: Tahoma, sans-serif; padding: 30px; }
                    .header { text-align: center; border-bottom: 2px solid #d4af37; margin-bottom: 20px; padding-bottom: 10px; }
                    .header h1 { color: #d4af37; }
                    table { width: 100%; border-collapse: collapse; margin-top: 20px; }
                    th, td { border: 1px solid #ddd; padding: 10px; text-align: center; }
                    th { background: #f8fafc; }
                    .info { margin-bottom: 20px; }
                </style>
            </head>
            <body>
                <div class="header">
                    <h1>${settings.companyName}</h1>
                    <h2>سجل حركة المخزون</h2>
                </div>
                <div class="info">
                    <p><strong>المنتج:</strong> ${product.name} (${product.code})</p>
                    <p><strong>الرصيد الحالي:</strong> ${product.quantity} وحدة</p>
                    <p><strong>تاريخ التقرير:</strong> ${new Date().toLocaleString('ar-EG')}</p>
                </div>
                <table>
                    <thead>
                        <tr>
                            <th>التاريخ</th>
                            <th>نوع العملية</th>
                            <th>رقم المرجع</th>
                            <th>الكمية</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${rowsHtml}
                    </tbody>
                </table>
                <script>
                    window.onload = function() {
                        window.print();
                        window.close();
                    };
                </script>
            </body>
            </html>
        `);
        printWindow.document.close();
    },

    // طباعة تقرير المبيعات حسب التصنيف
    printCategorySales(startDate, endDate) {
        const settings = DataManager.getSettings();
        const categorySales = ReportsManager.getSalesByCategoryReport(startDate, endDate);
        const currency = settings.currency || 'ج.م';

        const printWindow = window.open('', '_blank', 'width=900,height=700');
        if (!printWindow) {
            alert('يرجى السماح بالنوافذ المنبثقة للطباعة');
            return;
        }

        let contentHtml = '';
        for (const [id, data] of Object.entries(categorySales)) {
            contentHtml += `
                <tr style="background-color: #f1f5f9; font-weight: bold;">
                    <td colspan="2" style="text-align: right; padding-right: 15px;">${data.name}</td>
                    <td>${Number(data.total).toFixed(2)} ${currency}</td>
                </tr>
            `;
            for (const p of Object.values(data.products)) {
                contentHtml += `
                    <tr>
                        <td style="text-align: right; padding-right: 40px;">- ${p.name}</td>
                        <td>${p.qty}</td>
                        <td>${Number(p.total).toFixed(2)} ${currency}</td>
                    </tr>
                `;
            }
        }

        const html = `
            <html lang="ar" dir="rtl">
            <head>
                <meta charset="UTF-8">
                <title>تقرير مبيعات التصنيفات</title>
                <style>
                    body { font-family: 'Tahoma', 'Segoe UI', sans-serif; padding: 40px; color: #333; }
                    .header { text-align: center; border-bottom: 2px solid #d4af37; margin-bottom: 30px; padding-bottom: 20px; }
                    .header h1 { color: #d4af37; margin-bottom: 10px; }
                    table { width: 100%; border-collapse: collapse; margin-top: 20px; }
                    th, td { border: 1px solid #ddd; padding: 12px; text-align: center; }
                    th { background: #f8fafc; font-weight: bold; }
                    .info { margin-bottom: 20px; font-size: 14px; display: flex; justify-content: space-between; }
                </style>
            </head>
            <body>
                <div class="header">
                    <h1>${settings.companyName}</h1>
                    <h2>تقرير المبيعات حسب التصنيف</h2>
                </div>
                <div class="info">
                    <div><strong>الفترة:</strong> من ${startDate || 'البداية'} إلى ${endDate || 'اليوم'}</div>
                    <div><strong>تاريخ التقرير:</strong> ${new Date().toLocaleString('ar-EG')}</div>
                </div>
                <table>
                    <thead>
                        <tr>
                            <th>التصنيف / المنتج</th>
                            <th>الكمية المباعة</th>
                            <th>إجمالي المبيعات</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${contentHtml || '<tr><td colspan="3">لا توجد بيانات مبيعات لهذه الفترة</td></tr>'}
                    </tbody>
                </table>
                <script>window.onload = function() { window.print(); window.close(); };</script>
            </body>
            </html>
        `;

        printWindow.document.write(html);
        printWindow.document.close();
    }
};

// Make it globally accessible
window.PrintManager = PrintManager;
