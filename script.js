/* ==========================================================================
   قهوة الديرة — منطق الموقع والتفاعلات (Vanilla ES6+)
   ========================================================================== */

(() => {
  'use strict';

  const WHATSAPP_NUMBER = '966500000000';
  let currentLang = 'ar';
  let activeCategory = 'specialty';
  let currentReviewIndex = 0;
  let reviewInterval = null;
  let currentGalleryIndex = 0;
  let countersAnimated = false;

  // ------------------------------------------------------------------------
  // قاموس الترجمة (عربي / إنجليزي)
  // ------------------------------------------------------------------------
  const translations = {
    ar: {
      pageTitle: 'قهوة الديرة | كافيه ومطعم فاخر في الرياض',
      brandName: 'قهوة الديرة',
      brandTag: 'الرياض • منذ ٢٠١٤',
      navHome: 'الرئيسية',
      navMenu: 'القائمة',
      navStory: 'قصتنا',
      navGallery: 'المعرض',
      navBranches: 'الفروع',
      navBooking: 'احجز',
      langSwitch: 'EN',
      heroBadge: 'كافيه ومطعم فاخر • الرياض',
      heroTitle: 'نبدأ يومك على أصولها',
      heroDesc: 'تجربة قهوة مختصة ومأكولات راقية تمزج بين روح الضيافة السعودية الأصيلة وفخامة التصميم النجدي المعاصر في قلب الرياض.',
      heroBtnMenu: 'تصفح القائمة',
      heroBtnBook: 'احجز طاولتك',
      feat1Title: 'قهوة مختصة',
      feat1Desc: 'محاصيل مختارة محمصة بعناية يومياً',
      feat2Title: 'حلويات طازجة',
      feat2Desc: 'مخبوزات وحلويات شرقية وغربية يومياً',
      feat3Title: 'جلسات عائلية',
      feat3Desc: 'خصوصية وهدوء بتصاميم فاخرة مريحة',
      feat4Title: 'واي فاي مجاني',
      feat4Desc: 'إنترنت فائق السرعة للعمل والاجتماعات',
      menuEyebrow: 'مختاراتنا الفاخرة',
      menuTitle: 'قائمة قهوة الديرة',
      menuSubtitle: 'تشكيلة متجددة من القهوة المختصة، الفطور الفاخر، الحلويات المحضّرة طازجاً، والأطباق الرئيسية.',
      tabSpecialty: 'قهوة مختصة',
      tabCold: 'مشروبات باردة',
      tabBreakfast: 'فطور',
      tabDesserts: 'حلويات',
      tabMains: 'أطباق رئيسية',
      bestSeller: 'الأكثر طلباً',
      currency: 'ر.س',
      storySince: 'تأسست في الرياض',
      storyEyebrow: 'قصتنا',
      storyTitle: 'شغف القهوة وكرم الضيافة السعودية',
      storyP1: 'بدأت رحلة «قهوة الديرة» من حلم بسيط في قلب الرياض: أن نصنع مكاناً يلتقي فيه عبق الهيل والقهوة السعودية الأصيلة مع دقة التحميص الحديث للبن المختص، وسط أجواء دافئة تليق بضيوفنا.',
      storyP2: 'ننتقي محاصيلنا من أفضل المزارع العالمية ونحمصها على دفعات صغيرة لنضمن نقاء النكهة، بينما يُعد مطبخنا أطباق الفطور والحلويات الفاخرة يومياً بمكونات طازجة وحرفية عالية.',
      statYears: 'سنوات الخبرة',
      statBeans: 'أنواع البن',
      statClients: 'عملاء سعداء',
      galleryEyebrow: 'لقطات من الديرة',
      galleryTitle: 'معرض الأجواء والمذاق',
      gallerySubtitle: 'نظرة على تفاصيل الضيافة، تحضير القهوة، وزوايا جلساتنا الهادئة في فروعنا بالرياض.',
      reviewsEyebrow: 'قالوا عنا',
      reviewsTitle: 'آراء ضيوفنا',
      branchesEyebrow: 'زورونا في الرياض',
      branchesTitle: 'فروعنا وساعات العمل',
      branchesSubtitle: 'ثلاثة فروع راقية في أحياء الرياض، تتجدد حالة العمل بها لحظياً حسب توقيت مدينة الرياض.',
      openNow: 'مفتوح الآن',
      closedNow: 'مغلق الآن',
      bookBranchBtn: 'احجز في هذا الفرع',
      mapBtn: 'الموقع على الخريطة',
      bookingEyebrow: 'احجز تجربتك',
      bookingTitle: 'احجز طاولتك مسبقاً',
      bookingDesc: 'سواءً كنت تخطط لاجتماع عمل صباحي هادئ، أو جلسة عائلية مسائية دافئة، يسعدنا تجهيز طاولتك في الفرع الذي تفضله.',
      bookingPoint1: 'جلسات داخلية فاخرة وتراس خارجي مكيف',
      bookingPoint2: 'خيار التجهيز للمناسبات والاجتماعات الخاصة',
      bookingPoint3: 'تأكيد فوري عبر الواتساب بضغطة زر',
      lblName: 'الاسم الكامل',
      phName: 'مثال: عبدالله السديري',
      lblPhone: 'رقم الجوال (+966)',
      phPhone: '+966 5X XXX XXXX',
      lblDate: 'التاريخ',
      lblTime: 'الوقت',
      lblGuests: 'عدد الأشخاص',
      optSelectGuests: 'اختر العدد',
      lblBranch: 'الفرع',
      optSelectBranch: 'اختر الفرع',
      branchOptOlaya: 'فرع حي العليا',
      branchOptNakheel: 'فرع حي النخيل',
      branchOptMalqa: 'فرع حي الملقا',
      lblNotes: 'ملاحظات إضافية (اختياري)',
      phNotes: 'مثال: جلسة عائلية هادئة، أو طلب تجهيز خاص',
      btnSubmitBooking: 'إرسال طلب الحجز',
      successTitle: 'تم استلام تفاصيل حجزك بنجاح',
      btnConfirmWhatsapp: 'تأكيد عبر واتساب',
      btnNewBooking: 'حجز آخر',
      errName: 'يرجى إدخال الاسم الكامل (حرفين على الأقل).',
      errPhone: 'يرجى إدخال رقم جوال سعودي صحيح بصيغة +966 5XXXXXXXX.',
      errDate: 'يرجى اختيار تاريخ صحيح من اليوم فصاعداً.',
      errTime: 'يرجى تحديد وقت الحجز.',
      errGuests: 'يرجى اختيار عدد الأشخاص.',
      errBranch: 'يرجى اختيار الفرع المطلوب.',
      footerDesc: 'وجهة القهوة المختصة والمذاق الفاخر في الرياض، حيث تلتقي الأصالة السعودية بالتجربة العصرية الهادئة.',
      footerLinksTitle: 'روابط سريعة',
      footerContactTitle: 'التواصل والضيافة',
      footerCity: 'المملكة العربية السعودية — الرياض',
      footerHours: 'يومياً: ٦:٣٠ صباحاً — ١:٠٠ بعد منتصف الليل',
      copyright: '© 2026 قهوة الديرة. جميع الحقوق محفوظة.',
      designedBy: 'تصميم',
      agencyName: 'استوديو الديرة الرقمي'
    },
    en: {
      pageTitle: 'Qahwat Al-Deerah | Luxury Café & Restaurant in Riyadh',
      brandName: 'Qahwat Al-Deerah',
      brandTag: 'Riyadh • Est. 2014',
      navHome: 'Home',
      navMenu: 'Menu',
      navStory: 'Our Story',
      navGallery: 'Gallery',
      navBranches: 'Branches',
      navBooking: 'Reserve',
      langSwitch: 'عربي',
      heroBadge: 'Luxury Café & Dining • Riyadh',
      heroTitle: 'We Start Your Day the Authentic Way',
      heroDesc: 'A refined specialty coffee and culinary experience blending authentic Saudi hospitality with modern Najdi elegance in the heart of Riyadh.',
      heroBtnMenu: 'Explore Menu',
      heroBtnBook: 'Book Your Table',
      feat1Title: 'Specialty Coffee',
      feat1Desc: 'Single-origin beans roasted fresh daily',
      feat2Title: 'Fresh Pastries',
      feat2Desc: 'Artisanal Arabic & French sweets daily',
      feat3Title: 'Family Seating',
      feat3Desc: 'Private, serene, and thoughtfully designed lounges',
      feat4Title: 'Free Wi-Fi',
      feat4Desc: 'High-speed fiber connectivity for work & meetings',
      menuEyebrow: 'Curated Selection',
      menuTitle: 'Qahwat Al-Deerah Menu',
      menuSubtitle: 'A carefully crafted selection of specialty coffee, elevated breakfast, fresh desserts, and signature main courses.',
      tabSpecialty: 'Specialty Coffee',
      tabCold: 'Cold Drinks',
      tabBreakfast: 'Breakfast',
      tabDesserts: 'Desserts',
      tabMains: 'Main Dishes',
      bestSeller: 'Best Seller',
      currency: 'SAR',
      storySince: 'Founded in Riyadh',
      storyEyebrow: 'Our Story',
      storyTitle: 'Coffee Craftsmanship & Saudi Hospitality',
      storyP1: 'Qahwat Al-Deerah began in Riyadh with a clear vision: creating a calm sanctuary where aromatic cardamom-infused Saudi coffee meets precision specialty roasting.',
      storyP2: 'We source micro-lot beans from top global farms and roast in small batches, while our kitchen prepares elevated breakfast plates and handmade pastries fresh every morning.',
      statYears: 'Years Experience',
      statBeans: 'Bean Origins',
      statClients: 'Happy Guests',
      galleryEyebrow: 'Moments at Al-Deerah',
      galleryTitle: 'Atmosphere & Flavors Gallery',
      gallerySubtitle: 'A glimpse into our coffee craft, signature dishes, and warm seating corners across Riyadh.',
      reviewsEyebrow: 'Guest Stories',
      reviewsTitle: 'What Our Guests Say',
      branchesEyebrow: 'Visit Us in Riyadh',
      branchesTitle: 'Branches & Opening Hours',
      branchesSubtitle: 'Three welcoming lounges across Riyadh, with live open/closed status synced to Riyadh local time.',
      openNow: 'Open Now',
      closedNow: 'Closed Now',
      bookBranchBtn: 'Reserve Here',
      mapBtn: 'Directions',
      bookingEyebrow: 'Reserve Your Experience',
      bookingTitle: 'Book Your Table Ahead',
      bookingDesc: 'Whether planning a quiet morning meeting or a warm family evening, we will prepare your preferred table.',
      bookingPoint1: 'Refined indoor lounges & climate-controlled terrace',
      bookingPoint2: 'Custom arrangements for private gatherings',
      bookingPoint3: 'Instant confirmation via WhatsApp in one click',
      lblName: 'Full Name',
      phName: 'e.g. Abdullah Al-Sudairi',
      lblPhone: 'Mobile Number (+966)',
      phPhone: '+966 5X XXX XXXX',
      lblDate: 'Date',
      lblTime: 'Time',
      lblGuests: 'Guests',
      optSelectGuests: 'Select guests',
      lblBranch: 'Branch',
      optSelectBranch: 'Select branch',
      branchOptOlaya: 'Al Olaya Branch',
      branchOptNakheel: 'Al Nakheel Branch',
      branchOptMalqa: 'Al Malqa Branch',
      lblNotes: 'Additional Notes (Optional)',
      phNotes: 'e.g. Quiet family corner or special occasion setup',
      btnSubmitBooking: 'Submit Reservation',
      successTitle: 'Reservation Details Ready',
      btnConfirmWhatsapp: 'Confirm via WhatsApp',
      btnNewBooking: 'New Reservation',
      errName: 'Please enter your full name (at least 2 characters).',
      errPhone: 'Please enter a valid Saudi mobile number (+966 5XXXXXXXX).',
      errDate: 'Please choose today or a future date.',
      errTime: 'Please select a reservation time.',
      errGuests: 'Please select the number of guests.',
      errBranch: 'Please select a branch.',
      footerDesc: 'Riyadh’s destination for specialty coffee and fine dining, where Saudi heritage meets serene contemporary luxury.',
      footerLinksTitle: 'Quick Links',
      footerContactTitle: 'Contact & Hospitality',
      footerCity: 'Kingdom of Saudi Arabia — Riyadh',
      footerHours: 'Daily: 6:30 AM — 1:00 AM',
      copyright: '© 2026 Qahwat Al-Deerah. All rights reserved.',
      designedBy: 'Designed by',
      agencyName: 'Al-Deerah Digital Studio'
    }
  };

  // ------------------------------------------------------------------------
  // بيانات القائمة التفاعلية (5 أقسام × 6 أصناف على الأقل)
  // ------------------------------------------------------------------------
  const menuData = {
    specialty: [
      {
        name: { ar: 'قهوة سعودية بالهيل', en: 'Saudi Coffee with Cardamom' },
        desc: { ar: 'قهوة خولانية شقراء محضرة بالهيل الفاخر والزعفران وتُقدم مع تمر السكري الفاخر.', en: 'Golden Khowlani roast brewed with premium cardamom and saffron, served with Sukkari dates.' },
        price: 15,
        popular: true,
        img: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80'
      },
      {
        name: { ar: 'سبانش لاتيه', en: 'Spanish Latte' },
        desc: { ar: 'جرعة إسبريسو مزدوجة مع الحليب المخملي المبخر ولمسة حليب مكثف متوازنة.', en: 'Double espresso layered with velvety steamed milk and subtly sweet condensed milk.' },
        price: 24,
        popular: true,
        img: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=800&q=80'
      },
      {
        name: { ar: 'تقطير V60 إثيوبي', en: 'Ethiopian V60 Pour Over' },
        desc: { ar: 'قهوة مقطرة يدوياً بإيحاءات الياسمين والخوخ والعسل من محصول إثيوبي فاخر.', en: 'Hand-poured single origin Ethiopian brew with floral jasmine, peach, and honey notes.' },
        price: 26,
        popular: false,
        img: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80'
      },
      {
        name: { ar: 'فلات وايت الديرة', en: 'Al-Deerah Flat White' },
        desc: { ar: 'مزيج متقن من الإسبريسو المحمص متوسطاً مع رغوة ميكروفوم ناعمة.', en: 'Balanced medium-roast double ristretto topped with silky microfoam milk.' },
        price: 20,
        popular: false,
        img: 'https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=800&q=80'
      },
      {
        name: { ar: 'كورتادو بالهيل المحمص', en: 'Cardamom Cortado' },
        desc: { ar: 'نسب متساوية من الإسبريسو المركز والحليب الدافئ بنكهة هيل خفيفة.', en: 'Equal parts rich espresso and warm milk finished with a subtle roasted cardamom note.' },
        price: 19,
        popular: false,
        img: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=800&q=80'
      },
      {
        name: { ar: 'إسبريسو مزدوج فاخر', en: 'Signature Double Espresso' },
        desc: { ar: 'استخلاص غني بكثافة عالية وإيحاءات الشوكولاتة الداكنة والبندق.', en: 'Rich crema-topped extraction with deep dark chocolate and toasted hazelnut notes.' },
        price: 16,
        popular: false,
        img: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&w=800&q=80'
      }
    ],
    cold: [
      {
        name: { ar: 'آيس سبانش لاتيه', en: 'Iced Spanish Latte' },
        desc: { ar: 'إسبريسو بارد مع حليب طازج ومكعبات ثلج صافية بمذاق كريمي منعش.', en: 'Chilled double espresso over fresh milk and crystal ice with a creamy sweet finish.' },
        price: 26,
        popular: true,
        img: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=800&q=80'
      },
      {
        name: { ar: 'ماتشا لاتيه مثلج', en: 'Iced Ceremonial Matcha' },
        desc: { ar: 'ماتشا يابانية فاخرة من الدرجة الاحتفالية مخفوقة مع حليب اللوز أو الحليب الطازج.', en: 'Japanese ceremonial-grade matcha whisked smooth over ice and fresh or almond milk.' },
        price: 28,
        popular: true,
        img: 'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=800&q=80'
      },
      {
        name: { ar: 'كولد برو كراميل مملح', en: 'Salted Caramel Cold Brew' },
        desc: { ar: 'قهوة منقوعة على البارد لمدة ١٨ ساعة مع رغوة الكراميل المملح المخملية.', en: '18-hour slow-steeped cold brew crowned with velvety salted caramel cold foam.' },
        price: 25,
        popular: false,
        img: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=800&q=80'
      },
      {
        name: { ar: 'آيس كركديه بالزعفران', en: 'Saffron Hibiscus Iced Tea' },
        desc: { ar: 'منقوع الكركديه المنعش مع لمسة ماء الورد والزعفران والثلج المجروش.', en: 'Chilled ruby hibiscus infusion delicately scented with rosewater and saffron.' },
        price: 21,
        popular: false,
        img: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=800&q=80'
      },
      {
        name: { ar: 'موهيتو الرمان والنعناع', en: 'Pomegranate Mint Mojito' },
        desc: { ar: 'رمان طازج وأوراق نعناع مع الليمون الفوار لمذاق صيفي متوازن.', en: 'Fresh pomegranate jewels, muddled garden mint, and zesty sparkling lime.' },
        price: 22,
        popular: false,
        img: 'https://images.unsplash.com/photo-1536935338788-846bb9981813?auto=format&fit=crop&w=800&q=80'
      },
      {
        name: { ar: 'آيس أمريكانو كولومبي', en: 'Colombian Iced Americano' },
        desc: { ar: 'جرعتان من القهوة الكولومبية المختصة فوق ماء بارد وثليج نقي.', en: 'Crisp double shot of single-origin Colombian espresso poured over chilled spring water.' },
        price: 18,
        popular: false,
        img: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80'
      }
    ],
    breakfast: [
      {
        name: { ar: 'شكشوكة', en: 'Signature Shakshuka' },
        desc: { ar: 'بيض طازج مطهو ببطء في صلصة الطماطم المتبلة والفلفل المشوي مع خبز التنور الدافئ.', en: 'Free-range eggs poached in spiced roasted tomato and pepper sauce, served with warm artisan bread.' },
        price: 38,
        popular: true,
        img: 'https://images.unsplash.com/photo-1590412200988-a436970781fa?auto=format&fit=crop&w=800&q=80'
      },
      {
        name: { ar: 'حلوم مشوي بالعسل والزعتر', en: 'Grilled Halloumi & Honey' },
        desc: { ar: 'شرائح جبن الحلوم المشوي مع الرمان وعسل السدر وزيت الزيتون البكر.', en: 'Char-grilled halloumi glazed with Sidr honey, wild thyme, and fresh pomegranate.' },
        price: 36,
        popular: true,
        img: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=800&q=80'
      },
      {
        name: { ar: 'توست الأفوكادو والبيض', en: 'Avocado & Poached Egg Toast' },
        desc: { ar: 'خبز ساوردو محمص مع مهروس الأفوكادو الطازج وبيض مسلوق وبذور الدقة.', en: 'Toasted sourdough topped with smashed avocado, poached eggs, and roasted dukkah.' },
        price: 42,
        popular: false,
        img: 'https://images.unsplash.com/photo-1482049016688-2d3e1b311543?auto=format&fit=crop&w=800&q=80'
      },
      {
        name: { ar: 'فرنش توست التمر والكراميل', en: 'Date Caramel French Toast' },
        desc: { ar: 'بريوش محمر بالزبدة مع صوص دبس التمر وكريمة المسكربوني والفستق.', en: 'Golden butter-toasted brioche drizzled with date caramel, mascarpone cream, and pistachios.' },
        price: 44,
        popular: false,
        img: 'https://images.unsplash.com/photo-1484723091739-30a097e8f929?auto=format&fit=crop&w=800&q=80'
      },
      {
        name: { ar: 'فطور الديرة المتكامل', en: 'Al-Deerah Royal Breakfast' },
        desc: { ar: 'تشكيلة صباحية تضم لبنة بالزعتر، زيتون، أجبان فاخرة، عسل، ومربى التين مع الشاي.', en: 'Artisanal platter featuring labneh, marinated olives, fine cheeses, honeycomb, and fresh bread.' },
        price: 68,
        popular: false,
        img: 'https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?auto=format&fit=crop&w=800&q=80'
      },
      {
        name: { ar: 'بانكيك العسل والتوت', en: 'Wild Berry & Honey Pancakes' },
        desc: { ar: 'طبقات بانكيك هشة مع التوت الأزرق الطازج والكريمة المخفوقة وعسل الزهور.', en: 'Fluffy buttermilk pancakes layered with fresh blueberries, whipped cream, and blossom honey.' },
        price: 39,
        popular: false,
        img: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=800&q=80'
      }
    ],
    desserts: [
      {
        name: { ar: 'كنافة نابلسية', en: 'Nabulsi Kunafa' },
        desc: { ar: 'كنافة ذهبية مقرمشة محشوة بالجبن النابلسي الساخن ومسقية بشيرة ماء الزهر والفستق.', en: 'Crisp golden kunafa filled with warm melted cheese, orange-blossom syrup, and crushed pistachios.' },
        price: 32,
        popular: true,
        img: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=800&q=80'
      },
      {
        name: { ar: 'كرواسون لوتس', en: 'Lotus Biscoff Croissant' },
        desc: { ar: 'كرواسون فرنسي مورّق بالزبدة محشو بكريمة اللوتس ومزين ببسكويت الكراميل.', en: 'Flaky French butter croissant generously filled with spiced Lotus Biscoff cream.' },
        price: 28,
        popular: true,
        img: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=80'
      },
      {
        name: { ar: 'تيراميسو القهوة السعودية', en: 'Saudi Coffee Tiramisu' },
        desc: { ar: 'إصدارنا الخاص من التيراميسو بطعم الإسبريسو والهيل وكريمة المسكربوني الغنية.', en: 'Our signature tiramisu infused with espresso, cardamom, and silky mascarpone cream.' },
        price: 36,
        popular: false,
        img: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=800&q=80'
      },
      {
        name: { ar: 'تشيز كيك التمر والكراميل', en: 'Date Caramel Cheesecake' },
        desc: { ar: 'تشيز كيك مخبوز بقوام ناعم مع طبقة توفي التمر السكري والجوز المحمص.', en: 'Velvety baked cheesecake finished with rich Sukkari date toffee and toasted pecans.' },
        price: 34,
        popular: false,
        img: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=800&q=80'
      },
      {
        name: { ar: 'تارت التوت والكريمة', en: 'Berry Cream Tart' },
        desc: { ar: 'قاعدة تارت هشة محشوة بكاسترد الفانيليا الطبيعية ومغطاة بالتوت الطازج.', en: 'Crisp pastry shell filled with Madagascar vanilla custard and glazed seasonal berries.' },
        price: 35,
        popular: false,
        img: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=800&q=80'
      },
      {
        name: { ar: 'كيكة الشوكولاتة الداكنة', en: 'Velvet Dark Chocolate Cake' },
        desc: { ar: 'طبقات غنية من الشوكولاتة البلجيكية الفاخرة مع جاناش ناعم.', en: 'Decadent Belgian dark chocolate sponge layered with smooth silky ganache.' },
        price: 33,
        popular: false,
        img: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80'
      }
    ],
    mains: [
      {
        name: { ar: 'ستيك ريب آي بصوص الكمأة', en: 'Truffle Ribeye Steak' },
        desc: { ar: 'شريحة لحم ريب آي مشوية على الفحم مع صوص الكمأة السوداء وبطاطس مهروسة.', en: 'Char-grilled prime ribeye finished with black truffle jus and creamy mashed potatoes.' },
        price: 125,
        popular: true,
        img: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80'
      },
      {
        name: { ar: 'باستا ترافل بالدجاج المشوي', en: 'Grilled Chicken Truffle Pasta' },
        desc: { ar: 'فيتوتشيني طازجة بصوص الكريمة والكمأة وجبن البارميزان المعتق مع دجاج مشوي.', en: 'Fresh fettuccine tossed in creamy parmesan truffle sauce with herb-grilled chicken.' },
        price: 68,
        popular: true,
        img: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=800&q=80'
      },
      {
        name: { ar: 'فيليه سلمون مشوي بالأعشاب', en: 'Herb-Crusted Grilled Salmon' },
        desc: { ar: 'فيليه سلمون نرويجي مشوي مع خضار موسمية وصلصة الليمون والزبدة.', en: 'Pan-seared Norwegian salmon served with roasted seasonal greens and lemon butter sauce.' },
        price: 92,
        popular: false,
        img: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=800&q=80'
      },
      {
        name: { ar: 'دجاج مشوي بصوص الليمون والزعتر', en: 'Lemon Thyme Roasted Chicken' },
        desc: { ar: 'صدر دجاج متبل بالأعشاب البرية يُقدم مع أرز بالزعفران وخضار سوتيه.', en: 'Wild-thyme marinated chicken breast paired with saffron rice and sautéed vegetables.' },
        price: 72,
        popular: false,
        img: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80'
      },
      {
        name: { ar: 'سلطة الكينوا والجرجير الفاخرة', en: 'Artisan Quinoa & Arugula Bowl' },
        desc: { ar: 'كينوا عضوية، جرجير طازج، أفوكادو، جبن فيتا، ورمان بصلصة دبس الرمان.', en: 'Organic quinoa, wild rocket, avocado, feta cheese, and pomegranate vinaigrette.' },
        price: 49,
        popular: false,
        img: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80'
      },
      {
        name: { ar: 'بيتزا البوراتا بالفرن الحجري', en: 'Stone-Baked Burrata Pizza' },
        desc: { ar: 'عجينة مخمرة ٤٨ ساعة مع صلصة طماطم سان مارزانو وجبن بوراتا طازج والريحان.', en: '48-hour fermented dough topped with San Marzano tomatoes, creamy burrata, and basil.' },
        price: 62,
        popular: false,
        img: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80'
      }
    ]
  };

  // ------------------------------------------------------------------------
  // بيانات معرض الصور (Masonry)
  // ------------------------------------------------------------------------
  const galleryData = [
    {
      src: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=900&q=80',
      caption: { ar: 'تفاصيل الجلسات الداخلية الهادئة', en: 'Warm, serene indoor lounge corners' }
    },
    {
      src: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=900&q=80',
      caption: { ar: 'محاصيل البن المحمصة بعناية', en: 'Carefully roasted single-origin beans' }
    },
    {
      src: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80',
      caption: { ar: 'أجواء المساء في فرع حي العليا', en: 'Evening ambiance at Al Olaya lounge' }
    },
    {
      src: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=900&q=80',
      caption: { ar: 'فن اللاتيه في كل كوب', en: 'Precision latte art in every cup' }
    },
    {
      src: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=900&q=80',
      caption: { ar: 'تصميم عصري بلمسات دافئة', en: 'Contemporary architecture with warm tones' }
    },
    {
      src: 'https://images.unsplash.com/photo-1512568400610-62da28bc8a13?auto=format&fit=crop&w=900&q=80',
      caption: { ar: 'تحضير الإسبريسو الطازج', en: 'Freshly pulled signature espresso' }
    },
    {
      src: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=900&q=80',
      caption: { ar: 'تشكيلة الحلويات والمخبوزات الطازجة', en: 'Daily freshly baked pastries & treats' }
    },
    {
      src: 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&w=900&q=80',
      caption: { ar: 'ركن القهوة المختصة', en: 'The specialty pour-over bar' }
    }
  ];

  // ------------------------------------------------------------------------
  // بيانات آراء العملاء (أسماء سعودية خيالية)
  // ------------------------------------------------------------------------
  const reviewsData = [
    {
      name: { ar: 'نورة القحطاني', en: 'Noura Al-Qahtani' },
      meta: { ar: 'زائرة لفرع حي العليا', en: 'Al Olaya Branch Guest' },
      quote: {
        ar: '«قهوة الديرة هو مكاني المفضل كل صباح في الرياض. القهوة السعودية بالهيل مضبوطة على الأصول، والشكشوكة والخدمة الراقية تخلي التجربة متكاملة وهادئة.»',
        en: '“Qahwat Al-Deerah is my favorite morning spot in Riyadh. The cardamom Saudi coffee is authentic, and the shakshuka with serene hospitality makes every visit memorable.”'
      },
      rating: 5
    },
    {
      name: { ar: 'فيصل الدوسري', en: 'Faisal Al-Dosari' },
      meta: { ar: 'زائر لفرع حي الملقا', en: 'Al Malqa Branch Guest' },
      quote: {
        ar: '«تصميم المكان فخم ومريح جداً للعمل والاجتماعات، والسبانش لاتيه مع كرواسون اللوتس طعمهم استثنائي. الاهتمام بالتفاصيل يظهر في كل زاوية.»',
        en: '“The interior design feels both luxurious and calm for meetings. Their Spanish Latte paired with the Lotus Croissant is exceptional—attention to detail everywhere.”'
      },
      rating: 5
    },
    {
      name: { ar: 'سارة العتيبي', en: 'Sarah Al-Otaibi' },
      meta: { ar: 'زائرة لفرع حي النخيل', en: 'Al Nakheel Branch Guest' },
      quote: {
        ar: '«اخترنا فرع النخيل لجمعة العائلة، الجلسات الخاصة واسعة وهادئة، والكنافة النابلسية مع القهوة السعودية كانت مسك الختام. شكراً لحفاوة الاستقبال.»',
        en: '“We chose Al Nakheel branch for a family gathering. The private seating is spacious and quiet, and the warm Nabulsi Kunafa with Saudi coffee was perfection.”'
      },
      rating: 5
    },
    {
      name: { ar: 'عبدالمجيد الشهري', en: 'Abdulmajeed Al-Shehri' },
      meta: { ar: 'محب للقهوة المختصة', en: 'Specialty Coffee Enthusiast' },
      quote: {
        ar: '«جربت V60 الإثيوبي وكانت نقاوة النكهة واضحة جداً، بالإضافة لستيك الكمأة في العشاء. نادراً ما تجتمع جودة المطبخ العالية مع احترافية القهوة المختصة في مكان واحد.»',
        en: '“Tried the Ethiopian V60 and the flavor clarity was outstanding, along with the truffle steak for dinner. Rare to find top culinary quality and specialty coffee together.”'
      },
      rating: 5
    },
    {
      name: { ar: 'ريم الحربي', en: 'Reem Al-Harbi' },
      meta: { ar: 'زائرة دائمة', en: 'Regular Guest' },
      quote: {
        ar: '«الحجز عبر الموقع وتأكيده بالواتساب كان سريع وسلس جداً. أجواء الديرة تمنحك إحساس الفخامة السعودية الهادئة بعيداً عن الصخب.»',
        en: '“Booking online and confirming via WhatsApp was effortless. Al-Deerah captures calm Saudi luxury like nowhere else in Riyadh.”'
      },
      rating: 5
    }
  ];

  // ------------------------------------------------------------------------
  // بيانات الفروع (3 فروع بالرياض + ساعات العمل للحساب التلقائي)
  // ------------------------------------------------------------------------
  const branchesData = [
    {
      id: 'olaya',
      name: { ar: 'فرع حي العليا', en: 'Al Olaya Branch' },
      address: { ar: 'طريق الملك فهد، مقابل برج الفيصلية، الرياض', en: 'King Fahd Road, opposite Al Faisaliah Tower, Riyadh' },
      hoursLabel: { ar: 'يومياً: ٦:٣٠ ص – ١:٠٠ ص', en: 'Daily: 6:30 AM – 1:00 AM' },
      phone: '+966 11 480 2021',
      mapUrl: 'https://maps.google.com/?q=Al+Olaya+Riyadh',
      // [openMinutesFromMidnight, closeMinutesFromMidnight] (>1440 تعني بعد منتصف الليل)
      schedule: {
        0: [390, 1500], 1: [390, 1500], 2: [390, 1500], 3: [390, 1500],
        4: [390, 1500], 5: [390, 1500], 6: [390, 1500]
      }
    },
    {
      id: 'nakheel',
      name: { ar: 'فرع حي النخيل', en: 'Al Nakheel Branch' },
      address: { ar: 'طريق الإمام سعود بن عبدالعزيز، النخيل بلازا، الرياض', en: 'Imam Saud Bin Abdulaziz Rd, Nakheel Plaza, Riyadh' },
      hoursLabel: { ar: 'يومياً: ٧:٠٠ ص – ١٢:٣٠ ص', en: 'Daily: 7:00 AM – 12:30 AM' },
      phone: '+966 11 480 2022',
      mapUrl: 'https://maps.google.com/?q=Al+Nakheel+Riyadh',
      schedule: {
        0: [420, 1470], 1: [420, 1470], 2: [420, 1470], 3: [420, 1470],
        4: [420, 1470], 5: [420, 1470], 6: [420, 1470]
      }
    },
    {
      id: 'malqa',
      name: { ar: 'فرع حي الملقا', en: 'Al Malqa Branch' },
      address: { ar: 'طريق أنس بن مالك، بوليفارد الملقا، الرياض', en: 'Anas Ibn Malik Rd, Al Malqa Boulevard, Riyadh' },
      hoursLabel: {
        ar: 'السبت–الأربعاء: ٧:٠٠ ص – ١:٠٠ ص | الخميس–الجمعة: ٧:٠٠ ص – ٢:٠٠ ص',
        en: 'Sat–Wed: 7:00 AM – 1:00 AM | Thu–Fri: 7:00 AM – 2:00 AM'
      },
      phone: '+966 11 480 2023',
      mapUrl: 'https://maps.google.com/?q=Al+Malqa+Riyadh',
      // 4 = الخميس, 5 = الجمعة (تفتح حتى 02:00 ص = 1560)
      schedule: {
        0: [420, 1500], 1: [420, 1500], 2: [420, 1500], 3: [420, 1500],
        4: [420, 1560], 5: [420, 1560], 6: [420, 1500]
      }
    }
  ];

  // ------------------------------------------------------------------------
  // دوال مساعدة للوقت والتاريخ في الرياض
  // ------------------------------------------------------------------------
  function getRiyadhNow() {
    const now = new Date();
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Riyadh',
      weekday: 'short',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    }).formatToParts(now);

    const map = {};
    parts.forEach((p) => { map[p.type] = p.value; });

    const dayMap = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
    const hour = Number(map.hour) % 24;
    const minute = Number(map.minute);

    return {
      day: dayMap[map.weekday],
      minutesSinceMidnight: hour * 60 + minute,
      isoDate: `${map.year}-${map.month}-${map.day}`
    };
  }

  function isBranchOpen(branch) {
    const riyadh = getRiyadhNow();
    const todayRange = branch.schedule[riyadh.day];
    const yesterdayDay = (riyadh.day + 6) % 7;
    const yesterdayRange = branch.schedule[yesterdayDay];

    // التحقق ضمن فترة اليوم الحالي
    if (riyadh.minutesSinceMidnight >= todayRange[0] && riyadh.minutesSinceMidnight < todayRange[1]) {
      return true;
    }
    // التحقق من امتداد ساعات الأمس بعد منتصف الليل
    if (yesterdayRange[1] > 1440 && riyadh.minutesSinceMidnight < (yesterdayRange[1] - 1440)) {
      return true;
    }
    return false;
  }

  // ------------------------------------------------------------------------
  // 1. الشريط العلوي والتنقل السريع
  // ------------------------------------------------------------------------
  const navbar = document.getElementById('navbar');
  const navMenu = document.getElementById('navMenu');
  const menuToggle = document.getElementById('menuToggle');
  const navBackdrop = document.getElementById('navBackdrop');
  const scrollTopBtn = document.getElementById('scrollTopBtn');
  const navLinks = document.querySelectorAll('.nav-link');

  function toggleMobileMenu(forceClose = false) {
    const shouldOpen = forceClose ? false : !navMenu.classList.contains('open');
    navMenu.classList.toggle('open', shouldOpen);
    menuToggle.classList.toggle('open', shouldOpen);
    navBackdrop.classList.toggle('open', shouldOpen);
    menuToggle.setAttribute('aria-expanded', String(shouldOpen));
    document.body.style.overflow = shouldOpen ? 'hidden' : '';
  }

  menuToggle.addEventListener('click', () => toggleMobileMenu());
  navBackdrop.addEventListener('click', () => toggleMobileMenu(true));
  navLinks.forEach((link) => {
    link.addEventListener('click', () => toggleMobileMenu(true));
  });

  function handleScroll() {
    const y = window.scrollY;
    navbar.classList.toggle('scrolled', y > 40);
    scrollTopBtn.classList.toggle('visible', y > 420);

    // تمييز القسم النشط في الشريط العلوي
    const sections = document.querySelectorAll('main > section[id]');
    let currentId = 'hero';
    sections.forEach((sec) => {
      const top = sec.offsetTop - 130;
      if (y >= top) currentId = sec.id;
    });
    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
    });
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ------------------------------------------------------------------------
  // 2. قائمة الطعام التفاعلية (تبديل مع حركة Fade)
  // ------------------------------------------------------------------------
  const menuGrid = document.getElementById('menuGrid');
  const menuTabs = document.querySelectorAll('.menu-tab');

  function renderMenu(category, animate = true) {
    const items = menuData[category] || [];
    const t = translations[currentLang];

    const buildCards = () => {
      menuGrid.innerHTML = items.map((item) => `
        <article class="menu-card">
          <div class="menu-card-media">
            <img
              src="${item.img}"
              alt="${item.name[currentLang]}"
              loading="lazy"
              onerror="this.onerror=null;this.src='assets/placeholder.svg';"
            >
            ${item.popular ? `<span class="menu-badge">${t.bestSeller}</span>` : ''}
          </div>
          <div class="menu-card-body">
            <div class="menu-card-head">
              <h3 class="menu-item-name">${item.name[currentLang]}</h3>
              <span class="menu-item-price">${item.price} ${t.currency}</span>
            </div>
            <p class="menu-item-desc">${item.desc[currentLang]}</p>
          </div>
        </article>
      `).join('');
    };

    if (!animate) {
      buildCards();
      return;
    }

    menuGrid.classList.add('fading');
    window.setTimeout(() => {
      buildCards();
      requestAnimationFrame(() => {
        menuGrid.classList.remove('fading');
      });
    }, 200);
  }

  menuTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const cat = tab.dataset.category;
      if (cat === activeCategory) return;

      activeCategory = cat;
      menuTabs.forEach((btn) => {
        const isSelected = btn.dataset.category === cat;
        btn.classList.toggle('active', isSelected);
        btn.setAttribute('aria-selected', String(isSelected));
      });
      renderMenu(cat, true);
    });
  });

  // ------------------------------------------------------------------------
  // 3. عدّادات الأرقام المتحركة (قسم قصتنا)
  // ------------------------------------------------------------------------
  function animateCounters() {
    if (countersAnimated) return;
    countersAnimated = true;

    const counters = document.querySelectorAll('.counter');
    counters.forEach((el) => {
      const target = Number(el.dataset.target);
      const duration = 1600;
      const startTime = performance.now();

      function tick(now) {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const value = Math.floor(eased * target);
        el.textContent = value.toLocaleString('en-US');
        if (progress < 1) {
          requestAnimationFrame(tick);
        } else {
          el.textContent = target.toLocaleString('en-US');
        }
      }
      requestAnimationFrame(tick);
    });
  }

  const storyStats = document.getElementById('storyStats');
  if ('IntersectionObserver' in window && storyStats) {
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounters();
          counterObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.35 });
    counterObserver.observe(storyStats);
  } else {
    animateCounters();
  }

  // ------------------------------------------------------------------------
  // 4. معرض الصور + Lightbox
  // ------------------------------------------------------------------------
  const galleryGrid = document.getElementById('galleryGrid');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxCounter = document.getElementById('lightboxCounter');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');

  function renderGallery() {
    galleryGrid.innerHTML = galleryData.map((photo, index) => `
      <figure class="gallery-item" tabindex="0" data-index="${index}" role="button" aria-label="${photo.caption[currentLang]}">
        <img
          src="${photo.src}"
          alt="${photo.caption[currentLang]}"
          loading="lazy"
          onerror="this.onerror=null;this.src='assets/placeholder.svg';"
        >
        <figcaption class="gallery-overlay">
          <span class="gallery-caption">${photo.caption[currentLang]}</span>
          <span class="gallery-zoom" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="11" cy="11" r="7"></circle>
              <path d="M21 21l-4.35-4.35M11 8v6M8 11h6"></path>
            </svg>
          </span>
        </figcaption>
      </figure>
    `).join('');
  }

  function updateLightboxView() {
    const item = galleryData[currentGalleryIndex];
    lightboxImg.src = item.src;
    lightboxImg.alt = item.caption[currentLang];
    lightboxCaption.textContent = item.caption[currentLang];
    lightboxCounter.textContent = `${currentGalleryIndex + 1} / ${galleryData.length}`;
  }

  function openLightbox(index) {
    currentGalleryIndex = index;
    updateLightboxView();
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    lightboxClose.focus();
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function stepGallery(delta) {
    currentGalleryIndex = (currentGalleryIndex + delta + galleryData.length) % galleryData.length;
    updateLightboxView();
  }

  galleryGrid.addEventListener('click', (e) => {
    const card = e.target.closest('.gallery-item');
    if (card) openLightbox(Number(card.dataset.index));
  });

  galleryGrid.addEventListener('keydown', (e) => {
    const card = e.target.closest('.gallery-item');
    if (card && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      openLightbox(Number(card.dataset.index));
    }
  });

  lightboxClose.addEventListener('click', closeLightbox);
  lightboxPrev.addEventListener('click', () => stepGallery(-1));
  lightboxNext.addEventListener('click', () => stepGallery(1));
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (lightbox.classList.contains('open')) closeLightbox();
      if (navMenu.classList.contains('open')) toggleMobileMenu(true);
    }
    if (lightbox.classList.contains('open')) {
      if (e.key === 'ArrowRight') stepGallery(currentLang === 'ar' ? -1 : 1);
      if (e.key === 'ArrowLeft') stepGallery(currentLang === 'ar' ? 1 : -1);
    }
  });

  // ------------------------------------------------------------------------
  // 5. سلايدر آراء العملاء التلقائي
  // ------------------------------------------------------------------------
  const reviewsSlider = document.getElementById('reviewsSlider');
  const reviewsTrack = document.getElementById('reviewsTrack');
  const reviewsDots = document.getElementById('reviewsDots');
  const reviewPrev = document.getElementById('reviewPrev');
  const reviewNext = document.getElementById('reviewNext');

  function renderReviews() {
    const starSvg = `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z"/></svg>`;

    reviewsTrack.innerHTML = reviewsData.map((rev) => `
      <article class="review-card">
        <div class="review-stars" aria-label="5 stars">${starSvg.repeat(rev.rating)}</div>
        <p class="review-quote">${rev.quote[currentLang]}</p>
        <div class="review-author">${rev.name[currentLang]}</div>
        <div class="review-meta">${rev.meta[currentLang]}</div>
      </article>
    `).join('');

    reviewsDots.innerHTML = reviewsData.map((_, i) => `
      <button type="button" class="review-dot ${i === currentReviewIndex ? 'active' : ''}" data-slide="${i}" aria-label="${i + 1}"></button>
    `).join('');

    updateReviewSliderPosition();
  }

  function updateReviewSliderPosition() {
    const directionFactor = currentLang === 'ar' ? 1 : -1;
    reviewsTrack.style.transform = `translateX(${directionFactor * currentReviewIndex * 100}%)`;
    reviewsDots.querySelectorAll('.review-dot').forEach((dot, idx) => {
      dot.classList.toggle('active', idx === currentReviewIndex);
    });
  }

  function goToReview(index) {
    currentReviewIndex = (index + reviewsData.length) % reviewsData.length;
    updateReviewSliderPosition();
  }

  function startReviewAutoplay() {
    stopReviewAutoplay();
    reviewInterval = window.setInterval(() => {
      goToReview(currentReviewIndex + 1);
    }, 5200);
  }

  function stopReviewAutoplay() {
    if (reviewInterval) {
      clearInterval(reviewInterval);
      reviewInterval = null;
    }
  }

  reviewPrev.addEventListener('click', () => {
    goToReview(currentReviewIndex - 1);
    startReviewAutoplay();
  });

  reviewNext.addEventListener('click', () => {
    goToReview(currentReviewIndex + 1);
    startReviewAutoplay();
  });

  reviewsDots.addEventListener('click', (e) => {
    const dot = e.target.closest('.review-dot');
    if (dot) {
      goToReview(Number(dot.dataset.slide));
      startReviewAutoplay();
    }
  });

  reviewsSlider.addEventListener('mouseenter', stopReviewAutoplay);
  reviewsSlider.addEventListener('mouseleave', startReviewAutoplay);

  // ------------------------------------------------------------------------
  // 6. الفروع وحالة "مفتوح الآن / مغلق الآن" بتوقيت الرياض
  // ------------------------------------------------------------------------
  const branchesGrid = document.getElementById('branchesGrid');

  function renderBranches() {
    const t = translations[currentLang];
    branchesGrid.innerHTML = branchesData.map((branch) => {
      const open = isBranchOpen(branch);
      return `
        <article class="branch-card">
          <div class="branch-head">
            <h3 class="branch-name">${branch.name[currentLang]}</h3>
            <span class="status-badge ${open ? 'open' : 'closed'}">
              <span class="status-dot"></span>
              <span>${open ? t.openNow : t.closedNow}</span>
            </span>
          </div>
          <ul class="branch-details">
            <li>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
              <span>${branch.address[currentLang]}</span>
            </li>
            <li>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>
              <span>${branch.hoursLabel[currentLang]}</span>
            </li>
            <li>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.58 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
              <span dir="ltr">${branch.phone}</span>
            </li>
          </ul>
          <div class="branch-actions">
            <button type="button" class="btn btn-gold select-branch-btn" data-branch="${branch.id}">${t.bookBranchBtn}</button>
            <a href="${branch.mapUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-outline-dark">${t.mapBtn}</a>
          </div>
        </article>
      `;
    }).join('');
  }

  branchesGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('.select-branch-btn');
    if (!btn) return;
    const branchSelect = document.getElementById('bookingBranch');
    branchSelect.value = btn.dataset.branch;
    document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
  });

  // تحديث مؤشر مفتوح/مغلق كل دقيقة
  window.setInterval(renderBranches, 60000);

  // ------------------------------------------------------------------------
  // 7. نموذج حجز الطاولة + التحقق + تأكيد واتساب
  // ------------------------------------------------------------------------
  const bookingForm = document.getElementById('bookingForm');
  const bookingSuccess = document.getElementById('bookingSuccess');
  const bookingSummary = document.getElementById('bookingSummary');
  const whatsappConfirmBtn = document.getElementById('whatsappConfirmBtn');
  const newBookingBtn = document.getElementById('newBookingBtn');

  const guestName = document.getElementById('guestName');
  const guestPhone = document.getElementById('guestPhone');
  const bookingDate = document.getElementById('bookingDate');
  const bookingTime = document.getElementById('bookingTime');
  const guestCount = document.getElementById('guestCount');
  const bookingBranch = document.getElementById('bookingBranch');
  const bookingNotes = document.getElementById('bookingNotes');

  // ضبط الحد الأدنى لتاريخ الحجز على اليوم بتوقيت الرياض
  function initDateField() {
    const todayIso = getRiyadhNow().isoDate;
    bookingDate.min = todayIso;
    if (!bookingDate.value || bookingDate.value < todayIso) {
      bookingDate.value = todayIso;
    }
  }

  function normalizeSaudiPhone(raw) {
    const cleaned = raw.replace(/[\s\-()]/g, '');
    // يقبل +9665XXXXXXXX أو 9665XXXXXXXX أو 05XXXXXXXX
    let local9 = null;
    if (/^\+9665\d{8}$/.test(cleaned)) {
      local9 = cleaned.slice(4);
    } else if (/^9665\d{8}$/.test(cleaned)) {
      local9 = cleaned.slice(3);
    } else if (/^05\d{8}$/.test(cleaned)) {
      local9 = cleaned.slice(1);
    }
    if (!local9) return null;
    return `+966 ${local9.slice(0, 2)} ${local9.slice(2, 5)} ${local9.slice(5)}`;
  }

  function escapeHtml(str) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function setFieldError(inputEl, errorElId, message) {
    const group = inputEl.closest('.form-group');
    const errEl = document.getElementById(errorElId);
    if (message) {
      group.classList.add('invalid');
      errEl.textContent = message;
      return false;
    }
    group.classList.remove('invalid');
    errEl.textContent = '';
    return true;
  }

  bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const t = translations[currentLang];
    const todayIso = getRiyadhNow().isoDate;

    const validName = setFieldError(
      guestName,
      'errName',
      guestName.value.trim().length >= 2 ? '' : t.errName
    );

    const formattedPhone = normalizeSaudiPhone(guestPhone.value.trim());
    const validPhone = setFieldError(
      guestPhone,
      'errPhone',
      formattedPhone ? '' : t.errPhone
    );
    if (formattedPhone) guestPhone.value = formattedPhone;

    const validDate = setFieldError(
      bookingDate,
      'errDate',
      bookingDate.value && bookingDate.value >= todayIso ? '' : t.errDate
    );

    const validTime = setFieldError(
      bookingTime,
      'errTime',
      bookingTime.value ? '' : t.errTime
    );

    const validGuests = setFieldError(
      guestCount,
      'errGuests',
      guestCount.value ? '' : t.errGuests
    );

    const validBranch = setFieldError(
      bookingBranch,
      'errBranch',
      bookingBranch.value ? '' : t.errBranch
    );

    if (!(validName && validPhone && validDate && validTime && validGuests && validBranch)) {
      return;
    }

    const branchObj = branchesData.find((b) => b.id === bookingBranch.value);
    const branchLabel = branchObj ? branchObj.name[currentLang] : bookingBranch.value;
    const rawName = guestName.value.trim();
    const notesText = bookingNotes.value.trim();
    const safeName = escapeHtml(rawName);
    const safeNotes = escapeHtml(notesText);

    if (currentLang === 'ar') {
      bookingSummary.innerHTML = `
        <strong>الاسم:</strong> ${safeName}<br>
        <strong>الجوال:</strong> <span dir="ltr">${formattedPhone}</span><br>
        <strong>الفرع:</strong> ${branchLabel}<br>
        <strong>الموعد:</strong> ${bookingDate.value} — ${bookingTime.value} | <strong>الأشخاص:</strong> ${guestCount.value}
        ${safeNotes ? `<br><strong>ملاحظات:</strong> ${safeNotes}` : ''}
      `;
    } else {
      bookingSummary.innerHTML = `
        <strong>Name:</strong> ${safeName}<br>
        <strong>Mobile:</strong> <span dir="ltr">${formattedPhone}</span><br>
        <strong>Branch:</strong> ${branchLabel}<br>
        <strong>Schedule:</strong> ${bookingDate.value} — ${bookingTime.value} | <strong>Guests:</strong> ${guestCount.value}
        ${safeNotes ? `<br><strong>Notes:</strong> ${safeNotes}` : ''}
      `;
    }

    const waMessage = currentLang === 'ar'
      ? `السلام عليكم قهوة الديرة، أود تأكيد حجز طاولة:\n• الاسم: ${rawName}\n• الجوال: ${formattedPhone}\n• الفرع: ${branchLabel}\n• التاريخ: ${bookingDate.value}\n• الوقت: ${bookingTime.value}\n• عدد الأشخاص: ${guestCount.value}${notesText ? `\n• ملاحظات: ${notesText}` : ''}`
      : `Hello Qahwat Al-Deerah, I would like to confirm my table reservation:\n• Name: ${rawName}\n• Mobile: ${formattedPhone}\n• Branch: ${branchLabel}\n• Date: ${bookingDate.value}\n• Time: ${bookingTime.value}\n• Guests: ${guestCount.value}${notesText ? `\n• Notes: ${notesText}` : ''}`;

    whatsappConfirmBtn.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(waMessage)}`;

    bookingForm.classList.add('hidden');
    bookingSuccess.classList.remove('hidden');
  });

  newBookingBtn.addEventListener('click', () => {
    bookingForm.reset();
    initDateField();
    bookingTime.value = '19:30';
    bookingForm.querySelectorAll('.form-group').forEach((g) => g.classList.remove('invalid'));
    bookingForm.querySelectorAll('.error-msg').forEach((e) => { e.textContent = ''; });
    bookingSuccess.classList.add('hidden');
    bookingForm.classList.remove('hidden');
  });

  // ------------------------------------------------------------------------
  // 8. تبديل اللغة (عربي RTL <-> إنجليزي LTR)
  // ------------------------------------------------------------------------
  const langToggle = document.getElementById('langToggle');
  const langLabel = document.getElementById('langLabel');

  function applyLanguage(lang) {
    currentLang = lang;
    const t = translations[lang];
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = t.pageTitle;
    langLabel.textContent = t.langSwitch;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      if (t[key]) el.textContent = t[key];
    });

    guestName.placeholder = t.phName;
    guestPhone.placeholder = t.phPhone;
    bookingNotes.placeholder = t.phNotes;

    const floatingWa = document.getElementById('floatingWhatsapp');
    floatingWa.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      lang === 'ar' ? 'مرحباً قهوة الديرة، أود الاستفسار عن الحجز.' : 'Hello Qahwat Al-Deerah, I would like to inquire about a booking.'
    )}`;

    renderMenu(activeCategory, false);
    renderGallery();
    renderReviews();
    renderBranches();
    if (lightbox.classList.contains('open')) updateLightboxView();
  }

  langToggle.addEventListener('click', () => {
    applyLanguage(currentLang === 'ar' ? 'en' : 'ar');
  });

  // ------------------------------------------------------------------------
  // 9. تأثير ظهور العناصر عند التمرير (Scroll Reveal)
  // ------------------------------------------------------------------------
  function initScrollReveal() {
    const revealEls = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('revealed'));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });

    revealEls.forEach((el) => observer.observe(el));
  }

  // ------------------------------------------------------------------------
  // التهيئة الأولية عند تحميل الصفحة
  // ------------------------------------------------------------------------
  initDateField();
  applyLanguage('ar');
  startReviewAutoplay();
  initScrollReveal();
})();
