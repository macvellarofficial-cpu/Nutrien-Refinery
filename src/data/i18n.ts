export type LanguageCode = 'en' | 'fr' | 'ar' | 'zh' | 'lg' | 'sw';

export const LANGUAGES: Array<{ code: LanguageCode; label: string; nativeLabel: string; dir: 'ltr' | 'rtl' }> = [
  { code: 'en', label: 'English', nativeLabel: 'English', dir: 'ltr' },
  { code: 'fr', label: 'French', nativeLabel: 'Français', dir: 'ltr' },
  { code: 'ar', label: 'Arabic', nativeLabel: 'العربية', dir: 'rtl' },
  { code: 'zh', label: 'Chinese', nativeLabel: '中文', dir: 'ltr' },
  { code: 'lg', label: 'Luganda', nativeLabel: 'Luganda', dir: 'ltr' },
  { code: 'sw', label: 'Swahili', nativeLabel: 'Kiswahili', dir: 'ltr' },
];

export interface TranslationBundle {
  nav: {
    home: string;
    about: string;
    services: string;
    laboratory: string;
    programs: string;
    explore: string;
    bookSlot: string;
    goldTrading: string;
    news: string;
    gallery: string;
    contact: string;
    portal: string;
    getQuote: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    subheading: string;
    ctaAssay: string;
    ctaBookSlot: string;
    ctaAccount: string;
    ctaProfile: string;
  };
  sections: {
    liveStatsTitle: string;
    servicesTitle: string;
    servicesSubtitle: string;
    labTitle: string;
    timelineTitle: string;
    timelineSubtitle: string;
    whyTitle: string;
    trustTitle: string;
    dtaTitle: string;
    bookingTitle: string;
    tradingTitle: string;
    newsTitle: string;
    galleryTitle: string;
    contactTitle: string;
    portalTitle: string;
  };
  common: {
    regNumber: string;
    licenceNumber: string;
    requestQuote: string;
    learnMore: string;
    submit: string;
    printInvoice: string;
    downloadPdf: string;
    spotBenchmark: string;
  };
}

export const TRANSLATIONS: Record<LanguageCode, TranslationBundle> = {
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      services: 'Services',
      laboratory: 'Laboratory',
      programs: 'DTA Programs',
      explore: 'Explore',
      bookSlot: 'Book Smelting & Assay',
      goldTrading: 'Gold Trading',
      news: 'News & Insights',
      gallery: 'Gallery',
      contact: 'Contact',
      portal: 'Client Portal',
      getQuote: 'Get Quote',
    },
    hero: {
      eyebrow: 'Kampala, Uganda · Reg. 80034175038612 · Licence MDL20260675',
      headline: "Uganda's Trusted Gold Refinery for Assaying, Smelting & International Gold Trading",
      subheading: 'Delivering professional gold refining, laboratory analysis, bullion production and secure international precious metals trading from Uganda.',
      ctaAssay: 'Request Assay',
      ctaBookSlot: 'Book Smelting Slot',
      ctaAccount: 'Open Investment Account',
      ctaProfile: 'Download Corporate Profile',
    },
    sections: {
      liveStatsTitle: 'Operational Track Record',
      servicesTitle: 'Precision Precious Metals Services',
      servicesSubtitle: 'End-to-end industrial smelting, electrolytic refining, assay certification, vaulting, and global export logistics.',
      labTitle: 'Refinery Assay & Metallurgical Laboratory',
      timelineTitle: '13-Stage Governed Transaction Process',
      timelineSubtitle: 'Every consignment follows a transparent, auditable chain of custody from initial engagement to final close-out.',
      whyTitle: 'Why Institutional Partners Choose Nutrien',
      trustTitle: 'Regulatory Standing & Compliance Architecture',
      dtaTitle: 'Dedicated Transaction Accounts (DTA)',
      bookingTitle: 'Smelting & Assaying Slot Booking',
      tradingTitle: 'International Gold Trading & Valuation Tools',
      newsTitle: 'Market Intelligence & Refinery Updates',
      galleryTitle: 'Refinery Operations & Laboratory Gallery',
      contactTitle: 'Kampala Head Office & Trade Desk',
      portalTitle: 'Nutrien Client & Compliance Portal',
    },
    common: {
      regNumber: 'Company Reg. 80034175038612',
      licenceNumber: 'Dealer Licence MDL20260675',
      requestQuote: 'Get Quote',
      learnMore: 'Explore Details',
      submit: 'Submit Request',
      printInvoice: 'Print / Save PDF Invoice',
      downloadPdf: 'Download Document',
      spotBenchmark: 'LBMA Gold Spot',
    },
  },
  fr: {
    nav: {
      home: 'Accueil',
      about: 'À propos',
      services: 'Services',
      laboratory: 'Laboratoire',
      programs: 'Comptes DTA',
      explore: 'Explorer',
      bookSlot: 'Réserver Fonte & Essai',
      goldTrading: 'Négoce d’Or',
      news: 'Actualités',
      gallery: 'Galerie',
      contact: 'Contact',
      portal: 'Portail Client',
      getQuote: 'Devis',
    },
    hero: {
      eyebrow: 'Kampala, Ouganda · Reg. 80034175038612 · Licence MDL20260675',
      headline: "Raffinerie d'Or de Confiance en Ouganda pour Essai, Fonte et Négoce International",
      subheading: 'Raffinage professionnel de l’or, analyse en laboratoire, production de lingots et négoce international sécurisé depuis l’Ouganda.',
      ctaAssay: 'Demander un Essai',
      ctaBookSlot: 'Réserver un Créneau',
      ctaAccount: 'Ouvrir un Compte DTA',
      ctaProfile: 'Télécharger le Profil',
    },
    sections: {
      liveStatsTitle: 'Bilan Opérationnel',
      servicesTitle: 'Services Industriels sur Métaux Précieux',
      servicesSubtitle: 'Fonte par induction, raffinage électrolytique, certification d’essai, stockage en coffre et logistique d’exportation.',
      labTitle: 'Laboratoire Métallurgique et d’Essai',
      timelineTitle: 'Processus de Transaction en 13 Étapes',
      timelineSubtitle: 'Chaque lot suit une chaîne de traçabilité auditée de l’engagement initial à la clôture finale.',
      whyTitle: 'Pourquoi les Investisseurs Choisissent Nutrien',
      trustTitle: 'Conformité Réglementaire et Traçabilité',
      dtaTitle: 'Comptes de Transaction Dédiés (DTA)',
      bookingTitle: 'Réservation de Créneau Fonte & Essai',
      tradingTitle: 'Négoce d’Or et Outils d’Évaluation',
      newsTitle: 'Actualités du Marché et Analyses',
      galleryTitle: 'Galerie des Opérations et Laboratoire',
      contactTitle: 'Siège Social de Kampala & Bureau Commercial',
      portalTitle: 'Portail Client et Conformité Nutrien',
    },
    common: {
      regNumber: 'Enregistrement 80034175038612',
      licenceNumber: 'Licence MDL20260675',
      requestQuote: 'Obtenir un Devis',
      learnMore: 'En Savoir Plus',
      submit: 'Envoyer la Demande',
      printInvoice: 'Imprimer / PDF Facture',
      downloadPdf: 'Télécharger',
      spotBenchmark: 'Cours Spot LBMA',
    },
  },
  ar: {
    nav: {
      home: 'الرئيسية',
      about: 'من نحن',
      services: 'الخدمات',
      laboratory: 'المختبر',
      programs: 'حسابات DTA',
      explore: 'المزيد',
      bookSlot: 'حجز الصهر والفحص',
      goldTrading: 'تجارة الذهب',
      news: 'الأخبار',
      gallery: 'المعرض',
      contact: 'اتصل بنا',
      portal: 'بوابة العملاء',
      getQuote: 'طلب عرض سعر',
    },
    hero: {
      eyebrow: 'كمبالا، أوغندا · سجل 80034175038612 · ترخيص MDL20260675',
      headline: 'مصفاة الذهب الموثوقة في أوغندا للفحص والصهر والتجارة الدولية للذهب',
      subheading: 'تقديم خدمات تكرير الذهب الاحترافية، التحليل المختبري، إنتاج السبائك، وتجارة المعادن النفيسة الدولية الآمنة من أوغندا.',
      ctaAssay: 'طلب فحص عيار',
      ctaBookSlot: 'حجز موعد صهر',
      ctaAccount: 'فتح حساب استثماري',
      ctaProfile: 'تحميل الملف التعريفي',
    },
    sections: {
      liveStatsTitle: 'سجل الأداء التشغيلي',
      servicesTitle: 'خدمات المعادن النفيسة المتكاملة',
      servicesSubtitle: 'الصهر بالحث، التكرير، شهادات الفحص المخبري، التخزين المؤمّن، والخدمات اللوجستية للتصدير.',
      labTitle: 'مختبر الفحص والتحليل المعدني',
      timelineTitle: 'مسار المعاملة المحكوم من 13 مرحلة',
      timelineSubtitle: 'تخضع كل شحنة لسلسلة حيازة شفافة وقابلة للتدقيق من التعاقد حتى التسوية النهائية.',
      whyTitle: 'لماذا يختار المستثمرون مصفاة نيوترين',
      trustTitle: 'الترخيص الحكومي وإطار الامتثال',
      dtaTitle: 'حسابات المعاملات المخصصة (DTA)',
      bookingTitle: 'نظام حجز مواعيد الصهر والفحص',
      tradingTitle: 'تداول الذهب وأدوات التقييم الحية',
      newsTitle: 'أخبار السوق والتحديثات',
      galleryTitle: 'معرض العمليات والمختبر',
      contactTitle: 'المقر الرئيسي في كمبالا ومكتب التداول',
      portalTitle: 'بوابة العملاء والامتثال',
    },
    common: {
      regNumber: 'رقم التسجيل 80034175038612',
      licenceNumber: 'رخصة التداول MDL20260675',
      requestQuote: 'طلب تسعير',
      learnMore: 'التفاصيل',
      submit: 'إرسال الطلب',
      printInvoice: 'طباعة / حفظ الفاتورة PDF',
      downloadPdf: 'تنزيل المستند',
      spotBenchmark: 'سعر الذهب الفوري',
    },
  },
  zh: {
    nav: {
      home: '首页',
      about: '关于我们',
      services: '核心业务',
      laboratory: '检测实验室',
      programs: 'DTA专户',
      explore: '更多',
      bookSlot: '熔炼与化验预约',
      goldTrading: '黄金贸易',
      news: '市场资讯',
      gallery: '实景画廊',
      contact: '联系我们',
      portal: '客户门户',
      getQuote: '获取报价',
    },
    hero: {
      eyebrow: '乌干达坎帕拉 · 注册号 80034175038612 · 牌照 MDL20260675',
      headline: '乌干达值得信赖的黄金精炼厂——专业化验、熔炼与国际黄金贸易',
      subheading: '立足乌干达，为全球机构提供高标准黄金精炼、实验室纯度检测、标准金条铸造与合规国际贵金属贸易服务。',
      ctaAssay: '申请化验',
      ctaBookSlot: '预约熔炼时段',
      ctaAccount: '开设专属交易账户',
      ctaProfile: '下载公司简介',
    },
    sections: {
      liveStatsTitle: '运营实绩与全球覆盖',
      servicesTitle: '全流程贵金属工业服务',
      servicesSubtitle: '涵盖感应熔炼、电解精炼、火试金与XRF检测、安全金库保管及国际出口清关物流。',
      labTitle: '精炼厂化验与冶金分析实验室',
      timelineTitle: '13步全托管合规交易流程',
      timelineSubtitle: '每一批次均遵循从初审签约到最终交割结算的透明可追溯监管链条。',
      whyTitle: '机构投资者选择 Nutrien 的理由',
      trustTitle: '政府注册资质与国际合规体系',
      dtaTitle: '专属交易账户体系 (DTA)',
      bookingTitle: '熔炼与化验时段在线预约',
      tradingTitle: '实时金价与国际黄金贸易工具',
      newsTitle: '黄金市场动态与矿业资讯',
      galleryTitle: '精炼厂运营与实验室实景',
      contactTitle: '坎帕拉总部与交易联络处',
      portalTitle: 'Nutrien 客户与合规门户',
    },
    common: {
      regNumber: '公司注册号 80034175038612',
      licenceNumber: '贵金属牌照 MDL20260675',
      requestQuote: '获取报价',
      learnMore: '查看详情',
      submit: '提交申请',
      printInvoice: '打印 / 导出 PDF 发票',
      downloadPdf: '下载文件',
      spotBenchmark: 'LBMA 现货金价',
    },
  },
  lg: {
    nav: {
      home: 'Awaka',
      about: 'Ebikwata ku Ffe',
      services: 'Empeereza',
      laboratory: 'Labolatore',
      programs: 'Akaawunti za DTA',
      explore: 'Ebisingawo',
      bookSlot: 'Booka Okusaanuusa',
      goldTrading: 'Okusuubula Zaabu',
      news: 'Amawulire',
      gallery: 'Ebifaananyi',
      contact: 'Tutukirire',
      portal: 'Ekifo ky’Abakozesa',
      getQuote: 'Saba Omuwendo',
    },
    hero: {
      eyebrow: 'Kampala, Uganda · Reg. 80034175038612 · Layisinsi MDL20260675',
      headline: 'Ekolero lya Zaabu Eryesigika mu Uganda mu Kugezesa, Okusaanuusa n’Okusuubula',
      subheading: 'Tuwa empeereza y’okulongosa zaabu, okukebera mu labolatore, okukola bbaa za zaabu n’okutunda mu nsi yonna okuva mu Uganda.',
      ctaAssay: 'Saba Okukeberebwa',
      ctaBookSlot: 'Booka Ekiseera',
      ctaAccount: 'Ggulawo Akaawunti ya DTA',
      ctaProfile: 'Wanula Ebikwata ku Kkampuni',
    },
    sections: {
      liveStatsTitle: 'Obumanyirivu Bwaffe',
      servicesTitle: 'Empeereza y’Ebyuma eby’Omuwendo',
      servicesSubtitle: 'Okusaanuusa, okulongosa, okukebera omutindo mu labolatore, okutereka mu kkuumiro n’okutambuza ebweru w’eggwanga.',
      labTitle: 'Labolatore y’Okukebera Omutindo gwa Zaabu',
      timelineTitle: 'Emitendera 13 egy’Okukola Emirimu',
      timelineSubtitle: 'Buli mugugu gukolebwako n’obwerufu okuva ku ntandikwa okutuuka ku kumaliriza.',
      whyTitle: 'Lwaki Abasuubuzi Balonda Nutrien',
      trustTitle: 'Layisinsi n’Amateeka g’Obwesigwa',
      dtaTitle: 'Akaawunti Enjawule ez’Okusuubula (DTA)',
      bookingTitle: 'Okubooka Ekiseera ky’Okusaanuusa n’Okukebera',
      tradingTitle: 'Ebbeeyi ya Zaabu n’Okusuubula',
      newsTitle: 'Amawulire g’Akatale ka Zaabu',
      galleryTitle: 'Ebifaananyi by’Ekolero ne Labolatore',
      contactTitle: 'Ofiisi Enkulu e Kampala',
      portalTitle: 'Ekifo ky’Abakozesa kya Nutrien',
    },
    common: {
      regNumber: 'Okuwandiisibwa 80034175038612',
      licenceNumber: 'Layisinsi MDL20260675',
      requestQuote: 'Saba Omuwendo',
      learnMore: 'Soma Ebisingawo',
      submit: 'Weereza',
      printInvoice: 'Fuluma / Printa Invoice',
      downloadPdf: 'Wanula Ekiwandiiko',
      spotBenchmark: 'Ebbeeyi ya LBMA',
    },
  },
  sw: {
    nav: {
      home: 'Mwanzo',
      about: 'Kuhusu Sisi',
      services: 'Huduma',
      laboratory: 'Maabara',
      programs: 'Akaunti za DTA',
      explore: 'Zaidi',
      bookSlot: 'Weka Nafasi ya Uyeyushaji',
      goldTrading: 'Biashara ya Dhahabu',
      news: 'Habari',
      gallery: 'Matunzio',
      contact: 'Wasiliana',
      portal: 'Tovuti ya Mteja',
      getQuote: 'Omba Bei',
    },
    hero: {
      eyebrow: 'Kampala, Uganda · Usajili 80034175038612 · Leseni MDL20260675',
      headline: 'Kiwanda Kinachoaminika cha Kusafisha, Kupima na Biashara ya Dhahabu Uganda',
      subheading: 'Tunatoa huduma za kitaalamu za kusafisha dhahabu, uchunguzi wa maabara, utengenezaji wa baa za dhahabu na biashara salama kimataifa.',
      ctaAssay: 'Omba Kipimo',
      ctaBookSlot: 'Weka Nafasi ya Uyeyushaji',
      ctaAccount: 'Fungua Akaunti ya DTA',
      ctaProfile: 'Pakua Wasifu wa Kampuni',
    },
    sections: {
      liveStatsTitle: 'Rekodi Yetu ya Utendaji',
      servicesTitle: 'Huduma Kamili za Madini ya Thamani',
      servicesSubtitle: 'Uyeyushaji wa kisasa, usafishaji wa dhahabu, upimaji wa maabara, uhifadhi salama na usafirishaji wa kimataifa.',
      labTitle: 'Maabara ya Kupima Ubora wa Dhahabu',
      timelineTitle: 'Hatua 13 za Mchakato wa Muamala',
      timelineSubtitle: 'Kila shehena inafuata mfumo wa uwazi na ufuatiliaji wa kisheria kuanzia mwanzo hadi malipo.',
      whyTitle: 'Kwa Nini Wawekezaji Wanachagua Nutrien',
      trustTitle: 'Usajili wa Serikali na Uzingatiaji Sheria',
      dtaTitle: 'Akaunti Maalum za Miamala (DTA)',
      bookingTitle: 'Mfumo wa Kuweka Nafasi za Uyeyushaji na Kipimo',
      tradingTitle: 'Bei za Dhahabu na Zana za Biashara',
      newsTitle: 'Habari za Soko la Dhahabu',
      galleryTitle: 'Picha na Video za Kiwanda na Maabara',
      contactTitle: 'Makao Makuu Kampala na Dawati la Biashara',
      portalTitle: 'Tovuti ya Wateja ya Nutrien',
    },
    common: {
      regNumber: 'Usajili 80034175038612',
      licenceNumber: 'Leseni MDL20260675',
      requestQuote: 'Omba Bei',
      learnMore: 'Soma Zaidi',
      submit: 'Tuma Ombi',
      printInvoice: 'Chapa / Hifadhi Ankara PDF',
      downloadPdf: 'Pakua Hati',
      spotBenchmark: 'Bei ya Soko LBMA',
    },
  },
};
