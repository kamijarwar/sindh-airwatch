import { useEffect, useState } from "react";

const API_BASE = import.meta.env.VITE_API_BASE || "http://127.0.0.1:8000";

const QUICK_CITIES = [
  { key: "Karachi", ur: "کراچی", sd: "ڪراچي", ru: "Karachi", en: "Karachi" },
  { key: "Hyderabad", ur: "حیدرآباد", sd: "حيدرآباد", ru: "Hyderabad", en: "Hyderabad" },
  { key: "Sukkur", ur: "سکھر", sd: "سکر", ru: "Sukkur", en: "Sukkur" },
  { key: "Larkana", ur: "لاڑکانہ", sd: "لاڙڪاڻو", ru: "Larkana", en: "Larkana" },
  { key: "Mirpur Khas", ur: "میرپور خاص", sd: "ميرپورخاص", ru: "Mirpur Khas", en: "Mirpur Khas" },
  { key: "Nawabshah", ur: "نوابشاہ", sd: "نوابشاهه", ru: "Nawabshah", en: "Nawabshah" },
  { key: "Jacobabad", ur: "جیکب آباد", sd: "جيڪب آباد", ru: "Jacobabad", en: "Jacobabad" },
  { key: "Khairpur", ur: "خیرپور", sd: "خيرپور", ru: "Khairpur", en: "Khairpur" },
  { key: "Dadu", ur: "دادو", sd: "دادو", ru: "Dadu", en: "Dadu" },
  { key: "Thatta", ur: "ٹھٹھہ", sd: "ٺٽو", ru: "Thatta", en: "Thatta" },
  { key: "Badin", ur: "بدین", sd: "بدين", ru: "Badin", en: "Badin" },
  { key: "Sanghar", ur: "سانگھڑ", sd: "سانگهڙ", ru: "Sanghar", en: "Sanghar" },
  { key: "Shikarpur", ur: "شکارپور", sd: "شڪارپور", ru: "Shikarpur", en: "Shikarpur" },
  { key: "Ghotki", ur: "گھوٹکی", sd: "گهوٽڪي", ru: "Ghotki", en: "Ghotki" },
  { key: "Jamshoro", ur: "جامشورو", sd: "ڄامشورو", ru: "Jamshoro", en: "Jamshoro" },
  { key: "Umerkot", ur: "عمرکوٹ", sd: "عمرڪوٽ", ru: "Umerkot", en: "Umerkot" },
  { key: "Mithi", ur: "مٹھی", sd: "مٺي", ru: "Mithi", en: "Mithi" },
  { key: "Tando Allahyar", ur: "ٹنڈو اللہ یار", sd: "ٽنڊو الهيار", ru: "Tando Allahyar", en: "Tando Allahyar" },
];

const AQI_SCALE = [
  { key: "good", range: "0 – 50", color: "#16a34a" },
  { key: "mod", range: "51 – 100", color: "#ca8a04" },
  { key: "usg", range: "101 – 150", color: "#ea580c" },
  { key: "unh", range: "151 – 200", color: "#dc2626" },
  { key: "vunh", range: "201 – 300", color: "#9333ea" },
  { key: "haz", range: "301+", color: "#881337" },
];

const TEXT = {
  ur: {
    rtl: true,
    brand: "سندھ ایئر واچ",
    sub: "لائیو ہوا، موسم اور AI پیشن گوئی",
    placeholder: "شہر یا علاقہ لکھیں (مثلاً کراچی، نوابشاہ)...",
    search: "تلاش",
    gps: "GPS",
    tabLive: "لائیو اور پیشن گوئی",
    tabRank: "رینکنگ (20 شہر)",
    tabTrends: "تاریخی رجحان",
    tabAbout: "ہمارے بارے میں",
    updated: "تازہ ترین",
    groundSrc: (n) => `گراؤنڈ سینسرز (${n})`,
    modelSrc: "سیٹلائٹ + AI",
    sky: {
      clearDay: "صاف دھوپ",
      clearNight: "صاف رات",
      partly: "جزوی بادل",
      cloudy: "بادل چھائے ہوئے",
      fog: "دھند / اسموگ",
      rain: "بارش",
      storm: "آندھی اور گرج چمک",
    },
    feels: "محسوس گرمی",
    hum: "نمی",
    wind: "ہوا کی رفتار",
    rain: "بارش کا امکان",
    forecast7Title: "اگلے 7 دنوں کی پیشن گوئی",
    forecast7Sub: "روزانہ زیادہ سے زیادہ / کم سے کم درجہ حرارت اور متوقع AQI",
    today: "آج",
    adviceTitle: "صحت کے لیے ہدایات",
    adviceSub: "موجودہ ہوا کے معیار کے مطابق احتیاطی تدابیر",
    adviceLabels: {
      mask: "ماسک",
      outdoor: "باہر جانا / ورزش",
      sensitive: "بچے، بزرگ اور دمہ",
      windows: "گھر کی کھڑکیاں",
    },
    tomTitle: "کل کی AI پیشن گوئی",
    tomTag: "Random Forest ML",
    todayAqi: "آج کا تخمینہ",
    tomAqi: "کل کا متوقع AQI",
    tomTemp: "کل کا درجہ حرارت",
    tomRain: "کل بارش",
    tomGain: (g) => `ماڈل بہتری: +${g}%`,
    noTom: "اس علاقے کے لیے کل کی AI پیشن گوئی ابھی دستیاب نہیں — اوپر 7 دن اور 24 گھنٹے کی پیشن گوئی دیکھیں۔",
    stripTitle: "اگلے 24 گھنٹوں کی ہوا اور موسم",
    now: "ابھی",
    sensorsTitle: "قریبی لائیو سینسرز (OpenAQ)",
    noSensors: "اس علاقے کے قریب کوئی فعال گراؤنڈ سینسر نہیں ملا، اس لیے AI/سیٹلائٹ ڈیٹا دکھایا جا رہا ہے۔",
    kmAway: "کلومیٹر دور",
    hrsAgo: "گھنٹے پہلے",
    rankTitle: "سندھ کے 20 شہروں کی تازہ رینکنگ",
    rankSub: "سب سے صاف ہوا اوپر ہے — تفصیل دیکھنے کے لیے کسی بھی شہر پر کلک کریں",
    trendsTitle: "ہوا کے معیار کا رجحان",
    selectCity: "شہر منتخب کریں:",
    cleanest24: "گزشتہ 24 گھنٹے میں سب سے صاف وقت",
    peak24: "گزشتہ 24 گھنٹے میں سب سے زیادہ آلودگی",
    chart72: "گزشتہ 72 گھنٹوں کا AQI گراف",
    chart30: "گزشتہ 30 دنوں کا روزانہ اوسط AQI",
    aboutTitle: "سندھ ایئر واچ کے بارے میں",
    aboutSub: "سندھ کے شہریوں کے لیے تیز، سادہ اور قابلِ اعتماد فضائی آلودگی مانیٹرنگ",
    aboutMissionTitle: "یہ ایپ کیوں بنائی گئی؟",
    aboutMissionText:
      "سندھ ایئر واچ کا مقصد سندھ کے ہر شہر اور علاقے کے لوگوں کو اردو، سندھی، رومن اردو اور انگلش میں ہوا کے معیار، 7 دن کے موسم اور AI پیشن گوئی آسانی سے فراہم کرنا ہے۔",
    aboutDataTitle: "ڈیٹا اور AI ماڈلز",
    aboutDataPoints: [
      "OpenAQ لائیو گراؤنڈ سینسرز (جہاں دستیاب ہوں)",
      "Open-Meteo سیٹلائٹ اور 7 دن کے موسم کا لائیو ڈیٹا",
      "سندھ کے 20 شہروں کے لیے مقامی Random Forest ML ماڈلز",
      "US EPA معیار کے مطابق PM2.5 سے AQI حساب",
    ],
    aboutAccessTitle: "سب کے لیے آسان استعمال",
    aboutAccessPoints: [
      "ایک کلک میں سندھ کے بڑے شہروں کا انتخاب",
      "GPS کے ذریعے قریبی شہر کی خودکار شناخت",
      "چار زبانوں (اردو، سندھی، رومن اردو، انگلش) میں مکمل سہولت",
    ],
    scaleTitle: "US AQI کے رنگوں کا چارٹ",
    loading: "ڈیٹا لوڈ ہو رہا ہے...",
    notFound: "یہ جگہ سندھ میں نہیں ملی۔ نیچے دیے گئے مشورے آزمائیں:",
    apiErr: "بیک اینڈ سرور سے رابطہ نہیں ہو سکا۔ چیک کریں کہ Python والا سرور چل رہا ہے۔",
    gpsErr: "لوکیشن حاصل نہیں ہو سکی، براہِ کرم اپنا شہر خود منتخب کریں۔",
    footer: "Sindh AirWatch • Open-Meteo + OpenAQ + مقامی Random Forest ML ماڈلز",
    cats: {
      good: {
        label: "بہترین",
        summary: "ہوا بالکل صاف ہے — باہر کی تمام سرگرمیاں محفوظ ہیں۔",
        cards: {
          mask: "ماسک پہننے کی ضرورت نہیں۔",
          outdoor: "واک، دوڑ اور کھیل کود کے لیے بہترین وقت ہے۔",
          sensitive: "بچوں، بزرگوں اور سانس کے مریضوں کے لیے مکمل محفوظ۔",
          windows: "تازہ ہوا کے لیے گھر کی کھڑکیاں کھلی رکھیں۔",
        },
      },
      mod: {
        label: "مناسب",
        summary: "عام لوگوں کے لیے ہوا ٹھیک ہے، حساس افراد ہلکی احتیاط کریں۔",
        cards: {
          mask: "عام افراد کو ضرورت نہیں؛ دھول والی سڑک پر ہلکا ماسک مفید ہے۔",
          outdoor: "باہر جا سکتے ہیں، لیکن زیادہ لمبی سخت ورزش سے گریز کریں۔",
          sensitive: "دمے یا الرجی کے مریض باہر زیادہ دیر رہنے میں احتیاط کریں۔",
          windows: "صبح اور شام کے وقت کھڑکیاں کھولی جا سکتی ہیں۔",
        },
      },
      usg: {
        label: "حساس افراد کے لیے نقصان دہ",
        summary: "بچوں، بزرگوں اور سانس کے مریضوں کو احتیاط کی ضرورت ہے۔",
        cards: {
          mask: "حساس افراد اور موٹر سائیکل سوار باہر ماسک ضرور پہنیں۔",
          outdoor: "باہر زیادہ محنت والی ورزش اور کھیل کم کریں۔",
          sensitive: "بچے، بزرگ اور دمے کے مریض انہیلر ساتھ رکھیں اور اندر رہیں۔",
          windows: "گرد اور دھویں سے بچنے کے لیے کھڑکیاں زیادہ تر بند رکھیں۔",
        },
      },
      unh: {
        label: "غیر صحت بخش",
        summary: "ہوا آلودہ ہے — ہر شخص کو باہر نکلتے وقت احتیاط کرنی چاہیے۔",
        cards: {
          mask: "باہر نکلتے وقت N95 یا KN95 ماسک لازمی پہنیں۔",
          outdoor: "باہر کی ورزش اور غیر ضروری چہل قدمی ملتوی کر دیں۔",
          sensitive: "بچوں، بزرگوں اور دل/پھیپھڑوں کے مریضوں کو گھر کے اندر رکھیں۔",
          windows: "کھڑکیاں اور دروازے اچھی طرح بند رکھیں۔",
        },
      },
      vunh: {
        label: "انتہائی غیر صحت بخش",
        summary: "ہوا شدید آلودہ ہے — غیر ضروری گھر سے باہر نہ نکلیں۔",
        cards: {
          mask: "انتہائی مجبوری میں باہر نکلیں تو فٹ N95 ماسک پہنیں۔",
          outdoor: "ہر قسم کی بیرونی سرگرمی اور کھیل کود مکمل بند رکھیں۔",
          sensitive: "بچوں، بزرگوں اور مریضوں پر خاص نظر رکھیں اور باہر نہ جانے دیں۔",
          windows: "کھڑکیاں مکمل بند رکھیں اور ممکن ہو تو ایئر پیوریفائر چلائیں۔",
        },
      },
      haz: {
        label: "خطرناک",
        summary: "ہنگامی حالت: فضا خطرناک حد تک آلودہ ہے۔",
        cards: {
          mask: "کسی بھی صورت میں باہر جانا پڑے تو صرف N95/P100 ماسک پہنیں۔",
          outdoor: "باہر نکلنا مکمل طور پر ترک کر دیں۔",
          sensitive: "سانس میں تکلیف ہو تو فوری ڈاکٹر سے رجوع کریں۔",
          windows: "تمام کھڑکیاں اور دروازے سیل بند رکھیں۔",
        },
      },
    },
  },
  sd: {
    rtl: true,
    brand: "سنڌ ايئر واچ",
    sub: "لائيو هوا، موسم ۽ AI اڳڪٿي",
    placeholder: "شهر يا علائقو لکو (مثال: ڪراچي، نوابشاهه)...",
    search: "ڳوليو",
    gps: "GPS",
    tabLive: "لائيو ۽ اڳڪٿي",
    tabRank: "رينڪنگ (20 شهر)",
    tabTrends: "تاريخي لاڙو",
    tabAbout: "اسان بابت",
    updated: "تازو اپڊيٽ",
    groundSrc: (n) => `گرائونڊ سينسرز (${n})`,
    modelSrc: "سيٽلائيٽ + AI",
    sky: {
      clearDay: "صاف اس",
      clearNight: "صاف رات",
      partly: "ٿورا ڪڪر",
      cloudy: "ڪڪر ڇانيل",
      fog: "ڌنڌ / اسموگ",
      rain: "برسات",
      storm: "طوفان ۽ گجگوڙ",
    },
    feels: "محسوس گرمي",
    hum: "گھم (نمی)",
    wind: "هوا جي رفتار",
    rain: "برسات جو امڪان",
    forecast7Title: "ايندڙ 7 ڏينهن جي اڳڪٿي",
    forecast7Sub: "روزانو گرمي پد ۽ متوقع AQI",
    today: "اڄ",
    adviceTitle: "صحت لاءِ هدايتون",
    adviceSub: "موجوده هوا جي معيار موجب احتياطي تدبيرون",
    adviceLabels: {
      mask: "ماسڪ",
      outdoor: "ٻاهر وڃڻ / ورزش",
      sensitive: "ٻار، بزرگ ۽ دم جا مريض",
      windows: "گهر جون دريون",
    },
    tomTitle: "سڀاڻي جي AI اڳڪٿي",
    tomTag: "Random Forest ML",
    todayAqi: "اڄ جو اندازو",
    tomAqi: "سڀاڻي جو متوقع AQI",
    tomTemp: "سڀاڻي جو گرمي پد",
    tomRain: "سڀاڻي برسات",
    tomGain: (g) => `ماڊل بهتري: +${g}%`,
    noTom: "هن علائقي لاءِ سڀاڻي جي AI اڳڪٿي موجود ناهي — مٿي 7 ڏينهن ۽ 24 ڪلاڪن جي اڳڪٿي ڏسو.",
    stripTitle: "ايندڙ 24 ڪلاڪن جي هوا ۽ موسم",
    now: "هاڻي",
    sensorsTitle: "ويجها لائيو سينسرز (OpenAQ)",
    noSensors: "ويجهو ڪو گرائونڊ سينسر نه مليو، تنهنڪري AI/سيٽلائيٽ ڊيٽا ڏيکاريو پيو وڃي.",
    kmAway: "ڪلوميٽر پري",
    hrsAgo: "ڪلاڪ اڳ",
    rankTitle: "سنڌ جي 20 شهرن جي تازي رينڪنگ",
    rankSub: "سڀ کان صاف هوا مٿي آهي — تفصيل لاءِ ڪنهن به شهر تي ڪلڪ ڪريو",
    trendsTitle: "هوا جي معيار جو لاڙو",
    selectCity: "شهر چونڊيو:",
    cleanest24: "گذريل 24 ڪلاڪن ۾ سڀ کان صاف وقت",
    peak24: "گذريل 24 ڪلاڪن ۾ سڀ کان وڌيڪ گدلاڻ",
    chart72: "گذريل 72 ڪلاڪن جو AQI گراف",
    chart30: "گذريل 30 ڏينهن جو روزانو اوسط AQI",
    aboutTitle: "سنڌ ايئر واچ بابت",
    aboutSub: "سنڌ جي شهرين لاءِ تيز، سادي ۽ قابلِ اعتماد فضائي گدلاڻ جي مانيٽرنگ",
    aboutMissionTitle: "هي ايپ ڇو ٺاهي وئي؟",
    aboutMissionText:
      "سنڌ ايئر واچ جو مقصد سنڌ جي هر شهر ۽ علائقي جي ماڻهن کي اردو، سنڌي، رومن اردو ۽ انگريزي ۾ هوا جو معيار ۽ 7 ڏينهن جي موسم جي اڳڪٿي آسانيءَ سان فراهم ڪرڻ آهي.",
    aboutDataTitle: "ڊيٽا ۽ AI ماڊلز",
    aboutDataPoints: [
      "OpenAQ لائيو گرائونڊ سينسرز (جتي موجود هجن)",
      "Open-Meteo سيٽلائيٽ ۽ 7 ڏينهن جي موسم جو لائيو ڊيٽا",
      "سنڌ جي 20 شهرن لاءِ مقامي Random Forest ML ماڊلز",
      "US EPA معيار موجب PM2.5 مان AQI حساب",
    ],
    aboutAccessTitle: "سڀني لاءِ آسان استعمال",
    aboutAccessPoints: [
      "هڪ ڪلڪ ۾ سنڌ جي وڏن شهرن جي چونڊ",
      "GPS ذريعي ويجھي شهر جي خودڪار سڃاڻپ",
      "چئن ٻولين (اردو، سنڌي، رومن اردو، انگريزي) ۾ مڪمل سهولت",
    ],
    scaleTitle: "US AQI رنگن جو چارٽ",
    loading: "ڊيٽا لوڊ ٿي رهيو آهي...",
    notFound: "هي هنڌ سنڌ ۾ نه مليو. هيٺ ڏنل تجويزون آزمايو:",
    apiErr: "بيڪ اينڊ سرور سان رابطو نه ٿي سگهيو. چيڪ ڪريو ته Python سرور کليل آهي.",
    gpsErr: "لوڪيشن حاصل نه ٿي سگهي، مهرباني ڪري شهر پاڻ چونڊيو.",
    footer: "Sindh AirWatch • Open-Meteo + OpenAQ + مقامي Random Forest ML ماڊلز",
    cats: {
      good: {
        label: "بهترين",
        summary: "هوا بلڪل صاف آهي — ٻاهرين سڀني سرگرمين لاءِ محفوظ آهي.",
        cards: {
          mask: "ماسڪ پائڻ جي ڪا ضرورت ناهي.",
          outdoor: "گهمڻ، ڊوڙڻ ۽ راندين لاءِ بهترين وقت آهي.",
          sensitive: "ٻارن، بزرگن ۽ ساهه جي مريضن لاءِ مڪمل محفوظ.",
          windows: "تازي هوا لاءِ گهر جون دريون کليل رکو.",
        },
      },
      mod: {
        label: "مناسب",
        summary: "عام ماڻهن لاءِ هوا ٺيڪ آهي، حساس ماڻهو ٿورو احتياط ڪن.",
        cards: {
          mask: "عام ماڻهن کي ضرورت ناهي؛ مٽي واري روڊ تي هلڪو ماسڪ مفيد آهي.",
          outdoor: "ٻاهر وڃي سگهجي ٿو، پر تمام گهڻي سخت ورزش گهٽ ڪريو.",
          sensitive: "دم يا الرجي جا مريض ٻاهر گهڻو وقت نه گذارين.",
          windows: "صبح ۽ شام جي وقت دريون کولي سگهجن ٿيون.",
        },
      },
      usg: {
        label: "حساس ماڻهن لاءِ نقصانڪار",
        summary: "ٻارن، بزرگن ۽ ساهه جي مريضن کي احتياط ڪرڻ گهرجي.",
        cards: {
          mask: "حساس ماڻهو ۽ موٽرسائيڪل سوار ٻاهر ماسڪ ضرور پائين.",
          outdoor: "ٻاهر گهڻي محنت واري ورزش ۽ راند گهٽ ڪريو.",
          sensitive: "ٻار، بزرگ ۽ دم جا مريض گهر اندر رهن ۽ دوا ساڻ رکن.",
          windows: "مٽي ۽ دونهي کان بچڻ لاءِ دريون گهڻو ڪري بند رکو.",
        },
      },
      unh: {
        label: "غير صحت بخش",
        summary: "هوا گدلي آهي — هر ڪنهن کي ٻاهر نڪرندي احتياط ڪرڻ گهرجي.",
        cards: {
          mask: "ٻاهر نڪرندي N95 يا KN95 ماسڪ لازمي پائيندا ڪريو.",
          outdoor: "ٻاهرين ورزش ۽ بنا ضرورت گهمڻ ملتوي ڪريو.",
          sensitive: "ٻارن، بزرگن ۽ دل يا ساهه جي مريضن کي گهر اندر رکو.",
          windows: "دريون ۽ دروازا چڱيءَ طرح بند رکو.",
        },
      },
      vunh: {
        label: "انتهائي غير صحت بخش",
        summary: "هوا سخت گدلي آهي — بنا ضرورت گهر کان ٻاهر نه نڪرو.",
        cards: {
          mask: "مجبوريءَ ۾ ٻاهر نڪرڻو پوي ته فٽ N95 ماسڪ پائيندا ڪريو.",
          outdoor: "هر قسم جي ٻاهرين سرگرمي ۽ راند مڪمل بند رکو.",
          sensitive: "ٻارن، بزرگن ۽ مريضن جو خاص خيال رکو ۽ ٻاهر نه موڪليو.",
          windows: "دريون مڪمل بند رکو ۽ ممڪن هجي ته ايئر پيوريفائر هلايو.",
        },
      },
      haz: {
        label: "خطرناڪ",
        summary: "هنگامي صورتحال: فضا خطرناڪ حد تائين گدلي آهي.",
        cards: {
          mask: "ضروري نڪرڻ جي صورت ۾ رڳو N95/P100 ماسڪ پائيندا ڪريو.",
          outdoor: "ٻاهر نڪرڻ مڪمل طور تي بند ڪريو.",
          sensitive: "ساهه ۾ تڪليف هجي ته فوري ڊاڪٽر سان رابطو ڪريو.",
          windows: "سڀ دريون ۽ دروازا چڱي ريت بند رکو.",
        },
      },
    },
  },
  ru: {
    rtl: false,
    brand: "Sindh AirWatch",
    sub: "Live AQI, Mausam aur AI Forecast",
    placeholder: "Shehar ya ilaqay ka naam likhein, maslan Karachi, Nawabshah...",
    search: "Talash",
    gps: "GPS",
    tabLive: "Live aur Forecast",
    tabRank: "Ranking (20 Shehar)",
    tabTrends: "Trends",
    tabAbout: "Baray Mein",
    updated: "Update Shuda",
    groundSrc: (n) => `Ground Sensors (${n})`,
    modelSrc: "Satellite + AI",
    sky: {
      clearDay: "Saaf Dhoop",
      clearNight: "Saaf Raat",
      partly: "Halke Badal",
      cloudy: "Badal Chhaye Hue",
      fog: "Dhund / Smog",
      rain: "Barish",
      storm: "Aandhi aur Garaj",
    },
    feels: "Mehsoos Hone Wala Temp",
    hum: "Nami",
    wind: "Hawa",
    rain: "Barish ka Imkan",
    forecast7Title: "7-Din ka Forecast",
    forecast7Sub: "Agle 7 dinon ka mausam aur mutawaqqa AQI",
    today: "Aaj",
    adviceTitle: "Sehat ke liye Hidayat",
    adviceSub: "Mojooda hawa ke hisab se ehtiyati tadabeer",
    adviceLabels: {
      mask: "Mask",
      outdoor: "Bahar Jana / Exercise",
      sensitive: "Bachay, Buzurg & Asthma",
      windows: "Ghar ki Khirkiyan",
    },
    tomTitle: "Kal ki AI Forecast",
    tomTag: "Random Forest ML",
    todayAqi: "Aaj ka Estimate",
    tomAqi: "Kal ka Expected AQI",
    tomTemp: "Kal ka Mausam",
    tomRain: "Kal Barish",
    tomGain: (g) => `Model Behtari: +${g}%`,
    noTom: "Is ilaqay ke liye kal ki AI forecast abhi available nahi — upar 7-day aur 24-hour forecast dekhein.",
    stripTitle: "Agle 24 Ghanton ki Hawa aur Mausam",
    now: "Abhi",
    sensorsTitle: "Qareebi Live Sensors (OpenAQ)",
    noSensors: "Is ilaqay ke qareeb koi active ground sensor nahi mila, is liye AI/satellite data dikhaya ja raha hai.",
    kmAway: "km door",
    hrsAgo: "ghante pehle",
    rankTitle: "Sindh ke 20 Shehron ki Taza Ranking",
    rankSub: "Sab se saaf hawa upar hai — detail dekhne ke liye kisi bhi shehar par click karein",
    trendsTitle: "Hawa ke Mayaar ka Trend",
    selectCity: "Shehar chunein:",
    cleanest24: "Pichhle 24 ghante mein sab se saaf waqt",
    peak24: "Pichhle 24 ghante mein sab se zyada aaloodgi",
    chart72: "Pichhle 72 Ghanton ka AQI Graph",
    chart30: "Pichhle 30 Dinon ka Daily Average AQI",
    aboutTitle: "Sindh AirWatch ke Baray Mein",
    aboutSub: "Sindh ke logon ke liye tez, aasan aur qabil-e-aitemaad AQI monitoring",
    aboutMissionTitle: "Yeh App Kyun Banayi Gayi?",
    aboutMissionText:
      "Sindh AirWatch ka maqsad Sindh ke har shehar aur ilaqay ke logon ko Urdu, Sindhi, Roman Urdu aur English mein live hawa ka haal, 7-day mausam aur AI forecast aasani se dena hai.",
    aboutDataTitle: "Data aur AI Models",
    aboutDataPoints: [
      "OpenAQ live ground sensors (jahan available hon)",
      "Open-Meteo satellite aur 7-day mausam ka live data",
      "Sindh ke 20 shehron ke liye local Random Forest ML models",
      "US EPA standard ke mutabiq PM2.5 se AQI calculation",
    ],
    aboutAccessTitle: "Sab ke liye Aasan Istemal",
    aboutAccessPoints: [
      "1-click mein Sindh ke baray shehron ka intekhab",
      "GPS ke zariye qareebi shehar ki khud-ba-khud pehchan",
      "4 zubanon (Urdu, Sindhi, Roman Urdu, English) mein mukammal sahulat",
    ],
    scaleTitle: "US AQI Rangon ka Chart",
    loading: "Data load ho raha hai...",
    notFound: "Yeh jagah Sindh mein nahi mili. Neeche diye gaye options try karein:",
    apiErr: "Backend server se rabta nahi ho saka. Check karein ke Python server chal raha hai.",
    gpsErr: "Location nahi mil saki, please apna shehar khud select karein.",
    footer: "Sindh AirWatch • Open-Meteo + OpenAQ + Local Random Forest ML Models",
    cats: {
      good: {
        label: "Behtareen",
        summary: "Hawa bilkul saaf hai — bahar ki tamam activities mehfooz hain.",
        cards: {
          mask: "Mask pehne ki koi zaroorat nahi.",
          outdoor: "Walk, running aur sports ke liye behtareen waqt hai.",
          sensitive: "Bachon, buzurgon aur asthma ke mareezon ke liye bilkul safe.",
          windows: "Taza hawa ke liye ghar ki khirkiyan khuli rakhein.",
        },
      },
      mod: {
        label: "Munasib",
        summary: "Aam logon ke liye hawa theek hai, hassas afraad halka ehtiyat karein.",
        cards: {
          mask: "Aam logon ko zaroorat nahi; dhool wali sarak par halka mask behtar hai.",
          outdoor: "Bahar ja sakte hain, magar bohat zyada sakht exercise kam rakhein.",
          sensitive: "Asthma ya allergy ke mareez bahar zyada dair rehne mein ehtiyat karein.",
          windows: "Subah aur shaam ke waqt khirkiyan kholi ja sakti hain.",
        },
      },
      usg: {
        label: "Hassas Afraad ke liye Nuqsan-deh",
        summary: "Bachon, buzurgon aur saans ke mareezon ko ehtiyat ki zaroorat hai.",
        cards: {
          mask: "Hassas afraad aur bike sawar bahar mask zaroor pehnein.",
          outdoor: "Bahar zyada mehnat wali exercise aur sports kam karein.",
          sensitive: "Bachay, buzurg aur asthma mareez inhaler saath rakhein aur andar rahein.",
          windows: "Mitti aur dhuen se bachne ke liye khirkiyan zyada tar band rakhein.",
        },
      },
      unh: {
        label: "Ghair Sehat-bakhsh",
        summary: "Hawa aalooda hai — har shakhs ko bahar nikaltay waqt ehtiyat karni chahiye.",
        cards: {
          mask: "Bahar nikaltay waqt N95 ya KN95 mask lazmi pehnein.",
          outdoor: "Bahar ki exercise aur ghair zaroori walk multawi kar dein.",
          sensitive: "Bachon, buzurgon aur dil/saans ke mareezon ko ghar ke andar rakhein.",
          windows: "Khirkiyan aur darwazay achi tarah band rakhein.",
        },
      },
      vunh: {
        label: "Bohat Ghair Sehat-bakhsh",
        summary: "Hawa shadeed aalooda hai — ghair zaroori ghar se bahar na niklein.",
        cards: {
          mask: "Majboori mein bahar jana paray toh fit N95 mask pehnein.",
          outdoor: "Har qisam ki outdoor activity aur sports mukammal band rakhein.",
          sensitive: "Bachon, buzurgon aur mareezon ka khaas khayal rakhein aur bahar na bhejein.",
          windows: "Khirkiyan mukammal band rakhein aur mumkin ho toh air purifier chalayein.",
        },
      },
      haz: {
        label: "Khatarnak",
        summary: "Emergency alert: Hawa khatarnak had tak aalooda hai.",
        cards: {
          mask: "Zaroori nikalna paray toh sirf N95/P100 mask pehnein.",
          outdoor: "Bahar nikalna mukammal band kar dein.",
          sensitive: "Saans mein takleef ho toh fori doctor se rujoo karein.",
          windows: "Tamam khirkiyan aur darwazay seal band rakhein.",
        },
      },
    },
  },
  en: {
    rtl: false,
    brand: "Sindh AirWatch",
    sub: "Live Air Quality, Weather & AI Forecast",
    placeholder: "Search a city, e.g. Karachi, Nawabshah...",
    search: "Search",
    gps: "GPS",
    tabLive: "Live & Forecast",
    tabRank: "Ranking (20 Cities)",
    tabTrends: "Trends",
    tabAbout: "About",
    updated: "Updated",
    groundSrc: (n) => `Ground Sensors (${n})`,
    modelSrc: "Satellite + AI",
    sky: {
      clearDay: "Clear Sunny",
      clearNight: "Clear Night",
      partly: "Partly Cloudy",
      cloudy: "Cloudy",
      fog: "Hazy / Smog",
      rain: "Rainy",
      storm: "Thunderstorm",
    },
    feels: "Feels Like",
    hum: "Humidity",
    wind: "Wind",
    rain: "Rain Chance",
    forecast7Title: "7-day forecast",
    forecast7Sub: "Daily High / Low temperature & expected AQI",
    today: "Today",
    adviceTitle: "Actionable Health Advice",
    adviceSub: "Precautions based on current air quality",
    adviceLabels: {
      mask: "Mask",
      outdoor: "Outdoor & Exercise",
      sensitive: "Kids, Elderly & Asthma",
      windows: "Home Windows",
    },
    tomTitle: "Tomorrow's AI Forecast",
    tomTag: "Random Forest ML",
    todayAqi: "Today's Estimate",
    tomAqi: "Predicted Tomorrow AQI",
    tomTemp: "Tomorrow's Temp",
    tomRain: "Rain Chance",
    tomGain: (g) => `Model Gain: +${g}%`,
    noTom: "No ML tomorrow forecast for this area yet — check the 7-day and 24-hour forecasts above.",
    stripTitle: "Next 24 Hours Air & Weather",
    now: "Now",
    sensorsTitle: "Nearby Live Sensors (OpenAQ)",
    noSensors: "No active ground sensor found nearby, showing Satellite + AI estimate.",
    kmAway: "km away",
    hrsAgo: "hrs ago",
    rankTitle: "Live Ranking of 20 Sindh Cities",
    rankSub: "Cleanest air at the top — click any city to inspect details",
    trendsTitle: "Historical Air Quality Trends",
    selectCity: "Select City:",
    cleanest24: "Cleanest Hour (Last 24h)",
    peak24: "Peak Pollution (Last 24h)",
    chart72: "Last 72 Hours AQI Trend",
    chart30: "Last 30 Days Daily Average AQI",
    aboutTitle: "About Sindh AirWatch",
    aboutSub: "Fast, accessible air quality monitoring & ML forecasting built for Sindh",
    aboutMissionTitle: "Why Sindh AirWatch?",
    aboutMissionText:
      "Sindh AirWatch brings real-time air quality monitoring, 7-day weather, and next-day AI forecasting to every city and town in Sindh in Urdu, Sindhi, Roman Urdu, and English.",
    aboutDataTitle: "Data & AI Pipeline",
    aboutDataPoints: [
      "OpenAQ live ground-level monitoring sensors (where available)",
      "Open-Meteo real-time satellite air quality and 7-day weather feeds",
      "Custom local Random Forest ML models trained across 20 Sindh cities",
      "US EPA standard PM2.5 to AQI conversion",
    ],
    aboutAccessTitle: "Built for Everyone",
    aboutAccessPoints: [
      "1-click city buttons in Urdu, Sindhi, Roman Urdu & English",
      "Automatic nearest-city detection via browser GPS",
      "Clean, responsive React + FastAPI architecture for instant loading",
    ],
    scaleTitle: "US AQI Color Scale",
    loading: "Loading data...",
    notFound: "Place not found in Sindh. Try one of these suggestions:",
    apiErr: "Cannot connect to backend server. Make sure your Python Uvicorn server is running.",
    gpsErr: "Could not access GPS location. Please select a city manually.",
    footer: "Sindh AirWatch • Open-Meteo + OpenAQ + Local Random Forest ML Models",
    cats: {
      good: {
        label: "Good",
        summary: "Air quality is clean and safe for all outdoor activities.",
        cards: {
          mask: "No mask needed outdoors.",
          outdoor: "Great time for walking, running, and outdoor sports.",
          sensitive: "Completely safe for children, elderly, and asthma patients.",
          windows: "Keep windows open to let fresh air circulate.",
        },
      },
      mod: {
        label: "Moderate",
        summary: "Acceptable air quality; sensitive people should take light care.",
        cards: {
          mask: "Not required for most; light mask helpful on dusty roads.",
          outdoor: "Safe to go outside; keep intense long workouts moderate.",
          sensitive: "People with asthma or allergies should limit long outdoor exposure.",
          windows: "Safe to ventilate during cooler morning or evening hours.",
        },
      },
      usg: {
        label: "Sensitive",
        summary: "Children, elderly, and people with asthma should take precautions.",
        cards: {
          mask: "Sensitive individuals and motorcyclists should wear a mask outdoors.",
          outdoor: "Reduce prolonged or heavy outdoor exertion.",
          sensitive: "Children, elderly, and asthma patients should stay indoors with inhalers handy.",
          windows: "Keep windows mostly closed to block dust and smoke.",
        },
      },
      unh: {
        label: "Unhealthy",
        summary: "Polluted air — everyone should limit exposure outdoors.",
        cards: {
          mask: "Wear an N95 or KN95 mask whenever stepping outside.",
          outdoor: "Postpone outdoor workouts and non-essential walks.",
          sensitive: "Keep children, seniors, and heart/lung patients indoors.",
          windows: "Keep windows and doors tightly shut.",
        },
      },
      vunh: {
        label: "Very Unhealthy",
        summary: "Severe air pollution — avoid unnecessary outdoor trips.",
        cards: {
          mask: "If you must go outside, wear a properly fitted N95 mask.",
          outdoor: "Cancel all outdoor activities and physical exertion.",
          sensitive: "Monitor children, seniors, and respiratory patients closely indoors.",
          windows: "Keep all windows closed and run an air purifier if available.",
        },
      },
      haz: {
        label: "Hazardous",
        summary: "Health emergency: air pollution is at dangerous levels.",
        cards: {
          mask: "Use an N95/P100 respirator only if outdoor travel is unavoidable.",
          outdoor: "Avoid going outdoors completely.",
          sensitive: "Seek medical help immediately if breathing feels difficult.",
          windows: "Seal windows and doors to keep polluted air out.",
        },
      },
    },
  },
};

function getAqiMeta(aqi, lang) {
  const cats = TEXT[lang].cats;
  if (aqi <= 50) return { ...cats.good, bar: "#16a34a", softBg: "#ecfdf3", softText: "#15803d" };
  if (aqi <= 100) return { ...cats.mod, bar: "#ca8a04", softBg: "#fefce8", softText: "#a16207" };
  if (aqi <= 150) return { ...cats.usg, bar: "#ea580c", softBg: "#fff7ed", softText: "#c2410c" };
  if (aqi <= 200) return { ...cats.unh, bar: "#dc2626", softBg: "#fef2f2", softText: "#b91c1c" };
  if (aqi <= 300) return { ...cats.vunh, bar: "#9333ea", softBg: "#faf5ff", softText: "#7e22ce" };
  return { ...cats.haz, bar: "#881337", softBg: "#fff1f2", softText: "#9f1239" };
}

/* Smooth Colored Vector Weather Icons (No Black Windows Emoji Outlines) */
function WeatherIcon({ code = 0, isDay = 1, size = 44 }) {
  const isStorm = code >= 95;
  const isRain = (code >= 51 && code <= 67) || (code >= 80 && code <= 82);
  const isFog = code === 45 || code === 48;
  const isCloudy = code === 3;
  const isPartly = code === 1 || code === 2;

  if (isStorm) {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <path d="M19 40h28a11 11 0 0 0 1-21.95A15 15 0 0 0 19.2 15.5 11.5 11.5 0 0 0 19 40Z" fill="#94a3b8" />
        <path d="M33 38l-6 12h6l-3 10 11-14h-6l4-8h-6Z" fill="#f59e0b" />
      </svg>
    );
  }
  if (isRain) {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <path d="M19 39h28a11 11 0 0 0 1-21.95A15 15 0 0 0 19.2 14.5 11.5 11.5 0 0 0 19 39Z" fill="#cbd5e1" />
        <path d="M23 45l-2 7M33 45l-2 7M43 45l-2 7" stroke="#38bdf8" strokeWidth="3.5" strokeLinecap="round" />
      </svg>
    );
  }
  if (isFog) {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <path d="M19 35h27a10 10 0 0 0 1-19.95A14 14 0 0 0 20 13a10.5 10.5 0 0 0-1 22Z" fill="#cbd5e1" />
        <path d="M15 43h34M20 50h24" stroke="#94a3b8" strokeWidth="3.5" strokeLinecap="round" />
      </svg>
    );
  }
  if (isCloudy) {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <path d="M18 45h29a12 12 0 0 0 1.2-23.94A16 16 0 0 0 17.5 18.5 12.5 12.5 0 0 0 18 45Z" fill="#d8e3ee" />
        <path d="M22 45h24a10 10 0 0 0 1-19.95A13.5 13.5 0 0 0 21.5 23a10.5 10.5 0 0 0 .5 22Z" fill="#e8eff7" />
      </svg>
    );
  }
  if (isPartly) {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
        {isDay ? (
          <circle cx="25" cy="24" r="11" fill="#fbbf24" />
        ) : (
          <path d="M29 14a11 11 0 1 0 9 17 9 9 0 1 1-9-17Z" fill="#93c5fd" />
        )}
        <path d="M22 47h26a10.5 10.5 0 0 0 1-20.95A14 14 0 0 0 22.3 24a10.5 10.5 0 0 0-.3 23Z" fill="#e2eaf4" />
      </svg>
    );
  }
  if (!isDay) {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <path d="M38 14a18 18 0 1 0 12 31.5A14.5 14.5 0 1 1 38 14Z" fill="#f59e0b" />
        <circle cx="46" cy="20" r="2.2" fill="#fcd34d" />
      </svg>
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <circle cx="32" cy="32" r="14" fill="#fbbf24" />
      <circle cx="32" cy="32" r="10.5" fill="#f59e0b" fillOpacity="0.45" />
      <g stroke="#fbbf24" strokeWidth="3.5" strokeLinecap="round">
        <path d="M32 8v6M32 50v6M8 32h6M50 32h6M15 15l4.2 4.2M44.8 44.8L49 49M49 15l-4.2 4.2M19.2 44.8L15 49" />
      </g>
    </svg>
  );
}

function getSkyLabel(code, isDay, aqi, lang) {
  const s = TEXT[lang].sky;
  if (code >= 95) return s.storm;
  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) return s.rain;
  if (code === 45 || code === 48 || aqi >= 160) return s.fog;
  if (code === 3) return s.cloudy;
  if (code === 1 || code === 2) return s.partly;
  return isDay ? s.clearDay : s.clearNight;
}

function formatTemp(valC, unit) {
  if (valC === null || valC === undefined) return "--";
  const v = unit === "F" ? Math.round((valC * 9) / 5 + 32) : Math.round(valC);
  return `${v}°${unit}`;
}

function formatTempShort(valC, unit) {
  if (valC === null || valC === undefined) return "--";
  const v = unit === "F" ? Math.round((valC * 9) / 5 + 32) : Math.round(valC);
  return `${v}°`;
}

function SimpleLineChart({ data, valueKey, labelKey, stroke = "#228b97" }) {
  if (!data || data.length < 2) return null;
  const W = 640;
  const H = 200;
  const pad = 28;
  const vals = data.map((d) => d[valueKey]);
  const minV = Math.max(0, Math.floor(Math.min(...vals) - 10));
  const maxV = Math.ceil(Math.max(...vals) + 10);
  const span = Math.max(1, maxV - minV);

  const pts = data.map((d, i) => {
    const x = pad + (i / (data.length - 1)) * (W - pad * 2);
    const y = H - pad - ((d[valueKey] - minV) / span) * (H - pad * 2);
    return { x, y };
  });

  const linePath = pts
    .map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)},${p.y.toFixed(1)}`)
    .join(" ");
  const areaPath = `${linePath} L${pts[pts.length - 1].x.toFixed(1)},${H - pad} L${pts[0].x.toFixed(1)},${H - pad} Z`;

  return (
    <div className="chart-box">
      <svg viewBox={`0 0 ${W} ${H}`} className="chart-svg">
        <line x1={pad} y1={pad} x2={W - pad} y2={pad} stroke="#dfecee" strokeDasharray="4" />
        <line x1={pad} y1={H / 2} x2={W - pad} y2={H / 2} stroke="#dfecee" strokeDasharray="4" />
        <line x1={pad} y1={H - pad} x2={W - pad} y2={H - pad} stroke="#c8dde0" />
        <text x={4} y={pad + 4} fontSize="11" fill="#6c848d">{maxV}</text>
        <text x={4} y={H / 2 + 4} fontSize="11" fill="#6c848d">{Math.round((minV + maxV) / 2)}</text>
        <text x={4} y={H - pad + 4} fontSize="11" fill="#6c848d">{minV}</text>
        <path d={areaPath} fill={stroke} fillOpacity="0.14" />
        <path d={linePath} fill="none" stroke={stroke} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <div className="chart-footer" dir="ltr">
        <span>{data[0][labelKey]}</span>
        <span>{data[Math.floor(data.length / 2)][labelKey]}</span>
        <span>{data[data.length - 1][labelKey]}</span>
      </div>
    </div>
  );
}

export default function App() {
  const [lang, setLang] = useState("ur");
  const [unit, setUnit] = useState("C");
  const [tab, setTab] = useState("live");
  const [query, setQuery] = useState("Karachi");
  const [activeCity, setActiveCity] = useState("Karachi");
  const [suggestions, setSuggestions] = useState([]);
  const [showSug, setShowSug] = useState(false);
  const [trendRange, setTrendRange] = useState("24h");
  const [alertsOn, setAlertsOn] = useState(
    typeof Notification !== "undefined" && Notification.permission === "granted"
  );

  const [placeData, setPlaceData] = useState(null);
  const [loadingPlace, setLoadingPlace] = useState(true);
  const [placeErr, setPlaceErr] = useState("");

  const [ranking, setRanking] = useState([]);
  const [loadingRank, setLoadingRank] = useState(false);

  const [trendCity, setTrendCity] = useState("Karachi");
  const [trendData, setTrendData] = useState(null);
  const [loadingTrend, setLoadingTrend] = useState(false);

  const t = TEXT[lang];
  const cur = placeData?.current;
  const heroMeta = cur ? getAqiMeta(cur.aqi, lang) : null;
  const tom = placeData?.tomorrow;
  const nowHour =
    placeData?.hourly_24h?.find((h) => h.is_now) || placeData?.hourly_24h?.[0] || null;
  const isDay =
    cur?.is_day !== undefined && cur?.is_day !== null
      ? cur.is_day === 1
      : nowHour
      ? nowHour.is_day === 1
      : 1;
  const wCode =
    cur?.weather_code !== undefined && cur?.weather_code !== null
      ? cur.weather_code
      : nowHour
      ? nowHour.weather_code
      : 0;

  useEffect(() => {
    document.documentElement.dir = t.rtl ? "rtl" : "ltr";
    document.documentElement.lang = lang === "ru" ? "en" : lang;
    document.body.classList.toggle("rtl", t.rtl);
  }, [lang, t.rtl]);

  function getAlertInfo(c) {
    if (!c) return null;
    const aqi = Number(c.aqi || 0);
    const temp = Number(c.temp ?? 0);
    if (aqi >= 151) {
      return {
        level: "danger",
        title: lang===`ur`?`شدید فضائی آلودگی کا الرٹ (AQI ${Math.round(aqi)})`:lang===`sd`?`شديد فضائي گدلاڻ جو الرٽ (AQI ${Math.round(aqi)})`:lang===`ru`?`Shadeed Fazaai Aaloodgi Alert (AQI ${Math.round(aqi)})`:`Severe Air Quality Alert (AQI ${Math.round(aqi)})`,
        students: lang===`ur`?`باہر کھیل اور بریک سے گریز کریں۔ باہر N95/KN95 ماسک پہنیں۔`:lang===`sd`?`ٻاهر راند روند کان پاسو ڪريو. ٻاهر N95/KN95 ماسڪ پائين.`:lang===`ru`?`Bahar khel aur recess se guraiz karein. Bahar N95/KN95 mask pehnein.`:`Avoid outdoor sports and recess. Wear an N95/KN95 mask outside.`,
        asthma: lang===`ur`?`انہیلر تیار رکھیں، کھڑکیاں بند کر کے گھر کے اندر رہیں۔`:lang===`sd`?`انهيلر تيار رکو، دريون بند ڪري گهر اندر رهو.`:lang===`ru`?`Inhaler tayyar rakhein, khirkiyan band kar ke ghar ke andar rahein.`:`Keep inhalers ready, stay indoors with windows closed.`,
      };
    }
    if (aqi >= 101) {
      return {
        level: "warn",
        title: lang==='ur'?`\u062d\u0633\u0627\u0633 \u0627\u0641\u0631\u0627\u062f \u06a9\u06d2 \u0644\u06cc\u06d2 \u063a\u06cc\u0631 \u0635\u062d\u062a \u0628\u062e\u0634 \u06c1\u0648\u0627 (AQI ${Math.round(aqi)})`:lang==='sd'?`\u062d\u0633\u0627\u0633 \u0645\u0627\u06bb\u0647\u0646 \u0644\u0627\u0621\u0650 \u063a\u064a\u0631 \u0635\u062d\u062a\u0645\u0646\u062f \u0647\u0648\u0627 (AQI ${Math.round(aqi)})`:lang==='ru'?`Hasaas Afraad ke liye Kharab Hawa (AQI ${Math.round(aqi)})`:`Unhealthy Air for Sensitive Groups (AQI ${Math.round(aqi)})`,
        students: lang==='ur'?'\u0628\u0627\u06c1\u0631 \u0628\u06be\u0627\u0631\u06cc \u06a9\u06be\u06cc\u0644 \u0627\u0648\u0631 \u0635\u0628\u062d/\u0634\u0627\u0645 \u06a9\u06cc \u0633\u0631\u06af\u0631\u0645\u06cc \u06a9\u0645 \u06a9\u0631\u06cc\u06ba\u06d4':lang==='sd'?'\u067b\u0627\u0647\u0631 \u0648\u068c\u064a\u06aa \u0631\u0627\u0646\u062f \u0631\u0648\u0646\u062f \u06fd \u0635\u0628\u062d/\u0634\u0627\u0645 \u062c\u064a \u0633\u0631\u06af\u0631\u0645\u064a \u06af\u0647\u067d \u06aa\u0631\u064a\u0648.':lang==='ru'?'Bahar bhari khel aur subah/shaam bahar nikalna kam karein.':'Limit heavy outdoor play and morning/evening exposure.',
        asthma: lang==='ur'?'\u062d\u0633\u0627\u0633 \u0627\u0641\u0631\u0627\u062f \u0627\u0648\u0631 \u062f\u0645\u06c1 \u06a9\u06d2 \u0645\u0631\u06cc\u0636 \u0628\u0627\u06c1\u0631 \u0645\u0627\u0633\u06a9 \u067e\u06c1\u0646\u06cc\u06ba\u06d4':lang==='sd'?'\u062d\u0633\u0627\u0633 \u0645\u0627\u06bb\u0647\u0648 \u06fd \u062f\u0645\u064a \u062c\u0627 \u0645\u0631\u064a\u0636 \u067b\u0627\u0647\u0631 \u0645\u0627\u0633\u06aa \u067e\u0627\u0626\u064a\u0646.':lang==='ru'?'Hasaas afraad aur asthma ke mareez bahar mask pehnein.':'Sensitive groups and asthma patients should wear a mask outdoors.',
      };
    }
    if (temp >= 40) {
      return {
        level: "heat",
        title: lang===`ur`?`شدید گرمی (ہیٹ ویو) کا الرٹ (${Math.round(temp)}°C)`:lang===`sd`?`شديد گرمي (هيٽ ويو) جو الرٽ (${Math.round(temp)}°C)`:lang===`ru`?`Shadeed Garmi (Heatwave) Alert (${Math.round(temp)}°C)`:`Extreme Heatwave Alert (${Math.round(temp)}°C)`,
        students: lang===`ur`?`پانی زیادہ پیئیں، صبح 11 سے شام 4 بجے تک دھوپ سے بچیں۔`:lang===`sd`?`پاڻي وڌيڪ پيئو، صبح 11 کان شام 4 تائين اس کان بچو.`:lang===`ru`?`Paani zyada piyen, subah 11 se shaam 4 baje tak dhoop se bachein.`:`Stay hydrated, avoid direct sun between 11 AM and 4 PM.`,
        asthma: lang===`ur`?`ٹھنڈی سایہ دار جگہ پر آرام کریں اور بار بار پانی/ORS پیئیں۔`:lang===`sd`?`ٿڌي ڇانو ۾ آرام ڪريو ۽ بار بار پاڻي/ORS پيئو.`:lang===`ru`?`Thandi saya-daar jagah par aaram karein aur bar bar paani/ORS piyen.`:`Rest in cool shaded areas and drink ORS/water frequently.`,
      };
    }
    return null;
  }

  async function enableAlerts() {
    if (typeof Notification === "undefined") {
      alert("Browser notifications not supported on this device.");
      return;
    }
    const perm = await Notification.requestPermission();
    if (perm === "granted") {
      setAlertsOn(true);
      const info = getAlertInfo(placeData?.current);
      new Notification(info ? info.title : "Sindh AirWatch Alerts Active", {
        body: info
          ? `${placeData?.place?.name}: ${info.students}`
          : `You will be notified if AQI or heat reaches unsafe levels in ${activeCity}.`,
      });
    }
  }

  async function loadPlace(qText, coords = null) {
    setLoadingPlace(true);
    setPlaceErr("");
    try {
      const url = coords
        ? `${API_BASE}/api/place?lat=${coords.lat}&lon=${coords.lon}&name=${encodeURIComponent(
            coords.name
          )}&district=${encodeURIComponent(coords.district || "Sindh")}`
        : `${API_BASE}/api/place?q=${encodeURIComponent(qText)}`;
      const res = await fetch(url);
      if (!res.ok) throw new Error("API error");
      const json = await res.json();
      setPlaceData(json);
      if (json.found && json.place?.name) {
        setActiveCity(json.place.name);
      }
    } catch {
      setPlaceErr(t.apiErr);
    } finally {
      setLoadingPlace(false);
    }
  }

  async function loadRanking() {
    if (ranking.length > 0) return;
    setLoadingRank(true);
    try {
      const res = await fetch(`${API_BASE}/api/ranking`);
      const json = await res.json();
      setRanking(json.rows || []);
    } catch {
      setRanking([]);
    } finally {
      setLoadingRank(false);
    }
  }

  async function loadTrends(cityName) {
    setLoadingTrend(true);
    try {
      const res = await fetch(
        `${API_BASE}/api/trends?city=${encodeURIComponent(cityName)}`
      );
      const json = await res.json();
      setTrendData(json);
    } catch {
      setTrendData(null);
    } finally {
      setLoadingTrend(false);
    }
  }

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          loadPlace("My Location", {
            lat: pos.coords.latitude,
            lon: pos.coords.longitude,
            name: "My Location",
            district: "Auto GPS",
          });
        },
        () => loadPlace("Karachi"),
        { enableHighAccuracy: false, timeout: 5000 }
      );
    } else {
      loadPlace("Karachi");
    }
  }, []);

  useEffect(() => {
    if (tab === "ranking") loadRanking();
    if (tab === "trends") loadTrends(trendCity);
  }, [tab, trendCity]);

  async function handleQueryChange(val) {
    setQuery(val);
    if (val.trim().length < 2) {
      setSuggestions([]);
      setShowSug(false);
      return;
    }
    try {
      const res = await fetch(
        `${API_BASE}/api/suggest?q=${encodeURIComponent(val.trim())}`
      );
      const json = await res.json();
      setSuggestions(json.results || []);
      setShowSug((json.results || []).length > 0);
    } catch {
      setSuggestions([]);
      setShowSug(false);
    }
  }

  function pickSuggestion(item) {
    setQuery(item.name);
    setActiveCity(item.name);
    setShowSug(false);
    setTab("live");
    loadPlace(item.name, item);
  }

  function handleSearch(e) {
    e.preventDefault();
    setShowSug(false);
    const cleaned = query.trim();
    if (!cleaned) return;
    setTab("live");
    loadPlace(cleaned);
  }

  function pickCity(cityKey) {
    setQuery(cityKey);
    setActiveCity(cityKey);
    setShowSug(false);
    setTab("live");
    loadPlace(cityKey);
  }

  function handleGPS() {
    if (!navigator.geolocation) {
      setPlaceErr(t.gpsErr);
      return;
    }
    setLoadingPlace(true);
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const { latitude, longitude } = pos.coords;
          const res = await fetch(
            `${API_BASE}/api/nearest?lat=${latitude}&lon=${longitude}`
          );
          const json = await res.json();
          const city = json.city || "Karachi";
          const label = `GPS (${city})`;
          setQuery(label);
          setActiveCity(label);
          setTab("live");
          loadPlace(label, {
            lat: latitude,
            lon: longitude,
            name: label,
            district: `${city} Area`,
          });
        } catch {
          setLoadingPlace(false);
          setPlaceErr(t.gpsErr);
        }
      },
      () => {
        setLoadingPlace(false);
        setPlaceErr(t.gpsErr);
      }
    );
  }

  return (
    <div className="app-shell">
      {/* Clean Topbar (WeatherNow Style) */}
      <header className="topbar">
        <div>
          <div className="brand-title">{t.brand}</div>
          <div className="brand-sub">{t.sub}</div>
        </div>

        <form className="search-form" onSubmit={handleSearch}>
          <div className="search-wrap">
            <input
              className="search-input"
              value={query}
              onChange={(e) => handleQueryChange(e.target.value)}
              placeholder={t.placeholder}
            />
            {showSug && suggestions.length > 0 && (
              <div className="suggest-dropdown">
                {suggestions.map((item, idx) => (
                  <button
                    key={idx}
                    type="button"
                    className="suggest-item"
                    onClick={() => pickSuggestion(item)}
                  >
                    <strong>{item.name}</strong>
                    <span className="suggest-dist">{item.district}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
          <button type="submit" className="btn-search">
            {t.search}
          </button>
          <button type="button" className="btn-gps" onClick={handleGPS} title="Use GPS">
            {t.gps}
          </button>
        </form>

        <button
          type="button"
          className="unit-btn"
          onClick={() => setUnit(unit === "C" ? "F" : "C")}
        >
          {lang === "ur" ? `\u00b0${unit === "C" ? "F" : "C"} \u0645\u06cc\u06ba \u062f\u06cc\u06a9\u06be\u06cc\u06ba` : lang === "sd" ? `\u00b0${unit === "C" ? "F" : "C"} \u06fe \u068f\u0633\u0648` : lang === "ru" ? `\u00b0${unit === "C" ? "F" : "C"} mein dekhein` : `Switch to \u00b0${unit === "C" ? "F" : "C"}`}
        </button>
      </header>

      {/* Compact Tabs + Language Switcher */}
      <div className="controls-row">
        <nav className="tabs-bar">
          <button
            className={`tab-btn ${tab === "live" ? "active" : ""}`}
            onClick={() => setTab("live")}
          >
            {t.tabLive}
          </button>
          <button
            className={`tab-btn ${tab === "ranking" ? "active" : ""}`}
            onClick={() => setTab("ranking")}
          >
            {t.tabRank}
          </button>
          <button
            className={`tab-btn ${tab === "trends" ? "active" : ""}`}
            onClick={() => setTab("trends")}
          >
            {t.tabTrends}
          </button>
          <button
            className={`tab-btn ${tab === "about" ? "active" : ""}`}
            onClick={() => setTab("about")}
          >
            {t.tabAbout}
          </button>
        </nav>

        <div className="lang-switcher">
          {[
            { code: "en", label: "EN" },
            { code: "ru", label: "Roman" },
            { code: "ur", label: "اردو" },
            { code: "sd", label: "سنڌي" },
          ].map((item) => (
            <button
              key={item.code}
              className={`lang-btn ${lang === item.code ? "active" : ""}`}
              onClick={() => setLang(item.code)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Scrollbar-Free City Pills */}
      <div className="city-pills">
        {QUICK_CITIES.map((c) => (
          <button
            key={c.key}
            type="button"
            className={`city-pill ${
              activeCity.toLowerCase() === c.key.toLowerCase() ? "active" : ""
            }`}
            onClick={() => pickCity(c.key)}
          >
            {c[lang]}
          </button>
        ))}
      </div>

      {/* TAB 1: LIVE & FORECAST */}
      {tab === "live" && (
        <>
          {placeErr && <div className="error-box">{placeErr}</div>}

          {loadingPlace && (
            <div className="loader-box">
              <div className="spinner" />
              <div>{t.loading}</div>
            </div>
          )}

          {!loadingPlace && !placeErr && placeData && !placeData.found && (
            <div className="empty-box">
              <div>{t.notFound}</div>
              <div className="suggest-row" style={{ justifyContent: "center" }}>
                {(placeData.suggestions || []).map((s) => (
                  <button
                    key={s}
                    className="suggest-chip"
                    onClick={() => pickCity(s)}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {!loadingPlace && !placeErr && placeData?.found && cur && heroMeta && (
            <>
              {/* Alert Banner */}
              {(() => {
                const alertInfo = getAlertInfo(cur);
                if (!alertInfo) return null;
                return (
                  <div className="alert-wrap">
                    <div className={`alert-banner ${alertInfo.level}`}>
                      <div>
                        <div className="alert-title">
                          {alertInfo.title} — {placeData.place.name}
                        </div>
                        <div>
                          <strong>{lang==="ur"?"\u0637\u0644\u0628\u0627\u0621:":lang==="sd"?"\u0634\u0627\u06af\u0631\u062f:":"Students:"}</strong> {alertInfo.students}
                        </div>
                        <div>
                          <strong>{lang==="ur"?"\u062f\u0645\u06c1 / \u062d\u0633\u0627\u0633 \u0627\u0641\u0631\u0627\u062f:":lang==="sd"?"\u062f\u0645\u0648 / \u062d\u0633\u0627\u0633 \u0645\u0627\u06bb\u0647\u0648:":"Asthma / Sensitive:"}</strong> {alertInfo.asthma}
                        </div>
                      </div>
                      <button
                        type="button"
                        className="alert-toggle-btn"
                        onClick={enableAlerts}
                      >
                        {alertsOn ? (lang === "ur" ? "\u0627\u0644\u0631\u0679\u0633 \u0641\u0639\u0627\u0644" : lang === "sd" ? "\u0627\u0644\u0631\u067d\u0633 \u0641\u0639\u0627\u0644" : "Alerts Active") : (lang === "ur" ? "\u0627\u0644\u0631\u0679\u0633 \u0622\u0646 \u06a9\u0631\u06cc\u06ba" : lang === "sd" ? "\u0627\u0644\u0631\u067d\u0633 \u0622\u0646 \u06aa\u0631\u064a\u0648" : "Enable Alerts")}
                      </button>
                    </div>
                  </div>
                );
              })()}

              {/* Clean Hero Card */}
              <section className="hero-card">
                <div>
                  <div className="hero-city">{placeData.place.name}</div>
                  <div className="hero-cond">
                    {getSkyLabel(wCode, isDay, cur.aqi, lang)}
                  </div>
                  <div className="hero-temp">{formatTemp(cur.temp, unit)}</div>
                  <div className="hero-meta">
                    <span>
                      {placeData.place.district} • {t.updated}: {placeData.stamp}
                    </span>
                    <span className="source-pill">
                      {cur.source_type === "ground"
                        ? t.groundSrc(cur.sensor_count)
                        : t.modelSrc}
                    </span>
                  </div>
                </div>

                <div className="hero-center">
                  <WeatherIcon code={wCode} isDay={isDay} size={78} />
                  <div
                    className="hero-aqi-pill"
                    style={{
                      background: heroMeta.softBg,
                      color: heroMeta.softText,
                    }}
                  >
                    <span
                      className="aqi-dot"
                      style={{ background: heroMeta.bar }}
                    />
                    <span>AQI {cur.aqi}</span>
                    <span>•</span>
                    <span>{heroMeta.label}</span>
                  </div>
                  <div className="hero-aqi-sub">PM2.5: {cur.pm25} µg/m³</div>
                </div>

                <div className="hero-right">
                  <div className="hero-stat-row">
                    <span className="hero-stat-label">{t.wind}</span>
                    <span className="hero-stat-val">
                      <span dir="ltr" style={{display:"inline-block"}}>{cur.wind !== null ? `${cur.wind} km/h` : "--"}</span>
                    </span>
                  </div>
                  <div className="hero-stat-row">
                    <span className="hero-stat-label">{t.hum}</span>
                    <span className="hero-stat-val">
                      {cur.hum !== null ? `${cur.hum}%` : "--"}
                    </span>
                  </div>
                  <div className="hero-stat-row">
                    <span className="hero-stat-label">{t.feels}</span>
                    <span className="hero-stat-val">
                      {formatTemp(cur.feels, unit)}
                    </span>
                  </div>
                  <div className="hero-stat-row">
                    <span className="hero-stat-label">{t.rain}</span>
                    <span className="hero-stat-val">
                      {cur.rain !== null ? `${cur.rain}%` : "--"}
                    </span>
                  </div>
                </div>
              </section>

              {/* 7-Day Horizontal Forecast Strip */}
              {placeData.daily_7d?.length > 0 && (
                <>
                  <div className="section-head">
                    <div className="section-title">{t.forecast7Title}</div>
                    <div className="section-sub">{t.forecast7Sub}</div>
                  </div>
                  <div className="forecast-7d-grid">
                    {placeData.daily_7d.map((d, idx) => {
                      const dMeta =
                        d.aqi !== null && d.aqi !== undefined
                          ? getAqiMeta(d.aqi, lang)
                          : null;
                      return (
                        <div
                          key={d.date}
                          className={`day-card ${idx === 0 ? "today" : ""}`}
                        >
                          <div className="day-name">
                            {idx === 0 ? t.today : (({ur:{Mon:"\u067e\u06cc\u0631",Tue:"\u0645\u0646\u06af\u0644",Wed:"\u0628\u062f\u06be",Thu:"\u062c\u0645\u0639\u0631\u0627\u062a",Fri:"\u062c\u0645\u0639\u06c1",Sat:"\u06c1\u0641\u062a\u06c1",Sun:"\u0627\u062a\u0648\u0627\u0631"},sd:{Mon:"\u0633\u0648\u0645\u0631",Tue:"\u0627\u06b1\u0627\u0631\u0648",Wed:"\u0627\u0631\u0628\u0639",Thu:"\u062e\u0645\u064a\u0633",Fri:"\u062c\u0645\u0639\u0648",Sat:"\u0687\u0646\u0687\u0631",Sun:"\u0622\u0686\u0631"},ru:{Mon:"Peer",Tue:"Mangal",Wed:"Budh",Thu:"Jumerat",Fri:"Jumma",Sat:"Hafta",Sun:"Itwar"}}[lang]||{})[d.day] || d.day)}
                          </div>
                          <WeatherIcon code={d.weather_code} isDay={1} size={40} />
                          <div className="day-temps" dir="ltr">
                            <span className="day-max">
                              {formatTempShort(d.temp_max, unit)}
                            </span>
                            <span className="day-min">
                              {formatTempShort(d.temp_min, unit)}
                            </span>
                          </div>
                          {dMeta && (
                            <div
                              className="day-aqi-badge"
                              style={{
                                background: dMeta.softBg,
                                color: dMeta.softText,
                              }}
                            >
                              <span
                                className="aqi-dot"
                                style={{ background: dMeta.bar }}
                              />
                              <span>AQI {d.aqi}</span>
                            </div>
                          )}
                          {d.rain !== null && d.rain > 0 && (
                            <div className="day-rain">{d.rain}% rain</div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </>
              )}

              {/* Next 24 Hours Air & Weather Strip */}
              {placeData.hourly_24h?.length > 0 && (
                <section className="card">
                  <div className="card-header">
                    <div className="card-title">{t.stripTitle}</div>
                    <button
                      type="button"
                      className="alert-toggle-btn"
                      onClick={enableAlerts}
                    >
                      {alertsOn ? (lang === "ur" ? "\u0627\u0644\u0631\u0679\u0633 \u0641\u0639\u0627\u0644" : lang === "sd" ? "\u0627\u0644\u0631\u067d\u0633 \u0641\u0639\u0627\u0644" : "Alerts Active") : (lang === "ur" ? "\u0627\u0644\u0631\u0679\u0633 \u0622\u0646 \u06a9\u0631\u06cc\u06ba" : lang === "sd" ? "\u0627\u0644\u0631\u067d\u0633 \u0622\u0646 \u06aa\u0631\u064a\u0648" : "Enable Alerts")}
                    </button>
                  </div>

                  {(() => {
                    const list = placeData.hourly_24h || [];
                    const crit = list.filter(
                      (x) =>
                        x.aqi >= 101 ||
                        (x.temp !== null && x.temp >= 40) ||
                        (x.wind !== null && x.wind >= 35)
                    );
                    const maxAqi = Math.max(...list.map((x) => x.aqi || 0));
                    const maxTemp = Math.max(
                      ...list.map((x) => (x.temp !== null ? x.temp : -99))
                    );
                    return crit.length > 0 ? (
                      <div
                        style={{
                          marginBottom: 12,
                          padding: "10px 14px",
                          borderRadius: 12,
                          background: "#fff8f0",
                          color: "#9a3412",
                          fontSize: "0.84rem",
                        }}
                      >
                        <strong>Critical Hours ({crit.length}h):</strong>{" "}
                        {crit
                          .slice(0, 6)
                          .map((x) => x.time)
                          .join(", ")}
                        {crit.length > 6 ? "..." : ""} • Peak AQI {maxAqi}
                        {maxTemp > -50 ? ` • Max ${formatTemp(maxTemp, unit)}` : ""}
                      </div>
                    ) : (
                      <div
                        style={{
                          marginBottom: 12,
                          padding: "9px 14px",
                          borderRadius: 12,
                          background: "#ecfdf3",
                          color: "#15803d",
                          fontSize: "0.84rem",
                        }}
                      >
                        {lang === "ur" ? "\u0627\u06af\u0644\u06d2 24 \u06af\u06be\u0646\u0679\u06d2 \u0635\u0627\u0641 \u06c1\u06cc\u06ba: \u0634\u062f\u06cc\u062f \u0627\u0633\u0645\u0648\u06af\u060c \u06c1\u06cc\u0679 \u0648\u06cc\u0648 \u06cc\u0627 \u062a\u06cc\u0632 \u06c1\u0648\u0627 \u06a9\u0627 \u0627\u0645\u06a9\u0627\u0646 \u0646\u06c1\u06cc\u06ba\u06d4" : lang === "sd" ? "\u0627\u064a\u0646\u062f\u0699 24 \u06aa\u0644\u0627\u06aa \u0635\u0627\u0641 \u0622\u0647\u0646: \u0634\u062f\u064a\u062f \u0627\u0633\u0645\u0648\u06af\u060c \u06af\u0631\u0645\u064a \u064a\u0627 \u062a\u064a\u0632 \u0647\u0648\u0627 \u062c\u0648 \u0627\u0645\u06aa\u0627\u0646 \u0646\u0627\u0647\u064a." : lang === "ru" ? "Agle 24 ghante saaf hain: Shadeed smog, garmi ya tez hawa ka khatra nahi." : "Next 24h Clear: No severe smog, heatwave, or high-wind hours expected."}
                      </div>
                    );
                  })()}

                  <div className="strip-scroll">
                    {placeData.hourly_24h.map((h, i) => {
                      const meta = getAqiMeta(h.aqi, lang);
                      return (
                        <div
                          key={i}
                          className={`strip-item ${h.is_now ? "is-now" : ""}`}
                        >
                          <div className="strip-time">
                            {h.is_now ? t.now : h.time}
                          </div>
                          <WeatherIcon
                            code={h.weather_code}
                            isDay={h.is_day}
                            size={28}
                          />
                          <div
                            className="strip-aqi"
                            style={{
                              background: meta.softBg,
                              color: meta.softText,
                            }}
                          >
                            {h.aqi}
                          </div>
                          <div className="strip-temp">
                            {formatTemp(h.temp, unit)}
                          </div>
                          <div className="strip-wind">
                            <span dir="ltr" style={{display:"inline-block"}}>{h.wind !== null ? `${h.wind} km/h` : ""}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </section>
              )}

              {/* Health Advice Cards */}
              <section className="card">
                <div className="card-header">
                  <div>
                    <div className="card-title">{t.adviceTitle}</div>
                    <div className="card-sub">{heroMeta.summary}</div>
                  </div>
                </div>
                <div className="advice-grid">
                  <div className="advice-card">
                    <div className="advice-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 10c0-1.5 3.5-3 8-3s8 1.5 8 3v3c0 3-3.5 5-8 5s-8-2-8-5v-3z"/><path d="M4 11H2m20 0h-2"/></svg></div>
                    <div>
                      <div className="advice-card-title">
                        {t.adviceLabels.mask}
                      </div>
                      <div className="advice-card-text">
                        {heroMeta.cards.mask}
                      </div>
                    </div>
                  </div>
                  <div className="advice-card">
                    <div className="advice-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32l1.41-1.41"/></svg></div>
                    <div>
                      <div className="advice-card-title">
                        {t.adviceLabels.outdoor}
                      </div>
                      <div className="advice-card-text">
                        {heroMeta.cards.outdoor}
                      </div>
                    </div>
                  </div>
                  <div className="advice-card">
                    <div className="advice-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 21s-7-4.5-9-9a5.5 5.5 0 019-4.5A5.5 5.5 0 0121 12c-2 4.5-9 9-9 9z"/></svg></div>
                    <div>
                      <div className="advice-card-title">
                        {t.adviceLabels.sensitive}
                      </div>
                      <div className="advice-card-text">
                        {heroMeta.cards.sensitive}
                      </div>
                    </div>
                  </div>
                  <div className="advice-card">
                    <div className="advice-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="4" y="4" width="16" height="16" rx="2"/><path d="M12 4v16M4 12h16"/></svg></div>
                    <div>
                      <div className="advice-card-title">
                        {t.adviceLabels.windows}
                      </div>
                      <div className="advice-card-text">
                        {heroMeta.cards.windows}
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* Tomorrow AI Forecast */}
              <section className="card">
                <div className="card-header">
                  <div>
                    <div className="card-title">{t.tomTitle}</div>
                    {typeof tom?.gain === "number" && (
                      <div className="card-sub">{t.tomGain(tom.gain)}</div>
                    )}
                  </div>
                  {tom && <span className="ml-tag">{t.tomTag}</span>}
                </div>

                {tom ? (
                  <div className="tom-grid">
                    <div className="tom-box">
                      <div className="tom-meta">{t.tomAqi}</div>
                      <div
                        className="tom-aqi"
                        style={{
                          color: getAqiMeta(tom.tomorrow_aqi, lang).bar,
                        }}
                      >
                        {tom.tomorrow_aqi}
                      </div>
                      <div className="tom-meta">
                        {getAqiMeta(tom.tomorrow_aqi, lang).label}
                      </div>
                    </div>

                    <div className="tom-box">
                      <div className="tom-meta">{t.todayAqi}</div>
                      <div
                        className="tom-aqi"
                        style={{ color: getAqiMeta(tom.today_aqi, lang).bar }}
                      >
                        {tom.today_aqi}
                      </div>
                      <div className="tom-meta">{tom.city}</div>
                    </div>

                    <div className="tom-box">
                      <div className="tom-meta">{t.tomTemp}</div>
                      <div className="tom-aqi" style={{ fontSize: "1.4rem" }}>
                        {formatTempShort(tom.temp_max, unit)} /{" "}
                        {formatTemp(tom.temp_min, unit)}
                      </div>
                      <div className="tom-meta">
                        {t.tomRain}: {tom.rain ?? 0}%
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="card-sub">{t.noTom}</div>
                )}
              </section>

              {/* Nearby Live Sensors */}
              <section className="card">
                <div className="card-header">
                  <div className="card-title">
                    {t.sensorsTitle} ({placeData.sensors?.length || 0})
                  </div>
                </div>
                {placeData.sensors?.length > 0 ? (
                  <div className="sensor-list">
                    {placeData.sensors.map((s, idx) => (
                      <div key={idx} className="sensor-item">
                        <div>
                          <div className="sensor-name">{s.name}</div>
                          <div className="sensor-meta">
                            PM2.5: {s.pm25} • {s.distance_km} {t.kmAway} •{" "}
                            {s.age_hours} {t.hrsAgo}
                          </div>
                        </div>
                        <div
                          className="sensor-aqi-pill"
                          style={{ background: getAqiMeta(s.aqi, lang).bar }}
                        >
                          {s.aqi}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="card-sub">{t.noSensors}</div>
                )}
              </section>
            </>
          )}
        </>
      )}

      {/* TAB 2: SINDH RANKING */}
      {tab === "ranking" && (
        <section className="card">
          <div className="card-header">
            <div>
              <div className="card-title">{t.rankTitle}</div>
              <div className="card-sub">{t.rankSub}</div>
            </div>
          </div>

          {loadingRank ? (
            <div className="loader-box" style={{ boxShadow: "none" }}>
              <div className="spinner" />
              <div>{t.loading}</div>
            </div>
          ) : (
            <div className="rank-list">
              {ranking.map((r, idx) => {
                const meta = getAqiMeta(r.aqi, lang);
                const pct = Math.min(100, Math.round((r.aqi / 250) * 100));
                return (
                  <div
                    key={r.city}
                    className="rank-row"
                    onClick={() => pickCity(r.city)}
                  >
                    <div className="rank-num">#{idx + 1}</div>
                    <div className="rank-city">{r.city}</div>
                    <div className="rank-bar-wrap">
                      <div
                        className="rank-bar"
                        style={{ width: `${pct}%`, background: meta.bar }}
                      />
                    </div>
                    <div className="rank-temp">{formatTemp(r.temp, unit)}</div>
                    <div className="rank-aqi" style={{ background: meta.bar }}>
                      {r.aqi}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      )}

      {/* TAB 3: TRENDS */}
      {tab === "trends" && (
        <section className="card">
          <div className="card-header">
            <div className="card-title">{t.trendsTitle}</div>
          </div>

          <div className="trends-controls">
            <label htmlFor="trend-city-select">{t.selectCity}</label>
            <select
              id="trend-city-select"
              className="city-select"
              value={trendCity}
              onChange={(e) => setTrendCity(e.target.value)}
            >
              {QUICK_CITIES.map((c) => (
                <option key={c.key} value={c.key}>
                  {c[lang]} ({c.key})
                </option>
              ))}
            </select>
          </div>

          {loadingTrend && (
            <div className="loader-box" style={{ boxShadow: "none" }}>
              <div className="spinner" />
              <div>{t.loading}</div>
            </div>
          )}

          {!loadingTrend && trendData?.ok && (
            <>
              <div className="stat-row">
                {trendData.cleanest && (
                  <div className="stat-card">
                    <div className="tom-meta">{t.cleanest24}</div>
                    <div
                      className="tom-aqi"
                      style={{
                        color: getAqiMeta(trendData.cleanest.aqi, lang).bar,
                      }}
                    >
                      AQI {trendData.cleanest.aqi}
                    </div>
                    <div className="tom-meta">{trendData.cleanest.time}</div>
                  </div>
                )}
                {trendData.peak && (
                  <div className="stat-card">
                    <div className="tom-meta">{t.peak24}</div>
                    <div
                      className="tom-aqi"
                      style={{
                        color: getAqiMeta(trendData.peak.aqi, lang).bar,
                      }}
                    >
                      AQI {trendData.peak.aqi}
                    </div>
                    <div className="tom-meta">{trendData.peak.time}</div>
                  </div>
                )}
              </div>

              {(() => {
                const series =
                  trendRange === "24h"
                    ? (trendData.hourly_72h || []).slice(-24)
                    : trendRange === "7d"
                    ? (trendData.daily_30d || []).slice(-7)
                    : trendData.daily_30d || [];
                const lKey = trendRange === "24h" ? "time" : "date";
                const mid = Math.floor(series.length / 2);
                const avg = (arr) =>
                  arr.length
                    ? arr.reduce((sum, x) => sum + Number(x.aqi || 0), 0) /
                      arr.length
                    : 0;
                const diff =
                  series.length >= 4
                    ? Math.round(avg(series.slice(mid)) - avg(series.slice(0, mid)))
                    : 0;
                const status =
                  diff <= -5
                    ? {
                        txt: `Improving (-${Math.abs(diff)} AQI)`,
                        bg: "#ecfdf3",
                        col: "#15803d",
                      }
                    : diff >= 5
                    ? {
                        txt: `Worsening (+${diff} AQI)`,
                        bg: "#fef2f2",
                        col: "#b91c1c",
                      }
                    : {
                        txt: "Stable Trend",
                        bg: "#eff6ff",
                        col: "#1e40af",
                      };

                return (
                  <div className="card" style={{ boxShadow: "none", marginTop: 0 }}>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        flexWrap: "wrap",
                        gap: 8,
                        marginBottom: 12,
                      }}
                    >
                      <div style={{ display: "flex", gap: 6 }}>
                        {[
                          ["24h", "24-Hour"],
                          ["7d", "7-Day"],
                          ["30d", "Monthly (30d)"],
                        ].map(([k, lbl]) => (
                          <button
                            key={k}
                            type="button"
                            onClick={() => setTrendRange(k)}
                            className={`city-pill ${trendRange === k ? "active" : ""}`}
                          >
                            {lbl}
                          </button>
                        ))}
                      </div>
                      <span
                        style={{
                          padding: "5px 11px",
                          borderRadius: 999,
                          background: status.bg,
                          color: status.col,
                          fontSize: "0.82rem",
                          fontWeight: 600,
                        }}
                      >
                        {status.txt}
                      </span>
                    </div>
                    <SimpleLineChart
                      data={series}
                      valueKey="aqi"
                      labelKey={lKey}
                      stroke={diff >= 5 ? "#ea580c" : "#228b97"}
                    />
                  </div>
                );
              })()}

              <div className="card" style={{ boxShadow: "none" }}>
                <div className="card-title" style={{ marginBottom: 10 }}>
                  {t.chart72}
                </div>
                <SimpleLineChart
                  data={trendData.hourly_72h}
                  valueKey="aqi"
                  labelKey="time"
                  stroke="#228b97"
                />
              </div>

              <div className="card" style={{ boxShadow: "none" }}>
                <div className="card-title" style={{ marginBottom: 10 }}>
                  {t.chart30}
                </div>
                <SimpleLineChart
                  data={trendData.daily_30d}
                  valueKey="aqi"
                  labelKey="date"
                  stroke="#0284c7"
                />
              </div>
            </>
          )}
        </section>
      )}

      {/* TAB 4: ABOUT */}
      {tab === "about" && (
        <section className="card">
          <div className="card-header">
            <div>
              <div className="card-title">{t.aboutTitle}</div>
              <div className="card-sub">{t.aboutSub}</div>
            </div>
          </div>

          <div className="about-grid">
            <div className="about-box">
              <h3>{t.aboutMissionTitle}</h3>
              <p>{t.aboutMissionText}</p>
            </div>
            <div className="about-box">
              <h3>{t.aboutDataTitle}</h3>
              <ul>
                {t.aboutDataPoints.map((pt, i) => (
                  <li key={i}>{pt}</li>
                ))}
              </ul>
            </div>
            <div className="about-box">
              <h3>{t.aboutAccessTitle}</h3>
              <ul>
                {t.aboutAccessPoints.map((pt, i) => (
                  <li key={i}>{pt}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="card-title" style={{ marginBottom: 10 }}>
            {t.scaleTitle}
          </div>
          <div className="scale-list">
            {AQI_SCALE.map((row) => (
              <div key={row.key} className="scale-row">
                <span className="scale-badge" style={{ background: row.color }}>
                  {row.range}
                </span>
                <span className="scale-name">{t.cats[row.key].label}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      <footer className="footer">
        <div>{t.footer}</div>
        <div style={{ marginTop: 6 }}>
          Developed by{" "}
          <a
            href="https://www.linkedin.com/in/kamran-ali-jarwar-1860a1391"
            target="_blank"
            rel="noopener noreferrer"
            style={{ textDecoration: "underline", color: "inherit", fontWeight: 600 }}
          >
            Kamran Ali Jarwar
          </a>
        </div>
      </footer>
    </div>
  );
}