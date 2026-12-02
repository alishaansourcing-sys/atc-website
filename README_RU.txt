ATC WEBSITE V5 — ОБНОВЛЁННАЯ СБОРКА (RU / EN / HI / AR + WECHAT HOVER QR + КАБИНЕТ ВЛАДЕЛЬЦА)

ЧТО ОБНОВЛЕНО В ЭТОЙ ВЕРСИИ:
1. 4 языка интерфейса и каталога: Русский (RU), English (EN), हिन्दी (HI) и العربية (AR с автоматическим RTL-выравниванием).
2. Контакты WhatsApp и WeChat:
   - На ПК при наведении курсора на кнопку WeChat всплывает карточка с QR-кодом.
   - На телефоне по нажатию на WeChat / WhatsApp открывается крупный QR-код (удобно сделать скриншот или отсканировать долгим нажатием).
3. Каталог из Telegram-бота + ручные правки владельца:
   - Данные бота (product:*) НЕ затираются.
   - Ваши ручные дополнения (цена, MOQ, срок, характеристики, описание и дополнительные фото/видео) сохраняются отдельно в KV (override:*) и накладываются поверх карточки из бота.
4. Личный вход через Google-почту (alishaan.sourcing@gmail.com / alishaansourcing@gmail.com).

ВАЖНО ПО КАРТИНКАМ (папка assets/):
Перенесите в папку assets/ ваши графические файлы из прошлой сборки:
- atc-logo.png
- hero-warehouse.webp (или hero-logistics.png)
- services-logistics.png
- contact-logistics.png
- whatsapp-qr-original.jpeg
- wechat-qr-original.jpeg

ШАГ 1. ОБНОВЛЕНИЕ GITHUB И CLOUDFLARE PAGES
1. Разархивируйте ATC_website_v5.zip.
2. Положите в папку assets/ ваши изображения и QR-коды из старой папки assets/.
3. Загрузите содержимое папки ATC_website_v5 в корень вашего репозитория GitHub и сделайте Commit.

ШАГ 2. ОБНОВЛЕНИЕ API WORKER (catalog-api/worker.js)
1. Откройте ваш Worker (atc-catalog-api) в Cloudflare Dashboard -> Edit code.
2. Замените код на содержимое файла catalog-api/worker.js и нажмите Deploy.
3. Проверьте Bindings и Variables в Settings Worker:
   - KV Namespace: ATC_CATALOG (ваш существующий KV бота)
   - Secret: BOT_TOKEN (токен вашего Telegram-бота)
   - Variable: ALLOWED_ADMIN_EMAILS = alishaan.sourcing@gmail.com,alishaansourcing@gmail.com
   - Опционально (для загрузки новых фото/видео с компьютера/телефона в админке): создайте R2 Bucket в Cloudflare и привяжите его к Worker как R2 bucket binding с именем ATC_MEDIA_BUCKET.

ШАГ 3. ПОДКЛЮЧЕНИЕ URL И GOOGLE ВХОДА В config.js
1. В config.js впишите:
   - window.ATC_API_BASE = 'https://ваш-worker.workers.dev';
   - window.ATC_GOOGLE_CLIENT_ID = 'ваш-client-id.apps.googleusercontent.com'; (создаётся бесплатно в Google Cloud Console -> Credentials -> OAuth 2.0 Client ID для вашего домена).
2. После этого нажмите кнопку «Кабинет» в правом верхнем углу сайта, войдите через Google-почту и редактируйте любую карточку товара.
