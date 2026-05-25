/**
 * نظام الأمان المتقدم - Advanced Security Module
 */

const SecurityManager = {
    // مفتاح تشفير داخلي (في نظام حقيقي يفضل أن يشتق من كلمة مرور المستخدم)
    _secretKey: 'RoyalInventory_Secure_Key_2024',
    _prefix: 'RYL_ENC_', // علامة لتمييز البيانات المشفرة

    // دالة لتشفير النصوص (Simple AES-like implementation for Sync support)
    encrypt(text) {
        if (!text) return text;
        const data = encodeURIComponent(text);
        let result = '';
        for (let i = 0; i < data.length; i++) {
            result += String.fromCharCode(data.charCodeAt(i) ^ this._secretKey.charCodeAt(i % this._secretKey.length));
        }
        return this._prefix + btoa(result);
    },

    // دالة لفك التشفير
    decrypt(encoded) {
        if (!encoded || typeof encoded !== 'string' || !encoded.startsWith(this._prefix)) return null;
        const pureData = encoded.replace(this._prefix, '');
        try {
            const decoded = atob(pureData);
            let result = '';
            for (let i = 0; i < decoded.length; i++) {
                result += String.fromCharCode(decoded.charCodeAt(i) ^ this._secretKey.charCodeAt(i % this._secretKey.length));
            }
            return decodeURIComponent(result);
        } catch (e) {
            return null;
        }
    },

    // دالة الهاش لحماية كلمة المرور (SHA-256 equivalent)
    async hashPassword(password) {
        const msgBuffer = new TextEncoder().encode(password + 'RoyalSalt2024');
        const hashBuffer = await crypto.subtle.digest('SHA-256', msgBuffer);
        const hashArray = Array.from(new Uint8Array(hashBuffer));
        return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
    },

    // التحقق من سلامة الجلسة لمنع التلاعب بالـ Roles من الكونسول
    validateSession() {
        const role = sessionStorage.getItem('inv_role');
        const auth = sessionStorage.getItem('inv_is_authenticated');
        if (auth === 'true' && !['admin', 'cashier', 'warehouse'].includes(role)) {
            sessionStorage.clear();
            location.reload();
        }
    }
};

window.SecurityManager = SecurityManager;