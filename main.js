(function () {
  'use strict';

  var root = document.documentElement;
  root.classList.add('has-js');

  var THEME_KEY = 'lm-theme';
  var LANG_KEY = 'lm-lang';
  var currentLang = 'en';
  var currentHeroScreen = '02_identify';
  var currentTourScreen = '02_identify';
  var currentMacScreen = '04_garden';
  var currentSeason = 'summer';
  var watchState = 'pending'; // 'pending' | 'done' | 'deferred'

  var I18N = {
    en: {
      pageTitle: 'LeafMentor — Know your plant. Spot problems early.',
      pageDescription: 'LeafMentor identifies plants from a photo, gives cautious health checks and builds a personal care schedule with offline reminders. iOS, Android and macOS.',
      skipLink: 'Skip to content',
      themeToggle: 'Toggle dark mode',
      menuOpenAria: 'Open menu',
      menuCloseAria: 'Close menu',
      navShowcase: 'App tour',
      navFeatures: 'Features',
      navEcosystem: 'Platforms',
      navPrivacy: 'Privacy',
      navPricing: 'Pro',
      navFaq: 'FAQ',
      heroEyebrow: 'AI plant care · iOS, Android & macOS',
      heroTitle1: 'Know your plant.',
      heroTitle2: 'Care for it on time.',
      heroSub: 'Take a photo to identify the species, check a worrying leaf, and get a personal watering and fertilizing schedule with reminders that work offline.',
      storeAppleSmall: 'Download on the',
      storeGoogleSmall: 'Get it on',
      comingSoon: 'Coming soon',
      storeAppleAria: 'LeafMentor on the App Store, coming soon',
      storeGoogleAria: 'LeafMentor on Google Play, coming soon',
      heroExploreCta: 'Explore the app',
      trustAria: 'Key product facts',
      trustNoAccount: 'No account needed',
      trustPhotos: 'Photos not kept after analysis',
      trustOffline: 'Offline care reminders',
      trustNoAds: 'No ads',
      heroSwitcherAria: 'Preview LeafMentor screens',
      heroTabId: 'Identify',
      heroTabDx: 'Health check',
      heroTabToday: 'Today',
      heroFloatIdTitle: 'Monstera deliciosa',
      heroFloatIdSub: '92% match · Water every 7d',
      heroFloatDxTitle: 'Fungal leaf spot',
      heroFloatDxSub: 'Care advised · 3-step plan',
      heroFloatTodayTitle: '4 tasks due today',
      heroFloatTodaySub: 'Offline · Adjusted for season',
      heroFloatBotTitle: 'Pet & child safety',
      heroFloatBotSub: 'Verified ASPCA static data',
      heroFloatBotDxTitle: 'Follow-up reminders',
      heroFloatBotDxSub: 'Re-check at 3, 7 and 14 days',
      heroFloatBotTodayTitle: 'Watch companion',
      heroFloatBotTodaySub: 'Apple Watch & Wear OS',
      heroScreenAltId: 'LeafMentor plant identification screen showing Swiss cheese plant (Monstera deliciosa) with care details',
      heroScreenAltDx: 'LeafMentor plant diagnosis screen showing Fungal leaf spot with suggested next steps',
      heroScreenAltToday: 'LeafMentor Today screen showing 8 plants and tasks due today',
      factsAria: 'LeafMentor facts',
      factFree: 'free plant IDs & health check to start',
      factPro: 'Pro IDs + health checks every 30 days',
      factOffline: 'offline care reminders scheduled on device',
      factSurfaces: 'surfaces: iOS, Android, macOS & watches',
      showcaseKicker: 'Inside LeafMentor',
      showcaseTitle: 'Every step from first photo to daily rhythm.',
      showcaseSub: 'Explore the real screens of the app. Calm typography, clear next actions, and honest confidence cues instead of guesswork.',
      showcaseTabsAria: 'LeafMentor app screens',
      tourIdTitle: 'Species identification',
      tourIdDesc: 'Common and scientific name, care level, watering cadence, light and humidity in seconds.',
      tourDxTitle: 'Cautious health check',
      tourDxDesc: 'Most likely issue, possible cause, plain severity badge and practical next steps — never false certainty.',
      tourTodayTitle: 'Today at a glance',
      tourTodayDesc: 'Overdue and today’s tasks summarized calmly so you immediately see which plants need attention.',
      tourCareTitle: 'One-tap care schedule',
      tourCareDesc: 'Water, fertilize, mist, rotate or check for pests. Mark done in one tap or defer when soil is still damp.',
      tourGardenTitle: 'My living garden',
      tourGardenDesc: 'Organize by rooms and smart groups like Needs attention, Overdue, Pet caution and Low-light plants.',
      tourSafetyTitle: 'Verified home safety',
      tourSafetyDesc: 'Clear guidance for cats, dogs and children sourced from verified static ASPCA references, never AI.',
      calloutIdentify: 'Two options shown side by side when uncertain',
      calloutDiagnose: 'Cautious assessment with step-by-step care plan',
      calloutToday: 'Watering & feeding intervals adjust to the season',
      calloutCare: 'Reminders scheduled offline on your device',
      calloutGarden: 'Rooms, light profiles and smart filter groups',
      calloutSafety: 'Verified static source: ASPCA Animal Poison Control',
      showcaseImgAlt: 'LeafMentor app preview screen',
      showcaseFootnote: 'Actual app interface rendered with sample garden data.',
      statementKicker: 'Confidence without false certainty',
      statementTitle1: 'When a photo isn’t clear enough, LeafMentor says so.',
      statementTitle2: 'Then it shows you two possibilities, not one confident guess.',
      statementBody: 'Identification and health checks are careful by design. Severity is labelled plainly, steps are practical, and pet and child safety comes from verified static sources, never from AI.',
      mockAltAria: 'Example of two possible species shown side by side',
      mockAltTitle: 'Two possibilities',
      compareSub: 'Low confidence · Compare before saving',
      mockAltChip: 'Compare first',
      mockAlt1: 'Heartleaf philodendron',
      mockAlt2: 'Golden pothos',
      compareCue1: 'Matte, velvety heart-shaped leaves',
      compareCue2: 'Glossy leaves with golden variegation',
      mockAltNote: 'The visible details are not enough for a confident match. Compare both before adding care reminders.',
      featuresKicker: 'From photo to care',
      featuresTitle: 'Three questions, one calm app.',
      featuresSub: 'What plant is this? Why are its leaves changing? When should I water? LeafMentor answers each and then keeps the routine going.',
      featIdTag: 'Identify',
      featIdTitle: 'A species name, and the care that goes with it.',
      featIdBody: 'Snap or choose a photo. LeafMentor returns the common and scientific name, a difficulty level and a core care card for water, light and humidity. The catalog covers houseplants as well as herbs, vegetables, fruit and specialty plants.',
      featId1: 'Two likely species side by side when the match is uncertain',
      featId2: 'Photos are resized and stripped of metadata on your device first',
      featId3: 'Verified pet & child toxicity included from static reference tables',
      catalogMosaicAria: 'Sample plants from LeafMentor’s botanical catalog',
      plantMonstera: 'Monstera',
      plantFiddle: 'Fiddle-leaf fig',
      plantCalathea: 'Calathea',
      plantBasil: 'Basil',
      plantPeaceLily: 'Peace lily',
      plantSnake: 'Snake plant',
      featDxTag: 'Diagnose',
      featDxTitle: 'A cautious health check for a worrying leaf.',
      featDxBody: 'Show the affected area and get the most likely issue, its cause, a plain severity label and step-by-step treatment and prevention.',
      featDx1: 'Reminders to re-check 3, 7 and 14 days after a diagnosis',
      featDx2: 'Compare an earlier photo with a new one',
      featDx3: 'Says so when no symptom is visible in the photo',
      mockDxTitle: 'Treatment & follow-up',
      panelSeverity: 'Care advised',
      mockDx1: 'Remove affected leaves with clean scissors.',
      mockDx2: 'Try to keep the leaves dry while watering.',
      mockDx3: 'Improve airflow around the plant.',
      recheckAria: 'Follow-up check cadence',
      day0: 'Day 0', day0Label: 'Check',
      day3: 'Day 3', day3Label: 'Re-check',
      day7: 'Day 7', day7Label: 'Compare',
      day14: 'Day 14', day14Label: 'Review',
      featCareTag: 'Care',
      featCareTitle: 'A schedule tuned to your plant and your home.',
      featCareBody: 'Watering and fertilizing intervals adapt to the species, the season, your hemisphere, and what you tell LeafMentor about the pot, drainage, temperature and soil. Reminders are scheduled on your device.',
      featCare1: 'Misting, rotating, pest checks, pruning and pot checks',
      featCare2: 'Defer or skip a task, or plan ahead in the calendar',
      seasonWidgetTitle: 'Seasonal interval preview',
      panelOffline: 'On device',
      seasonTabsAria: 'Choose a season',
      seasonSpring: 'Spring',
      seasonSummer: 'Summer',
      seasonAutumn: 'Autumn',
      seasonWinter: 'Winter',
      seasonPlantName: 'Monstera deliciosa',
      seasonSpringVal: 'Every 8 days',
      seasonSpringNote: 'New leaves emerging · steady watering & light feeding',
      seasonSummerVal: 'Every 7 days',
      seasonSummerNote: 'Active growth · warmer air dries soil faster',
      seasonAutumnVal: 'Every 10 days',
      seasonAutumnNote: 'Shorter days · gradually space out watering',
      seasonWinterVal: 'Every 14 days',
      seasonWinterNote: 'Dormant rest · let topsoil dry deeply, pause fertilizer',
      d1: 'M', d2: 'T', d3: 'W', d4: 'T', d5: 'F', d6: 'S', d7: 'S',
      legendWater: 'Water',
      legendFeed: 'Fertilize',
      featGardenTag: 'Garden',
      featGardenTitle: 'Your whole collection, room by room.',
      featGardenBody: 'Group plants by room so they share a light profile, check whether a spot is bright enough with a camera-based light estimate, and with LeafMentor Pro keep a photo growth journal that compares the first and latest entries.',
      featGarden1: 'Share a plant card, a before-and-after or a growth time-lapse',
      featGarden2: 'The light check is a relative estimate, not a lux measurement',
      mockJournalTitle: 'First and latest',
      mockJournalChip: 'Growth journal · Pro',
      mockJournalFirst: 'First entry',
      mockJournalFirstDate: 'Day 1',
      mockJournalLatest: 'Latest entry',
      mockJournalLatestDate: '4 months later',
      roomLiving: 'Living room',
      roomLight: 'Bright, indirect',
      chipsAria: 'More LeafMentor features',
      chipWatch: 'Apple Watch & Wear OS',
      chipWidget: 'Home-screen widget',
      chipSync: 'Optional iCloud or Google Drive sync',
      chipToxicity: 'Pet & child safety info',
      chipWeather: 'Local weather advisories',
      chipShared: 'Shared gardens & vacation lists',
      chipLabels: 'QR plant labels',
      chipPropagation: 'Propagation & supplies',
      chipGuide: 'Care guide',
      ecoKicker: 'Every screen you use',
      ecoTitle: 'At your desk on Mac. On your wrist when watering.',
      ecoSub: 'LeafMentor runs natively on iPhone, Android and macOS, with Apple Watch and Wear OS companions built for quick watering check-offs without pulling out your phone.',
      macSwitchAria: 'Switch macOS view',
      macTabGarden: 'My garden',
      macTabToday: 'Today',
      macScreenAlt: 'LeafMentor on macOS displaying the living garden collection with rooms and watering status',
      watchPreviewAria: 'Watch companion interactive preview',
      watchWaterToday: 'Water — Today',
      watchWaterDone: 'Done · Synced',
      watchWaterDeferred: 'Deferred to tomorrow',
      watchDone: 'Done',
      watchReset: 'Undo',
      watchDefer: 'Defer +1d',
      watchCaption: 'Try tapping Done or Defer — Apple Watch & Wear OS stay in sync with your phone.',
      platformsAria: 'Supported platforms',
      flowKicker: 'How it works',
      flowTitle: 'Photo in. Routine out.',
      flow1Title: 'Take a photo',
      flow1Body: 'Use the camera or your gallery. LeafMentor prepares the photo on your device before anything is sent.',
      flow2Title: 'Review the result',
      flow2Body: 'See the species or the likely issue, compare two possibilities when the photo is unclear, and add the plant to your garden.',
      flow3Title: 'Follow the reminders',
      flow3Body: 'Get a heads-up when watering or feeding day arrives, tick tasks off on your phone or watch, and log growth over time.',
      privacyKicker: 'Private by default',
      privacyTitle: 'Your garden stays on your device. Photos leave only for the analysis you ask for.',
      privacyBody: 'Plants, rooms, notes and care history live in a local database. A photo is sent through LeafMentor’s secure server to Google’s Gemini API only for the identification or health check you request, and it is not kept afterwards.',
      privacyFlowAria: 'How a photo travels during analysis',
      pf1Title: 'On your device',
      pf1Desc: 'Resized & EXIF stripped',
      pf2Title: 'Secure proxy',
      pf2Desc: 'No photo stored',
      pf3Title: 'Single analysis',
      pf3Desc: 'Result returned, discarded',
      privacyLink: 'Read the privacy policy',
      privacy1Title: 'No account',
      privacy1Body: 'Start without signing up. Usage limits use a random installation ID, not your name or email.',
      privacy2Title: 'Photos are not stored by LeafMentor’s server',
      privacy2Body: 'They are resized, stripped of metadata and used for that one analysis.',
      privacy3Title: 'Sync goes to your own cloud',
      privacy3Body: 'Optional sync uses your private iCloud or Google Drive app area. Analytics and crash reports are off until you turn them on.',
      pricingKicker: 'An honest free tier',
      pricingTitle: 'Try it free. Go Pro when your collection grows.',
      pricingBody: 'LeafMentor Pro is a monthly or yearly subscription. The exact local price is shown in the app before purchase.',
      pricingAssurance: 'Managed directly through Apple App Store or Google Play. Cancel anytime in store settings.',
      freeLabel: 'Free',
      freeBadge: 'No card needed',
      freeTitle: 'Get to know your plants',
      free1: '3 plant identifications in total',
      free2: '1 health check in total',
      free3: 'Care schedule and reminders for 3 plant profiles',
      free4: 'Pet and child safety information',
      proLabel: 'LeafMentor Pro',
      proBadge: 'Monthly or yearly',
      proTitle: 'Care for the whole collection',
      pro1: '60 plant identifications every 30 days (up to 10 a day)',
      pro2: '20 health checks or comparisons every 30 days (up to 5 a day)',
      pro3: 'Unlimited plants and care reminders',
      pro4: 'Growth journal with photo comparisons',
      proNote: 'Subscriptions renew automatically until you cancel them in your App Store or Google Play account.',
      faqKicker: 'Good to know',
      faqTitle: 'Before you start.',
      faqSideNote: 'Have another question? Visit the support page or write directly to us.',
      faqSupportLink: 'Go to Support',
      faq1Q: 'Is the identification or diagnosis always right?',
      faq1A: 'No. Results are AI-based visual assessments and can be wrong. When the photo does not support a confident answer, LeafMentor shows two possibilities or tells you no symptom is visible. For a rapidly worsening plant, consider advice from a local plant specialist.',
      faq2Q: 'What happens to my photos?',
      faq2A: 'The photo you choose is resized, orientation-corrected and stripped of metadata on your device, then sent through LeafMentor’s secure server to Google’s Gemini API for that analysis only. The server does not store it. Garden and journal photos stay on your device unless you turn on sync or export a backup.',
      faq3Q: 'Do I need an account?',
      faq3A: 'No. A Google sign-in is only needed if you choose Google Drive sync.',
      faq4Q: 'Do reminders work offline?',
      faq4A: 'Yes. Care reminders are scheduled on your device and do not need a connection. Identification and health checks need the internet.',
      faq5Q: 'Is the pet toxicity information generated by AI?',
      faq5A: 'No. It comes from verified static sources built into the app. If a person or pet has eaten a plant or shows symptoms, contact a local poison center or veterinarian.',
      faq6Q: 'Is LeafMentor Pro a subscription?',
      faq6A: 'Yes, monthly or yearly. It renews automatically until you cancel it in your App Store or Google Play account settings. The free tier stays available without a subscription.',
      faq7Q: 'Does it work on my watch?',
      faq7A: 'The Apple Watch and Wear OS companions show today’s and overdue care tasks. You can mark a task done or defer it by a day from your wrist; the phone app stays the source of truth.',
      ctaKicker: 'Coming to the App Store and Google Play',
      ctaTitle: 'Grow with confidence, not guesswork.',
      ctaSub: 'Start free with 3 plant identifications, 1 health check and offline care reminders.',
      footerTagline: 'An AI plant care assistant: identification, health checks and a care schedule in one app.',
      footerPlatforms: 'iOS · Android · macOS · Apple Watch · Wear OS',
      footProductHeading: 'Product',
      footLegalHeading: 'Support & Legal',
      footerNavAria: 'Legal',
      disclaimer: 'Identification and health checks are AI-based visual assessments, not certain diagnoses. They do not replace professional horticultural, veterinary or poison-center advice.',
      footSupport: 'Support',
      footPrivacy: 'Privacy Policy',
      footTerms: 'Terms of Use',
      footContact: 'Contact',
      footHome: 'Home',
      footCopy: '© 2026 LeafMentor.'
    },
    tr: {
      pageTitle: 'LeafMentor — Bitkini tanı. Sorunları erken fark et.',
      pageDescription: 'LeafMentor fotoğraftan bitki tanır, temkinli sağlık analizi yapar ve çevrimdışı hatırlatıcılarla kişisel bir bakım takvimi oluşturur. iOS, Android ve macOS.',
      skipLink: 'İçeriğe geç',
      themeToggle: 'Koyu modu aç/kapat',
      menuOpenAria: 'Menüyü aç',
      menuCloseAria: 'Menüyü kapat',
      navShowcase: 'Uygulama turu',
      navFeatures: 'Özellikler',
      navEcosystem: 'Platformlar',
      navPrivacy: 'Gizlilik',
      navPricing: 'Pro',
      navFaq: 'SSS',
      heroEyebrow: 'Yapay zekâ destekli bitki bakımı · iOS, Android ve macOS',
      heroTitle1: 'Bitkini tanı.',
      heroTitle2: 'Bakımını zamanında yap.',
      heroSub: 'Türünü öğrenmek için fotoğraf çek, endişelendiren bir yaprağı kontrol et ve çevrimdışı çalışan hatırlatıcılarla kişisel bir sulama ve gübreleme takvimi al.',
      storeAppleSmall: 'App Store’dan indirin',
      storeGoogleSmall: 'Google Play’den alın',
      comingSoon: 'Yakında',
      storeAppleAria: 'LeafMentor App Store’da, yakında',
      storeGoogleAria: 'LeafMentor Google Play’de, yakında',
      heroExploreCta: 'Uygulamayı keşfet',
      trustAria: 'Temel ürün bilgileri',
      trustNoAccount: 'Hesap gerekmez',
      trustPhotos: 'Fotoğraflar analizden sonra saklanmaz',
      trustOffline: 'Çevrimdışı bakım hatırlatıcıları',
      trustNoAds: 'Reklam yok',
      heroSwitcherAria: 'LeafMentor ekranlarını önizle',
      heroTabId: 'Tanı',
      heroTabDx: 'Sağlık analizi',
      heroTabToday: 'Bugün',
      heroFloatIdTitle: 'Monstera deliciosa',
      heroFloatIdSub: '%92 eşleşme · 7 günde bir sula',
      heroFloatDxTitle: 'Mantar kaynaklı yaprak lekesi',
      heroFloatDxSub: 'Bakım önerilir · 3 adımlı plan',
      heroFloatTodayTitle: 'Bugün 4 görev var',
      heroFloatTodaySub: 'Çevrimdışı · Mevsime göre ayarlı',
      heroFloatBotTitle: 'Evcil hayvan güvenliği',
      heroFloatBotSub: 'Doğrulanmış ASPCA statik veri',
      heroFloatBotDxTitle: 'Takip hatırlatıcıları',
      heroFloatBotDxSub: '3, 7 ve 14. günde yeniden kontrol',
      heroFloatBotTodayTitle: 'Saat uygulaması',
      heroFloatBotTodaySub: 'Apple Watch ve Wear OS',
      heroScreenAltId: 'Devetabanı (Monstera deliciosa) bakım bilgilerini gösteren LeafMentor bitki tanıma ekranı',
      heroScreenAltDx: 'Mantar kaynaklı yaprak lekesi ve önerilen adımları gösteren LeafMentor sağlık analizi ekranı',
      heroScreenAltToday: '8 bitkiyi ve bugünkü görevleri gösteren LeafMentor Bugün ekranı',
      factsAria: 'LeafMentor bilgileri',
      factFree: 'başlangıç için ücretsiz tanıma ve sağlık analizi',
      factPro: '30 günde Pro tanıma + sağlık analizi',
      factOffline: 'cihazında planlanan çevrimdışı hatırlatıcılar',
      factSurfaces: 'platform: iOS, Android, macOS ve saatler',
      showcaseKicker: 'LeafMentor’un içi',
      showcaseTitle: 'İlk fotoğraftan günlük bakım ritmine her adım.',
      showcaseSub: 'Uygulamanın gerçek ekranlarını incele. Sakin tipografi, net sonraki adımlar ve tahmin yerine dürüst güven göstergeleri.',
      showcaseTabsAria: 'LeafMentor uygulama ekranları',
      tourIdTitle: 'Tür tanıma',
      tourIdDesc: 'Yaygın ve bilimsel ad, bakım seviyesi, sulama sıklığı, ışık ve nem bilgisi saniyeler içinde.',
      tourDxTitle: 'Temkinli sağlık analizi',
      tourDxDesc: 'En olası sorun, olası neden, açık önem etiketi ve uygulanabilir adımlar — sahte kesinlik olmadan.',
      tourTodayTitle: 'Tek bakışta Bugün',
      tourTodayDesc: 'Geciken ve bugünkü görevler sakin bir özette; hangi bitkinin ilgi istediğini anında gör.',
      tourCareTitle: 'Tek dokunuşla bakım takvimi',
      tourCareDesc: 'Sulama, gübreleme, nemlendirme, döndürme veya zararlı kontrolü. Tek dokunuşla tamamla ya da ertele.',
      tourGardenTitle: 'Yaşayan bahçem',
      tourGardenDesc: 'Odalara ve İlgilenmen gerekenler, Gecikenler, Evcil hayvan uyarısı gibi akıllı gruplara göre düzenle.',
      tourSafetyTitle: 'Doğrulanmış ev güvenliği',
      tourSafetyDesc: 'Kedi, köpek ve çocuklar için yapay zekâdan değil, doğrulanmış statik ASPCA kaynaklarından bilgi.',
      calloutIdentify: 'Eşleşme kesin değilse iki olası tür yan yana',
      calloutDiagnose: 'Temkinli değerlendirme ve adım adım bakım planı',
      calloutToday: 'Sulama ve gübre aralıkları mevsime göre uyarlanır',
      calloutCare: 'Hatırlatıcılar cihazında çevrimdışı planlanır',
      calloutGarden: 'Odalar, ışık profilleri ve akıllı filtre grupları',
      calloutSafety: 'Doğrulanmış statik kaynak: ASPCA Zehir Danışma',
      showcaseImgAlt: 'LeafMentor uygulama önizleme ekranı',
      showcaseFootnote: 'Örnek bahçe verileriyle oluşturulan gerçek uygulama arayüzü.',
      statementKicker: 'Sahte kesinlik olmadan güven',
      statementTitle1: 'Fotoğraf yeterince net değilse LeafMentor bunu söyler.',
      statementTitle2: 'Sonra tek bir iddialı tahmin yerine iki olasılık gösterir.',
      statementBody: 'Tanıma ve sağlık analizi tasarım gereği temkinlidir. Önem derecesi açıkça belirtilir, adımlar uygulanabilirdir; evcil hayvan ve çocuk güvenliği bilgisi yapay zekâdan değil, doğrulanmış statik kaynaklardan gelir.',
      mockAltAria: 'Yan yana gösterilen iki olası tür örneği',
      mockAltTitle: 'İki olasılık',
      compareSub: 'Düşük eşleşme · Kaydetmeden önce karşılaştır',
      mockAltChip: 'Önce karşılaştır',
      mockAlt1: 'Salon sarmaşığı',
      mockAlt2: 'Şeytan sarmaşığı',
      compareCue1: 'Mat, kadifemsi kalp biçimli yapraklar',
      compareCue2: 'Altın alacalı, parlak yaprak dokusu',
      mockAltNote: 'Görünen ayrıntılar kesin bir eşleşme için yeterli değil. Bakım hatırlatıcısı eklemeden önce ikisini karşılaştır.',
      featuresKicker: 'Fotoğraftan bakıma',
      featuresTitle: 'Üç soru, tek sakin uygulama.',
      featuresSub: 'Bu hangi bitki? Yaprakları neden değişiyor? Ne zaman sulamalıyım? LeafMentor her birini yanıtlar ve rutini sürdürür.',
      featIdTag: 'Tanı',
      featIdTitle: 'Tür adı ve onunla gelen bakım.',
      featIdBody: 'Fotoğraf çek veya galeriden seç. LeafMentor yaygın ve bilimsel adı, zorluk seviyesini ve su, ışık ve nem için temel bakım kartını gösterir. Katalog, ev bitkilerinin yanında otları, sebzeleri, meyveleri ve özel bitkileri de kapsar.',
      featId1: 'Eşleşme kesin değilse iki olası tür yan yana',
      featId2: 'Fotoğraflar önce cihazında küçültülür ve meta verilerinden arındırılır',
      featId3: 'Doğrulanmış statik tablolardan evcil hayvan ve çocuk güvenliği bilgisi',
      catalogMosaicAria: 'LeafMentor botanik kataloğundan örnek bitkiler',
      plantMonstera: 'Devetabanı',
      plantFiddle: 'Keman kauçuk',
      plantCalathea: 'Kalatya',
      plantBasil: 'Fesleğen',
      plantPeaceLily: 'Barış çiçeği',
      plantSnake: 'Paşa kılıcı',
      featDxTag: 'Teşhis',
      featDxTitle: 'Endişelendiren bir yaprak için temkinli sağlık analizi.',
      featDxBody: 'Etkilenen bölgeyi göster; en olası sorunu, nedenini, açık bir önem etiketini ve adım adım tedavi ile önleme önerilerini al.',
      featDx1: 'Teşhisten 3, 7 ve 14 gün sonra yeniden kontrol hatırlatmaları',
      featDx2: 'Eski bir fotoğrafı yenisiyle karşılaştır',
      featDx3: 'Fotoğrafta belirti görünmüyorsa bunu söyler',
      mockDxTitle: 'Tedavi ve takip',
      panelSeverity: 'Bakım önerilir',
      mockDx1: 'Etkilenen yaprakları temiz bir makasla uzaklaştır.',
      mockDx2: 'Sularken yaprakları ıslatmamaya çalış.',
      mockDx3: 'Bitkinin çevresindeki hava dolaşımını artır.',
      recheckAria: 'Yeniden kontrol takvimi',
      day0: '0. Gün', day0Label: 'Analiz',
      day3: '3. Gün', day3Label: 'Kontrol',
      day7: '7. Gün', day7Label: 'Karşılaştır',
      day14: '14. Gün', day14Label: 'Değerlendir',
      featCareTag: 'Bakım',
      featCareTitle: 'Bitkine ve evine göre ayarlanan takvim.',
      featCareBody: 'Sulama ve gübreleme aralıkları türe, mevsime, yarımküreye ve saksı, drenaj, sıcaklık ve toprak hakkında verdiğin bilgilere göre uyarlanır. Hatırlatıcılar cihazında planlanır.',
      featCare1: 'Nemlendirme, döndürme, zararlı kontrolü, budama ve saksı kontrolü',
      featCare2: 'Görevi ertele ya da atla veya takvimde ileriyi planla',
      seasonWidgetTitle: 'Mevsimsel aralık önizlemesi',
      panelOffline: 'Cihazda',
      seasonTabsAria: 'Bir mevsim seç',
      seasonSpring: 'İlkbahar',
      seasonSummer: 'Yaz',
      seasonAutumn: 'Sonbahar',
      seasonWinter: 'Kış',
      seasonPlantName: 'Monstera deliciosa',
      seasonSpringVal: '8 günde bir',
      seasonSpringNote: 'Yeni yaprak dönemi · düzenli sulama ve hafif besleme',
      seasonSummerVal: '7 günde bir',
      seasonSummerNote: 'Aktif büyüme · sıcak havada toprak daha hızlı kurur',
      seasonAutumnVal: '10 günde bir',
      seasonAutumnNote: 'Kısalan günler · sulama aralıkları kademeli açılır',
      seasonWinterVal: '14 günde bir',
      seasonWinterNote: 'Dinlenme dönemi · toprak iyice kurusun, gübreye ara ver',
      d1: 'Pt', d2: 'Sa', d3: 'Ça', d4: 'Pe', d5: 'Cu', d6: 'Ct', d7: 'Pz',
      legendWater: 'Sulama',
      legendFeed: 'Gübreleme',
      featGardenTag: 'Bahçe',
      featGardenTitle: 'Tüm koleksiyonun, oda oda.',
      featGardenBody: 'Bitkileri odalara göre grupla ve aynı ışık profilini paylaşsınlar; kameraya dayalı ışık tahminiyle bir köşenin yeterince aydınlık olup olmadığını kontrol et; LeafMentor Pro ile ilk ve son kaydı karşılaştıran fotoğraflı gelişim günlüğü tut.',
      featGarden1: 'Bitki kartı, önce-sonra görseli veya gelişim time-lapse’i paylaş',
      featGarden2: 'Işık kontrolü göreli bir tahmindir, lux ölçümü değildir',
      mockJournalTitle: 'İlk ve son',
      mockJournalChip: 'Gelişim günlüğü · Pro',
      mockJournalFirst: 'İlk kayıt',
      mockJournalFirstDate: '1. Gün',
      mockJournalLatest: 'Son kayıt',
      mockJournalLatestDate: '4 ay sonra',
      roomLiving: 'Oturma odası',
      roomLight: 'Aydınlık, dolaylı',
      chipsAria: 'Diğer LeafMentor özellikleri',
      chipWatch: 'Apple Watch ve Wear OS',
      chipWidget: 'Ana ekran widget’ı',
      chipSync: 'İsteğe bağlı iCloud veya Google Drive eşitlemesi',
      chipToxicity: 'Evcil hayvan ve çocuk güvenliği',
      chipWeather: 'Yerel hava durumu uyarıları',
      chipShared: 'Ortak bahçe ve tatil listeleri',
      chipLabels: 'QR bitki etiketleri',
      chipPropagation: 'Çoğaltma ve malzemeler',
      chipGuide: 'Bakım rehberi',
      ecoKicker: 'Kullandığın her ekranda',
      ecoTitle: 'Masanda Mac’te. Sularken bileğinde.',
      ecoSub: 'LeafMentor; iPhone, Android ve macOS’ta yerel olarak çalışır. Apple Watch ve Wear OS uygulamalarıyla telefonunu çıkarmadan görevlerini işaretleyebilirsin.',
      macSwitchAria: 'macOS görünümünü değiştir',
      macTabGarden: 'Bahçem',
      macTabToday: 'Bugün',
      macScreenAlt: 'Oda ve sulama durumuyla yaşayan bahçe koleksiyonunu gösteren macOS LeafMentor ekranı',
      watchPreviewAria: 'Etkileşimli saat uygulaması önizlemesi',
      watchWaterToday: 'Sula — Bugün',
      watchWaterDone: 'Tamamlandı · Eşitlendi',
      watchWaterDeferred: 'Yarına ertelendi',
      watchDone: 'Tamam',
      watchReset: 'Geri al',
      watchDefer: 'Ertele +1g',
      watchCaption: 'Tamam veya Ertele düğmelerini dene — Apple Watch ve Wear OS telefonunla uyumlu kalır.',
      platformsAria: 'Desteklenen platformlar',
      flowKicker: 'Nasıl çalışır',
      flowTitle: 'Fotoğrafı çek. Rutin hazır.',
      flow1Title: 'Fotoğraf çek',
      flow1Body: 'Kamerayı veya galeriyi kullan. LeafMentor fotoğrafı herhangi bir şey gönderilmeden önce cihazında hazırlar.',
      flow2Title: 'Sonucu incele',
      flow2Body: 'Türü veya olası sorunu gör, fotoğraf net değilse iki olasılığı karşılaştır ve bitkiyi bahçene ekle.',
      flow3Title: 'Hatırlatıcıları takip et',
      flow3Body: 'Sulama veya besleme günü geldiğinde haber al, görevleri telefonundan ya da saatinden tamamla ve gelişimi zamanla kaydet.',
      privacyKicker: 'Varsayılan olarak gizli',
      privacyTitle: 'Bahçen cihazında kalır. Fotoğraflar yalnızca istediğin analiz için çıkar.',
      privacyBody: 'Bitkiler, odalar, notlar ve bakım geçmişi yerel bir veritabanında tutulur. Fotoğraf, yalnızca istediğin tanıma veya sağlık analizi için LeafMentor’un güvenli sunucusu üzerinden Google’ın Gemini API’sine gönderilir ve sonrasında saklanmaz.',
      privacyFlowAria: 'Analiz sırasında fotoğrafın izlediği yol',
      pf1Title: 'Cihazında',
      pf1Desc: 'Küçültülür ve EXIF silinir',
      pf2Title: 'Güvenli proxy',
      pf2Desc: 'Fotoğraf saklanmaz',
      pf3Title: 'Tek analiz',
      pf3Desc: 'Sonuç döner, silinir',
      privacyLink: 'Gizlilik politikasını oku',
      privacy1Title: 'Hesap yok',
      privacy1Body: 'Kayıt olmadan başla. Kullanım limitleri adını veya e-postanı değil, rastgele bir kurulum kimliğini kullanır.',
      privacy2Title: 'Fotoğraflar LeafMentor sunucusunda saklanmaz',
      privacy2Body: 'Küçültülür, meta verilerinden arındırılır ve yalnızca o analiz için kullanılır.',
      privacy3Title: 'Eşitleme kendi bulutuna gider',
      privacy3Body: 'İsteğe bağlı eşitleme, özel iCloud veya Google Drive uygulama alanını kullanır. Analitik ve çökme raporları sen açana kadar kapalıdır.',
      pricingKicker: 'Dürüst bir ücretsiz plan',
      pricingTitle: 'Ücretsiz dene. Koleksiyonun büyüyünce Pro’ya geç.',
      pricingBody: 'LeafMentor Pro aylık veya yıllık bir aboneliktir. Kesin yerel fiyat, satın almadan önce uygulamada gösterilir.',
      pricingAssurance: 'Doğrudan Apple App Store veya Google Play üzerinden yönetilir. Mağaza ayarlarından istediğin zaman iptal edebilirsin.',
      freeLabel: 'Ücretsiz',
      freeBadge: 'Kart gerekmez',
      freeTitle: 'Bitkilerini tanı',
      free1: 'Toplam 3 bitki tanıma',
      free2: 'Toplam 1 sağlık analizi',
      free3: '3 bitki profili için bakım takvimi ve hatırlatıcılar',
      free4: 'Evcil hayvan ve çocuk güvenliği bilgisi',
      proLabel: 'LeafMentor Pro',
      proBadge: 'Aylık veya yıllık',
      proTitle: 'Tüm koleksiyonun için bakım',
      pro1: '30 günde 60 bitki tanıma (günde en fazla 10)',
      pro2: '30 günde 20 sağlık analizi veya karşılaştırma (günde en fazla 5)',
      pro3: 'Sınırsız bitki ve bakım hatırlatıcısı',
      pro4: 'Fotoğraf karşılaştırmalı gelişim günlüğü',
      proNote: 'Abonelikler, App Store veya Google Play hesabından iptal edene kadar otomatik olarak yenilenir.',
      faqKicker: 'Bilmekte fayda var',
      faqTitle: 'Başlamadan önce.',
      faqSideNote: 'Başka bir sorun mu var? Destek sayfasına göz atabilir veya doğrudan bize yazabilirsin.',
      faqSupportLink: 'Destek sayfasına git',
      faq1Q: 'Tanıma veya teşhis her zaman doğru mu?',
      faq1A: 'Hayır. Sonuçlar yapay zekâ destekli görsel değerlendirmelerdir ve yanlış olabilir. Fotoğraf kesin bir yanıtı desteklemiyorsa LeafMentor iki olasılık gösterir veya belirti görünmediğini söyler. Hızla kötüleşen bir bitki için yerel bir bitki uzmanına danışmayı düşün.',
      faq2Q: 'Fotoğraflarıma ne oluyor?',
      faq2A: 'Seçtiğin fotoğraf cihazında küçültülür, yönü düzeltilir ve meta verilerinden arındırılır; ardından yalnızca o analiz için LeafMentor’un güvenli sunucusu üzerinden Google’ın Gemini API’sine gönderilir. Sunucu fotoğrafı saklamaz. Bahçe ve günlük fotoğrafları, eşitlemeyi açmadıkça veya yedek almadıkça cihazında kalır.',
      faq3Q: 'Hesap gerekiyor mu?',
      faq3A: 'Hayır. Google ile giriş yalnızca Google Drive eşitlemesini seçersen gerekir.',
      faq4Q: 'Hatırlatıcılar çevrimdışı çalışır mı?',
      faq4A: 'Evet. Bakım hatırlatıcıları cihazında planlanır ve bağlantı gerektirmez. Tanıma ve sağlık analizi için internet gerekir.',
      faq5Q: 'Evcil hayvan zehirlilik bilgisi yapay zekâyla mı üretiliyor?',
      faq5A: 'Hayır. Uygulamaya yerleşik, doğrulanmış statik kaynaklardan gelir. Bir kişi veya evcil hayvan bitkiyi yediyse ya da belirti gösteriyorsa yerel zehir danışma merkeziyle veya veterinerle iletişime geç.',
      faq6Q: 'LeafMentor Pro abonelik mi?',
      faq6A: 'Evet; aylık veya yıllık. App Store veya Google Play hesap ayarlarından iptal edene kadar otomatik yenilenir. Ücretsiz plan abonelik olmadan kullanılabilir.',
      faq7Q: 'Saatimde çalışır mı?',
      faq7A: 'Apple Watch ve Wear OS uygulamaları bugünün ve gecikmiş bakım görevlerini gösterir. Görevi bileğinden tamamlayabilir veya bir gün erteleyebilirsin; asıl kaynak telefondaki uygulamadır.',
      ctaKicker: 'App Store ve Google Play’e geliyor',
      ctaTitle: 'Tahminle değil, güvenle büyüt.',
      ctaSub: '3 ücretsiz bitki tanıma, 1 sağlık analizi ve çevrimdışı bakım hatırlatıcılarıyla başla.',
      footerTagline: 'Yapay zekâ destekli bitki bakım asistanı: tanıma, sağlık analizi ve bakım takvimi tek uygulamada.',
      footerPlatforms: 'iOS · Android · macOS · Apple Watch · Wear OS',
      footProductHeading: 'Ürün',
      footLegalHeading: 'Destek ve Yasal',
      footerNavAria: 'Yasal',
      disclaimer: 'Tanıma ve sağlık analizleri yapay zekâ destekli görsel değerlendirmelerdir, kesin teşhis değildir. Profesyonel bahçecilik, veteriner veya zehir danışma desteğinin yerini tutmaz.',
      footSupport: 'Destek',
      footPrivacy: 'Gizlilik Politikası',
      footTerms: 'Kullanım Koşulları',
      footContact: 'İletişim',
      footHome: 'Ana sayfa',
      footCopy: '© 2026 LeafMentor.'
    }
  };

  var HERO_META = {
    '02_identify': {
      topTitle: 'heroFloatIdTitle', topSub: 'heroFloatIdSub',
      botTitle: 'heroFloatBotTitle', botSub: 'heroFloatBotSub',
      alt: 'heroScreenAltId'
    },
    '03_diagnose': {
      topTitle: 'heroFloatDxTitle', topSub: 'heroFloatDxSub',
      botTitle: 'heroFloatBotDxTitle', botSub: 'heroFloatBotDxSub',
      alt: 'heroScreenAltDx'
    },
    '01_today': {
      topTitle: 'heroFloatTodayTitle', topSub: 'heroFloatTodaySub',
      botTitle: 'heroFloatBotTodayTitle', botSub: 'heroFloatBotTodaySub',
      alt: 'heroScreenAltToday'
    }
  };

  var TOUR_CALLOUT = {
    '02_identify': 'calloutIdentify',
    '03_diagnose': 'calloutDiagnose',
    '01_today': 'calloutToday',
    '05_care': 'calloutCare',
    '04_garden': 'calloutGarden',
    '06_safety': 'calloutSafety'
  };

  var SEASON_DATA = {
    spring: { val: 'seasonSpringVal', note: 'seasonSpringNote', days: ['w', '', 'today w', 'f', '', '', ''] },
    summer: { val: 'seasonSummerVal', note: 'seasonSummerNote', days: ['w', '', 'today w', 'f', '', 'w', ''] },
    autumn: { val: 'seasonAutumnVal', note: 'seasonAutumnNote', days: ['', '', 'today w', '', '', 'f', ''] },
    winter: { val: 'seasonWinterVal', note: 'seasonWinterNote', days: ['', '', 'today w', '', '', '', ''] }
  };

  function safeGet(key) { try { return localStorage.getItem(key); } catch (e) { return null; } }
  function safeSet(key, value) { try { localStorage.setItem(key, value); } catch (e) {} }
  function queryParam(name) { try { return new URLSearchParams(window.location.search).get(name); } catch (e) { return null; } }

  function preferredTheme() {
    var q = queryParam('theme');
    if (q === 'light' || q === 'dark') return q;
    var saved = safeGet(THEME_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  function preferredLang() {
    var q = queryParam('lang');
    if (q === 'en' || q === 'tr') return q;
    var saved = safeGet(LANG_KEY);
    if (saved === 'en' || saved === 'tr') return saved;
    return (navigator.language || 'en').toLowerCase().indexOf('tr') === 0 ? 'tr' : 'en';
  }

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#0F2A1F' : '#14402F');
  }

  function swapImage(img, src) {
    if (!img || img.getAttribute('src') === src) return;
    img.classList.add('is-swapping');
    var next = new Image();
    next.onload = function () {
      img.setAttribute('src', src);
      img.classList.remove('is-swapping');
    };
    next.onerror = function () {
      img.setAttribute('src', src);
      img.classList.remove('is-swapping');
    };
    next.src = src;
  }

  function updateHeroScreen(screenId, immediate) {
    currentHeroScreen = screenId;
    var dict = I18N[currentLang] || I18N.en;
    var meta = HERO_META[screenId] || HERO_META['02_identify'];
    var img = document.getElementById('hero-screen-img');
    var src = 'assets/screens/' + currentLang + '/ios_' + screenId + '.webp';
    if (img) {
      if (immediate) img.setAttribute('src', src);
      else swapImage(img, src);
      img.setAttribute('data-screen-id', screenId);
      if (dict[meta.alt]) img.setAttribute('alt', dict[meta.alt]);
    }
    var t1 = document.getElementById('hero-float-top-title');
    var s1 = document.getElementById('hero-float-top-sub');
    var t2 = document.getElementById('hero-float-bot-title');
    var s2 = document.getElementById('hero-float-bot-sub');
    if (t1 && dict[meta.topTitle]) t1.textContent = dict[meta.topTitle];
    if (s1 && dict[meta.topSub]) s1.textContent = dict[meta.topSub];
    if (t2 && dict[meta.botTitle]) t2.textContent = dict[meta.botTitle];
    if (s2 && dict[meta.botSub]) s2.textContent = dict[meta.botSub];

    document.querySelectorAll('[data-hero-screen]').forEach(function (btn) {
      var active = btn.getAttribute('data-hero-screen') === screenId;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });
  }

  function updateTourScreen(screenId, immediate) {
    currentTourScreen = screenId;
    var dict = I18N[currentLang] || I18N.en;
    var img = document.getElementById('showcase-img');
    var src = 'assets/screens/' + currentLang + '/ios_' + screenId + '.webp';
    if (img) {
      if (immediate) img.setAttribute('src', src);
      else swapImage(img, src);
      img.setAttribute('data-screen-id', screenId);
    }
    var callout = document.getElementById('showcase-callout-text');
    var key = TOUR_CALLOUT[screenId];
    if (callout && key && dict[key]) callout.textContent = dict[key];

    var panel = document.getElementById('showcase-panel');
    document.querySelectorAll('.showcase-tab').forEach(function (btn) {
      var active = btn.getAttribute('data-screen') === screenId;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
      if (active && panel && btn.id) panel.setAttribute('aria-labelledby', btn.id);
    });
  }

  function updateMacScreen(screenId, immediate) {
    currentMacScreen = screenId;
    var img = document.getElementById('mac-screen-img');
    var src = 'assets/screens/' + currentLang + '/mac_' + screenId + '.webp';
    if (img) {
      if (immediate) img.setAttribute('src', src);
      else swapImage(img, src);
      img.setAttribute('data-mac-id', screenId);
    }
    document.querySelectorAll('[data-mac-screen]').forEach(function (btn) {
      var active = btn.getAttribute('data-mac-screen') === screenId;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });
  }

  function updateSeason(season) {
    currentSeason = season;
    var dict = I18N[currentLang] || I18N.en;
    var conf = SEASON_DATA[season] || SEASON_DATA.summer;
    var valEl = document.getElementById('season-interval');
    var noteEl = document.getElementById('season-note');
    if (valEl && dict[conf.val]) valEl.textContent = dict[conf.val];
    if (noteEl && dict[conf.note]) noteEl.textContent = dict[conf.note];

    var week = document.getElementById('season-week');
    if (week) {
      var spans = week.querySelectorAll('span');
      spans.forEach(function (sp, idx) {
        sp.className = conf.days[idx] || '';
      });
    }
    document.querySelectorAll('[data-season]').forEach(function (btn) {
      var active = btn.getAttribute('data-season') === season;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });
  }

  function renderWatchState() {
    var dict = I18N[currentLang] || I18N.en;
    var screen = document.getElementById('watch-screen');
    var statusText = document.getElementById('watch-status-text');
    var doneBtn = document.getElementById('watch-done-btn');
    var deferBtn = document.getElementById('watch-defer-btn');
    if (!screen || !statusText || !doneBtn || !deferBtn) return;

    if (watchState === 'done') {
      screen.classList.add('is-done-state');
      statusText.textContent = dict.watchWaterDone;
      doneBtn.textContent = dict.watchReset;
      deferBtn.textContent = dict.watchDefer;
    } else if (watchState === 'deferred') {
      screen.classList.add('is-done-state');
      statusText.textContent = dict.watchWaterDeferred;
      doneBtn.textContent = dict.watchDone;
      deferBtn.textContent = dict.watchReset;
    } else {
      screen.classList.remove('is-done-state');
      statusText.textContent = dict.watchWaterToday;
      doneBtn.textContent = dict.watchDone;
      deferBtn.textContent = dict.watchDefer;
    }
  }

  var STORE_BADGES = {
    en: {
      apple: { src: 'assets/badges/download-on-the-app-store.svg', width: 120, height: 40, localized: false },
      google: { src: 'assets/badges/get-it-on-google-play.png', width: 646, height: 250, localized: false }
    },
    tr: {
      apple: { src: 'assets/badges/app-store/tr.svg', width: 151.29018, height: 40, localized: true },
      google: { src: 'assets/badges/google-play/tr.png', width: 646, height: 250, localized: true }
    }
  };

  function updateStoreBadges() {
    var set = STORE_BADGES[currentLang] || STORE_BADGES.en;
    document.querySelectorAll('img[data-badge="apple"]').forEach(function (img) {
      img.setAttribute('src', set.apple.src);
      img.setAttribute('width', String(set.apple.width));
      img.setAttribute('height', String(set.apple.height));
      img.classList.toggle('is-localized', set.apple.localized);
    });
    document.querySelectorAll('img[data-badge="google"]').forEach(function (img) {
      img.setAttribute('src', set.google.src);
      img.setAttribute('width', String(set.google.width));
      img.setAttribute('height', String(set.google.height));
    });
  }

  function applyLang(lang) {
    currentLang = lang === 'tr' ? 'tr' : 'en';
    var dict = I18N[currentLang] || I18N.en;
    root.setAttribute('lang', currentLang);

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) el.textContent = dict[key];
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-aria');
      if (dict[key] !== undefined) el.setAttribute('aria-label', dict[key]);
    });
    document.querySelectorAll('[data-i18n-alt]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-alt');
      if (dict[key] !== undefined) el.setAttribute('alt', dict[key]);
    });
    document.querySelectorAll('[data-lang-block]').forEach(function (el) {
      el.classList.toggle('active', el.getAttribute('data-lang-block') === currentLang);
    });

    if (document.getElementById('hero-title')) {
      document.title = dict.pageTitle;
      var description = document.querySelector('meta[name="description"]');
      if (description) description.setAttribute('content', dict.pageDescription);
      updateStoreBadges();
      updateHeroScreen(currentHeroScreen, true);
      updateTourScreen(currentTourScreen, true);
      updateMacScreen(currentMacScreen, true);
      updateSeason(currentSeason);
      renderWatchState();
    } else {
      var t = root.getAttribute('data-title-' + currentLang);
      if (t) document.title = t;
      var d = root.getAttribute('data-desc-' + currentLang);
      var meta = document.querySelector('meta[name="description"]');
      if (d && meta) meta.setAttribute('content', d);
    }

    var langBtn = document.getElementById('lang-toggle');
    if (langBtn) {
      langBtn.textContent = currentLang === 'en' ? 'TR' : 'EN';
      langBtn.setAttribute('aria-label', currentLang === 'en' ? 'Türkçeye geç' : 'Switch to English');
    }
  }

  function setupMobileNav() {
    var btn = document.getElementById('menu-toggle');
    var nav = document.getElementById('mobile-nav');
    if (!btn || !nav) return;

    function setOpen(open) {
      var dict = I18N[currentLang] || I18N.en;
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.setAttribute('aria-label', open ? dict.menuCloseAria : dict.menuOpenAria);
      nav.hidden = !open;
    }

    btn.addEventListener('click', function () {
      setOpen(nav.hidden);
    });
    nav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { setOpen(false); });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !nav.hidden) {
        setOpen(false);
        btn.focus();
      }
    });
  }

  function setupScrollEffects() {
    var header = document.getElementById('site-header');
    if (header) {
      var onScroll = function () {
        header.classList.toggle('is-scrolled', window.scrollY > 12);
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    }

    var reveals = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window && reveals.length) {
      var revealObs = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
      reveals.forEach(function (el) { revealObs.observe(el); });
    } else {
      reveals.forEach(function (el) { el.classList.add('is-visible'); });
    }

    var navLinks = Array.prototype.slice.call(document.querySelectorAll('.main-nav a[href^="#"]'));
    var sections = navLinks.map(function (a) {
      return document.querySelector(a.getAttribute('href'));
    }).filter(Boolean);

    if ('IntersectionObserver' in window && sections.length) {
      var spyObs = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var id = '#' + entry.target.id;
            navLinks.forEach(function (a) {
              a.classList.toggle('is-active', a.getAttribute('href') === id);
            });
          }
        });
      }, { rootMargin: '-32% 0px -56% 0px' });
      sections.forEach(function (s) { spyObs.observe(s); });
    }
  }

  function setupTablistKeyboard(containerSelector, itemSelector, onSelect) {
    var container = document.querySelector(containerSelector);
    if (!container) return;
    container.addEventListener('keydown', function (e) {
      var items = Array.prototype.slice.call(container.querySelectorAll(itemSelector));
      var idx = items.indexOf(document.activeElement);
      if (idx === -1) return;
      var next = idx;
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = (idx + 1) % items.length;
      else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') next = (idx - 1 + items.length) % items.length;
      else if (e.key === 'Home') next = 0;
      else if (e.key === 'End') next = items.length - 1;
      else return;
      e.preventDefault();
      items[next].focus();
      onSelect(items[next]);
    });
  }

  applyTheme(preferredTheme());

  document.addEventListener('DOMContentLoaded', function () {
    if (document.getElementById('lang-toggle') || document.querySelector('[data-i18n]')) {
      applyLang(preferredLang());
    }
    setupMobileNav();
    setupScrollEffects();

    document.querySelectorAll('a[aria-disabled="true"]').forEach(function (a) {
      a.addEventListener('click', function (event) { event.preventDefault(); });
    });

    var themeBtn = document.getElementById('theme-toggle');
    if (themeBtn) themeBtn.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      safeSet(THEME_KEY, next);
      applyTheme(next);
    });

    var langBtn = document.getElementById('lang-toggle');
    if (langBtn) langBtn.addEventListener('click', function () {
      var next = currentLang === 'en' ? 'tr' : 'en';
      safeSet(LANG_KEY, next);
      applyLang(next);
    });

    // Hero screen switcher
    document.querySelectorAll('[data-hero-screen]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        updateHeroScreen(btn.getAttribute('data-hero-screen'), false);
      });
    });
    setupTablistKeyboard('.hero-switcher', '[data-hero-screen]', function (el) {
      updateHeroScreen(el.getAttribute('data-hero-screen'), false);
    });

    // Interactive App Tour
    document.querySelectorAll('.showcase-tab').forEach(function (btn) {
      btn.addEventListener('click', function () {
        updateTourScreen(btn.getAttribute('data-screen'), false);
      });
    });
    setupTablistKeyboard('.showcase-tabs', '.showcase-tab', function (el) {
      updateTourScreen(el.getAttribute('data-screen'), false);
    });

    // Seasonal Care Preview
    document.querySelectorAll('[data-season]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        updateSeason(btn.getAttribute('data-season'));
      });
    });
    setupTablistKeyboard('.season-pills', '[data-season]', function (el) {
      updateSeason(el.getAttribute('data-season'));
    });

    // macOS screen switcher
    document.querySelectorAll('[data-mac-screen]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        updateMacScreen(btn.getAttribute('data-mac-screen'), false);
      });
    });

    // Watch interactive demo
    var watchDone = document.getElementById('watch-done-btn');
    var watchDefer = document.getElementById('watch-defer-btn');
    if (watchDone) {
      watchDone.addEventListener('click', function () {
        watchState = watchState === 'done' ? 'pending' : 'done';
        renderWatchState();
      });
    }
    if (watchDefer) {
      watchDefer.addEventListener('click', function () {
        watchState = watchState === 'deferred' ? 'pending' : 'deferred';
        renderWatchState();
      });
    }
  });
})();
