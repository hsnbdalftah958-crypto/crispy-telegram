/**
 * نظام إدارة المخزون والمبيعات - التحكم الرئيسي
 * Inventory & Sales System - Main Application Controller
 */

// Main App Controller
const App = {
    // Application state
    isInitialized: false,
    
    // Initialize the application
    async init() {
        if (this.isInitialized) return;
        
        console.log('Starting Inventory & Sales System... - app.js:15');
        
        // Initialize data manager
        await DataManager.init();

        // التحقق من تسجيل الدخول
        if (!sessionStorage.getItem('inv_is_authenticated')) {
            UI.rl();
            return;
        }
        
        // Initialize UI
        UI.init();
        
        // Setup event listeners
        this.setupEventListeners();
        
        // Setup backup/restore buttons
        this.setupBackupRestore();
        
        // إعداد اختصارات لوحة المفاتيح
        this.setupKeyboardShortcuts();
        
        // Mark as initialized
        this.isInitialized = true;
        
        console.log('System initialized successfully! - app.js:41');
    },
    
    // Setup global event listeners
    setupEventListeners() {
        // Sidebar navigation logic
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const page = link.getAttribute('data-page');
                if (page) {
                    UI.showPage(page);
                    // Update header title
                    const pageTitle = document.getElementById('pageTitle');
                    if (pageTitle) {
                        pageTitle.textContent = link.querySelector('span:last-child').textContent;
                    }
                }
            });
        });

        // Close modal on background click
        const modal = document.getElementById('modal');
        if (modal) {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    UI.cm();
                }
            });
        }
        
        // Close modal on close button click
        const closeBtn = document.querySelector('.close-btn');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                UI.cm();
            });
        }
        
        // Logout button
        const logoutBtn = document.getElementById('logoutBtn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', () => {
                if (confirm('هل أنت متأكد من تسجيل الخروج؟')) {
                    sessionStorage.removeItem('inv_is_authenticated');
                    location.reload();
                }
            });
        }
    },
    
    // إعداد اختصارات لوحة المفاتيح للتنقل السلس
    setupKeyboardShortcuts() {
        window.addEventListener('keydown', (e) => {
            // استخدام Alt + الحرف الأول من الصفحة للانتقال
            if (e.altKey) {
                const key = e.key.toLowerCase();
                if (key === 'd') UI.showPage('dashboard');
                if (key === 'p') UI.showPage('pos');
                if (key === 's') UI.showPage('sales');
                if (key === 'i') UI.showPage('products'); // Inventory
                if (key === 'c') UI.showPage('customers');
                if (key === 'r') UI.showPage('reports');
                if (key === 'g') UI.showPage('settings'); // Gear/Settings
            }
        });
    },
    
    // Setup backup and restore functionality
    setupBackupRestore() {
        const backupBtn = document.getElementById('backupBtn');
        const restoreBtn = document.getElementById('restoreBtn');
        
        if (backupBtn) {
            backupBtn.addEventListener('click', () => {
                this.backupData();
            });
        }
        
        if (restoreBtn) {
            restoreBtn.addEventListener('click', () => {
                this.restoreData();
            });
        }
    },
    
    // Backup data to JSON file
    backupData() {
        try {
            const data = DataManager.exportData();
            const blob = new Blob([data], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `inventory_backup_${new Date().toISOString().split('T')[0]}.json`;
            a.click();
            URL.revokeObjectURL(url);
            UI.st('تم إنشاء نسخة احتياطية بنجاح', 'success');
        } catch (error) {
            console.error('Backup error: - app.js:140', error);
            UI.st('فشل إنشاء النسخة الاحتياطية', 'error');
        }
    },
    
    // Restore data from JSON file
    restoreData() {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = '.json';
        
        input.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (!file) return;
            
            const reader = new FileReader();
            reader.onload = (event) => {
                const jsonString = event.target.result;
                const success = DataManager.importData(jsonString);
                
                if (success) {
                    UI.st('تم استعادة البيانات بنجاح', 'success');
                    // Reload the page to refresh UI
                    setTimeout(() => {
                        location.reload();
                    }, 1000);
                } else {
                    UI.st('فشل استعادة البيانات - ملف غير صالح', 'error');
                }
            };
            
            reader.onerror = () => {
                UI.st('فشل قراءة الملف', 'error');
            };
            
            reader.readAsText(file);
        });
        
        input.click();
    },
    
    // Get app version
    getVersion() {
        return '1.0.0';
    },
    
    // Get app info
    getInfo() {
        return {
            name: 'نظام المخزون والمبيعات',
            version: this.getVersion(),
            developer: 'BlackBoxAI'
        };
    }
};

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    App.init();
});

// Make it globally accessible
window.App = App;

// Also make UI helper methods global that are called from HTML
// These are referenced in onclick handlers but need to be globally accessible
window.showPage = (page) => {
    UI.showPage(page);
};

window.openModal = (title, content) => {
    UI.sm(title, content);
};

window.closeModal = () => {
    UI.cm();
};

// Additional helper functions that may be called from HTML
window.formatMoney = (amount, currency = 'ج.م') => {
    return Number(amount || 0).toFixed(2) + ' ' + currency;
};

window.formatDate = (dateStr) => {
    if (!dateStr) return '-';
    const date = new Date(dateStr);
    return date.toLocaleDateString('ar-EG');
};

window.confirmDelete = (message) => {
    return confirm(message || 'هل أنت متأكد من هذه العملية؟');
};

// Export app info
console.log('Inventory & Sales System v - app.js:234' + App.getVersion() + ' loaded');
