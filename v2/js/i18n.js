// KIMI'S v2 — bilingual manager (English default, Arabic toggle)
(function () {
  'use strict';

  const UI = {
    en: {
      'nav.home': 'Home', 'nav.men': 'Men', 'nav.women': 'Women',
      'tile.men.cta': 'Shop for him', 'tile.women.cta': 'Shop for her',
      'feat.over': 'THE SIGNATURE SCENT', 'feat.title': 'ROYAL',
      'feat.sub': 'Inspired by Madawi (Arabian Oud)', 'feat.cta': 'Order it now',
      'nav.winter': 'Winter', 'nav.summer': 'Summer', 'nav.contact': 'Contact us',
      'hero.pre': 'Welcome to the world of',
      'hero.tagline': "Fragrances inspired by the world's most famous brands",
      'hero.sub': 'Discover our luxury collection with exceptional quality at prices for everyone',
      'hero.cta': 'Explore the fragrances',
      'hero.badge': 'All fragrances',
      'hero.vol': '50 ml',
      'hero.scroll': 'Scroll',
      'mq.1': 'LUXURY FRAGRANCES',
      'mq.2': 'INSPIRED BY ICONS',
      'sec.men.over': 'THE CATALOG',
      'sec.women.over': 'THE CATALOG — 03',
      'sec.winter.over': 'THE CATALOG — 01',
      'sec.summer.over': 'THE CATALOG — 02',
      'sec.men': "Men's Perfumes",
      'sec.men.sub': "Men's fragrances inspired by the world's most famous brands",
      'sec.women': "Women's Perfumes",
      'sec.women.sub': "Women's fragrances inspired by the world's most famous brands",
      'sec.winter': "Men's Winter Collection",
      'sec.winter.sub': 'Warm, deep scents made for cold weather',
      'sec.summer': "Men's Summer Collection",
      'sec.summer.sub': 'Fresh, light scents made for the heat',
      'contact.title': 'Contact us',
      'testi.title': 'What our customers say', 'testi.by': "KIMI'S customer",
      'contact.sub': "We're here to help — order your favorite fragrance now",
      'contact.wa.t': 'WhatsApp',
      'contact.wa.p': "Order your fragrance directly on WhatsApp and we'll reply as fast as we can",
      'contact.wa.btn': 'Chat on WhatsApp',
      'contact.ig.t': 'Instagram',
      'contact.ig.p': 'Follow us on Instagram for the latest fragrances and exclusive offers',
      'footer.tagline': "Fragrances inspired by the world's most famous brands",
      'footer.vol': 'All fragrances 50 ml',
      'footer.copy': 'All rights reserved',
      'card.inspired': 'Inspired by',
      'card.sillage': 'Sillage', 'card.longevity': 'Longevity',
      'card.order': 'Order',
      'card.compare': 'Compare with the original',
      'card.currency': 'EGP',
      'detail.back': 'All fragrances',
      'detail.order': 'Order on WhatsApp',
      'detail.original': 'The original',
      'detail.more': 'You may also like',
      'detail.loading': 'Loading details…',
      'detail.error': 'Something went wrong loading the details.',
      'detail.home': 'Back to home',
      'compare.title': 'Comparison with the original',
      'compare.orig': 'Original',
      'compare.longevity': 'Longevity',
      'compare.sillage': 'Sillage',
      'compare.note': "Our fragrance's performance is measured on real skin and stays very close to the original, with a slight difference.",
      'notes.title': 'Notes',
      'notes.top': 'Top notes',
      'notes.mid': 'Heart notes',
      'notes.base': 'Base notes',
      'notes.released': 'Released',
      'notes.source': 'Original data source',
      'notes.source.tail': '(user ratings & reviews)',
      'badge.temp': 'Temporary photo',
      'doc.title.detail': 'Product details',
      'cart.title': 'Your cart', 'cart.empty': 'Your cart is empty',
      'cart.subtotal': 'Subtotal', 'cart.checkout': 'Checkout',
      'cart.wa': 'or order on WhatsApp', 'card.add': '+ Cart',
      'detail.add': 'Add to cart',
      'co.title': 'Checkout — cash on delivery',
      'co.name': 'Full name', 'co.phone': 'Mobile number (WhatsApp)',
      'co.gov': 'Governorate', 'co.address': 'Address in detail',
      'co.note': 'Notes (optional)',
      'co.email': 'البريد الإلكتروني (اختياري)',
      'co.email': 'Email (optional)', 'co.submit': 'Place order',
      'co.summary': 'Order summary', 'co.delivery': 'Delivery (1–2 days)',
      'co.total': 'Total', 'co.sending': 'Placing your order…',
      'ok.title': 'Order received!',
      'ok.body': 'Thank you! We will call you to confirm your order.',
      'ok.ref': 'Order number', 'ok.wa': 'Reach us on WhatsApp',
      'ok.back': 'Back to shopping',
      'err.required': 'Please fill in the required fields',
      'err.phone': 'Please enter a valid Egyptian mobile number (01xxxxxxxxx)',
      'err.email': 'من فضلك اكتب بريد إلكتروني صحيح',
      'err.email': 'Please enter a valid email address',
      'err.fail': 'Something went wrong sending your order. Please order on WhatsApp.'
    },
    ar: {
      'nav.home': 'الرئيسية', 'nav.men': 'رجالي', 'nav.women': 'حريمي',
      'tile.men.cta': 'شوف الرجالي', 'tile.women.cta': 'شوف الحريمي',
      'feat.over': 'العطر المميز', 'feat.title': 'رويال',
      'feat.sub': 'مستوحى من مضاوي (أريبيان عود)', 'feat.cta': 'اطلبه دلوقتي',
      'nav.winter': 'شتاء', 'nav.summer': 'صيف', 'nav.contact': 'تواصل معنا',
      'hero.pre': 'مرحباً بك في عالم',
      'hero.tagline': 'عطور مستوحاة من أشهر الماركات العالمية',
      'hero.sub': 'اكتشف مجموعتنا الفاخرة من العطور العربية والعالمية بجودة استثنائية وأسعار في متناول الجميع',
      'hero.cta': 'اكتشف العطور',
      'hero.badge': 'جميع العطور',
      'hero.vol': '50 مل',
      'hero.scroll': 'تصفح',
      'mq.1': 'عطور فاخرة',
      'mq.2': 'مستوحاة من الأيقونات',
      'sec.men.over': 'الكتالوج',
      'sec.women.over': 'الكتالوج — ٠٣',
      'sec.winter.over': 'الكتالوج — ٠١',
      'sec.summer.over': 'الكتالوج — ٠٢',
      'sec.men': 'عطور رجالي',
      'sec.men.sub': 'عطور رجالية مستوحاة من أشهر الماركات العالمية',
      'sec.women': 'عطور حريمي',
      'sec.women.sub': 'عطور نسائية مستوحاة من أشهر الماركات العالمية',
      'sec.winter': 'مجموعة الشتاء الرجالية',
      'sec.winter.sub': 'عطور دافئة تقيلة تناسب الجو البارد',
      'sec.summer': 'مجموعة الصيف الرجالية',
      'sec.summer.sub': 'عطور فرش خفيف تناسب الحر والصيف',
      'contact.title': 'تواصل معنا',
      'testi.title': 'كلام عملائنا', 'testi.by': 'عميل كيميز',
      'contact.sub': 'نحن هنا لمساعدتك — اطلب عطرك المفضل الآن',
      'contact.wa.t': 'واتساب',
      'contact.wa.p': 'اطلب عطرك مباشرة عبر واتساب وسنرد في أسرع وقت',
      'contact.wa.btn': 'تواصل عبر واتساب',
      'contact.ig.t': 'انستجرام',
      'contact.ig.p': 'تابعنا على انستجرام لأحدث العطور والعروض الحصرية',
      'footer.tagline': 'عطور مستوحاة من أشهر الماركات العالمية',
      'footer.vol': 'جميع العطور 50 مل',
      'footer.copy': 'جميع الحقوق محفوظة',
      'card.inspired': 'مستوحى من',
      'card.sillage': 'الفوحان', 'card.longevity': 'الثبات',
      'card.order': 'اطلب',
      'card.compare': 'قارن بالأصلي',
      'card.currency': 'جنيه',
      'detail.back': 'كل العطور',
      'detail.order': 'اطلب عبر واتساب',
      'detail.original': 'الأصلي',
      'detail.more': 'قد يعجبك أيضاً',
      'detail.loading': 'بنحمّل التفاصيل…',
      'detail.error': 'حصلت مشكلة في تحميل التفاصيل.',
      'detail.home': 'ارجع للرئيسية',
      'compare.title': 'المقارنة مع الأصلي',
      'compare.orig': 'الأصلي',
      'compare.longevity': 'الثبات',
      'compare.sillage': 'الفوحان',
      'compare.note': 'أداء عطرنا مقاس على بشرة حقيقية وقريب جدًا من الأصلي بفرق بسيط.',
      'notes.title': 'نوتات العطر',
      'notes.top': 'المقدمة',
      'notes.mid': 'القلب',
      'notes.base': 'القاعدة',
      'notes.released': 'صدر سنة',
      'notes.source': 'مصدر بيانات الأصلي',
      'notes.source.tail': '(تقييمات ومراجعات المستخدمين)',
      'badge.temp': 'صورة مؤقتة',
      'doc.title.detail': 'تفاصيل العطر',
      'cart.title': 'السلة', 'cart.empty': 'السلة فاضية',
      'cart.subtotal': 'المجموع', 'cart.checkout': 'إتمام الطلب',
      'cart.wa': 'أو اطلب عبر واتساب', 'card.add': '+ السلة',
      'detail.add': 'ضيف للسلة',
      'co.title': 'إتمام الطلب — الدفع عند الاستلام',
      'co.name': 'الاسم بالكامل', 'co.phone': 'رقم الموبايل (واتساب)',
      'co.gov': 'المحافظة', 'co.address': 'العنوان بالتفصيل',
      'co.note': 'ملاحظات (اختياري)', 'co.submit': 'أكّد الطلب',
      'co.summary': 'ملخص الطلب', 'co.delivery': 'الشحن (١-٢ يوم)',
      'co.total': 'الإجمالي', 'co.sending': 'بنبعت طلبك…',
      'ok.title': 'طلبك وصلنا!',
      'ok.body': 'شكرًا! هنتصل بيك لتأكيد الطلب.',
      'ok.ref': 'رقم الطلب', 'ok.wa': 'كلمنا واتساب',
      'ok.back': 'ارجع للتسوق',
      'err.required': 'من فضلك املأ البيانات المطلوبة',
      'err.phone': 'من فضلك اكتب رقم موبايل مصري صحيح (01xxxxxxxxx)',
      'err.fail': 'حصلت مشكلة في إرسال الطلب. من فضلك اطلب عبر واتساب.'
    }
  };

  const NAME_EN = {
    fivar: 'Fever', royal: 'Royal', fruza: 'Fruza', prestige: 'Prestige',
    aura: 'Aura', phantom: 'Phantom', tropica: 'Tropica', symphoria: 'Symphoria',
    inferno: 'Inferno', berry: 'Berry', desire: 'Desire', glaze: 'Glaze', fairy: 'Fairy'
  };

  const TR = {
    'أوريانتال فانيليا': 'Oriental Vanilla', 'أوريانتال فروتي': 'Oriental Fruity',
    'أوريانتال فوجير': 'Oriental Fougère', 'أوريانتال وودي': 'Oriental Woody',
    'سيترس': 'Citrus', 'فروتي فلورال': 'Fruity Floral', 'فلورال فروتي': 'Floral Fruity',
    'فلورال فروتي جورماند': 'Floral Fruity Gourmand', 'وودي أروماتيك': 'Woody Aromatic',
    'قوي جدًا': 'Very strong', 'قوي': 'Strong', 'متوسط إلى قوي': 'Moderate to strong',
    'متوسط': 'Moderate', 'هادئ قريب من الجلد': 'Intimate, close to skin', 'هادئ': 'Soft',
    'أرز': 'Cedar', 'أمبروكسان': 'Ambroxan', 'أمبروود': 'Ambrowood', 'أناناس': 'Pineapple',
    'أوركيد': 'Orchid', 'إيليمي': 'Elemi', 'باتشولي': 'Patchouli', 'بخور': 'Incense',
    'برالينيه': 'Praline', 'برتقال صقلي': 'Sicilian Orange', 'برغموت كالابري': 'Calabrian Bergamot',
    'برغموت': 'Bergamot', 'برقوق': 'Plum', 'بنفسج': 'Violet', 'توت أحمر': 'Red Berries',
    'توت أسود': 'Blackberry', 'توت العليق': 'Raspberry', 'توفي': 'Toffee', 'تونكا': 'Tonka Bean',
    'جاردينيا': 'Gardenia', 'جريب فروت': 'Grapefruit', 'حلوى الفراولة الغازية': 'Fizzy Strawberry Candy',
    'خشب الجاياك': 'Guaiac Wood', 'خوخ': 'Peach', 'زنبق الوادي': 'Lily of the Valley',
    'زنجبيل': 'Ginger', 'زهر الأناناس': 'Pineapple Blossom', 'زهر البرتقال': 'Orange Blossom',
    'زهر التفاح': 'Apple Blossom', 'سايبرول (نجارموثا)': 'Cypriol (Nagarmotha)', 'سايبرول': 'Cypriol',
    'شمام': 'Melon', 'شمواه': 'Suede', 'صندل': 'Sandalwood', 'طحلب البلوط': 'Oakmoss',
    'عرعر': 'Juniper', 'عنبر': 'Amber', 'عود': 'Oud', 'فانيليا بوربون': 'Bourbon Vanilla',
    'فانيليا سوداء': 'Black Vanilla', 'فانيليا مدغشقر': 'Madagascar Vanilla', 'فانيليا': 'Vanilla',
    'فراولة': 'Strawberry', 'فريزيا': 'Freesia', 'فلفل أسود': 'Black Pepper', 'فلفل وردي': 'Pink Pepper',
    'فواكه': 'Fruits', 'قرفة': 'Cinnamon', 'قرون فانيليا': 'Vanilla Pods', 'كراوية': 'Caraway',
    'كرز حامض': 'Sour Cherry', 'كشمران': 'Cashmeran', 'كشمش أسود': 'Blackcurrant', 'كمثرى': 'Pear',
    'كومارين': 'Coumarin', 'لافندر': 'Lavender', 'لوز مسكر': 'Sugared Almond',
    'ليمون أمالفي': 'Amalfi Lemon', 'ليمون صقلي': 'Sicilian Lemon', 'ليمون': 'Lemon',
    'ماجنوليا': 'Magnolia', 'مانجو': 'Mango', 'ماندرين': 'Mandarin', 'مريمية': 'Clary Sage',
    'مسك أبيض': 'White Musk', 'مسك الروم': 'Tuberose', 'مسك': 'Musk', 'نعناع': 'Mint',
    'نوتات بحرية': 'Marine Notes', 'نوتات خشبية': 'Woody Notes', 'هليوتروب': 'Heliotrope',
    'هيل': 'Cardamom', 'ورد بري': 'Wild Rose', 'ورد': 'Rose', 'ياسمين': 'Jasmine',
    'يوسفي أخضر': 'Green Mandarin', '50 مل': '50 ml', 'صورة مؤقتة': 'Temporary photo'
  };

  function tr(s) {
    if (KIMIS.lang !== 'en' || s == null) return String(s);
    s = String(s);
    if (TR[s]) return TR[s];
    if (/ساع/.test(s)) return s.replace('فأكثر', '+').replace(/ساعات?/, 'hours');
    return s;
  }

  const KIMIS = {
    lang: localStorage.getItem('kimis-lang') || 'en',
    t(key) { return (UI[this.lang] && UI[this.lang][key]) || UI.en[key] || key; },
    tr,
    nameEn(p) { return NAME_EN[p.id] || p.id; },
    setLang(l) {
      this.lang = l;
      localStorage.setItem('kimis-lang', l);
      document.documentElement.lang = l;
      document.documentElement.dir = l === 'ar' ? 'rtl' : 'ltr';
      document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = this.t(el.dataset.i18n); });
      const tog = document.getElementById('lang-toggle');
      if (tog) tog.textContent = l === 'ar' ? 'EN' : 'عربي';
      if (window.KIMIS_rerender) window.KIMIS_rerender();
    }
  };
  window.KIMIS = KIMIS;

  document.addEventListener('DOMContentLoaded', () => {
    const tog = document.getElementById('lang-toggle');
    if (tog) tog.addEventListener('click', () => KIMIS.setLang(KIMIS.lang === 'ar' ? 'en' : 'ar'));
    KIMIS.setLang(KIMIS.lang);
  });
})();
