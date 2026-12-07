// URL отдельного Cloudflare Worker для каталога и авторизации
// Пример: window.ATC_API_BASE = 'https://atc-catalog-api.YOUR-SUBDOMAIN.workers.dev';
window.ATC_API_BASE = 'https://alishaancatalog.alishaan-sourcing.workers.dev';
 
// Контакты ATC | Alishaan Trading Company
window.ATC_CONTACTS = {
  phoneDisplay: '+86 152 6799 0252',
  phoneHref: 'tel:+8615267990252',
  whatsappDisplay: '+86 152 6799 0252',
  whatsappUrl: 'https://wa.me/8615267990252',
  wechatDisplay: '+86 152 6799 0252',
  wechatQr: 'assets/wechat-qr-original.jpeg',
  whatsappQr: 'assets/whatsapp-qr-original.jpeg',
  telegramHandle: '@alishaantrading',
  telegramUrl: 'https://t.me/alishaantrading',
  email: 'alishaan.sourcing@gmail.com'
};
 
// Google OAuth Client ID (для входа администратора через Google)
// Создаётся в Google Cloud Console -> APIs & Services -> Credentials -> OAuth 2.0 Client IDs (Web application)
window.ATC_GOOGLE_CLIENT_ID = '1037036556994-2l3caf384r7127q34bb6da5g2cb8i0ab.apps.googleusercontent.com';
 
// Разрешённая Google-почта администратора
window.ATC_ADMIN_EMAILS = ['alishaan.sourcing@gmail.com', 'alishaansourcing@gmail.com'];
