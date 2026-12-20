const API_BASE = (window.ATC_API_BASE || '').replace(/\/$/, '');
const GOOGLE_CLIENT_ID = window.ATC_GOOGLE_CLIENT_ID || '';
const ADMIN_EMAILS = (window.ATC_ADMIN_EMAILS || ['alishaan.sourcing@gmail.com', 'alishaansourcing@gmail.com']).map(e => e.toLowerCase());

const CONTACT_LINKS = {
  whatsappNumbers: [
    { label: '+996 999 003 373', phone: '996999003373' },
    { label: '+86 152 6799 0252', phone: '8615267990252' }
  ],
  instagramAccounts: [
    { handle: 'alishaan.trading', url: 'https://www.instagram.com/alishaan.trading?lqvp=a3gybWU1a2htbWM1' },
    { handle: 'alishaan.export', url: 'https://www.instagram.com/alishaan.export?dmpr=MXN2aWF3Y3g5a3Nhag==' }
  ],
  telegramUrl: 'https://t.me/alishaantrading'
};

const CATEGORIES = [
  {
    id: 'tools',
    name: { ru: '⚒️ Инструменты', en: '⚒️ Tools', hi: '⚒️ उपकरण और टूल्स', ar: '⚒️ الأدوات والمعدات اليدوية' },
    subs: ['Ручной инструмент', 'Электроинструмент', 'Аккумуляторный инструмент', 'Системы хранения', 'Оборудование', 'Расходные материалы', 'Экипировка', 'Каталоги производителей']
  },
  {
    id: 'plumbing',
    name: { ru: '🚿 Сантехника', en: '🚿 Plumbing', hi: '🚿 सैनिटरी और प्लंबिंग', ar: '🚿 الأدوات الصحية والسباكة' },
    subs: ['Мебель для ванной', 'Санфаянс', 'Душевые системы', 'Смесители', 'Инженерная сантехника', 'Каталоги производителей']
  },
  {
    id: 'interior',
    name: { ru: 'Интерьер', en: 'Interior', hi: 'इंटीरियर और सजावट', ar: 'التصميم الداخلي والديكور' },
    subs: ['Новый год', 'Пасха', 'Хэллоуин', 'Искусственные цветы', 'Мебель', 'Предметы уюта', 'Каталоги производителей']
  },
  {
    id: 'holidays',
    name: { ru: '🎉 Всё для праздников', en: '🎉 Party supplies', hi: '🎉 पार्टी और उत्सव सामग्री', ar: '🎉 مستلزمات الحفلات والمناسبات' },
    subs: ['Хэллоуин', 'День рождения', 'Гендер-пати', 'Украшения', 'Новый год', 'Сеты шаров', 'День святого Валентина', 'Маскарадные костюмы', 'Свечи']
  },
  {
    id: 'home',
    name: { ru: '🏠 Всё для дома', en: '🏠 Home & Living', hi: '🏠 घर और किचन', ar: '🏠 مستلزمات المنزل والمعيشة' },
    subs: ['Бытовая техника', 'Посуда', 'Текстиль', 'Мебель', 'Каталоги производителей']
  },
  {
    id: 'pets',
    name: { ru: '🐩 Зоотовары', en: '🐩 Pet supplies', hi: '🐩 पालतू जानवरों के उत्पाद', ar: '🐩 مستلزمات الحيوانات الأليفة' },
    subs: ['Игрушки', 'Мебель', 'Аксессуары', 'Одежда', 'Каталоги производителей']
  },
  {
    id: 'clothes',
    name: { ru: '👗 Одежда', en: '👗 Clothing', hi: '👗 परिधान और फैशन', ar: '👗 الملابس والأزياء' },
    subs: ['Обувь', 'Сумки', 'Женская одежда', 'Мужская одежда', 'Нижнее бельё', 'Всё для детей', 'Каталоги производителей']
  },
  {
    id: 'auto',
    name: { ru: '🚘 Автотовары', en: '🚘 Automotive', hi: '🚘 ऑटोमोबाइल एक्सेसरीज', ar: '🚘 مستلزمات وقطع غيار السيارات' },
    subs: ['Аккумуляторы', 'Аксессуары', 'Комплектующие', 'Запчасти', 'Электроника', 'Каталоги производителей']
  },
  {
    id: 'equipment',
    name: { ru: '🏗️ Оборудование', en: '🏗️ Equipment', hi: '🏗️ औद्योगिक और व्यावसायिक मशीनरी', ar: '🏗️ المعدات الصناعية والتجارية' },
    subs: ['Производственное оборудование', 'Офисное оборудование', 'Торговое оборудование', 'Строительное оборудование', 'Салонное оборудование', 'Каталоги производителей']
  },
  {
    id: 'sex-toys',
    name: { ru: '❤️ Интим-товары', en: '❤️ Sex Toys', hi: '❤️ एडल्ट और इंटिमेट उत्पाद', ar: '❤️ منتجات خاصة للبالغين' },
    subs: ['Эротическое белье', 'Игрушки']
  }
];

const SUB_TRANSLATIONS = {
  'Ручной инструмент': { en: 'Hand Tools', hi: 'हैंड टूल्स', ar: 'أدوات يدوية' },
  'Электроинструмент': { en: 'Power Tools', hi: 'पावर टूल्स', ar: 'أدوات كهربائية' },
  'Аккумуляторный инструмент': { en: 'Cordless Tools', hi: 'कॉर्डलेस टूल्स', ar: 'أدوات لاسلكية' },
  'Системы хранения': { en: 'Storage Systems', hi: 'स्टोरेज सिस्टम', ar: 'أنظمة التخزين' },
  'Оборудование': { en: 'Equipment', hi: 'उपकरण', ar: 'معدات' },
  'Расходные материалы': { en: 'Consumables', hi: 'उपभोग्य सामग्री', ar: 'مواد استهلاكية' },
  'Экипировка': { en: 'Workwear & Gear', hi: 'सुरक्षा गियर', ar: 'معدات السلامة' },
  'Каталоги производителей': { en: 'Manufacturer Catalogs', hi: 'निर्माता कैटलॉग', ar: 'كتالوجات المصانع' },
  'Мебель для ванной': { en: 'Bathroom Furniture', hi: 'बाथरूम फर्नीचर', ar: 'أثاث الحمامات' },
  'Санфаянс': { en: 'Sanitary Ware', hi: 'सैनिटरी वेयर', ar: 'أدوات صحية' },
  'Душевые системы': { en: 'Shower Systems', hi: 'शावर सिस्टम', ar: 'أنظمة الدش' },
  'Смесители': { en: 'Faucets & Mixers', hi: 'नल और मिक्सर', ar: 'خلاطات وصنابير' },
  'Инженерная сантехника': { en: 'Plumbing Systems', hi: 'प्लंबिंग फिटिंग्स', ar: 'أنظمة السباكة' },
  'Новый год': { en: 'New Year & Christmas', hi: 'नया साल और क्रिसमस', ar: 'رأس السنة والكريسماس' },
  'Пасха': { en: 'Easter', hi: 'ईस्टर', ar: 'عيد الفصح' },
  'Хэллоуин': { en: 'Halloween', hi: 'हैलोवीन', ar: 'هالوين' },
  'День рождения': { en: 'Birthday', hi: 'जन्मदिन', ar: 'أعياد الميلاد' },
  'Гендер-пати': { en: 'Gender Reveal', hi: 'जेंडर रिवील', ar: 'حفلات الكشف عن الجنس' },
  'Украшения': { en: 'Decorations', hi: 'सजावट', ar: 'زينة وديكور' },
  'Сеты шаров': { en: 'Balloon Sets', hi: 'गुब्बारे सेट', ar: 'مجموعات البالونات' },
  'День святого Валентина': { en: "Valentine's Day", hi: 'वैलेंटाइन डे', ar: 'عيد الحب' },
  'Маскарадные костюмы': { en: 'Costumes', hi: 'कॉस्ट्यूम', ar: 'أزياء تنكرية' },
  'Свечи': { en: 'Candles', hi: 'मोमबत्तियाँ', ar: 'شموع' },
  'Искусственные цветы': { en: 'Artificial Flowers', hi: 'कृत्रिम फूल', ar: 'زهور صناعية' },
  'Мебель': { en: 'Furniture', hi: 'फर्नीचर', ar: 'أثاث' },
  'Предметы уюта': { en: 'Home Decor', hi: 'होम डेकोर', ar: 'ديكور منزلي' },
  'Бытовая техника': { en: 'Home Appliances', hi: 'घरेलू उपकरण', ar: 'أجهزة منزلية' },
  'Посуда': { en: 'Tableware', hi: 'बर्तन और टेबलवेयर', ar: 'أواني المائدة' },
  'Текстиль': { en: 'Textiles', hi: 'टेक्सटाइल', ar: 'منسوجات' },
  'Игрушки': { en: 'Toys', hi: 'खिलौने', ar: 'ألعاب' },
  'Эротическое белье': { en: 'Erotic Lingerie', hi: 'लॉन्जरी', ar: 'ملابس داخلية خاصة' },
  'Аксессуары': { en: 'Accessories', hi: 'एक्सेसरीज', ar: 'إكسسوارات' },
  'Одежда': { en: 'Clothing', hi: 'कपड़े', ar: 'ملابس' },
  'Обувь': { en: 'Shoes', hi: 'जूते', ar: 'أحذية' },
  'Сумки': { en: 'Bags', hi: 'बैग', ar: 'حقائب' },
  'Женская одежда': { en: "Women's Clothing", hi: 'महिलाओं के कपड़े', ar: 'ملابس نسائية' },
  'Мужская одежда': { en: "Men's Clothing", hi: 'पुरुषों के कपड़े', ar: 'ملابس رجالية' },
  'Нижнее бельё': { en: 'Underwear', hi: 'अंडरवियर', ar: 'ملابس داخلية' },
  'Всё для детей': { en: 'Kids & Baby', hi: 'बच्चों के उत्पाद', ar: 'مستلزمات الأطفال' },
  'Детское: Детская одежда': { en: 'Kids: Clothing', hi: 'बच्चों का: कपड़े', ar: 'الأطفال: ملابس أطفال' },
  'Детское: Детская обувь': { en: 'Kids: Shoes', hi: 'बच्चों का: जूते', ar: 'الأطفال: أحذية أطفال' },
  'Детское: Детские рюкзаки и сумки': { en: 'Kids: Backpacks & Bags', hi: 'बच्चों का: बैग और बैकपैक', ar: 'الأطفال: حقائب وشنط أطفال' },
  'Детское: Детские аксессуары': { en: 'Kids: Accessories', hi: 'बच्चों का: एक्सेसरीज', ar: 'الأطفال: إكسسوارات أطفال' },
  'Детское: Игрушки для детей': { en: 'Kids: Toys', hi: 'बच्चों का: खिलौने', ar: 'الأطفال: ألعاب أطفال' },
  'Детское: Детские товары и принадлежности': { en: 'Kids: Baby & Kids Goods', hi: 'बच्चों का: उत्पाद और सामग्री', ar: 'الأطفال: مستلزمات أطفال' },
  'Аккумуляторы': { en: 'Batteries', hi: 'बैटरी', ar: 'بطاريات' },
  'Комплектующие': { en: 'Components', hi: 'पुर्जे और घटक', ar: 'مكونات السيارات' },
  'Запчасти': { en: 'Spare Parts', hi: 'स्पेयर पार्ट्स', ar: 'قطع غيار' },
  'Электроника': { en: 'Electronics', hi: 'इलेक्ट्रॉनिक्स', ar: 'إلكترونيات' },
  'Производственное оборудование': { en: 'Industrial Equipment', hi: 'औद्योगिक मशीनरी', ar: 'معدات صناعية' },
  'Офисное оборудование': { en: 'Office Equipment', hi: 'ऑफिस उपकरण', ar: 'معدات مكتبية' },
  'Торговое оборудование': { en: 'Commercial Equipment', hi: 'व्यापारिक उपकरण', ar: 'معدات تجارية' },
  'Строительное оборудование': { en: 'Construction Equipment', hi: 'निर्माण उपकरण', ar: 'معدات البناء' },
  'Салонное оборудование': { en: 'Salon Equipment', hi: 'सैलून उपकरण', ar: 'معدات الصالونات' }
};

const I18N = {
  ru: {
    page_title: 'ATC | Alishaan Trading Company — Закупки в Китае',
    meta_description: 'ATC | Alishaan Trading Company — международная торгово-закупочная компания в Иу, Китай. Поиск товаров и фабрик, контроль качества, OEM/ODM и международная отправка.',
    nav_home: 'Главная',
    nav_about: 'О компании',
    nav_catalog: 'Каталог ▾',
    nav_process: 'Этапы работы',
    nav_contacts: 'Контакты',
    cat_all: 'Все категории',
    admin_btn: 'Кабинет',
    hero_eyebrow: 'Международная торгово-закупочная компания • Иу, Китай',
    hero_title: 'Надёжные закупки<br><em>в Китае</em>',
    hero_lead: 'Прямой поиск товаров на рынке Футянь и фабриках Китая, проверка качества, OEM, ODM и международная отправка под ключ.',
    hero_cta_catalog: 'Перейти в каталог',
    hero_cta_contact: 'Связаться с нами',
    metric_1: '<strong>Иу, Футянь</strong> — офис и склад консолидации',
    metric_2: '<strong>OEM/ODM</strong>, производство под ваш бренд',
    metric_3: '<strong>Фото и видео</strong>, живой отчёт с фабрики',
    catalog_title: 'Каталог товаров из Китая',
    catalog_subtitle: 'Подборки напрямую из нашего рабочего бота и офиса в Иу. Выберите категорию и подкатегорию, изучите фото и видео и отправьте запрос с артикулом в один клик.',
    sub_all: 'Все подкатегории',
    search_placeholder: 'Поиск по каталогу',
    empty_title: 'В этом разделе пока нет позиций',
    empty_desc: 'Напишите нам в WhatsApp, WeChat или Telegram — мы подберём товар и фабрику по вашему фото или запросу.',
    about_title: 'Alishaan Trading Company (ATC) — 15 лет в сфере закупок и поставок из Китая',
    about_lead: 'Alishaan Trading Company (ATC) — международная торгово-закупочная компания с 15-летним опытом работы, главный офис которой расположен в городе Иу, провинция Чжэцзян, Китай. Мы помогаем компаниям подбирать товары, производителей и оптовых поставщиков в Китае, ведём переговоры и координацию закупок, организуем контроль качества, консолидацию грузов, оформление экспортной документации и международную доставку.',
    region_cis: 'СНГ',
    region_africa: 'АФРИКА',
    region_india: 'ИНДИЯ',
    region_uae: 'ОАЭ',
    region_uk: 'ВЕЛИКОБРИТАНИЯ',
    region_usa: 'США',
    process_title: 'Как строится работа с ATC',
    step_1_tab: '01. Поиск товаров и подбор поставщиков',
    step_2_tab: '02. Проверка поставщиков и образцов',
    step_3_tab: '03. Закупка и контроль качества',
    step_4_tab: '04. Консолидация груза и международная доставка',
    contact_title: 'Свяжитесь <em>с нами</em>',
    contact_sub: 'Выберите удобный канал связи',
    qr_tap: 'Нажмите, чтобы открыть',
    qr_mobile_tip: 'На телефоне сделайте скриншот или зажмите изображение, чтобы открыть и отсканировать в приложении.',
    enquire_wa: 'Запросить в WhatsApp →',
    enquire_tg: 'Написать в Telegram',
    enquire_wc: 'QR WeChat',
    enquiry_catalog_prefix: 'Здравствуйте, ATC! Интересует позиция из каталога:',
    enquiry_general: 'Здравствуйте, ATC! Подскажите, пожалуйста, по закупкам в Китае.',
    found_count: 'Показано позиций: ',
    not_connected: 'Каталог ожидает подключения API Worker (укажите URL в config.js).',
    label_price: 'Цена',
    label_moq: 'MOQ',
    label_lead: 'Срок отгрузки',
    label_media_photos: 'фото',
    select_subsection_title: 'Выберите подраздел выше',
    select_subsection_desc: 'Для просмотра ассортимента выберите один из вложенных разделов этой категории.',
    admin_cat_current: 'Текущая категория:',
    admin_cat_target: 'После сохранения:',
    admin_cat_keep: 'Оставить текущую',
    admin_cat_all_roots: 'Все 17 категорий',
    admin_cat_legacy_badge: 'Переходная / старая категория',
    admin_cat_unchanged: 'без изменений',
    admin_cat_restricted: 'выберите подраздел',
    admin_cat_open: 'Открыть',
    admin_cat_select: 'Выбрать',
    admin_cat_selected: 'Выбрано ✓',
    admin_cat_invalid: 'Выберите допустимый конечный или разрешённый раздел категории.',
    admin_cat_conflict: 'Категория товара была изменена параллельно. Каталог обновлён до актуальной версии.'
  },
  en: {
    page_title: 'ATC | Alishaan Trading Company — Sourcing in China',
    meta_description: 'ATC | Alishaan Trading Company — international trading and sourcing company in Yiwu, China. Product and factory sourcing, quality inspection, OEM/ODM and export.',
    nav_home: 'Home',
    nav_about: 'About',
    nav_catalog: 'Catalog ▾',
    nav_process: 'How We Work',
    nav_contacts: 'Contacts',
    cat_all: 'All categories',
    admin_btn: 'Owner',
    hero_eyebrow: 'INTERNATIONAL TRADING & SOURCING COMPANY • YIWU, CHINA',
    hero_title: 'Reliable sourcing<br><em>in China</em>',
    hero_lead: 'Direct product sourcing across Futian Market and Chinese factories, quality inspection, OEM, ODM and turnkey international shipping.',
    hero_cta_catalog: 'Explore catalog',
    hero_cta_contact: 'Contact us',
    metric_1: '<strong>Yiwu, Futian</strong> — office &amp; consolidation hub',
    metric_2: '<strong>OEM/ODM</strong>, private label manufacturing',
    metric_3: '<strong>Photo &amp; video</strong>, live factory QC reports',
    catalog_title: 'China Sourcing Catalog',
    catalog_subtitle: 'Live product selections synced directly from our Telegram sourcing bot and Yiwu team. Filter by category and send an instant inquiry.',
    sub_all: 'All subcategories',
    search_placeholder: 'Search catalog',
    empty_title: 'No items in this section yet',
    empty_desc: 'Contact us via WhatsApp, WeChat or Telegram — we will source the exact product and factory for you.',
    about_title: 'Alishaan Trading Company (ATC) — China Sourcing & Procurement',
    about_lead: 'Alishaan Trading Company (ATC) is an international trading and procurement company with 15 years of experience, with our main office in Yiwu, Zhejiang Province, China. We support businesses as their sourcing and procurement partner in China, helping them find products, manufacturers and wholesale suppliers — managing supplier communication and negotiations, procurement coordination, quality inspection, cargo consolidation, export documentation, and international shipping.',
    region_cis: 'CIS',
    region_africa: 'AFRICA',
    region_india: 'INDIA',
    region_uae: 'UAE',
    region_uk: 'UK',
    region_usa: 'USA',
    process_title: 'How we work with ATC',
    step_1_tab: '01. Product Sourcing & Supplier Selection',
    step_2_tab: '02. Supplier & Sample Verification',
    step_3_tab: '03. Procurement & Quality Control',
    step_4_tab: '04. Cargo Consolidation & International Shipping',
    contact_title: 'Contact <em>us</em>',
    contact_sub: 'Choose your preferred channel',
    qr_tap: 'Tap to enlarge',
    qr_mobile_tip: 'On mobile, take a screenshot or long-press the QR image to scan inside the app.',
    enquire_wa: 'Enquire on WhatsApp →',
    enquire_tg: 'Message on Telegram',
    enquire_wc: 'WeChat QR',
    enquiry_catalog_prefix: 'Hello ATC! I am interested in this catalog item:',
    enquiry_general: 'Hello ATC! I would like to enquire about sourcing in China.',
    found_count: 'Items shown: ',
    not_connected: 'Catalog awaits API Worker URL in config.js.',
    label_price: 'Price',
    label_moq: 'MOQ',
    label_lead: 'Lead time',
    label_media_photos: 'files',
    select_subsection_title: 'Select a subsection above',
    select_subsection_desc: 'Choose one of the nested subsections above to browse products in this category.',
    admin_cat_current: 'Current category:',
    admin_cat_target: 'After saving:',
    admin_cat_keep: 'Keep current',
    admin_cat_all_roots: 'All 17 categories',
    admin_cat_legacy_badge: 'Legacy / transition category',
    admin_cat_unchanged: 'unchanged',
    admin_cat_restricted: 'select subsection',
    admin_cat_open: 'Open',
    admin_cat_select: 'Select',
    admin_cat_selected: 'Selected ✓',
    admin_cat_invalid: 'Please select a valid target category or subsection.',
    admin_cat_conflict: 'Category assignment changed concurrently. Catalog refreshed to the latest version.'
  },
  hi: {
    page_title: 'ATC | Alishaan Trading Company — चीन में सोर्सिंग',
    meta_description: 'ATC | Alishaan Trading Company — यिवू, चीन में अंतर्राष्ट्रीय व्यापार और सोर्सिंग कंपनी। उत्पाद और फैक्ट्री चयन, गुणवत्ता जांच, OEM/ODM और निर्यात।',
    nav_home: 'मुख्य पृष्ठ',
    nav_about: 'कंपनी के बारे में',
    nav_catalog: 'कैटलॉग ▾',
    nav_process: 'कार्य प्रक्रिया',
    nav_contacts: 'संपर्क करें',
    cat_all: 'सभी श्रेणियां',
    admin_btn: 'एडमिन',
    hero_eyebrow: 'अंतर्राष्ट्रीय व्यापार और सोर्सिंग कंपनी • यिवू, चीन',
    hero_title: 'चीन में विश्वसनीय<br><em>सोर्सिंग और खरीद</em>',
    hero_lead: 'फुतियान मार्केट और चीनी फैक्ट्रियों से सीधा उत्पाद चयन, गुणवत्ता जांच, OEM, ODM और टर्नकी अंतर्राष्ट्रीय शिपिंग।',
    hero_cta_catalog: 'कैटलॉग देखें',
    hero_cta_contact: 'संपर्क करें',
    metric_1: '<strong>यिवू, फुतियान</strong> — ऑफिस और समेकन वेयरहाउस',
    metric_2: '<strong>OEM/ODM</strong>, आपके ब्रांड के तहत निर्माण',
    metric_3: '<strong>फोटो और वीडियो</strong>, फैक्ट्री से लाइव QC रिपोर्ट',
    catalog_title: 'चीन सोर्सिंग कैटलॉग',
    catalog_subtitle: 'हमारे टेलीग्राम बॉट और यिवू टीम से सीधे जुड़े उत्पाद। श्रेणी चुनें, फोटो और वीडियो देखें और तुरंत पूछताछ भेजें।',
    sub_all: 'सभी उप-श्रेणियां',
    search_placeholder: 'कैटलॉग में खोजें',
    empty_title: 'इस श्रेणी में अभी कोई उत्पाद नहीं है',
    empty_desc: 'हमें WhatsApp, WeChat या Telegram पर लिखें — हम आपकी आवश्यकता के अनुसार उत्पाद और फैक्ट्री ढूंढेंगे।',
    about_title: 'Alishaan Trading Company (ATC) — चीन से सोर्सिंग और प्रोक्योरमेंट में 15 वर्षों का अनुभव',
    about_lead: 'Alishaan Trading Company (ATC) 15 वर्षों के अनुभव वाली एक अंतर्राष्ट्रीय ट्रेडिंग और प्रोक्योरमेंट कंपनी है, जिसका मुख्य कार्यालय यिवू, झेजियांग प्रांत, चीन में स्थित है। हम व्यवसायों को चीन में उपयुक्त उत्पाद, निर्माता और थोक सप्लायर खोजने में मदद करते हैं। हमारी सेवाओं में सप्लायर संवाद और मूल्य वार्ता, प्रोक्योरमेंट समन्वय, गुणवत्ता निरीक्षण, कार्गो समेकन, निर्यात दस्तावेज़ और अंतर्राष्ट्रीय शिपिंग शामिल हैं।',
    region_cis: 'CIS',
    region_africa: 'अफ्रीका',
    region_india: 'भारत',
    region_uae: 'UAE',
    region_uk: 'यूके',
    region_usa: 'USA',
    process_title: 'ATC के साथ कार्य प्रक्रिया',
    step_1_tab: '01. चीन में उत्पाद सोर्सिंग और सप्लायर चयन',
    step_2_tab: '02. सप्लायर और सैंपल सत्यापन',
    step_3_tab: '03. प्रोक्योरमेंट और गुणवत्ता नियंत्रण',
    step_4_tab: '04. कार्गो समेकन और अंतर्राष्ट्रीय शिपिंग',
    contact_title: 'हमसे <em>संपर्क करें</em>',
    contact_sub: 'अपना पसंदीदा माध्यम चुनें',
    qr_tap: 'बड़ा देखने के लिए टैप करें',
    qr_mobile_tip: 'मोबाइल पर स्क्रीनशॉट लें या ऐप में स्कैन करने के लिए इमेज को दबाए रखें।',
    enquire_wa: 'WhatsApp पर पूछें →',
    enquire_tg: 'Telegram पर संदेश भेजें',
    enquire_wc: 'WeChat QR',
    enquiry_catalog_prefix: 'नमस्ते ATC! मुझे कैटलॉग के इस उत्पाद में रुचि है:',
    enquiry_general: 'नमस्ते ATC! मुझे चीन से सोर्सिंग के बारे में जानकारी चाहिए।',
    found_count: 'उपलब्ध उत्पाद: ',
    not_connected: 'कैटलॉग API Worker से कनेक्ट होने की प्रतीक्षा कर रहा है।',
    label_price: 'कीमत',
    label_moq: 'MOQ',
    label_lead: 'डिलीवरी समय',
    label_media_photos: 'फ़ाइलें',
    select_subsection_title: 'ऊपर एक उप-श्रेणी चुनें',
    select_subsection_desc: 'इस श्रेणी के उत्पाद देखने के लिए ऊपर दिए गए उप-विभागों में से एक चुनें।',
    admin_cat_current: 'वर्तमान श्रेणी:',
    admin_cat_target: 'सहेजने के बाद:',
    admin_cat_keep: 'वर्तमान रखें',
    admin_cat_all_roots: 'सभी 17 श्रेणियां',
    admin_cat_legacy_badge: 'पुरानी / ट्रांज़िशन श्रेणी',
    admin_cat_unchanged: 'अपरिवर्तित',
    admin_cat_restricted: 'उप-श्रेणी चुनें',
    admin_cat_open: 'खोलें',
    admin_cat_select: 'चुनें',
    admin_cat_selected: 'चयनित ✓',
    admin_cat_invalid: 'कृपया एक मान्य श्रेणी या उप-श्रेणी चुनें।',
    admin_cat_conflict: 'श्रेणी असाइनमेंट समानांतर रूप से बदल गया था। कैटलॉग नवीनतम संस्करण पर रीफ़्रेश हो गया है।'
  },
  ar: {
    page_title: 'ATC | Alishaan Trading Company — التوريد من الصين',
    meta_description: 'ATC | Alishaan Trading Company — شركة تجارة وتوريد دولية في إيوو، الصين. البحث عن المنتجات والمصانع، فحص الجودة، التصنيع الخاص OEM/ODM والشحن.',
    nav_home: 'الرئيسية',
    nav_about: 'عن الشركة',
    nav_catalog: 'الكتالوج ▾',
    nav_process: 'آلية العمل',
    nav_contacts: 'تواصل معنا',
    cat_all: 'جميع الفئات',
    admin_btn: 'الإدارة',
    hero_eyebrow: 'شركة تجارة وتوريد دولية • إيوو، الصين',
    hero_title: 'توريد موثوق<br><em>من الصين</em>',
    hero_lead: 'البحث المباشر عن المنتجات في سوق فوتيان والمصانع الصينية، فحص الجودة، OEM وODM والشحن الدولي المتكامل.',
    hero_cta_catalog: 'تصفح الكتالوج',
    hero_cta_contact: 'تواصل معنا',
    metric_1: '<strong>إيوو، فوتيان</strong> — مكتب ومستودع تجميع',
    metric_2: '<strong>OEM/ODM</strong>، تصنيع خاص بعلامتك التجارية',
    metric_3: '<strong>صور وفيديو</strong>، تقارير فحص مباشرة من المصنع',
    catalog_title: 'كتالوج المنتجات من الصين',
    catalog_subtitle: 'تشكيلات محدثة مباشرة من نظامنا في تيليجرام وفريقنا في إيوو. اختر الفئة واستعرض الصور والفيديو وأرسل استفسارك فوراً.',
    sub_all: 'جميع الفئات الفرعية',
    search_placeholder: 'البحث في الكتالوج',
    empty_title: 'لا توجد منتجات في هذا القسم حالياً',
    empty_desc: 'تواصل معنا عبر واتساب أو وي شات أو تيليجرام وسنوفر لك المنتج والمصنع المناسب.',
    about_title: 'Alishaan Trading Company (ATC) — 15 عاماً من الخبرة في التوريد والمشتريات من الصين',
    about_lead: 'Alishaan Trading Company (ATC) هي شركة تجارة ومشتريات دولية تمتلك 15 عاماً من الخبرة، ويقع مكتبها الرئيسي في مدينة إيوو بمقاطعة تشجيانغ في الصين. نساعد الشركات على إيجاد المنتجات المناسبة والمصانع وموردي الجملة في الصين، مع إدارة التواصل والتفاوض مع الموردين، وتنسيق المشتريات، وفحص الجودة، وتجميع الشحنات، وإعداد مستندات التصدير، وترتيب الشحن الدولي.',
    region_cis: 'رابطة الدول المستقلة',
    region_africa: 'أفريقيا',
    region_india: 'الهند',
    region_uae: 'الإمارات',
    region_uk: 'المملكة المتحدة',
    region_usa: 'الولايات المتحدة',
    process_title: 'آلية العمل مع ATC',
    step_1_tab: '01. البحث عن المنتجات واختيار الموردين في الصين',
    step_2_tab: '02. التحقق من الموردين والعينات',
    step_3_tab: '03. تنفيذ المشتريات ومراقبة الجودة',
    step_4_tab: '04. تجميع الشحنات والشحن الدولي',
    contact_title: 'تواصل <em>معنا</em>',
    contact_sub: 'اختر وسيلة التواصل المناسبة',
    qr_tap: 'اضغط للتكبير',
    qr_mobile_tip: 'على الهاتف، التقط لقطة شاشة أو اضغط مطولاً على الصورة لمسح الرمز داخل التطبيق.',
    enquire_wa: 'استفسر عبر واتساب ←',
    enquire_tg: 'مراسلة عبر تيليجرام',
    enquire_wc: 'رمز WeChat',
    enquiry_catalog_prefix: 'مرحباً ATC! أرغب في الاستفسار عن هذا المنتج من الكتالوج:',
    enquiry_general: 'مرحباً ATC! أود الاستفسار عن خدمات التوريد من الصين.',
    found_count: 'عدد المنتجات المعروضة: ',
    not_connected: 'بانتظار ربط رابط API Worker في ملف config.js.',
    label_price: 'السعر',
    label_moq: 'الحد الأدنى',
    label_lead: 'مدة الشحن',
    label_media_photos: 'ملفات',
    select_subsection_title: 'اختر قسماً فرعياً أعلاه',
    select_subsection_desc: 'يرجى اختيار أحد الأقسام الفرعية أعلاه لاستعراض المنتجات.',
    admin_cat_current: 'الفئة الحالية:',
    admin_cat_target: 'الوجهة عند الحفظ:',
    admin_cat_keep: 'إبقاء الحالية',
    admin_cat_all_roots: 'جميع الفئات الـ 17',
    admin_cat_legacy_badge: 'فئة قديمة / انتقالية',
    admin_cat_unchanged: 'دون تغيير',
    admin_cat_restricted: 'اختر قسماً فرعياً',
    admin_cat_open: 'فتح',
    admin_cat_select: 'اختيار',
    admin_cat_selected: 'محدد ✓',
    admin_cat_invalid: 'يرجى اختيار فئة أو قسم فرعي صالح.',
    admin_cat_conflict: 'تم تغيير تعيين الفئة بشكل متزامن. تم تحديث الكتالوج إلى أحدث إصدار.'
  }
};

const PROCESS_STEPS = [
  {
    photoUrl: 'assets/process-01.jpg',
    ru: {
      title: '01. Поиск товаров и подбор поставщиков',
      bullets: [
        'Изучаем запрос, требования к товару и целевые условия поставки',
        'Подбираем подходящие товары, производителей и оптовых поставщиков в Китае',
        'Сравниваем коммерческие предложения и согласовываем условия закупки'
      ],
      result: 'Результат: понятные предложения от подходящих поставщиков и согласованные условия.'
    },
    en: {
      title: '01. Product Sourcing & Supplier Selection',
      bullets: [
        'Review your product specifications, target pricing and order requirements',
        'Identify suitable products, manufacturers and wholesale suppliers in China',
        'Compare supplier offers and align on procurement terms'
      ],
      result: 'Outcome: transparent supplier quotes and clear procurement terms.'
    },
    hi: {
      title: '01. चीन में उत्पाद सोर्सिंग और सप्लायर चयन',
      bullets: [
        'ग्राहक की आवश्यकता, उत्पाद विवरण और खरीद लक्ष्यों को समझते हैं',
        'चीन में उपयुक्त उत्पाद, निर्माता और थोक सप्लायर की पहचान करते हैं',
        'प्रस्तावों की तुलना कर खरीद की शर्तों पर सहमति तय करते हैं'
      ],
      result: 'परिणाम: सप्लायर प्रस्तावों की स्पष्ट तुलना और तय की गई खरीद शर्तें।'
    },
    ar: {
      title: '01. البحث عن المنتجات واختيار الموردين في الصين',
      bullets: [
        'فهم طلب العميل ومواصفات المنتج ومتطلبات الشراء',
        'تحديد المنتجات المناسبة والمصانع وموردي الجملة في الصين',
        'مقارنة العروض والاتفاق على شروط الشراء والتوريد'
      ],
      result: 'النتيجة: عروض واضحة من موردين مناسبين وشروط شراء متفق عليها.'
    }
  },
  {
    photoUrl: 'assets/process-02.jpg',
    ru: {
      title: '02. Проверка поставщиков и образцов',
      bullets: [
        'Выстраиваем прямое общение с выбранными производителями по характеристикам товара',
        'Запрашиваем и организуем отправку образцов для оценки',
        'Проверяем поставщиков или фабрики там, где это применимо'
      ],
      result: 'Результат: проверенный поставщик и согласованный образец продукции.'
    },
    en: {
      title: '02. Supplier & Sample Verification',
      bullets: [
        'Communicate directly with shortlisted manufacturers on specifications',
        'Request and coordinate product samples for client evaluation',
        'Verify suppliers or conduct factory checks where applicable'
      ],
      result: 'Outcome: a vetted supplier and approved product sample.'
    },
    hi: {
      title: '02. सप्लायर और सैंपल सत्यापन',
      bullets: [
        'उत्पाद मानकों के संबंध में निर्माताओं से सीधा संवाद करते हैं',
        'गुणवत्ता आकलन के लिए उत्पाद सैंपल मंगवाते हैं',
        'जहां आवश्यक हो, सप्लायर या फैक्ट्री की जांच करते हैं'
      ],
      result: 'परिणाम: जांचा हुआ सप्लायर और स्वीकृत उत्पाद सैंपल।'
    },
    ar: {
      title: '02. التحقق من الموردين والعينات',
      bullets: [
        'التواصل المباشر مع المصانع بشأن المواصفات الفنية المطلوبة',
        'طلب عينات المنتجات وتنسيق إرسالها للمعاينة',
        'التحقق من الموردين أو المصانع عند الاقتضاء'
      ],
      result: 'النتيجة: مورد موثوق وعينة مطابقة للمتطلبات.'
    }
  },
  {
    photoUrl: 'assets/process-03.jpg',
    ru: {
      title: '03. Закупка и контроль качества',
      bullets: [
        'Координируем закупку и выполнение заказа, контролируем сроки производства и готовность продукции',
        'Контролируем качество продукции и соответствие упаковки',
        'Организуем инспекцию и фото- и видеоотчёты там, где это применимо'
      ],
      result: 'Результат: подтверждённое качество партии до отправки.'
    },
    en: {
      title: '03. Procurement & Quality Control',
      bullets: [
        'Coordinate procurement in China and follow up on production schedules',
        'Monitor product quality and packaging compliance',
        'Arrange quality inspection in China with photo and video reports where applicable'
      ],
      result: 'Outcome: verified order quality prior to shipment.'
    },
    hi: {
      title: '03. प्रोक्योरमेंट और गुणवत्ता नियंत्रण',
      bullets: [
        'ऑर्डर के निष्पादन और उत्पादन समय-सीमा का समन्वय करते हैं',
        'उत्पाद की गुणवत्ता और पैकेजिंग मानकों की निगरानी करते हैं',
        'जहां आवश्यक हो, निरीक्षण तथा फोटो व वीडियो रिपोर्ट की व्यवस्था करते हैं'
      ],
      result: 'परिणाम: शिपमेंट से पहले ऑर्डर की प्रमाणित गुणवत्ता।'
    },
    ar: {
      title: '03. تنفيذ المشتريات ومراقبة الجودة',
      bullets: [
        'تنسيق تنفيذ الطلب ومتابعة مراحل التجهيز مع المورد',
        'متابعة جودة المنتجات ومطابقة التغليف',
        'ترتيب الفحص الميداني وتقارير الصور والفيديو عند الاقتضاء'
      ],
      result: 'النتيجة: جودة مؤكدة للطلبية قبل الشحن.'
    }
  },
  {
    photoUrl: 'assets/process-04.jpg',
    ru: {
      title: '04. Консолидация груза и международная доставка',
      bullets: [
        'Принимаем товары от поставщиков на складе в Иу',
        'Проверяем партии и выполняем консолидацию грузов',
        'Подготавливаем необходимую экспортную документацию',
        'Организуем международную доставку в страну назначения'
      ],
      result: 'Результат: консолидированная и документально оформленная отправка из Иу.'
    },
    en: {
      title: '04. Cargo Consolidation & International Shipping',
      bullets: [
        'Receive shipments from suppliers at our warehouse in Yiwu',
        'Check quantities, inspect packaging and handle cargo consolidation',
        'Prepare the required export documentation',
        'Arrange international shipping from China to your destination'
      ],
      result: 'Outcome: consolidated export-ready cargo dispatched from Yiwu.'
    },
    hi: {
      title: '04. कार्गो समेकन और अंतर्राष्ट्रीय शिपिंग',
      bullets: [
        'यिवू वेयरहाउस में विभिन्न सप्लायरों से माल प्राप्त करते हैं',
        'खेप की जांच कर कार्गो समेकन और सुरक्षित पैकिंग करते हैं',
        'आवश्यक निर्यात दस्तावेज़ तैयार करते हैं',
        'गंतव्य तक अंतर्राष्ट्रीय डिलीवरी की व्यवस्था करते हैं'
      ],
      result: 'परिणाम: यिवू से समेकित और निर्यात के लिए तैयार अंतर्राष्ट्रीय शिपमेंट।'
    },
    ar: {
      title: '04. تجميع الشحنات والشحن الدولي',
      bullets: [
        'استلام البضائع من الموردين في مستودعنا بمدينة إيوو',
        'فحص الكميات والتغليف وتنفيذ تجميع الشحنات',
        'إعداد مستندات التصدير اللازمة للشحن',
        'ترتيب الشحن الدولي إلى الوجهة المطلوبة'
      ],
      result: 'النتيجة: شحنة دولية مجمعة وجاهزة للتصدير من إيوو.'
    }
  }
];

let lang = (() => {
  try {
    const saved = localStorage.getItem('atc_lang');
    return saved && I18N[saved] ? saved : 'en';
  } catch {
    return 'en';
  }
})();
let selectedCategory = 'all';
let selectedSubcategory = '';
let selectedNodeId = '';
let canonicalTree = [];
let canonicalNodeById = Object.create(null);
let usingCanonicalTree = false;
let unresolvedCatalogWarned = false;
let activeProcessStep = 0;
let products = [];
let activeProduct = null;
let adminSession = { token: localStorage.getItem('atc_admin_token') || '', email: localStorage.getItem('atc_admin_email') || '' };
let draftManualMedia = [];
let adminEditingProduct = null;
let adminOriginalNodeId = '';
let adminOriginalCategoryVersion = 0;
let adminSelectedNodeId = '';
let adminBrowseParentId = '';
let adminSubmitClientRequestId = '';

function newAdminClientRequestId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `req-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

const $ = s => document.querySelector(s);

function t(key) {
  return (I18N[lang] && I18N[lang][key]) || I18N.ru[key] || key;
}

function catLabel(cat) {
  return (cat.name && cat.name[lang]) || cat.name.ru;
}

const INTERIOR_ICON_SVG = '<svg class="cat-icon-svg" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 11V7a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v4"/><path d="M4 11a2 2 0 0 0-2 2v5h20v-5a2 2 0 0 0-2-2 2 2 0 0 0-2 2v2H6v-2a2 2 0 0 0-2-2Z"/><path d="M6 18v3M18 18v3"/></svg>';

function catDisplayHtml(cat) {
  const label = esc(catLabel(cat));
  return cat.id === 'interior' ? `${INTERIOR_ICON_SVG}<span>${label}</span>` : label;
}

function subLabel(sub) {
  if (!sub) return '';
  if (lang === 'ru') return sub;
  return (SUB_TRANSLATIONS[sub] && SUB_TRANSLATIONS[sub][lang]) || sub;
}

function initCanonicalTree(tree) {
  canonicalTree = [];
  canonicalNodeById = Object.create(null);
  usingCanonicalTree = false;
  if (!Array.isArray(tree) || !tree.length) return;

  function indexNode(raw) {
    if (!raw || typeof raw !== 'object' || !raw.nodeId) return;
    if (!canonicalNodeById[raw.nodeId]) {
      canonicalNodeById[raw.nodeId] = raw;
    }
    if (Array.isArray(raw.children)) {
      raw.children.forEach(indexNode);
    }
  }

  tree.forEach(root => {
    if (root && root.nodeId) {
      canonicalTree.push(root);
      indexNode(root);
    }
  });
  usingCanonicalTree = canonicalTree.length > 0;
  if (usingCanonicalTree && selectedNodeId && !canonicalNodeById[selectedNodeId]) {
    selectedNodeId = '';
    selectedCategory = 'all';
  }
}

function nodeLabel(node) {
  if (!node) return '';
  const labels = node.labels;
  if (labels && typeof labels === 'object') {
    return labels[lang] || labels.ru || labels.en || node.nodeId || '';
  }
  return node.nodeId || '';
}

function nodeDisplayHtml(node, withEmoji = true) {
  if (!node) return '';
  const text = esc(nodeLabel(node));
  if (node.nodeId === 'interior') return `${INTERIOR_ICON_SVG}<span>${text}</span>`;
  return (withEmoji && node.isTopLevel && node.emoji)
    ? esc(`${node.emoji} ${nodeLabel(node)}`)
    : text;
}

function isProductDirectHiddenInPublicUi(p) {
  if (!p) return false;
  const node = p.nodeId ? canonicalNodeById[p.nodeId] : null;
  if (p.hideDirectInPublicUi || p.hideDirectProductsInPublicUi) return true;
  if (node && (node.hideDirectProductsInPublicUi || node.allowDirectProducts === false)) return true;
  return false;
}

function computeNodeSubtreeCounts() {
  const direct = Object.create(null);
  const subtree = Object.create(null);
  products.forEach(p => {
    const nid = p.nodeId;
    if (nid && canonicalNodeById[nid]) {
      direct[nid] = (direct[nid] || 0) + 1;
    }
  });
  function walkCount(node) {
    let total = direct[node.nodeId] || 0;
    if (Array.isArray(node.children)) {
      node.children.forEach(ch => { total += walkCount(ch); });
    }
    subtree[node.nodeId] = total;
    return total;
  }
  canonicalTree.forEach(walkCount);
  return { direct, subtree };
}

function isNodeVisibleInPublicNav(node, counts) {
  if (!node) return false;
  if (!node.isLegacy) return true;
  if (!node.showOnlyWhenNonEmpty) return true;
  return (counts.subtree[node.nodeId] || 0) > 0;
}

function collectAllowedDescendantNodeIds(node, counts, outSet) {
  if (!node || !isNodeVisibleInPublicNav(node, counts)) return;
  if (node.allowDirectProducts !== false && !node.hideDirectProductsInPublicUi) {
    outSet.add(node.nodeId);
  }
  if (Array.isArray(node.children)) {
    node.children.forEach(ch => collectAllowedDescendantNodeIds(ch, counts, outSet));
  }
}

function formatProductCanonicalPathHtml(p) {
  if (!usingCanonicalTree || !p.nodeId || !canonicalNodeById[p.nodeId]) return '';
  const node = canonicalNodeById[p.nodeId];
  const pathIds = (Array.isArray(p.nodePath) && p.nodePath.length)
    ? p.nodePath
    : ((Array.isArray(node.pathIds) && node.pathIds.length) ? node.pathIds : [node.nodeId]);
  const root = canonicalNodeById[pathIds[0]] || node;
  const parts = [];
  pathIds.forEach((id, idx) => {
    const item = canonicalNodeById[id];
    if (!item) return;
    parts.push(idx === 0 ? nodeDisplayHtml(item, true) : esc(nodeLabel(item)));
  });
  if (!parts.length) return nodeDisplayHtml(root, true);
  return parts.join(' • ');
}

function esc(s = '') {
  return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function mediaUrl(m) {
  if (!m) return '';
  if (m.url) return m.url;
  if (m.web_url) return m.web_url;
  if (m.file_id && API_BASE) {
    return `${API_BASE}/api/media?file_id=${encodeURIComponent(m.file_id)}&type=${encodeURIComponent(m.type || 'document')}`;
  }
  return '';
}

function isAdminAuthenticated() {
  return Boolean(adminSession.token && adminSession.email && ADMIN_EMAILS.includes(adminSession.email.toLowerCase()));
}

function updateAdminUI() {
  const authed = isAdminAuthenticated();
  const trigger = $('#openAdminBtn');
  const label = $('#adminBtnLabel');
  const banner = $('#adminModeBanner');
  if (trigger) trigger.classList.toggle('is-auth', authed);
  if (label) label.textContent = authed ? adminSession.email.split('@')[0] : t('admin_btn');
  if (banner) banner.hidden = !authed;
  if ($('#modalAdminBar')) $('#modalAdminBar').hidden = !authed;
  renderProducts();
}

function setLang(next) {
  lang = I18N[next] ? next : 'en';
  try { localStorage.setItem('atc_lang', lang); } catch {}
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.title = t('page_title');
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute('content', t('meta_description'));
  document.querySelectorAll('[data-lang]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    el.innerHTML = t(key);
  });
  const searchInput = $('#catalogSearch');
  if (searchInput) searchInput.placeholder = t('search_placeholder');
  renderNavCategories();
  renderFilters();
  renderCategoryBreadcrumb();
  renderCategoryChildren();
  renderSubcategories();
  renderProcessStep(activeProcessStep);
  bindContactActions();
  renderProducts();
  updateAdminUI();
  const productModal = $('#productModal');
  if (activeProduct && productModal && !productModal.hidden) {
    openProduct(activeProduct);
  }
  const adminModal = $('#adminModal');
  if (adminModal && !adminModal.hidden) {
    renderAdminCategorySelector();
  }
}

function renderNavCategories() {
  const menu = $('#navCategoryMenu');
  if (!menu) return;
  menu.innerHTML = `<a href="#catalog" data-cat-jump="all">${esc(t('cat_all'))}</a>`;
  if (usingCanonicalTree) {
    const counts = computeNodeSubtreeCounts();
    canonicalTree.filter(n => isNodeVisibleInPublicNav(n, counts)).forEach(n => {
      const a = document.createElement('a');
      a.href = '#catalog';
      a.innerHTML = nodeDisplayHtml(n, true);
      a.addEventListener('click', () => selectCategory(n.nodeId));
      menu.append(a);
    });
  } else {
    CATEGORIES.forEach(c => {
      const a = document.createElement('a');
      a.href = '#catalog';
      a.innerHTML = catDisplayHtml(c);
      a.addEventListener('click', () => selectCategory(c.id));
      menu.append(a);
    });
  }
  menu.querySelector('[data-cat-jump="all"]').addEventListener('click', () => selectCategory('all'));
}

function renderFilters() {
  const filters = $('#categoryFilters');
  if (!filters) return;
  filters.innerHTML = '';
  const isAll = usingCanonicalTree ? !selectedNodeId : selectedCategory === 'all';
  const allBtn = document.createElement('button');
  allBtn.type = 'button';
  allBtn.className = 'filter' + (isAll ? ' active' : '');
  allBtn.textContent = t('cat_all');
  allBtn.onclick = () => selectCategory('all');
  filters.append(allBtn);

  if (usingCanonicalTree) {
    const counts = computeNodeSubtreeCounts();
    const activeTopId = selectedNodeId && canonicalNodeById[selectedNodeId]
      ? canonicalNodeById[selectedNodeId].topLevelId
      : '';
    canonicalTree.filter(n => isNodeVisibleInPublicNav(n, counts)).forEach(n => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'filter' + (activeTopId === n.nodeId ? ' active' : '');
      b.dataset.nodeId = n.nodeId;
      b.innerHTML = nodeDisplayHtml(n, true);
      b.onclick = () => selectCategory(n.nodeId);
      filters.append(b);
    });
  } else {
    CATEGORIES.forEach(c => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'filter' + (selectedCategory === c.id ? ' active' : '');
      b.innerHTML = catDisplayHtml(c);
      b.onclick = () => selectCategory(c.id);
      filters.append(b);
    });
  }
}

function renderCategoryBreadcrumb() {
  const nav = $('#categoryBreadcrumb');
  if (!nav) return;
  if (!usingCanonicalTree || !selectedNodeId || !canonicalNodeById[selectedNodeId]) {
    nav.hidden = true;
    nav.innerHTML = '';
    return;
  }
  const activeNode = canonicalNodeById[selectedNodeId];
  const pathIds = Array.isArray(activeNode.pathIds) && activeNode.pathIds.length
    ? activeNode.pathIds
    : [activeNode.nodeId];

  nav.hidden = false;
  nav.innerHTML = '';

  const allCrumb = document.createElement('button');
  allCrumb.type = 'button';
  allCrumb.className = 'crumb-btn';
  allCrumb.textContent = t('cat_all');
  allCrumb.onclick = () => selectCategory('all');
  nav.append(allCrumb);

  pathIds.forEach((nid, idx) => {
    const n = canonicalNodeById[nid];
    if (!n) return;
    const sep = document.createElement('span');
    sep.className = 'crumb-sep';
    sep.setAttribute('aria-hidden', 'true');
    sep.textContent = lang === 'ar' ? '‹' : '›';
    nav.append(sep);

    const isCurrent = idx === pathIds.length - 1;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'crumb-btn' + (isCurrent ? ' is-current' : '');
    btn.dataset.nodeId = nid;
    btn.innerHTML = idx === 0 ? nodeDisplayHtml(n, true) : esc(nodeLabel(n));
    if (!isCurrent) {
      btn.onclick = () => selectCategory(nid);
    }
    nav.append(btn);
  });
}

function renderCategoryChildren() {
  const bar = $('#categoryChildrenBar');
  if (!bar) return;
  if (!usingCanonicalTree || !selectedNodeId || !canonicalNodeById[selectedNodeId]) {
    bar.hidden = true;
    bar.innerHTML = '';
    return;
  }
  const counts = computeNodeSubtreeCounts();
  const activeNode = canonicalNodeById[selectedNodeId];
  const directVisibleChildren = (activeNode.children || []).filter(ch => isNodeVisibleInPublicNav(ch, counts));

  let displayNodes = directVisibleChildren;
  if (!displayNodes.length && activeNode.parentId && canonicalNodeById[activeNode.parentId]) {
    displayNodes = (canonicalNodeById[activeNode.parentId].children || []).filter(ch => isNodeVisibleInPublicNav(ch, counts));
  }
  if (!displayNodes.length) {
    bar.hidden = true;
    bar.innerHTML = '';
    return;
  }

  bar.hidden = false;
  bar.innerHTML = '';
  displayNodes.forEach(ch => {
    const b = document.createElement('button');
    b.type = 'button';
    const hasVisibleKids = (ch.children || []).some(k => isNodeVisibleInPublicNav(k, counts));
    b.className = 'filter filter-sub' + (ch.nodeId === selectedNodeId ? ' active' : '') + (ch.isLegacy ? ' is-legacy' : '');
    b.dataset.nodeId = ch.nodeId;
    b.innerHTML = `${esc(nodeLabel(ch))}${hasVisibleKids ? ' <span class="sub-branch-arrow" aria-hidden="true">▸</span>' : ''}`;
    b.onclick = () => selectCategory(ch.nodeId);
    bar.append(b);
  });
}

function selectCategory(id) {
  if (usingCanonicalTree) {
    if (!id || id === 'all' || !canonicalNodeById[id]) {
      selectedNodeId = '';
      selectedCategory = 'all';
      selectedSubcategory = '';
    } else {
      selectedNodeId = id;
      selectedCategory = canonicalNodeById[id].topLevelId || 'all';
      selectedSubcategory = '';
    }
    renderFilters();
    renderCategoryBreadcrumb();
    renderCategoryChildren();
    renderSubcategories();
    renderProducts();
    return;
  }
  selectedCategory = id;
  selectedSubcategory = '';
  renderFilters();
  renderSubcategories();
  renderProducts();
}

function renderSubcategories() {
  const sel = $('#subcategoryFilter');
  if (!sel) return;
  sel.innerHTML = `<option value="">${esc(t('sub_all'))}</option>`;
  if (usingCanonicalTree) {
    const topId = selectedNodeId && canonicalNodeById[selectedNodeId]
      ? canonicalNodeById[selectedNodeId].topLevelId
      : '';
    const root = topId ? canonicalNodeById[topId] : null;
    if (root) {
      const counts = computeNodeSubtreeCounts();
      function appendOpts(node, trail) {
        (node.children || []).filter(ch => isNodeVisibleInPublicNav(ch, counts)).forEach(ch => {
          const nextTrail = [...trail, nodeLabel(ch)];
          const opt = document.createElement('option');
          opt.value = ch.nodeId;
          opt.textContent = nextTrail.join(' / ');
          sel.append(opt);
          appendOpts(ch, nextTrail);
        });
      }
      appendOpts(root, []);
    }
    sel.disabled = !root;
    sel.value = (selectedNodeId && topId && selectedNodeId !== topId) ? selectedNodeId : '';
    return;
  }
  const cat = CATEGORIES.find(x => x.id === selectedCategory);
  if (cat) {
    cat.subs.forEach(s => {
      const opt = document.createElement('option');
      opt.value = s;
      opt.textContent = subLabel(s);
      sel.append(opt);
    });
  }
  sel.disabled = !cat;
  sel.value = selectedSubcategory;
}

function getLocalizedDescription(p) {
  if (p.override) {
    if (lang === 'en' && p.override.descEn) return p.override.descEn;
    if ((lang === 'hi' || lang === 'ar') && p.override.descExtra) return p.override.descExtra;
    if (p.override.descRu) return p.override.descRu;
  }
  if (lang === 'en' && (p.descriptionEn || p.override?.descEn)) return p.descriptionEn || p.override.descEn;
  if (lang === 'hi' && p.descriptionHi) return p.descriptionHi;
  if (lang === 'ar' && p.descriptionAr) return p.descriptionAr;
  return p.description || '';
}

function productTitle(p) {
  const desc = getLocalizedDescription(p);
  const firstLine = desc.split('\n')[0].trim();
  if (!firstLine) return p.id || 'ATC Item';
  return firstLine.length > 68 ? firstLine.slice(0, 65) + '…' : firstLine;
}

function mergedMedia(p) {
  const botMedia = Array.isArray(p.media) ? p.media : [];
  const manualMedia = (p.override && Array.isArray(p.override.extraMedia)) ? p.override.extraMedia : [];
  return [...manualMedia, ...botMedia];
}

function buildSearchHaystack(p, catObj, sub) {
  const parts = [
    p.id || '',
    p.categoryName || '',
    sub || '',
    p.description || '',
    p.descriptionEn || '',
    p.descriptionHi || '',
    p.descriptionAr || '',
    p.override?.descRu || '',
    p.override?.descEn || '',
    p.override?.descExtra || '',
    p.override?.specsText || p.specsText || '',
    p.override?.moq || p.moq || '',
    p.override?.price || p.price || '',
    p.override?.leadTime || p.leadTime || ''
  ];
  if (catObj?.name) parts.push(...Object.values(catObj.name));
  if (sub && SUB_TRANSLATIONS[sub]) parts.push(...Object.values(SUB_TRANSLATIONS[sub]));
  if (usingCanonicalTree && p.nodeId && canonicalNodeById[p.nodeId]) {
    const n = canonicalNodeById[p.nodeId];
    const pIds = Array.isArray(n.pathIds) && n.pathIds.length ? n.pathIds : [n.nodeId];
    pIds.forEach(id => {
      const node = canonicalNodeById[id];
      if (node?.labels) parts.push(...Object.values(node.labels));
    });
  }
  return parts.join(' ').toLowerCase();
}

function renderProducts() {
  const grid = $('#catalogGrid');
  if (!grid) return;
  const q = ($('#catalogSearch')?.value || '').trim().toLowerCase();
  const terms = q ? q.split(/\s+/).filter(Boolean) : [];
  const authed = isAdminAuthenticated();

  let allowedNodeIds = null;
  let activeCanonicalNode = null;
  if (usingCanonicalTree && selectedNodeId && canonicalNodeById[selectedNodeId]) {
    activeCanonicalNode = canonicalNodeById[selectedNodeId];
    const counts = computeNodeSubtreeCounts();
    allowedNodeIds = new Set();
    collectAllowedDescendantNodeIds(activeCanonicalNode, counts, allowedNodeIds);
  }

  const seenProductIds = new Set();
  const shown = products.filter(p => {
    const pid = p && p.id ? String(p.id) : '';
    if (pid && seenProductIds.has(pid)) return false;

    const catId = (p.override && p.override.categoryId) || p.categoryId;
    const sub = (p.override && p.override.subcategory) || p.subcategory || '';
    const catObj = CATEGORIES.find(c => c.id === catId);

    if (usingCanonicalTree && !authed && isProductDirectHiddenInPublicUi(p)) {
      return false;
    }

    let matched = false;
    if (terms.length) {
      const haystack = buildSearchHaystack(p, catObj, sub);
      matched = terms.every(term => haystack.includes(term));
    } else if (usingCanonicalTree) {
      if (!selectedNodeId || !allowedNodeIds) {
        matched = true;
      } else {
        matched = Boolean(p.nodeId && allowedNodeIds.has(p.nodeId));
      }
    } else {
      const matchesCat = selectedCategory === 'all' || catId === selectedCategory;
      const matchesSub = !selectedSubcategory || sub === selectedSubcategory;
      matched = matchesCat && matchesSub;
    }
    if (matched && pid) seenProductIds.add(pid);
    return matched;
  });

  grid.innerHTML = '';
  shown.forEach(p => {
    const media = mergedMedia(p);
    const first = media.find(m => m.type === 'photo' || m.type === 'video' || m.type === 'link');
    const src = first ? mediaUrl(first) : '';
    const catId = (p.override && p.override.categoryId) || p.categoryId;
    const catObj = CATEGORIES.find(c => c.id === catId);
    const sub = (p.override && p.override.subcategory) || p.subcategory || '';
    const moq = p.override?.moq || p.moq || '';
    const price = p.override?.price || p.price || '';
    const canonicalCatHtml = formatProductCanonicalPathHtml(p);
    const legacyCatHtml = `${catObj ? catDisplayHtml(catObj) : esc(p.categoryName || '')}${sub ? ' • ' + esc(subLabel(sub)) : ''}`;

    const card = document.createElement('article');
    card.className = 'product-card';
    card.tabIndex = 0;

    const thumbHtml = src && first.type !== 'document'
      ? (first.type === 'video'
        ? `<video src="${esc(src)}" muted playsinline preload="metadata"></video>`
        : `<img src="${esc(src)}" alt="${esc(productTitle(p))}" loading="lazy">`)
      : `<span class="placeholder">ATC</span>`;

    const videoCount = media.filter(m => m.type === 'video').length;
    const mediaBadge = videoCount > 0
      ? `<span class="media-badge">▶ ${videoCount} video • ${media.length}</span>`
      : (media.length > 1 ? `<span class="media-badge">${media.length} ${esc(t('label_media_photos'))}</span>` : '');
    const editBtn = authed ? `<button type="button" class="card-edit-pill" data-edit-id="${esc(p.id)}">✎ Ред.</button>` : '';
    const pills = [];
    if (price) pills.push(`<span class="pill-tag">${esc(price)}</span>`);
    if (moq) pills.push(`<span class="pill-tag">${esc(t('label_moq'))}: ${esc(moq)}</span>`);

    card.innerHTML = `
      <div class="product-thumb">
        ${editBtn}
        ${mediaBadge}
        ${thumbHtml}
      </div>
      <div class="product-meta">
        <div class="product-cat-line">${canonicalCatHtml || legacyCatHtml}</div>
        <h3>${esc(productTitle(p))}</h3>
        ${pills.length ? `<div class="product-pills">${pills.join('')}</div>` : ''}
        <div class="product-footer-row">
          <span>ID: ${esc(String(p.id || '').slice(-8) || 'ATC')}</span>
          <span class="product-arrow">${lang === 'ar' ? '←' : '→'}</span>
        </div>
      </div>
    `;
    card.addEventListener('click', e => {
      if (e.target.closest('[data-edit-id]')) {
        e.stopPropagation();
        openEditorForProduct(p);
        return;
      }
      openProduct(p);
    });
    grid.append(card);
  });

  const emptyEl = $('#catalogEmpty');
  if (emptyEl) {
    emptyEl.hidden = shown.length > 0;
    const requireChildSelection = usingCanonicalTree && !terms.length && activeCanonicalNode &&
      (activeCanonicalNode.hideDirectProductsInPublicUi || activeCanonicalNode.allowDirectProducts === false) &&
      Array.isArray(activeCanonicalNode.children) && activeCanonicalNode.children.length > 0;
    const emptyTitleEl = emptyEl.querySelector('h3');
    const emptyDescEl = emptyEl.querySelector('p');
    if (emptyTitleEl) emptyTitleEl.textContent = requireChildSelection ? t('select_subsection_title') : t('empty_title');
    if (emptyDescEl) emptyDescEl.textContent = requireChildSelection ? t('select_subsection_desc') : t('empty_desc');
  }
  $('#catalogStatus').textContent = products.length
    ? `${t('found_count')}${shown.length}`
    : t('not_connected');
}

function openProduct(p) {
  activeProduct = p;
  const modal = $('#productModal');
  const mediaBox = $('#modalMedia');
  mediaBox.innerHTML = '';

  mergedMedia(p).forEach(m => {
    const src = mediaUrl(m);
    if (!src) return;
    let el;
    if (m.type === 'photo' || m.type === 'link') {
      el = document.createElement('img');
      el.src = src;
      el.alt = productTitle(p);
    } else if (m.type === 'video') {
      el = document.createElement('video');
      el.src = src;
      el.controls = true;
      el.playsInline = true;
    } else if (m.type === 'document') {
      el = document.createElement('a');
      el.href = src;
      el.target = '_blank';
      el.rel = 'noopener';
      el.className = 'btn outline';
      el.textContent = 'PDF / Document ↗';
    }
    if (el) mediaBox.append(el);
  });

  const catId = (p.override && p.override.categoryId) || p.categoryId;
  const catObj = CATEGORIES.find(c => c.id === catId);
  const sub = (p.override && p.override.subcategory) || p.subcategory || '';
  const canonicalCatHtml = formatProductCanonicalPathHtml(p);

  $('#modalCategory').innerHTML = canonicalCatHtml || `${catObj ? catDisplayHtml(catObj) : esc(p.categoryName || '')}${sub ? ' • ' + esc(subLabel(sub)) : ''}`;
  $('#modalTitle').textContent = productTitle(p);
  $('#modalDescription').textContent = getLocalizedDescription(p);

  const specsBox = $('#modalSpecs');
  const specRows = [];
  const effPrice = p.override?.price || p.price || '';
  const effMoq = p.override?.moq || p.moq || '';
  const effLead = p.override?.leadTime || p.leadTime || '';
  const effSpecs = p.override?.specsText || p.specsText || '';
  if (effPrice) specRows.push([t('label_price'), effPrice]);
  if (effMoq) specRows.push([t('label_moq'), effMoq]);
  if (effLead) specRows.push([t('label_lead'), effLead]);
  if (effSpecs) {
    effSpecs.split('\n').map(l => l.trim()).filter(Boolean).forEach(line => {
      const idx = line.indexOf(':');
      if (idx > 0) specRows.push([line.slice(0, idx).trim(), line.slice(idx + 1).trim()]);
      else specRows.push(['•', line]);
    });
  }

  if (specRows.length) {
    specsBox.hidden = false;
    specsBox.innerHTML = specRows.map(([k, v]) => `<div><strong>${esc(k)}</strong><span>${esc(v)}</span></div>`).join('');
  } else {
    specsBox.hidden = true;
  }

  const enquiryText = encodeURIComponent(`${t('enquiry_catalog_prefix')} ${productTitle(p)} (ID: ${p.id})`);
  const waBtn = $('#productEnquiryWa');
  const tgBtn = $('#productEnquiryTg');
  const primaryWaPhone = CONTACT_LINKS.whatsappNumbers.find(w => w.phone === '8615267990252')?.phone || CONTACT_LINKS.whatsappNumbers[0].phone;
  if (waBtn) waBtn.href = `https://wa.me/${primaryWaPhone}?text=${enquiryText}`;
  if (tgBtn) tgBtn.href = `${CONTACT_LINKS.telegramUrl}?text=${enquiryText}`;
  $('#modalAdminBar').hidden = !isAdminAuthenticated();
  modal.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeModal(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.hidden = true;
  if (id === 'productModal') {
    el.querySelectorAll('video').forEach(v => v.pause());
  }
  const anyOpen = [...document.querySelectorAll('.modal-backdrop')].some(m => !m.hidden);
  if (!anyOpen) document.body.style.overflow = '';
}

function renderProcessStep(stepIdx) {
  const maxIdx = Math.max(0, PROCESS_STEPS.length - 1);
  activeProcessStep = Math.max(0, Math.min(maxIdx, Number(stepIdx) || 0));
  const panel = $('#processPanel');
  if (!panel) return;

  panel.innerHTML = PROCESS_STEPS.map((step, idx) => {
    const data = step[lang] || step.ru;
    const isActive = idx === activeProcessStep;
    const bulletsHtml = (data.bullets || [])
      .map(item => `<li>${esc(item)}</li>`)
      .join('');
    return `
      <article class="process-step-card${isActive ? ' is-active' : ''}" data-step="${idx}">
        <button type="button" class="process-tab${isActive ? ' active' : ''}" data-step="${idx}" aria-expanded="${isActive}">
          <span>${esc(data.title)}</span>
          <span class="process-step-photo-box">
            <img src="${esc(step.photoUrl)}" alt="${esc(data.title)}" class="process-step-photo" loading="lazy">
          </span>
        </button>
        <div class="process-step-details"${isActive ? '' : ' hidden'}>
          <ul class="process-step-list">${bulletsHtml}</ul>
          <div class="process-result">${esc(data.result)}</div>
        </div>
      </article>
    `;
  }).join('');
}

function bindContactActions() {
  document.querySelectorAll('[data-wa-phone]').forEach(el => {
    const phone = String(el.dataset.waPhone || '').replace(/\D/g, '');
    if (!phone) return;
    const msg = encodeURIComponent(t('enquiry_general'));
    const href = `https://wa.me/${phone}?text=${msg}`;
    if (el.tagName === 'A') {
      el.href = href;
      el.target = '_blank';
      el.rel = 'noopener';
    } else {
      el.style.cursor = 'pointer';
      el.addEventListener('click', () => window.open(href, '_blank', 'noopener'));
    }
  });

  document.querySelectorAll('[data-ig-account]').forEach(el => {
    const key = el.dataset.igAccount;
    const acc = CONTACT_LINKS.instagramAccounts.find(a => a.handle === key) || CONTACT_LINKS.instagramAccounts[0];
    if (!acc) return;
    if (el.tagName === 'A') {
      el.href = acc.url;
      el.target = '_blank';
      el.rel = 'noopener';
    } else {
      el.style.cursor = 'pointer';
      el.addEventListener('click', () => window.open(acc.url, '_blank', 'noopener'));
    }
  });
}

function normalizeCategoryId(id) {
  return id === 'sex_toys' ? 'sex-toys' : id;
}

function normalizeSubcategory(sub) {
  return sub === 'Эротическое бельё' ? 'Эротическое белье' : sub;
}

function normalizeProduct(p) {
  if (!p || typeof p !== 'object') return p;
  const rawVer = p.categoryVersion ?? p.override?.categoryVersion ?? 0;
  const next = {
    ...p,
    categoryVersion: Number.isFinite(Number(rawVer)) ? Number(rawVer) : 0,
    categoryId: normalizeCategoryId(p.categoryId),
    subcategory: normalizeSubcategory(p.subcategory)
  };
  if (p.override && typeof p.override === 'object') {
    next.override = { ...p.override };
    if (next.override.categoryId) next.override.categoryId = normalizeCategoryId(next.override.categoryId);
    if (next.override.subcategory) next.override.subcategory = normalizeSubcategory(next.override.subcategory);
  }
  return next;
}

async function loadCatalog() {
  if (!API_BASE) {
    renderProducts();
    return;
  }
  try {
    const r = await fetch(`${API_BASE}/api/catalog`, { headers: { Accept: 'application/json' } });
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    const data = await r.json();
    initCanonicalTree(data.categoryTree);
    products = Array.isArray(data.products) ? data.products.map(normalizeProduct) : [];
    if (usingCanonicalTree && !unresolvedCatalogWarned) {
      const unresolved = products.filter(p => !p.nodeId || !canonicalNodeById[p.nodeId]);
      if (unresolved.length) {
        unresolvedCatalogWarned = true;
        console.warn('Unresolved canonical category nodes:', unresolved.map(u => u.id));
      }
    }
    renderNavCategories();
    renderFilters();
    renderCategoryBreadcrumb();
    renderCategoryChildren();
    renderSubcategories();
    renderProducts();
  } catch (err) {
    console.warn('Catalog load error:', err);
    $('#catalogStatus').textContent = t('not_connected');
    $('#catalogEmpty').hidden = false;
  }
}

async function safeJson(res) {
  try {
    const txt = await res.text();
    return txt ? JSON.parse(txt) : {};
  } catch {
    return {};
  }
}

function clearAdminSession() {
  adminSession = { token: '', email: '' };
  localStorage.removeItem('atc_admin_token');
  localStorage.removeItem('atc_admin_email');
}

function handleUnauthorized(res) {
  if (res.status === 401 || res.status === 403) {
    clearAdminSession();
    showAdminCabinet();
    updateAdminUI();
    throw new Error('Сессия администратора истекла. Войдите снова через Google.');
  }
}

/* GOOGLE SIGN-IN & ADMIN OVERRIDE EDITOR */
function initGoogleAuth() {
  if (!GOOGLE_CLIENT_ID || !window.google?.accounts?.id) return;
  window.google.accounts.id.initialize({
    client_id: GOOGLE_CLIENT_ID,
    callback: handleGoogleCredential
  });
  const slot = $('#googleSignInButton');
  if (slot) {
    window.google.accounts.id.renderButton(slot, { theme: 'outline', size: 'large', width: 280 });
  }
}

async function handleGoogleCredential(response) {
  const status = $('#adminAuthStatus');
  status.textContent = 'Проверяем аккаунт Google...';
  try {
    if (!API_BASE) throw new Error('Не указан ATC_API_BASE в config.js');
    const res = await fetch(`${API_BASE}/api/auth/google`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ credential: response.credential })
    });
    const data = await safeJson(res);
    if (!res.ok) throw new Error(data.error || `Доступ запрещён (HTTP ${res.status})`);
    adminSession = { token: data.token, email: data.email };
    localStorage.setItem('atc_admin_token', data.token);
    localStorage.setItem('atc_admin_email', data.email);
    status.textContent = '';
    showAdminCabinet();
    updateAdminUI();
  } catch (err) {
    status.textContent = err.message;
  }
}

function showAdminCabinet() {
  const authed = isAdminAuthenticated();
  const hasProduct = Boolean($('#editProductId')?.value);
  $('#adminAuthView').hidden = authed;
  $('#adminEditorView').hidden = !authed;
  if ($('#adminSelectHint')) $('#adminSelectHint').hidden = !authed || hasProduct;
  if ($('#productOverrideForm')) $('#productOverrideForm').hidden = !hasProduct;
  if (authed) {
    $('#adminUserEmail').textContent = `Вход выполнен: ${adminSession.email}`;
  } else {
    initGoogleAuth();
  }
}

function populateEditorCategories() {
  const sel = $('#editCategory');
  if (!sel) return;
  sel.innerHTML = CATEGORIES.map(c => `<option value="${esc(c.id)}">${esc(c.name.ru)}</option>`).join('');
}

function formatAdminNodePathHtml(nodeId) {
  if (!nodeId || !canonicalNodeById[nodeId]) return '';
  const node = canonicalNodeById[nodeId];
  const pathIds = Array.isArray(node.pathIds) && node.pathIds.length ? node.pathIds : [node.nodeId];
  const sep = lang === 'ar' ? ' ‹ ' : ' › ';
  return pathIds.map((id, idx) => {
    const item = canonicalNodeById[id];
    if (!item) return esc(id);
    return idx === 0 ? nodeDisplayHtml(item, true) : esc(nodeLabel(item));
  }).join(`<span class="crumb-sep" aria-hidden="true">${esc(sep)}</span>`);
}

function renderAdminCategorySelector() {
  const box = $('#adminCanonicalCategoryBox');
  const legacyCatWrap = $('#adminLegacyCatLabel');
  const legacySubWrap = $('#adminLegacySubLabel');
  if (!box) return;

  if (!usingCanonicalTree) {
    box.hidden = true;
    if (legacyCatWrap) legacyCatWrap.hidden = false;
    if (legacySubWrap) legacySubWrap.hidden = false;
    return;
  }

  box.hidden = false;
  if (legacyCatWrap) legacyCatWrap.hidden = true;
  if (legacySubWrap) legacySubWrap.hidden = true;

  if ($('#adminCurrentCatLabel')) $('#adminCurrentCatLabel').textContent = t('admin_cat_current');
  if ($('#adminTargetCatLabel')) $('#adminTargetCatLabel').textContent = t('admin_cat_target');
  if ($('#adminResetCategoryBtn')) $('#adminResetCategoryBtn').textContent = t('admin_cat_keep');
  if ($('#editSelectedNodeId')) $('#editSelectedNodeId').value = adminSelectedNodeId;

  const origNode = adminOriginalNodeId ? canonicalNodeById[adminOriginalNodeId] : null;
  const isOrigLegacy = Boolean(
    adminEditingProduct?.isLegacyPlacement ||
    origNode?.isLegacy ||
    origNode?.hideDirectProductsInPublicUi
  );
  const currentHtml = origNode
    ? formatAdminNodePathHtml(origNode.nodeId)
    : esc(`${adminEditingProduct?.categoryName || adminEditingProduct?.categoryId || ''}${adminEditingProduct?.subcategory ? ' • ' + adminEditingProduct.subcategory : ''}`);
  if ($('#adminCurrentCategoryDisplay')) {
    $('#adminCurrentCategoryDisplay').innerHTML = `${currentHtml}${isOrigLegacy ? ` <span class="admin-legacy-pill">${esc(t('admin_cat_legacy_badge'))}</span>` : ''}`;
  }

  const targetNode = adminSelectedNodeId ? canonicalNodeById[adminSelectedNodeId] : null;
  const targetUnchanged = adminSelectedNodeId === adminOriginalNodeId;
  const targetHtml = targetNode ? formatAdminNodePathHtml(targetNode.nodeId) : currentHtml;
  if ($('#adminTargetCategoryDisplay')) {
    $('#adminTargetCategoryDisplay').innerHTML = `${targetHtml}${targetUnchanged ? ` <span class="admin-unchanged-pill">${esc(t('admin_cat_unchanged'))}</span>` : ''}`;
  }
  if ($('#adminResetCategoryBtn')) {
    $('#adminResetCategoryBtn').hidden = targetUnchanged;
  }

  const crumbsEl = $('#adminTreeBreadcrumbs');
  if (crumbsEl) {
    crumbsEl.innerHTML = '';
    const rootBtn = document.createElement('button');
    rootBtn.type = 'button';
    rootBtn.className = 'admin-tree-crumb' + (!adminBrowseParentId ? ' is-active' : '');
    rootBtn.textContent = t('admin_cat_all_roots');
    rootBtn.onclick = () => {
      adminBrowseParentId = '';
      renderAdminCategorySelector();
    };
    crumbsEl.append(rootBtn);

    if (adminBrowseParentId && canonicalNodeById[adminBrowseParentId]) {
      const browseNode = canonicalNodeById[adminBrowseParentId];
      const pathIds = Array.isArray(browseNode.pathIds) && browseNode.pathIds.length
        ? browseNode.pathIds
        : [browseNode.nodeId];
      pathIds.forEach((id, idx) => {
        const node = canonicalNodeById[id];
        if (!node) return;
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'admin-tree-crumb' + (id === adminBrowseParentId ? ' is-active' : '');
        b.innerHTML = idx === 0 ? nodeDisplayHtml(node, true) : esc(nodeLabel(node));
        b.onclick = () => {
          adminBrowseParentId = id;
          renderAdminCategorySelector();
        };
        crumbsEl.append(b);
      });
    }
  }

  const listEl = $('#adminTreePickerList');
  if (!listEl) return;
  listEl.innerHTML = '';
  const sourceNodes = adminBrowseParentId && canonicalNodeById[adminBrowseParentId]
    ? (canonicalNodeById[adminBrowseParentId].children || [])
    : canonicalTree;

  sourceNodes.filter(n => !n.isLegacy).forEach(node => {
    const nonLegacyChildren = (node.children || []).filter(ch => !ch.isLegacy);
    const hasChildren = nonLegacyChildren.length > 0;
    const canAssignDirect = node.allowDirectProducts !== false && !node.hideDirectProductsInPublicUi;
    const isPicked = adminSelectedNodeId === node.nodeId;

    const row = document.createElement('div');
    row.className = 'admin-tree-item' + (isPicked ? ' is-selected' : '');
    row.dataset.nodeId = node.nodeId;

    const labelDiv = document.createElement('div');
    labelDiv.className = 'admin-tree-item-label';
    labelDiv.innerHTML = nodeDisplayHtml(node, true);
    if (!canAssignDirect && hasChildren) {
      const note = document.createElement('span');
      note.className = 'admin-tree-restricted';
      note.textContent = `(${t('admin_cat_restricted')})`;
      labelDiv.append(note);
    }

    const actionsDiv = document.createElement('div');
    actionsDiv.className = 'admin-tree-actions';

    if (canAssignDirect) {
      const pickBtn = document.createElement('button');
      pickBtn.type = 'button';
      pickBtn.className = 'admin-node-btn pick' + (isPicked ? ' is-selected' : '');
      pickBtn.dataset.pickNodeId = node.nodeId;
      pickBtn.textContent = isPicked ? t('admin_cat_selected') : t('admin_cat_select');
      pickBtn.onclick = () => {
        adminSelectedNodeId = node.nodeId;
        renderAdminCategorySelector();
      };
      actionsDiv.append(pickBtn);
    }

    if (hasChildren) {
      const openBtn = document.createElement('button');
      openBtn.type = 'button';
      openBtn.className = 'admin-node-btn open';
      openBtn.dataset.openNodeId = node.nodeId;
      openBtn.innerHTML = `${esc(t('admin_cat_open'))} <span class="admin-tree-btn-arrow" aria-hidden="true">▸</span>`;
      openBtn.onclick = () => {
        adminBrowseParentId = node.nodeId;
        renderAdminCategorySelector();
      };
      actionsDiv.append(openBtn);
    }

    row.append(labelDiv, actionsDiv);
    listEl.append(row);
  });
}

function openEditorForProduct(p) {
  populateEditorCategories();
  adminEditingProduct = p;
  adminOriginalNodeId = p.nodeId || '';
  adminOriginalCategoryVersion = Number(p.categoryVersion ?? p.override?.categoryVersion ?? 0);
  adminSelectedNodeId = adminOriginalNodeId;
  adminBrowseParentId = '';
  adminSubmitClientRequestId = newAdminClientRequestId();
  $('#editProductId').value = p.id;
  $('#editProductIdDisplay').value = p.id;
  $('#editCategory').value = p.override?.categoryId || p.categoryId || 'tools';
  $('#editSubcategory').value = p.override?.subcategory || p.subcategory || '';
  $('#editMoq').value = p.override?.moq || p.moq || '';
  $('#editPrice').value = p.override?.price || p.price || '';
  $('#editLeadTime').value = p.override?.leadTime || p.leadTime || '';
  $('#editSpecs').value = p.override?.specsText || p.specsText || '';
  $('#editDescRu').value = p.override?.descRu || p.description || '';
  $('#editDescEn').value = p.override?.descEn || p.descriptionEn || '';
  $('#editDescExtra').value = p.override?.descExtra || '';
  if ($('#adminSaveStatus')) $('#adminSaveStatus').textContent = '';
  draftManualMedia = Array.isArray(p.override?.extraMedia) ? [...p.override.extraMedia] : [];
  renderDraftMediaList();
  renderAdminCategorySelector();
  closeModal('productModal');
  showAdminCabinet();
  $('#adminModal').hidden = false;
  document.body.style.overflow = 'hidden';
}

$('#adminResetCategoryBtn')?.addEventListener('click', () => {
  adminSelectedNodeId = adminOriginalNodeId;
  adminSubmitClientRequestId = newAdminClientRequestId();
  renderAdminCategorySelector();
});

$('#productOverrideForm')?.addEventListener('input', () => {
  adminSubmitClientRequestId = newAdminClientRequestId();
});

function renderDraftMediaList() {
  const list = $('#editMediaList');
  if (!list) return;
  list.innerHTML = draftManualMedia.map((m, i) => `
    <div class="edit-media-item">
      <span>[${esc(m.type)}] ${esc(m.name || m.url || '')}</span>
      <button type="button" class="btn-text" data-remove-media="${i}">Удалить</button>
    </div>
  `).join('');
  list.querySelectorAll('[data-remove-media]').forEach(btn => {
    btn.addEventListener('click', () => {
      draftManualMedia.splice(Number(btn.dataset.removeMedia), 1);
      renderDraftMediaList();
    });
  });
}

$('#editMediaFiles')?.addEventListener('change', async e => {
  const files = [...(e.target.files || [])];
  if (!files.length || !API_BASE) return;
  const status = $('#adminSaveStatus');
  status.textContent = 'Загружаем файлы в Cloudflare...';
  let hadError = false;
  try {
    for (const file of files) {
      const fd = new FormData();
      fd.append('file', file);
      const res = await fetch(`${API_BASE}/api/admin/upload`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${adminSession.token}` },
        body: fd
      });
      handleUnauthorized(res);
      const data = await safeJson(res);
      if (res.ok && data.url) {
        draftManualMedia.push({
          type: file.type.startsWith('video/') ? 'video' : 'photo',
          url: data.url,
          name: file.name
        });
      } else {
        hadError = true;
        status.textContent = data.error || `Ошибка загрузки файла (HTTP ${res.status}; проверьте подключение R2 в Worker).`;
        break;
      }
    }
    renderDraftMediaList();
    if (!hadError) status.textContent = 'Файлы готовы к сохранению.';
  } catch (err) {
    status.textContent = err.message || 'Ошибка загрузки файла.';
  }
});

$('#productOverrideForm')?.addEventListener('submit', async e => {
  e.preventDefault();
  const status = $('#adminSaveStatus');
  const id = $('#editProductId').value;
  if (!id || !API_BASE) return;
  status.textContent = 'Сохраняем...';
  if (!adminSubmitClientRequestId) adminSubmitClientRequestId = newAdminClientRequestId();
  const payload = {
    categoryId: $('#editCategory').value,
    subcategory: $('#editSubcategory').value.trim(),
    moq: $('#editMoq').value.trim(),
    price: $('#editPrice').value.trim(),
    leadTime: $('#editLeadTime').value.trim(),
    specsText: $('#editSpecs').value.trim(),
    descRu: $('#editDescRu').value.trim(),
    descEn: $('#editDescEn').value.trim(),
    descExtra: $('#editDescExtra').value.trim(),
    extraMedia: draftManualMedia,
    expectedCategoryVersion: adminOriginalCategoryVersion,
    expectedNodeId: adminOriginalNodeId,
    clientRequestId: adminSubmitClientRequestId
  };
  if (usingCanonicalTree) {
    const pickedNodeId = ($('#editSelectedNodeId')?.value || '').trim();
    const categoryChanged = pickedNodeId !== adminOriginalNodeId;
    if (categoryChanged) {
      const destNode = pickedNodeId ? canonicalNodeById[pickedNodeId] : null;
      if (!destNode || destNode.isLegacy || destNode.allowDirectProducts === false || destNode.hideDirectProductsInPublicUi) {
        status.textContent = t('admin_cat_invalid');
        return;
      }
      payload.nodeId = destNode.nodeId;
      payload.categoryId = destNode.topLevelId;
      payload.subcategory = destNode.labels.ru;
    } else {
      payload.categoryId = adminEditingProduct?.override?.categoryId || adminEditingProduct?.categoryId || payload.categoryId;
      payload.subcategory = adminEditingProduct?.override?.subcategory || adminEditingProduct?.subcategory || payload.subcategory;
      if (adminEditingProduct?.override?.nodeId) {
        payload.nodeId = adminEditingProduct.override.nodeId;
      }
    }
  }
  try {
    const res = await fetch(`${API_BASE}/api/admin/product/${encodeURIComponent(id)}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${adminSession.token}`,
        'Idempotency-Key': adminSubmitClientRequestId
      },
      body: JSON.stringify(payload)
    });
    handleUnauthorized(res);
    const data = await safeJson(res);
    if (res.status === 409) {
      status.textContent = t('admin_cat_conflict');
      await loadCatalog();
      const refreshed = products.find(item => item.id === id);
      if (refreshed) {
        adminEditingProduct = refreshed;
        adminOriginalNodeId = refreshed.nodeId || '';
        adminOriginalCategoryVersion = Number(refreshed.categoryVersion ?? refreshed.override?.categoryVersion ?? 0);
        adminSelectedNodeId = adminOriginalNodeId;
        renderAdminCategorySelector();
      }
      adminSubmitClientRequestId = newAdminClientRequestId();
      return;
    }
    if (!res.ok) throw new Error(data.error || `Ошибка сохранения (HTTP ${res.status})`);
    adminSubmitClientRequestId = newAdminClientRequestId();
    status.textContent = 'Сохранено!';
    await loadCatalog();
    setTimeout(() => closeModal('adminModal'), 600);
  } catch (err) {
    status.textContent = err.message;
  }
});

/* EVENTS & INIT */
document.querySelectorAll('[data-lang]').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));
$('#catalogSearch')?.addEventListener('input', renderProducts);
$('#subcategoryFilter')?.addEventListener('change', e => {
  if (usingCanonicalTree) {
    const val = e.target.value;
    if (val && canonicalNodeById[val]) {
      selectCategory(val);
    } else if (selectedNodeId && canonicalNodeById[selectedNodeId]) {
      selectCategory(canonicalNodeById[selectedNodeId].topLevelId);
    } else {
      selectCategory('all');
    }
    return;
  }
  selectedSubcategory = e.target.value;
  renderProducts();
});
$('#processPanel')?.addEventListener('click', e => {
  const btn = e.target.closest('.process-tab[data-step]');
  if (!btn) return;
  renderProcessStep(Number(btn.dataset.step));
});

const qrMap = {
  wechat: { img: 'assets/wechat-qr-original.jpeg', title: 'WECHAT QR' },
  whatsapp: { img: 'assets/whatsapp-qr-original.jpeg', title: 'WHATSAPP QR' }
};

document.querySelectorAll('.qr-open').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = qrMap[btn.dataset.qr];
    if (!item) return;
    $('#qrModalImg').src = item.img;
    $('#qrModalTitle').textContent = item.title;
    $('#qrModal').hidden = false;
    document.body.style.overflow = 'hidden';
  });
});

document.querySelectorAll('[data-close-modal]').forEach(btn => {
  btn.addEventListener('click', () => closeModal(btn.dataset.closeModal));
});

document.querySelectorAll('.modal-backdrop').forEach(backdrop => {
  backdrop.addEventListener('click', e => {
    if (e.target === backdrop) closeModal(backdrop.id);
  });
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    ['productModal', 'qrModal', 'adminModal'].forEach(closeModal);
  }
});

$('#openAdminBtn')?.addEventListener('click', () => {
  if ($('#editProductId')) $('#editProductId').value = '';
  showAdminCabinet();
  $('#adminModal').hidden = false;
  document.body.style.overflow = 'hidden';
});

$('#editCurrentProductBtn')?.addEventListener('click', () => {
  if (activeProduct) openEditorForProduct(activeProduct);
});

$('#adminLogoutBtn')?.addEventListener('click', () => {
  clearAdminSession();
  if ($('#editProductId')) $('#editProductId').value = '';
  showAdminCabinet();
  updateAdminUI();
});

const menuToggle = $('#menuToggle');
const mainNav = $('#mainNav');
const navDrop = mainNav?.querySelector('.nav-drop');
menuToggle?.addEventListener('click', () => {
  const open = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
  if (!open) navDrop?.classList.remove('open');
});
mainNav?.addEventListener('click', e => {
  const link = e.target.closest('a');
  if (!link) return;
  if (link.parentElement === navDrop && window.innerWidth <= 960) {
    e.preventDefault();
    navDrop.classList.toggle('open');
    return;
  }
  mainNav.classList.remove('open');
  navDrop?.classList.remove('open');
  menuToggle?.setAttribute('aria-expanded', 'false');
});

$('#year').textContent = new Date().getFullYear();
setLang(lang);
loadCatalog();
window.addEventListener('load', initGoogleAuth);
