const API_BASE = (window.ATC_API_BASE || '').replace(/\/$/, '');
const GOOGLE_CLIENT_ID = window.ATC_GOOGLE_CLIENT_ID || '';
const ADMIN_EMAILS = (window.ATC_ADMIN_EMAILS || ['alishaan.sourcing@gmail.com', 'alishaansourcing@gmail.com']).map(e => e.toLowerCase());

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
    name: { ru: '🪴 Интерьер', en: '🪴 Interior', hi: '🪴 इंटीरियर और सजावट', ar: '🪴 التصميم الداخلي والديكور' },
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
  'Аксессуары': { en: 'Accessories', hi: 'एक्सेसरीज', ar: 'إكسسوارات' },
  'Одежда': { en: 'Clothing', hi: 'कपड़े', ar: 'ملابس' },
  'Обувь': { en: 'Shoes', hi: 'जूते', ar: 'أحذية' },
  'Сумки': { en: 'Bags', hi: 'बैग', ar: 'حقائب' },
  'Женская одежда': { en: "Women's Clothing", hi: 'महिलाओं के कपड़े', ar: 'ملابس نسائية' },
  'Мужская одежда': { en: "Men's Clothing", hi: 'पुरुषों के कपड़े', ar: 'ملابس رجالية' },
  'Нижнее бельё': { en: 'Underwear', hi: 'अंडरवियर', ar: 'ملابس داخلية' },
  'Всё для детей': { en: 'Kids & Baby', hi: 'बच्चों के उत्पाद', ar: 'مستلزمات الأطفال' },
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
    nav_home: 'Главная',
    nav_about: 'О компании',
    nav_catalog: 'Каталог ▾',
    nav_process: 'Этапы работы',
    nav_services: 'Услуги',
    nav_contacts: 'Контакты',
    cat_all: 'Все категории',
    admin_btn: 'Кабинет',
    hero_eyebrow: 'МЕЖДУНАРОДНАЯ ТОРГОВО-ЛОГИСТИЧЕСКАЯ КОМПАНИЯ · ИУ, КИТАЙ',
    hero_title: 'Надёжные закупки<br><em>в Китае</em>',
    hero_lead: 'Прямой поиск товаров на рынке Футянь и фабриках Китая, проверка качества, OEM/ODM и международная отправка под ключ.',
    hero_cta_catalog: 'Перейти в каталог →',
    hero_cta_contact: 'Связаться с нами',
    metric_1: 'Офис и склад консолидации',
    metric_2: 'Производство под ваш бренд',
    metric_3: 'Живой отчёт с фабрики',
    hero_badge_text: 'Прямая синхронизация ассортимента с офисом в Иу',
    catalog_title: 'Каталог товаров из Китая',
    catalog_subtitle: 'Подборки напрямую из нашего рабочего бота и офиса в Иу. Выберите категорию и подкатегорию, изучите фото и видео и отправьте запрос с артикулом в один клик.',
    sub_all: 'Все подкатегории',
    search_placeholder: 'Поиск по каталогу',
    empty_title: 'В этом разделе пока нет позиций',
    empty_desc: 'Напишите нам в WhatsApp, WeChat или Telegram — мы подберём товар и фабрику по вашему фото или запросу.',
    about_title: 'Ваш операционный партнёр в Китае',
    about_lead: 'ATC | Alishaan Trading Company работает непосредственно в Иу (провинция Чжэцзян). Мы берём на себя переговоры с фабриками, проверку партий, консолидацию грузов и подготовку экспортных документов.',
    bento_1_title: 'Прямой выход на производителей',
    bento_1_desc: 'Работаем без лишних цепочек посредников: сравниваем условия нескольких фабрик и фиксируем спецификацию до оплаты.',
    bento_2_title: 'Контроль качества на месте',
    bento_2_desc: 'Проверяем упаковку, маркировку, комплектацию и отправляем подробный фото- и видеоотчёт перед отгрузкой.',
    bento_3_title: 'OEM / ODM и Private Label',
    bento_3_desc: 'Помогаем разместить заказ под вашей торговой маркой, согласовать логотип, пресс-формы и индивидуальную упаковку.',
    bento_4_title: 'Консолидация и международная логистика',
    bento_4_desc: 'Собираем товары от разных поставщиков на одном складе в Иу и организуем доставку в страны СНГ, Ближнего Востока и по всему миру.',
    process_title: 'Как строится работа',
    step_1_tab: '01. Запрос и подбор',
    step_2_tab: '02. Образцы и фабрика',
    step_3_tab: '03. Инспекция партии',
    step_4_tab: '04. Склад и отправка',
    services_title: 'Комплексное сопровождение закупок',
    srv_1_t: 'Поиск товаров',
    srv_1_d: 'Подбор продукции по фотографии, ссылке, образцу или техническому заданию.',
    srv_2_t: 'Поиск фабрик',
    srv_2_d: 'Проверка надёжности поставщиков и согласование заводских цен.',
    srv_3_t: 'Оптовые закупки',
    srv_3_d: 'Ведение заказа на всех этапах производства и комплектации.',
    srv_4_t: 'OEM / ODM',
    srv_4_d: 'Запуск продукции под собственным брендом с контролем образцов.',
    srv_5_t: 'Инспекция качества',
    srv_5_d: 'Фактическая приёмка товара с фото- и видеофиксацией.',
    srv_6_t: 'Консолидация и доставка',
    srv_6_d: 'Объединение грузов в Иу, упаковка и экспортная логистика.',
    contact_title: 'Свяжитесь <em>с нами</em>',
    contact_sub: 'Выберите удобный канал связи — отвечаем на русском, английском и китайском языках',
    wechat_hint: 'Наведите на ПК или нажмите на телефоне для QR-кода',
    wechat_scan: 'Отсканируйте QR в WeChat',
    qr_tap: 'Нажмите, чтобы открыть крупно',
    qr_mobile_tip: 'На телефоне сделайте скриншот или зажмите изображение, чтобы открыть и отсканировать в приложении.',
    enquire_wa: 'Запросить в WhatsApp →',
    enquire_tg: 'Написать в Telegram',
    enquire_wc: 'QR WeChat',
    found_count: 'Показано позиций: ',
    not_connected: 'Каталог ожидает подключения API Worker (укажите URL в config.js).'
  },
  en: {
    nav_home: 'Home',
    nav_about: 'About',
    nav_catalog: 'Catalog ▾',
    nav_process: 'Workflow',
    nav_services: 'Services',
    nav_contacts: 'Contacts',
    cat_all: 'All categories',
    admin_btn: 'Owner',
    hero_eyebrow: 'INTERNATIONAL TRADING & LOGISTICS COMPANY · YIWU, CHINA',
    hero_title: 'Reliable sourcing<br><em>in China</em>',
    hero_lead: 'Direct product sourcing across Futian Market and Chinese factories, quality inspection, OEM/ODM production and worldwide shipping.',
    hero_cta_catalog: 'Explore catalog →',
    hero_cta_contact: 'Contact us',
    metric_1: 'Office & consolidation hub',
    metric_2: 'Private label manufacturing',
    metric_3: 'Live factory photo & video QC',
    hero_badge_text: 'Live catalog synchronization with our Yiwu office',
    catalog_title: 'China Sourcing Catalog',
    catalog_subtitle: 'Live product selections synced directly from our Telegram sourcing bot and Yiwu team. Filter by category and send an instant inquiry.',
    sub_all: 'All subcategories',
    search_placeholder: 'Search catalog',
    empty_title: 'No items in this section yet',
    empty_desc: 'Contact us via WhatsApp, WeChat or Telegram — we will source the exact product and factory for you.',
    about_title: 'Your operational partner in China',
    about_lead: 'ATC | Alishaan Trading Company operates on the ground in Yiwu, Zhejiang. We handle supplier negotiations, batch inspection, cargo consolidation and export documentation.',
    bento_1_title: 'Direct access to manufacturers',
    bento_1_desc: 'We compare terms across verified factories and lock specifications before production starts.',
    bento_2_title: 'On-site quality control',
    bento_2_desc: 'We verify packaging, labeling and specifications with detailed photo and video reports before dispatch.',
    bento_3_title: 'OEM / ODM & Private Label',
    bento_3_desc: 'Launch products under your own brand with custom packaging, molds and logo branding.',
    bento_4_title: 'Consolidation & global logistics',
    bento_4_desc: 'We combine shipments from multiple suppliers at our Yiwu warehouse and coordinate international delivery.',
    process_title: 'How we work',
    step_1_tab: '01. Brief & Sourcing',
    step_2_tab: '02. Samples & Factory',
    step_3_tab: '03. Batch Inspection',
    step_4_tab: '04. Warehouse & Shipping',
    services_title: 'End-to-end sourcing support',
    srv_1_t: 'Product sourcing',
    srv_1_d: 'Sourcing by photo, link, physical sample or technical brief.',
    srv_2_t: 'Factory sourcing',
    srv_2_d: 'Supplier verification and direct factory price negotiation.',
    srv_3_t: 'Wholesale purchasing',
    srv_3_d: 'Full order management throughout production.',
    srv_4_t: 'OEM / ODM',
    srv_4_d: 'Private-label manufacturing with pre-production sample approval.',
    srv_5_t: 'Quality inspection',
    srv_5_d: 'Physical goods inspection with photo and video proof.',
    srv_6_t: 'Consolidation & shipping',
    srv_6_d: 'Cargo consolidation in Yiwu, export packing and logistics.',
    contact_title: 'Contact <em>us</em>',
    contact_sub: 'Choose your preferred channel — we communicate in Russian, English and Chinese',
    wechat_hint: 'Hover on desktop or tap on mobile for QR code',
    wechat_scan: 'Scan QR in WeChat',
    qr_tap: 'Tap to enlarge',
    qr_mobile_tip: 'On mobile, take a screenshot or long-press the QR image to scan inside the app.',
    enquire_wa: 'Enquire on WhatsApp →',
    enquire_tg: 'Message on Telegram',
    enquire_wc: 'WeChat QR',
    found_count: 'Items shown: ',
    not_connected: 'Catalog awaits API Worker URL in config.js.'
  },
  hi: {
    nav_home: 'मुख्य पृष्ठ',
    nav_about: 'कंपनी के बारे में',
    nav_catalog: 'कैटलॉग ▾',
    nav_process: 'कार्य प्रक्रिया',
    nav_services: 'सेवाएं',
    nav_contacts: 'संपर्क करें',
    cat_all: 'सभी श्रेणियां',
    admin_btn: 'एडमिन',
    hero_eyebrow: 'अंतर्राष्ट्रीय व्यापार और लॉजिस्टिक्स कंपनी · यिवू, चीन',
    hero_title: 'चीन में विश्वसनीय<br><em>सोर्सिंग और खरीद</em>',
    hero_lead: 'फुतियान मार्केट और चीनी फैक्ट्रियों से सीधा उत्पाद चयन, गुणवत्ता जांच, OEM/ODM निर्माण और अंतर्राष्ट्रीय शिपिंग।',
    hero_cta_catalog: 'कैटलॉग देखें →',
    hero_cta_contact: 'संपर्क करें',
    metric_1: 'यिवू ऑफिस और वेयरहाउस',
    metric_2: 'आपके ब्रांड के तहत निर्माण',
    metric_3: 'फैक्ट्री से लाइव फोटो और वीडियो रिपोर्ट',
    hero_badge_text: 'यिवू कार्यालय के साथ लाइव कैटलॉग सिंक्रनाइज़ेशन',
    catalog_title: 'चीन सोर्सिंग कैटलॉग',
    catalog_subtitle: 'हमारे टेलीग्राम बॉट और यिवू टीम से सीधे जुड़े उत्पाद। श्रेणी चुनें, फोटो और वीडियो देखें और तुरंत पूछताछ भेजें।',
    sub_all: 'सभी उप-श्रेणियां',
    search_placeholder: 'कैटलॉग में खोजें',
    empty_title: 'इस श्रेणी में अभी कोई उत्पाद नहीं है',
    empty_desc: 'हमें WhatsApp, WeChat या Telegram पर लिखें — हम आपकी आवश्यकता के अनुसार उत्पाद और फैक्ट्री ढूंढेंगे।',
    about_title: 'चीन में आपका विश्वसनीय व्यापारिक भागीदार',
    about_lead: 'ATC | Alishaan Trading Company सीधे यिवू (झेजियांग, चीन) में काम करती है। हम फैक्ट्री बातचीत, गुणवत्ता निरीक्षण और कार्गो समेकन संभालते हैं।',
    bento_1_title: 'निर्माताओं तक सीधी पहुंच',
    bento_1_desc: 'बिना बिचौलियों के सीधे सत्यापित फैक्ट्रियों से सर्वोत्तम शर्तें और मूल्य प्राप्त करें।',
    bento_2_title: 'ऑन-साइट गुणवत्ता नियंत्रण',
    bento_2_desc: 'शिपमेंट से पहले पैकेजिंग और उत्पाद की जांच कर विस्तृत फोटो और वीडियो रिपोर्ट भेजते हैं।',
    bento_3_title: 'OEM / ODM और प्राइवेट लेबल',
    bento_3_desc: 'आपके अपने ब्रांड नाम और कस्टम पैकेजिंग के साथ उत्पादन।',
    bento_4_title: 'समेकन और वैश्विक लॉजिस्टिक्स',
    bento_4_desc: 'यिवू वेयरहाउस में विभिन्न सप्लायर्स का माल एकत्र कर अंतर्राष्ट्रीय डिलीवरी की व्यवस्था।',
    process_title: 'हमारी कार्य प्रणाली',
    step_1_tab: '01. अनुरोध और खोज',
    step_2_tab: '02. सैंपल और फैक्ट्री',
    step_3_tab: '03. गुणवत्ता निरीक्षण',
    step_4_tab: '04. वेयरहाउस और शिपिंग',
    services_title: 'संपूर्ण सोर्सिंग सेवाएं',
    srv_1_t: 'उत्पाद खोज',
    srv_1_d: 'फोटो, लिंक या सैंपल के आधार पर सही उत्पाद की खोज।',
    srv_2_t: 'फैक्ट्री चयन',
    srv_2_d: 'निर्माताओं का सत्यापन और फैक्ट्री मूल्य पर बातचीत।',
    srv_3_t: 'थोक खरीद',
    srv_3_d: 'उत्पादन के हर चरण में ऑर्डर की निगरानी।',
    srv_4_t: 'OEM / ODM',
    srv_4_d: 'प्राइवेट लेबल और कस्टम ब्रांडिंग समाधान।',
    srv_5_t: 'गुणवत्ता जांच',
    srv_5_d: 'फोटो और वीडियो प्रमाण के साथ माल की वास्तविक जांच।',
    srv_6_t: 'समेकन और डिलीवरी',
    srv_6_d: 'यिवू में कार्गो समेकन और अंतर्राष्ट्रीय शिपिंग।',
    contact_title: 'हमसे <em>संपर्क करें</em>',
    contact_sub: 'अपना पसंदीदा माध्यम चुनें — हम रूसी, अंग्रेजी और चीनी में संवाद करते हैं',
    wechat_hint: 'QR कोड के लिए डेस्कटॉप पर कर्सर रखें या मोबाइल पर टैप करें',
    wechat_scan: 'WeChat में QR स्कैन करें',
    qr_tap: 'बड़ा देखने के लिए टैप करें',
    qr_mobile_tip: 'मोबाइल पर स्क्रीनशॉट लें या ऐप में स्कैन करने के लिए इमेज को दबाए रखें।',
    enquire_wa: 'WhatsApp पर पूछें →',
    enquire_tg: 'Telegram पर संदेश भेजें',
    enquire_wc: 'WeChat QR',
    found_count: 'उपलब्ध उत्पाद: ',
    not_connected: 'कैटलॉग API Worker से कनेक्ट होने की प्रतीक्षा कर रहा है।'
  },
  ar: {
    nav_home: 'الرئيسية',
    nav_about: 'عن الشركة',
    nav_catalog: 'الكتالوج ▾',
    nav_process: 'مراحل العمل',
    nav_services: 'خدماتنا',
    nav_contacts: 'تواصل معنا',
    cat_all: 'جميع الفئات',
    admin_btn: 'الإدارة',
    hero_eyebrow: 'شركة تجارة دولية وخدمات لوجستية · إيوو، الصين',
    hero_title: 'توريد موثوق<br><em>من الصين</em>',
    hero_lead: 'البحث المباشر عن المنتجات في سوق فوتيان والمصانع الصينية، فحص الجودة، التصنيع الخاص OEM/ODM والشحن الدولي المتكامل.',
    hero_cta_catalog: 'تصفح الكتالوج ←',
    hero_cta_contact: 'تواصل معنا',
    metric_1: 'مكتب ومستودع تجميع في إيوو',
    metric_2: 'تصنيع خاص بعلامتك التجارية',
    metric_3: 'تقارير فحص مصورة مباشرة من المصنع',
    hero_badge_text: 'مزامنة مباشرة للمنتجات مع مكتبنا في إيوو',
    catalog_title: 'كتالوج المنتجات من الصين',
    catalog_subtitle: 'تشكيلات محدثة مباشرة من نظامنا في تيليجرام وفريقنا في إيوو. اختر الفئة واستعرض الصور والفيديو وأرسل استفسارك فوراً.',
    sub_all: 'جميع الفئات الفرعية',
    search_placeholder: 'البحث في الكتالوج',
    empty_title: 'لا توجد منتجات في هذا القسم حالياً',
    empty_desc: 'تواصل معنا عبر واتساب أو وي شات أو تيليجرام وسنوفر لك المنتج والمصنع المناسب.',
    about_title: 'شريكك التشغيلي في الصين',
    about_lead: 'تعمل شركة ATC | Alishaan Trading Company مباشرة في مدينة إيوو الصينية. نتولى التفاوض مع المصانع، فحص الشحنات، تجميع البضائع وتجهيز مستندات التصدير.',
    bento_1_title: 'وصول مباشر إلى المصانع',
    bento_1_desc: 'نقارن عروض المصانع المعتمدة ونثبت المواصفات الفنية قبل بدء الإنتاج دون وسطاء إضافيين.',
    bento_2_title: 'رقابة جودة ميدانية',
    bento_2_desc: 'نفحص التغليف والمواصفات ونرسل تقارير صور وفيديو تفصيلية قبل الشحن.',
    bento_3_title: 'تصنيع OEM / ODM وعلامة خاصة',
    bento_3_desc: 'إنتاج البضائع بعلامتك التجارية الخاصة مع تصميم العبوات والشعار.',
    bento_4_title: 'تجميع الشحنات والخدمات اللوجستية',
    bento_4_desc: 'نجمع البضائع من عدة موردين في مستودعنا بإيوو وننظم الشحن الدولي.',
    process_title: 'آلية العمل',
    step_1_tab: '01. الطلب والبحث',
    step_2_tab: '02. العينات والمصنع',
    step_3_tab: '03. فحص الجودة',
    step_4_tab: '04. المستودع والشحن',
    services_title: 'دعم متكامل لعمليات الشراء',
    srv_1_t: 'البحث عن المنتجات',
    srv_1_d: 'توفير المنتجات حسب الصورة أو الرابط أو العينة أو المواصفات.',
    srv_2_t: 'اختيار المصانع',
    srv_2_d: 'التحقق من موثوقية المصانع والتفاوض على أسعار المصنع.',
    srv_3_t: 'الشراء بالجملة',
    srv_3_d: 'إدارة ومتابعة الطلبات خلال جميع مراحل الإنتاج.',
    srv_4_t: 'OEM / ODM',
    srv_4_d: 'التصنيع تحت علامتك التجارية الخاصة واعتماد العينات.',
    srv_5_t: 'فحص الجودة',
    srv_5_d: 'معاينة فعلية للبضائع مع توثيق بالصور والفيديو.',
    srv_6_t: 'التجميع والشحن',
    srv_6_d: 'تجميع الشحنات في إيوو والتغليف والخدمات اللوجستية الدولية.',
    contact_title: 'تواصل <em>معنا</em>',
    contact_sub: 'اختر وسيلة التواصل المناسبة — نتحدث الروسية والإنجليزية والصينية',
    wechat_hint: 'مرر المؤشر على الكمبيوتر أو اضغط على الهاتف لعرض رمز QR',
    wechat_scan: 'امسح رمز QR عبر WeChat',
    qr_tap: 'اضغط للتكبير',
    qr_mobile_tip: 'على الهاتف، التقط لقطة شاشة أو اضغط مطولاً على الصورة لمسح الرمز داخل التطبيق.',
    enquire_wa: 'استفسر عبر واتساب ←',
    enquire_tg: 'مراسلة عبر تيليجرام',
    enquire_wc: 'رمز WeChat QR',
    found_count: 'عدد المنتجات المعروضة: ',
    not_connected: 'بانتظار ربط رابط API Worker في ملف config.js.'
  }
};

const PROCESS_STEPS = [
  {
    ru: { title: '01. Анализ запроса и подбор поставщиков', desc: 'Вы отправляете фото, ссылку или описание товара. Мы проверяем предложения на рынке Футянь и профильных фабриках, сравниваем цены, MOQ и условия упаковки.', result: 'Результат: прозрачная таблица предложений от проверенных производителей с реальными фото.' },
    en: { title: '01. Brief analysis & supplier matching', desc: 'Send a photo, link or product specification. We source across Futian Market and specialized factories, comparing pricing, MOQ and packaging terms.', result: 'Outcome: transparent comparison from verified factories with real photos.' },
    hi: { title: '01. अनुरोध विश्लेषण और सप्लायर चयन', desc: 'आप उत्पाद की फोटो या विवरण भेजते हैं। हम फुतियान मार्केट और फैक्ट्रियों से कीमत और MOQ की तुलना करते हैं।', result: 'परिणाम: सत्यापित निर्माताओं के वास्तविक प्रस्ताव।' },
    ar: { title: '01. تحليل الطلب واختيار الموردين', desc: 'ترسل صورة المنتج أو مواصفاته، ونقوم بالبحث في سوق فوتيان والمصانع لمقارنة الأسعار والحد الأدنى للطلب.', result: 'النتيجة: مقارنة واضحة من مصانع موثوقة مع صور حقيقية.' }
  },
  {
    ru: { title: '02. Согласование образцов и OEM/ODM', desc: 'Заказываем предсерийные образцы, проверяем материалы, нанесение логотипа и согласовываем финальную спецификацию до запуска тиража.', result: 'Результат: зафиксированный эталон качества, по которому принимается вся партия.' },
    en: { title: '02. Sample verification & OEM/ODM', desc: 'We order pre-production samples, check materials and logo branding, and lock the final specification before mass production.', result: 'Outcome: approved golden sample used as benchmark for the entire batch.' },
    hi: { title: '02. सैंपल सत्यापन और OEM/ODM', desc: 'उत्पादन से पहले सैंपल की जांच, लोगो और पैकेजिंग का निर्धारण।', result: 'परिणाम: स्वीकृत गुणवत्ता मानक।' },
    ar: { title: '02. اعتماد العينات والتصنيع الخاص', desc: 'نطلب عينات ما قبل الإنتاج ونتحقق من الخامات والشعار ونثبت المواصفات النهائية.', result: 'النتيجة: عينة معتمدة كمرجع لفحص كامل الشحنة.' }
  },
  {
    ru: { title: '03. Инспекция готовой партии на фабрике', desc: 'Выезжаем на производство или склад, выборочно вскрываем короба, проверяем количество, маркировку и присылаем фото- и видеоотчёт.', result: 'Результат: уверенность в качестве до финального расчёта и отгрузки.' },
    en: { title: '03. Factory batch inspection', desc: 'We inspect finished goods on site, check quantities, carton markings and send live photo and video reports.', result: 'Outcome: full confidence in batch quality before final dispatch.' },
    hi: { title: '03. फैक्ट्री में तैयार माल का निरीक्षण', desc: 'मात्रा, पैकिंग और गुणवत्ता की मौके पर जांच और फोटो-वीडियो रिपोर्ट।', result: 'परिणाम: शिपमेंट से पहले पूर्ण गुणवत्ता आश्वासन।' },
    ar: { title: '03. فحص الشحنة الجاهزة في المصنع', desc: 'نعاين البضائع الجاهزة ميدانياً ونتحقق من الكميات والتغليف ونرسل تقارير مصورة.', result: 'النتيجة: ضمان الجودة قبل الشحن النهائي.' }
  },
  {
    ru: { title: '04. Консолидация в Иу и отправка', desc: 'Принимаем грузы от разных фабрик на складе в Иу, усиливаем упаковку, оформляем документы и передаём проверенным логистическим линиям.', result: 'Результат: единая оптимизированная отправка с трекингом до вашего города.' },
    en: { title: '04. Yiwu consolidation & dispatch', desc: 'We receive goods from multiple suppliers at our Yiwu warehouse, reinforce packaging and coordinate international shipping.', result: 'Outcome: consolidated shipment with tracking to your destination.' },
    hi: { title: '04. यिवू में समेकन और अंतर्राष्ट्रीय शिपिंग', desc: 'विभिन्न सप्लायर्स का माल एक जगह एकत्र कर सुरक्षित पैकिंग और शिपिंग।', result: 'परिणाम: ट्रैकिंग के साथ समय पर डिलीवरी।' },
    ar: { title: '04. التجميع في إيوو والشحن الدولي', desc: 'نستلم البضائع من مختلف الموردين في مستودعنا بإيوو ونعزز التغليف وننسق الشحن الدولي.', result: 'النتيجة: شحنة مجمعة ومنظمة حتى وجهتك.' }
  }
];

let lang = 'ru';
let selectedCategory = 'all';
let selectedSubcategory = '';
let products = [];
let activeProduct = null;
let adminSession = {
  token: localStorage.getItem('atc_admin_token') || '',
  email: localStorage.getItem('atc_admin_email') || ''
};
let draftManualMedia = [];

const $ = s => document.querySelector(s);

function t(key) {
  return (I18N[lang] && I18N[lang][key]) || I18N.ru[key] || key;
}

function catLabel(cat) {
  return (cat.name && cat.name[lang]) || cat.name.ru;
}

function subLabel(sub) {
  if (!sub) return '';
  if (lang === 'ru') return sub;
  return (SUB_TRANSLATIONS[sub] && SUB_TRANSLATIONS[sub][lang]) || sub;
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
  lang = I18N[next] ? next : 'ru';
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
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
  renderSubcategories();
  renderProcessStep(Number(document.querySelector('.process-tab.active')?.dataset.step || 0));
  updateAdminUI();
}

function renderNavCategories() {
  const menu = $('#navCategoryMenu');
  if (!menu) return;
  menu.innerHTML = `<a href="#catalog" data-cat-jump="all">${esc(t('cat_all'))}</a>`;
  CATEGORIES.forEach(c => {
    const a = document.createElement('a');
    a.href = '#catalog';
    a.textContent = catLabel(c);
    a.addEventListener('click', () => selectCategory(c.id));
    menu.append(a);
  });
  menu.querySelector('[data-cat-jump="all"]').addEventListener('click', () => selectCategory('all'));
}

function renderFilters() {
  const filters = $('#categoryFilters');
  if (!filters) return;
  filters.innerHTML = '';
  const allBtn = document.createElement('button');
  allBtn.type = 'button';
  allBtn.className = 'filter' + (selectedCategory === 'all' ? ' active' : '');
  allBtn.textContent = t('cat_all');
  allBtn.onclick = () => selectCategory('all');
  filters.append(allBtn);
  CATEGORIES.forEach(c => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'filter' + (selectedCategory === c.id ? ' active' : '');
    b.textContent = catLabel(c);
    b.onclick = () => selectCategory(c.id);
    filters.append(b);
  });
}

function selectCategory(id) {
  selectedCategory = id;
  selectedSubcategory = '';
  renderFilters();
  renderSubcategories();
  renderProducts();
}

function renderSubcategories() {
  const sel = $('#subcategoryFilter');
  if (!sel) return;
  const cat = CATEGORIES.find(x => x.id === selectedCategory);
  sel.innerHTML = `<option value="">${esc(t('sub_all'))}</option>`;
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
  if (p.title && lang === 'ru') {
    const tVal = String(p.title).trim();
    if (tVal) return tVal.length > 68 ? tVal.slice(0, 65) + '…' : tVal;
  }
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

function renderProducts() {
  const grid = $('#catalogGrid');
  if (!grid) return;
  const q = ($('#catalogSearch')?.value || '').trim().toLowerCase();
  const authed = isAdminAuthenticated();
  const shown = products.filter(p => {
    const catId = (p.override && p.override.categoryId) || p.categoryId;
    const sub = (p.override && p.override.subcategory) || p.subcategory || '';
    const desc = getLocalizedDescription(p);
    const matchesCat = selectedCategory === 'all' || catId === selectedCategory;
    const matchesSub = !selectedSubcategory || sub === selectedSubcategory;
    const matchesQuery = !q || `${desc} ${p.title || ''} ${p.categoryName || ''} ${sub} ${p.id || ''}`.toLowerCase().includes(q);
    return matchesCat && matchesSub && matchesQuery;
  });

  grid.innerHTML = '';
  shown.forEach(p => {
    const media = mergedMedia(p);
    const first = media.find(m => m.type === 'photo' || m.type === 'video' || m.type === 'link');
    const src = first ? mediaUrl(first) : '';
    const catId = (p.override && p.override.categoryId) || p.categoryId;
    const catObj = CATEGORIES.find(c => c.id === catId);
    const sub = (p.override && p.override.subcategory) || p.subcategory || '';
    const moq = (p.override && p.override.moq) || p.moq || '';
    const price = (p.override && p.override.price) || p.price || '';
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
      ? `<span class="media-badge">▶ ${videoCount} video · ${media.length}</span>`
      : (media.length > 1 ? `<span class="media-badge">${media.length} фото</span>` : '');
    const editBtn = authed ? `<button type="button" class="card-edit-pill" data-edit-id="${esc(p.id)}">✎ Ред.</button>` : '';
    const pills = [];
    if (price) pills.push(`<span class="pill-tag">${esc(price)}</span>`);
    if (moq) pills.push(`<span class="pill-tag">MOQ: ${esc(moq)}</span>`);

    card.innerHTML = `
      <div class="product-thumb">
        ${editBtn}
        ${mediaBadge}
        ${thumbHtml}
      </div>
      <div class="product-meta">
        <div class="product-cat-line">${esc(catObj ? catLabel(catObj) : (p.categoryName || ''))}${sub ? ' · ' + esc(subLabel(sub)) : ''}</div>
        <h3>${esc(productTitle(p))}</h3>
        ${pills.length ? `<div class="product-pills">${pills.join('')}</div>` : ''}
        <div class="product-footer-row">
          <span>ID: ${esc(String(p.id || '').slice(-8) || 'ATC')}</span>
          <span class="product-arrow">→</span>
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

  $('#catalogEmpty').hidden = shown.length > 0;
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
      el.textContent = m.file_name ? `📄 ${m.file_name} ↗` : 'PDF / Document ↗';
    }
    if (el) mediaBox.append(el);
  });

  const catId = (p.override && p.override.categoryId) || p.categoryId;
  const catObj = CATEGORIES.find(c => c.id === catId);
  const sub = (p.override && p.override.subcategory) || p.subcategory || '';
  $('#modalCategory').textContent = `${catObj ? catLabel(catObj) : (p.categoryName || '')}${sub ? ' · ' + subLabel(sub) : ''}`;
  $('#modalTitle').textContent = productTitle(p);
  $('#modalDescription').textContent = getLocalizedDescription(p);

  const specsBox = $('#modalSpecs');
  const specRows = [];
  const priceVal = p.override?.price || p.price;
  const moqVal = p.override?.moq || p.moq;
  const leadVal = p.override?.leadTime || p.leadTime;
  if (priceVal) specRows.push(['Цена / Price', priceVal]);
  if (moqVal) specRows.push(['MOQ', moqVal]);
  if (leadVal) specRows.push(['Срок / Lead time', leadVal]);
  const rawSpecs = p.override?.specsText
    ? p.override.specsText.split('\n')
    : (Array.isArray(p.specs) ? p.specs : []);
  rawSpecs.map(l => String(l || '').trim()).filter(Boolean).forEach(line => {
    const idx = line.indexOf(':');
    if (idx > 0) specRows.push([line.slice(0, idx).trim(), line.slice(idx + 1).trim()]);
    else specRows.push(['•', line]);
  });

  if (specRows.length) {
    specsBox.hidden = false;
    specsBox.innerHTML = specRows.map(([k, v]) => `<div><strong>${esc(k)}</strong><span>${esc(v)}</span></div>`).join('');
  } else {
    specsBox.hidden = true;
  }

  const enquiryText = encodeURIComponent(`Здравствуйте, ATC! Интересует позиция из каталога: ${productTitle(p)} (ID: ${p.id})`);
  $('#productEnquiryWa').href = `https://wa.me/8615267990252?text=${enquiryText}`;
  $('#productEnquiryTg').href = `https://t.me/alishaantrading?text=${enquiryText}`;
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
  document.querySelectorAll('.process-tab').forEach((btn, idx) => {
    btn.classList.toggle('active', idx === stepIdx);
  });
  const step = PROCESS_STEPS[stepIdx] || PROCESS_STEPS[0];
  const data = step[lang] || step.ru;
  const panel = $('#processPanel');
  if (!panel) return;
  panel.innerHTML = `
    <div>
      <h3>${esc(data.title)}</h3>
      <p>${esc(data.desc)}</p>
    </div>
    <div class="process-result">${esc(data.result)}</div>
  `;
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
    products = Array.isArray(data.products) ? data.products : [];
    renderProducts();
  } catch (err) {
    console.warn('Catalog load error:', err);
    $('#catalogStatus').textContent = t('not_connected');
    $('#catalogEmpty').hidden = false;
  }
}

/* GOOGLE SIGN-IN & ADMIN CATALOG EDITOR (TWO-WAY SYNC WITH BOT) */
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
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Доступ запрещён');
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

function ensureAdminToolbarAndControls() {
  const form = $('#productOverrideForm');
  if (!form) return;

  let selectorWrap = $('#adminProductSelectorWrap');
  if (!selectorWrap) {
    selectorWrap = document.createElement('div');
    selectorWrap.id = 'adminProductSelectorWrap';
    selectorWrap.className = 'form-row';
    selectorWrap.style.marginBottom = '12px';
    selectorWrap.innerHTML = `
      <label style="width:100%;">Режим работы (создать новый или выбрать существующий товар)
        <div style="display:flex; gap:8px; margin-top:6px; flex-wrap:wrap;">
          <select id="adminExistingProductSelect" style="flex:1; min-width:220px;"></select>
          <button type="button" class="btn outline" id="adminNewProductBtn">+ Новый товар</button>
        </div>
      </label>
    `;
    form.insertBefore(selectorWrap, form.firstChild);

    $('#adminNewProductBtn')?.addEventListener('click', () => {
      openEditorForNewProduct();
    });
    $('#adminExistingProductSelect')?.addEventListener('change', e => {
      const val = e.target.value;
      if (!val) {
        openEditorForNewProduct();
        return;
      }
      const found = products.find(item => String(item.id) === String(val));
      if (found) fillEditorFields(found);
    });
  }

  const prodSel = $('#adminExistingProductSelect');
  if (prodSel) {
    const currentVal = $('#editProductId')?.value || '';
    prodSel.innerHTML = `<option value="">➕ Создать новую позицию (ID создастся автоматически)</option>` +
      products.map(p => {
        const label = `${productTitle(p)} — ${p.subcategory || p.categoryName || ''} [${String(p.id).slice(-6)}]`;
        return `<option value="${esc(p.id)}">${esc(label)}</option>`;
      }).join('');
    prodSel.value = currentVal;
  }

  const idDisplay = $('#editProductIdDisplay');
  if (idDisplay) {
    idDisplay.removeAttribute('readonly');
    idDisplay.placeholder = 'Оставьте пустым для нового товара (создастся автоматически)';
    idDisplay.addEventListener('input', () => {
      if ($('#editProductId')) $('#editProductId').value = idDisplay.value.trim();
    });
  }

  const subInput = $('#editSubcategory');
  if (subInput && !$('#editSubcategoryList')) {
    const dl = document.createElement('datalist');
    dl.id = 'editSubcategoryList';
    subInput.setAttribute('list', 'editSubcategoryList');
    subInput.parentNode.appendChild(dl);
  }

  const actionsBox = form.querySelector('.admin-form-actions');
  if (actionsBox && !$('#deleteProductBtn')) {
    const delBtn = document.createElement('button');
    delBtn.type = 'button';
    delBtn.id = 'deleteProductBtn';
    delBtn.className = 'btn outline';
    delBtn.style.borderColor = '#dc2626';
    delBtn.style.color = '#dc2626';
    delBtn.textContent = '🗑 Удалить товар';
    delBtn.addEventListener('click', handleDeleteCurrentProduct);
    actionsBox.appendChild(delBtn);
  }
}

function updateEditorSubcategoryDatalist() {
  const catId = $('#editCategory')?.value || 'tools';
  const cat = CATEGORIES.find(c => c.id === catId);
  const dl = $('#editSubcategoryList');
  if (!dl) return;
  const subs = cat ? [...cat.subs] : [];
  if (catId === 'clothes') {
    subs.push(
      'Детское: Детская одежда',
      'Детское: Детская обувь',
      'Детское: Детские рюкзаки и сумки',
      'Детское: Детские аксессуары',
      'Детское: Игрушки для детей',
      'Детское: Детские товары и принадлежности'
    );
  }
  dl.innerHTML = subs.map(s => `<option value="${esc(s)}">`).join('');
}

function populateEditorCategories() {
  const sel = $('#editCategory');
  if (!sel) return;
  sel.innerHTML = CATEGORIES.map(c => `<option value="${esc(c.id)}">${esc(c.name.ru)}</option>`).join('');
  if (!sel.dataset.boundChange) {
    sel.dataset.boundChange = '1';
    sel.addEventListener('change', updateEditorSubcategoryDatalist);
  }
  updateEditorSubcategoryDatalist();
}

function fillEditorFields(p) {
  populateEditorCategories();
  const catId = p?.override?.categoryId || p?.categoryId || 'tools';
  $('#editProductId').value = p?.id || '';
  $('#editProductIdDisplay').value = p?.id || '';
  $('#editCategory').value = catId;
  updateEditorSubcategoryDatalist();
  $('#editSubcategory').value = p?.override?.subcategory || p?.subcategory || '';
  $('#editMoq').value = p?.override?.moq || p?.moq || '';
  $('#editPrice').value = p?.override?.price || p?.price || '';
  $('#editLeadTime').value = p?.override?.leadTime || p?.leadTime || '';
  const specsText = p?.override?.specsText || (Array.isArray(p?.specs) ? p.specs.join('\n') : '');
  $('#editSpecs').value = specsText;
  $('#editDescRu').value = p?.override?.descRu || p?.description || '';
  $('#editDescEn').value = p?.override?.descEn || p?.descriptionEn || '';
  $('#editDescExtra').value = p?.override?.descExtra || p?.descriptionHi || p?.descriptionAr || '';

  const existingMedia = Array.isArray(p?.media) ? p.media : [];
  const extraMedia = Array.isArray(p?.override?.extraMedia) ? p.override.extraMedia : [];
  draftManualMedia = [...extraMedia, ...existingMedia].map(m => ({
    type: m.type || 'photo',
    file_id: m.file_id || '',
    url: m.url || mediaUrl(m),
    name: m.file_name || m.name || m.url || m.file_id || 'Файл'
  }));
  renderDraftMediaList();

  const delBtn = $('#deleteProductBtn');
  if (delBtn) delBtn.hidden = !Boolean(p?.id);
  const status = $('#adminSaveStatus');
  if (status) status.textContent = '';
}

function openEditorForNewProduct() {
  ensureAdminToolbarAndControls();
  fillEditorFields(null);
  const prodSel = $('#adminExistingProductSelect');
  if (prodSel) prodSel.value = '';
}

function showAdminCabinet() {
  const authed = isAdminAuthenticated();
  $('#adminAuthView').hidden = authed;
  $('#adminEditorView').hidden = !authed;
  if (authed) {
    $('#adminUserEmail').textContent = `Вход выполнен: ${adminSession.email}`;
    ensureAdminToolbarAndControls();
    if (!$('#editCategory')?.options.length) {
      openEditorForNewProduct();
    }
  } else {
    initGoogleAuth();
  }
}

function openEditorForProduct(p) {
  ensureAdminToolbarAndControls();
  fillEditorFields(p);
  const prodSel = $('#adminExistingProductSelect');
  if (prodSel) prodSel.value = p.id;
  closeModal('productModal');
  showAdminCabinet();
  $('#adminModal').hidden = false;
  document.body.style.overflow = 'hidden';
}

function renderDraftMediaList() {
  const list = $('#editMediaList');
  if (!list) return;
  if (!draftManualMedia.length) {
    list.innerHTML = '<p class="admin-small" style="margin:6px 0 0;">Файлы пока не прикреплены.</p>';
    return;
  }
  list.innerHTML = draftManualMedia.map((m, i) => `
    <div class="edit-media-item" style="display:flex; align-items:center; justify-content:space-between; gap:8px; padding:4px 0;">
      <span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">[${esc(m.type)}] ${esc(m.name || m.url || m.file_id || '')}</span>
      <button type="button" class="btn-text" style="color:#dc2626;" data-remove-media="${i}">🗑 Удалить файл</button>
    </div>
  `).join('');

  list.querySelectorAll('[data-remove-media]').forEach(btn => {
    btn.addEventListener('click', async () => {
      const idx = Number(btn.dataset.removeMedia);
      const item = draftManualMedia[idx];
      const productId = $('#editProductId')?.value.trim();
      if (productId && item && (item.file_id || item.url) && API_BASE) {
        try {
          await fetch(`${API_BASE}/api/admin/product/media`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${adminSession.token}`
            },
            body: JSON.stringify({
              productId,
              file_id: item.file_id || '',
              url: item.url || ''
            })
          });
        } catch (err) {
          console.warn('Media delete sync warning:', err);
        }
      }
      draftManualMedia.splice(idx, 1);
      renderDraftMediaList();
      if (productId) await loadCatalog();
    });
  });
}

$('#editMediaFiles')?.addEventListener('change', async e => {
  const files = [...(e.target.files || [])];
  if (!files.length || !API_BASE) return;
  const status = $('#adminSaveStatus');
  status.textContent = 'Загружаем файлы и привязываем к боту...';

  for (const file of files) {
    const fd = new FormData();
    fd.append('file', file);
    try {
      const res = await fetch(`${API_BASE}/api/admin/upload`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${adminSession.token}` },
        body: fd
      });
      const data = await res.json();
      const uploadedItems = Array.isArray(data.rawMedia) && data.rawMedia.length
        ? data.rawMedia
        : (Array.isArray(data.media) ? data.media : (data.url ? [{ type: file.type.startsWith('video/') ? 'video' : 'photo', url: data.url, file_id: data.file_id || '', file_name: file.name }] : []));
      if (res.ok && uploadedItems.length) {
        uploadedItems.forEach(item => {
          draftManualMedia.push({
            type: item.type || (file.type.startsWith('video/') ? 'video' : 'photo'),
            file_id: item.file_id || '',
            url: item.url || '',
            name: item.file_name || file.name
          });
        });
        status.textContent = 'Файлы загружены и готовы к сохранению.';
      } else {
        status.textContent = data.error || 'Ошибка загрузки файла.';
      }
    } catch (err) {
      status.textContent = err.message || 'Ошибка сети при загрузке файла.';
    }
  }
  e.target.value = '';
  renderDraftMediaList();
});

$('#productOverrideForm')?.addEventListener('submit', async e => {
  e.preventDefault();
  const status = $('#adminSaveStatus');
  if (!API_BASE) return;

  const rawId = ($('#editProductId')?.value || $('#editProductIdDisplay')?.value || '').trim();
  const categoryId = $('#editCategory').value;
  const subcategory = $('#editSubcategory').value.trim();
  const descRu = $('#editDescRu').value.trim();
  const descEn = $('#editDescEn').value.trim();
  const descExtra = $('#editDescExtra').value.trim();

  if (!categoryId) {
    status.textContent = 'Выберите категорию.';
    return;
  }

  status.textContent = 'Сохраняем и синхронизируем с ботом...';
  const payload = {
    id: rawId,
    categoryId,
    subcategory,
    moq: $('#editMoq').value.trim(),
    price: $('#editPrice').value.trim(),
    leadTime: $('#editLeadTime').value.trim(),
    specs: $('#editSpecs').value.trim(),
    description: descRu,
    descriptionEn: descEn,
    descriptionHi: descExtra,
    descriptionAr: descExtra,
    replaceMedia: true,
    media: draftManualMedia.map(m => ({
      type: m.type || 'photo',
      file_id: m.file_id || '',
      url: m.url || '',
      file_name: m.name || ''
    }))
  };

  try {
    const res = await fetch(`${API_BASE}/api/admin/product`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${adminSession.token}`
      },
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    if (!res.ok || !data.ok) throw new Error(data.error || 'Ошибка сохранения');
    if (data.product?.id) {
      $('#editProductId').value = data.product.id;
      $('#editProductIdDisplay').value = data.product.id;
    }
    status.textContent = 'Сохранено и синхронизировано с ботом!';
    await loadCatalog();
    setTimeout(() => closeModal('adminModal'), 600);
  } catch (err) {
    status.textContent = err.message;
  }
});

async function handleDeleteCurrentProduct() {
  const productId = ($('#editProductId')?.value || $('#editProductIdDisplay')?.value || '').trim();
  const status = $('#adminSaveStatus');
  if (!productId || !API_BASE) {
    status.textContent = 'Сначала выберите существующий товар для удаления.';
    return;
  }
  if (!window.confirm('Удалить этот товар из каталога (исчезнет и на сайте, и в боте)?')) {
    return;
  }
  status.textContent = 'Удаляем товар из каталога...';
  try {
    const res = await fetch(`${API_BASE}/api/admin/product/delete`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${adminSession.token}`
      },
      body: JSON.stringify({ id: productId })
    });
    const data = await res.json();
    if (!res.ok || !data.ok) throw new Error(data.error || 'Ошибка удаления товара');
    status.textContent = 'Товар удалён из каталога!';
    await loadCatalog();
    openEditorForNewProduct();
    setTimeout(() => closeModal('adminModal'), 500);
  } catch (err) {
    status.textContent = err.message;
  }
}

/* EVENTS & INIT */
document.querySelectorAll('[data-lang]').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));
$('#catalogSearch')?.addEventListener('input', renderProducts);
$('#subcategoryFilter')?.addEventListener('change', e => {
  selectedSubcategory = e.target.value;
  renderProducts();
});
document.querySelectorAll('.process-tab').forEach(tab => {
  tab.addEventListener('click', () => renderProcessStep(Number(tab.dataset.step)));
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
  showAdminCabinet();
  if (isAdminAuthenticated()) {
    openEditorForNewProduct();
  }
  $('#adminModal').hidden = false;
  document.body.style.overflow = 'hidden';
});

$('#editCurrentProductBtn')?.addEventListener('click', () => {
  if (activeProduct) openEditorForProduct(activeProduct);
});

$('#adminLogoutBtn')?.addEventListener('click', () => {
  adminSession = { token: '', email: '' };
  localStorage.removeItem('atc_admin_token');
  localStorage.removeItem('atc_admin_email');
  showAdminCabinet();
  updateAdminUI();
});

const menuToggle = $('#menuToggle');
const mainNav = $('#mainNav');
menuToggle?.addEventListener('click', () => {
  const open = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
});
mainNav?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  mainNav.classList.remove('open');
  menuToggle?.setAttribute('aria-expanded', 'false');
}));

$('#year').textContent = new Date().getFullYear();
setLang('ru');
loadCatalog();
window.addEventListener('load', initGoogleAuth);
