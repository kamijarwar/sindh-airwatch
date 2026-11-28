import { useEffect, useState } from "react";

const API_BASE = import.meta.env.VITE_API_BASE || "http://127.0.0.1:8000";

const QUICK_CITIES = [
  { key: "Karachi", ur: "┌⌐╪▒╪º┌å█î", sd: "┌¬╪▒╪º┌å┘è", ru: "Karachi", en: "Karachi" },
  { key: "Hyderabad", ur: "╪¡█î╪»╪▒╪ó╪¿╪º╪»", sd: "╪¡┘è╪»╪▒╪ó╪¿╪º╪»", ru: "Hyderabad", en: "Hyderabad" },
  { key: "Sukkur", ur: "╪│┌⌐┌╛╪▒", sd: "╪│┌⌐╪▒", ru: "Sukkur", en: "Sukkur" },
  { key: "Larkana", ur: "┘ä╪º┌æ┌⌐╪º┘å█ü", sd: "┘ä╪º┌Ö┌¬╪º┌╗┘ê", ru: "Larkana", en: "Larkana" },
  { key: "Mirpur Khas", ur: "┘à█î╪▒┘╛┘ê╪▒ ╪«╪º╪╡", sd: "┘à┘è╪▒┘╛┘ê╪▒╪«╪º╪╡", ru: "Mirpur Khas", en: "Mirpur Khas" },
  { key: "Nawabshah", ur: "┘å┘ê╪º╪¿╪┤╪º█ü", sd: "┘å┘ê╪º╪¿╪┤╪º┘ç┘ç", ru: "Nawabshah", en: "Nawabshah" },
  { key: "Jacobabad", ur: "╪¼█î┌⌐╪¿ ╪ó╪¿╪º╪»", sd: "╪¼┘è┌¬╪¿ ╪ó╪¿╪º╪»", ru: "Jacobabad", en: "Jacobabad" },
  { key: "Khairpur", ur: "╪«█î╪▒┘╛┘ê╪▒", sd: "╪«┘è╪▒┘╛┘ê╪▒", ru: "Khairpur", en: "Khairpur" },
  { key: "Dadu", ur: "╪»╪º╪»┘ê", sd: "╪»╪º╪»┘ê", ru: "Dadu", en: "Dadu" },
  { key: "Thatta", ur: "┘╣┌╛┘╣┌╛█ü", sd: "┘║┘╜┘ê", ru: "Thatta", en: "Thatta" },
  { key: "Badin", ur: "╪¿╪»█î┘å", sd: "╪¿╪»┘è┘å", ru: "Badin", en: "Badin" },
  { key: "Sanghar", ur: "╪│╪º┘å┌»┌╛┌æ", sd: "╪│╪º┘å┌»┘ç┌Ö", ru: "Sanghar", en: "Sanghar" },
  { key: "Shikarpur", ur: "╪┤┌⌐╪º╪▒┘╛┘ê╪▒", sd: "╪┤┌¬╪º╪▒┘╛┘ê╪▒", ru: "Shikarpur", en: "Shikarpur" },
  { key: "Ghotki", ur: "┌»┌╛┘ê┘╣┌⌐█î", sd: "┌»┘ç┘ê┘╜┌¬┘è", ru: "Ghotki", en: "Ghotki" },
  { key: "Jamshoro", ur: "╪¼╪º┘à╪┤┘ê╪▒┘ê", sd: "┌ä╪º┘à╪┤┘ê╪▒┘ê", ru: "Jamshoro", en: "Jamshoro" },
  { key: "Umerkot", ur: "╪╣┘à╪▒┌⌐┘ê┘╣", sd: "╪╣┘à╪▒┌¬┘ê┘╜", ru: "Umerkot", en: "Umerkot" },
  { key: "Mithi", ur: "┘à┘╣┌╛█î", sd: "┘à┘║┘è", ru: "Mithi", en: "Mithi" },
  { key: "Tando Allahyar", ur: "┘╣┘å┌ê┘ê ╪º┘ä┘ä█ü █î╪º╪▒", sd: "┘╜┘å┌è┘ê ╪º┘ä┘ç┘è╪º╪▒", ru: "Tando Allahyar", en: "Tando Allahyar" },
];

const AQI_SCALE = [
  { key: "good", range: "0 ΓÇô 50", color: "#16a34a" },
  { key: "mod", range: "51 ΓÇô 100", color: "#ca8a04" },
  { key: "usg", range: "101 ΓÇô 150", color: "#ea580c" },
  { key: "unh", range: "151 ΓÇô 200", color: "#dc2626" },
  { key: "vunh", range: "201 ΓÇô 300", color: "#9333ea" },
  { key: "haz", range: "301+", color: "#881337" },
];

const STARS = [
  { top: "14%", left: "12%", delay: "0s" },
  { top: "24%", left: "26%", delay: "0.9s" },
  { top: "10%", left: "44%", delay: "1.6s" },
  { top: "28%", left: "58%", delay: "0.4s" },
  { top: "16%", left: "72%", delay: "2.1s" },
  { top: "36%", left: "84%", delay: "1.2s" },
  { top: "40%", left: "18%", delay: "2.4s" },
  { top: "18%", left: "90%", delay: "0.7s" },
];

const GLOBAL_STARS = [
  { top: "6%", left: "8%", delay: "0.2s" },
  { top: "12%", left: "92%", delay: "1.1s" },
  { top: "22%", left: "4%", delay: "1.8s" },
  { top: "30%", left: "95%", delay: "0.5s" },
  { top: "48%", left: "6%", delay: "2.2s" },
  { top: "55%", left: "93%", delay: "1.4s" },
  { top: "72%", left: "9%", delay: "0.8s" },
  { top: "80%", left: "91%", delay: "2.6s" },
];

const RAIN_DROPS = [
  { left: "10%", delay: "0s" },
  { left: "20%", delay: "0.35s" },
  { left: "32%", delay: "0.7s" },
  { left: "45%", delay: "0.15s" },
  { left: "57%", delay: "0.55s" },
  { left: "68%", delay: "0.85s" },
  { left: "79%", delay: "0.25s" },
  { left: "90%", delay: "0.6s" },
];

const TEXT = {
  ur: {
    rtl: true,
    brand: "╪│┘å╪»┌╛ ╪º█î╪ª╪▒ ┘ê╪º┌å",
    sub: "╪│┘å╪»┌╛ ╪¿┌╛╪▒ ┌⌐█î ┘ä╪º╪ª█î┘ê █ü┘ê╪º ╪º┘ê╪▒ AI ┘╛█î╪┤┘å ┌»┘ê╪ª█î",
    placeholder: "╪│┘å╪»┌╛ ┌⌐╪º ┌⌐┘ê╪ª█î ╪┤█ü╪▒ █î╪º ╪╣┘ä╪º┘é█ü ┘ä┌⌐┌╛█î┌║ (┘à╪½┘ä╪º┘ï ┌⌐╪▒╪º┌å█î╪î ┌⌐┘ä┘ü┘╣┘å╪î ┘å┘ê╪º╪¿╪┤╪º█ü)...",
    search: "╪¬┘ä╪º╪┤ ┌⌐╪▒█î┌║",
    gps: "≡ƒôì ┘à█î╪▒█î ┘ä┘ê┌⌐█î╪┤┘å",
    quickLabel: "╪º█î┌⌐ ┌⌐┘ä┌⌐ ┘à█î┌║ ╪º┘╛┘å╪º ╪┤█ü╪▒ ┘à┘å╪¬╪«╪¿ ┌⌐╪▒█î┌║:",
    tabLive: "┘ä╪º╪ª█î┘ê ╪º┘ê╪▒ ┘╛█î╪┤┘å ┌»┘ê╪ª█î",
    tabRank: "╪│┘å╪»┌╛ ╪▒█î┘å┌⌐┘å┌» (20 ╪┤█ü╪▒)",
    tabTrends: "╪¬╪º╪▒█î╪«█î ╪▒╪¼╪¡╪º┘å",
    tabAbout: "█ü┘à╪º╪▒█Æ ╪¿╪º╪▒█Æ ┘à█î┌║",
    updated: "╪¬╪º╪▓█ü ╪¬╪▒█î┘å",
    groundSrc: (n) => `┘ä╪º╪ª█î┘ê ┌»╪▒╪º╪ñ┘å┌ê ╪│█î┘å╪│╪▒╪▓ (${n})`,
    modelSrc: "╪│█î┘╣┘ä╪º╪ª┘╣ + AI ┘à╪º┌ê┘ä",
    sky: {
      clearDay: "╪╡╪º┘ü ╪»┌╛┘ê┘╛",
      clearNight: "╪╡╪º┘ü ╪▒╪º╪¬",
      partly: "╪¼╪▓┘ê█î ╪¿╪º╪»┘ä",
      cloudy: "╪¿╪º╪»┘ä ┌å┌╛╪º╪ª█Æ █ü┘ê╪ª█Æ",
      fog: "╪»┌╛┘å╪» / ╪º╪│┘à┘ê┌»",
      rain: "╪¿╪º╪▒╪┤",
      storm: "╪ó┘å╪»┌╛█î ╪º┘ê╪▒ ┌»╪▒╪¼ ┌å┘à┌⌐",
    },
    temp: "╪»╪▒╪¼█ü ╪¡╪▒╪º╪▒╪¬",
    feels: "┘à╪¡╪│┘ê╪│ ┌»╪▒┘à█î",
    hum: "┘å┘à█î",
    wind: "█ü┘ê╪º ┌⌐█î ╪▒┘ü╪¬╪º╪▒",
    rain: "╪¿╪º╪▒╪┤ ┌⌐╪º ╪º┘à┌⌐╪º┘å",
    adviceTitle: "╪╡╪¡╪¬ ┌⌐█Æ ┘ä█î█Æ ╪º┘ä┌» ╪º┘ä┌» █ü╪»╪º█î╪º╪¬",
    adviceSub: "┘à┘ê╪¼┘ê╪»█ü █ü┘ê╪º ┌⌐█Æ ┘à╪╣█î╪º╪▒ ┌⌐█Æ ┘à╪╖╪º╪¿┘é ╪º╪¡╪¬█î╪º╪╖█î ╪¬╪»╪º╪¿█î╪▒",
    adviceLabels: {
      mask: "┘à╪º╪│┌⌐",
      outdoor: "╪¿╪º█ü╪▒ ╪¼╪º┘å╪º / ┘ê╪▒╪▓╪┤",
      sensitive: "╪¿┌å█Æ╪î ╪¿╪▓╪▒┌» ╪º┘ê╪▒ ╪»┘à█ü",
      windows: "┌»┌╛╪▒ ┌⌐█î ┌⌐┌╛┌æ┌⌐█î╪º┌║",
    },
    tomTitle: "┌⌐┘ä ┌⌐█î AI ┘╛█î╪┤┘å ┌»┘ê╪ª█î",
    tomTag: "Random Forest ML",
    todayAqi: "╪ó╪¼ ┌⌐╪º ╪¬╪«┘à█î┘å█ü",
    tomAqi: "┌⌐┘ä ┌⌐╪º ┘à╪¬┘ê┘é╪╣ AQI",
    tomTemp: "┌⌐┘ä ┌⌐╪º ╪»╪▒╪¼█ü ╪¡╪▒╪º╪▒╪¬",
    tomRain: "┌⌐┘ä ╪¿╪º╪▒╪┤",
    tomGain: (g) => `┘à╪º┌ê┘ä ╪¿█ü╪¬╪▒█î: +${g}%`,
    noTom: "╪º╪│ ╪╣┘ä╪º┘é█Æ ┌⌐█Æ ┘ä█î█Æ ┌⌐┘ä ┌⌐█î AI ┘╛█î╪┤┘å ┌»┘ê╪ª█î ╪º╪¿┌╛█î ╪»╪│╪¬█î╪º╪¿ ┘å█ü█î┌║ ΓÇö ╪º┘ê┘╛╪▒ 24 ┌»┌╛┘å┘╣█Æ ┌⌐█î ┘╛┘╣█î ╪»█î┌⌐┌╛█î┌║█ö",
    stripTitle: "╪º┌»┘ä█Æ 24 ┌»┌╛┘å┘╣┘ê┌║ ┌⌐█î █ü┘ê╪º ╪º┘ê╪▒ ┘à┘ê╪│┘à",
    now: "╪º╪¿┌╛█î",
    sensorsTitle: "┘é╪▒█î╪¿█î ┘ä╪º╪ª█î┘ê ╪│█î┘å╪│╪▒╪▓ (OpenAQ)",
    noSensors: "╪º╪│ ╪╣┘ä╪º┘é█Æ ┌⌐█Æ ┘é╪▒█î╪¿ ┌⌐┘ê╪ª█î ┘ü╪╣╪º┘ä ┌»╪▒╪º╪ñ┘å┌ê ╪│█î┘å╪│╪▒ ┘å█ü█î┌║ ┘à┘ä╪º╪î ╪º╪│ ┘ä█î█Æ AI/╪│█î┘╣┘ä╪º╪ª┘╣ ┌ê█î┘╣╪º ╪»┌⌐┌╛╪º█î╪º ╪¼╪º ╪▒█ü╪º █ü█Æ█ö",
    kmAway: "┌⌐┘ä┘ê┘à█î┘╣╪▒ ╪»┘ê╪▒",
    hrsAgo: "┌»┌╛┘å┘╣█Æ ┘╛█ü┘ä█Æ",
    rankTitle: "╪│┘å╪»┌╛ ┌⌐█Æ 20 ╪┤█ü╪▒┘ê┌║ ┌⌐█î ╪¬╪º╪▓█ü ╪▒█î┘å┌⌐┘å┌»",
    rankSub: "╪│╪¿ ╪│█Æ ╪╡╪º┘ü █ü┘ê╪º ╪º┘ê┘╛╪▒ █ü█Æ ΓÇö ╪¬┘ü╪╡█î┘ä ╪»█î┌⌐┌╛┘å█Æ ┌⌐█Æ ┘ä█î█Æ ┌⌐╪│█î ╪¿┌╛█î ╪┤█ü╪▒ ┘╛╪▒ ┌⌐┘ä┌⌐ ┌⌐╪▒█î┌║",
    trendsTitle: "█ü┘ê╪º ┌⌐█Æ ┘à╪╣█î╪º╪▒ ┌⌐╪º ╪▒╪¼╪¡╪º┘å",
    selectCity: "╪┤█ü╪▒ ┘à┘å╪¬╪«╪¿ ┌⌐╪▒█î┌║:",
    cleanest24: "┌»╪▓╪┤╪¬█ü 24 ┌»┌╛┘å┘╣█Æ ┘à█î┌║ ╪│╪¿ ╪│█Æ ╪╡╪º┘ü ┘ê┘é╪¬",
    peak24: "┌»╪▓╪┤╪¬█ü 24 ┌»┌╛┘å┘╣█Æ ┘à█î┌║ ╪│╪¿ ╪│█Æ ╪▓█î╪º╪»█ü ╪ó┘ä┘ê╪»┌»█î",
    chart72: "┌»╪▓╪┤╪¬█ü 72 ┌»┌╛┘å┘╣┘ê┌║ ┌⌐╪º AQI ┌»╪▒╪º┘ü",
    chart30: "┌»╪▓╪┤╪¬█ü 30 ╪»┘å┘ê┌║ ┌⌐╪º ╪▒┘ê╪▓╪º┘å█ü ╪º┘ê╪│╪╖ AQI",
    aboutTitle: "╪│┘å╪»┌╛ ╪º█î╪ª╪▒ ┘ê╪º┌å ┌⌐█Æ ╪¿╪º╪▒█Æ ┘à█î┌║",
    aboutSub: "╪│┘å╪»┌╛ ┌⌐█Æ ╪┤█ü╪▒█î┘ê┌║ ┌⌐█Æ ┘ä█î█Æ ╪¬█î╪▓╪î ╪│╪º╪»█ü ╪º┘ê╪▒ ┘é╪º╪¿┘ä┘É ╪º╪╣╪¬┘à╪º╪» ┘ü╪╢╪º╪ª█î ╪ó┘ä┘ê╪»┌»█î ┘à╪º┘å█î┘╣╪▒┘å┌»",
    aboutMissionTitle: "█î█ü ╪º█î┘╛ ┌⌐█î┘ê┌║ ╪¿┘å╪º╪ª█î ┌»╪ª█î╪ƒ",
    aboutMissionText:
      "╪│┘å╪»┌╛ ╪º█î╪ª╪▒ ┘ê╪º┌å ┌⌐╪º ┘à┘é╪╡╪» ╪│┘å╪»┌╛ ┌⌐█Æ █ü╪▒ ╪┤█ü╪▒ ╪º┘ê╪▒ ╪╣┘ä╪º┘é█Æ ┌⌐█Æ ┘ä┘ê┌»┘ê┌║ ┌⌐┘ê ╪º╪▒╪»┘ê╪î ╪│┘å╪»┌╛█î╪î ╪▒┘ê┘à┘å ╪º╪▒╪»┘ê ╪º┘ê╪▒ ╪º┘å┌»┘ä╪┤ ┘à█î┌║ █ü┘ê╪º ┌⌐█Æ ┘à╪╣█î╪º╪▒ ╪º┘ê╪▒ ╪º┌»┘ä█Æ ╪»┘å ┌⌐█î AI ┘╛█î╪┤┘å ┌»┘ê╪ª█î ╪ó╪│╪º┘å█î ╪│█Æ ┘ü╪▒╪º█ü┘à ┌⌐╪▒┘å╪º █ü█Æ ╪¬╪º┌⌐█ü █ü╪▒ ┌⌐┘ê╪ª█î ╪¿╪▒┘ê┘é╪¬ ╪º┘╛┘å█î ╪╡╪¡╪¬ ┌⌐█î ╪¡┘ü╪º╪╕╪¬ ┌⌐╪▒ ╪│┌⌐█Æ█ö",
    aboutDataTitle: "┌ê█î┘╣╪º ╪º┘ê╪▒ AI ┘à╪º┌ê┘ä╪▓",
    aboutDataPoints: [
      "OpenAQ ┘ä╪º╪ª█î┘ê ┌»╪▒╪º╪ñ┘å┌ê ╪│█î┘å╪│╪▒╪▓ (╪¼█ü╪º┌║ ╪»╪│╪¬█î╪º╪¿ █ü┘ê┌║)",
      "Open-Meteo ╪│█î┘╣┘ä╪º╪ª┘╣ ╪º┘ê╪▒ ┘à┘ê╪│┘à ┌⌐╪º ┘ä╪º╪ª█î┘ê ┌ê█î┘╣╪º",
      "╪│┘å╪»┌╛ ┌⌐█Æ 20 ╪┤█ü╪▒┘ê┌║ ┌⌐█Æ ┘ä█î█Æ ┘à┘é╪º┘à█î Random Forest ML ┘à╪º┌ê┘ä╪▓",
      "US EPA ┘à╪╣█î╪º╪▒ ┌⌐█Æ ┘à╪╖╪º╪¿┘é PM2.5 ╪│█Æ AQI ╪¡╪│╪º╪¿",
    ],
    aboutAccessTitle: "╪│╪¿ ┌⌐█Æ ┘ä█î█Æ ╪ó╪│╪º┘å ╪º╪│╪¬╪╣┘à╪º┘ä",
    aboutAccessPoints: [
      "╪º█î┌⌐ ┌⌐┘ä┌⌐ ┘à█î┌║ ╪│┘å╪»┌╛ ┌⌐█Æ ╪¿┌æ█Æ ╪┤█ü╪▒┘ê┌║ ┌⌐╪º ╪º┘å╪¬╪«╪º╪¿",
      "GPS ┌⌐█Æ ╪░╪▒█î╪╣█Æ ┘é╪▒█î╪¿█î ╪┤█ü╪▒ ┌⌐█î ╪«┘ê╪»┌⌐╪º╪▒ ╪┤┘å╪º╪«╪¬",
      "┌å╪º╪▒ ╪▓╪¿╪º┘å┘ê┌║ (╪º╪▒╪»┘ê╪î ╪│┘å╪»┌╛█î╪î ╪▒┘ê┘à┘å ╪º╪▒╪»┘ê╪î ╪º┘å┌»┘ä╪┤) ┘à█î┌║ ┘à┌⌐┘à┘ä ╪│█ü┘ê┘ä╪¬",
    ],
    scaleTitle: "US AQI ┌⌐█Æ ╪▒┘å┌»┘ê┌║ ┌⌐╪º ┌å╪º╪▒┘╣",
    loading: "┌ê█î┘╣╪º ┘ä┘ê┌ê █ü┘ê ╪▒█ü╪º █ü█Æ...",
    notFound: "█î█ü ╪¼┌»█ü ╪│┘å╪»┌╛ ┘à█î┌║ ┘å█ü█î┌║ ┘à┘ä█î█ö ┘å█î┌å█Æ ╪»█î█Æ ┌»╪ª█Æ ┘à╪┤┘ê╪▒█Æ ╪ó╪▓┘à╪º╪ª█î┌║:",
    apiErr: "╪¿█î┌⌐ ╪º█î┘å┌ê ╪│╪▒┘ê╪▒ ╪│█Æ ╪▒╪º╪¿╪╖█ü ┘å█ü█î┌║ █ü┘ê ╪│┌⌐╪º█ö ┌å█î┌⌐ ┌⌐╪▒█î┌║ ┌⌐█ü Python ┘ê╪º┘ä╪º CMD ┌⌐┌╛┘ä╪º █ü┘ê╪º █ü█Æ█ö",
    gpsErr: "┘ä┘ê┌⌐█î╪┤┘å ╪¡╪º╪╡┘ä ┘å█ü█î┌║ █ü┘ê ╪│┌⌐█î╪î ╪¿╪▒╪º█ü┘É ┌⌐╪▒┘à ╪º┘╛┘å╪º ╪┤█ü╪▒ ╪«┘ê╪» ┘à┘å╪¬╪«╪¿ ┌⌐╪▒█î┌║█ö",
    footer: "Sindh AirWatch ΓÇó Open-Meteo + OpenAQ + ┘à┘é╪º┘à█î Random Forest ML ┘à╪º┌ê┘ä╪▓",
    cats: {
      good: {
        label: "╪¿█ü╪¬╪▒█î┘å (╪╡╪º┘ü █ü┘ê╪º)",
        summary: "█ü┘ê╪º ╪¿╪º┘ä┌⌐┘ä ╪╡╪º┘ü █ü█Æ ΓÇö ╪¿╪º█ü╪▒ ┌⌐█î ╪¬┘à╪º┘à ╪│╪▒┌»╪▒┘à█î╪º┌║ ┘à╪¡┘ü┘ê╪╕ █ü█î┌║█ö",
        cards: {
          mask: "┘à╪º╪│┌⌐ ┘╛█ü┘å┘å█Æ ┌⌐█î ╪╢╪▒┘ê╪▒╪¬ ┘å█ü█î┌║█ö",
          outdoor: "┘ê╪º┌⌐╪î ╪»┘ê┌æ ╪º┘ê╪▒ ┌⌐┌╛█î┘ä ┌⌐┘ê╪» ┌⌐█Æ ┘ä█î█Æ ╪¿█ü╪¬╪▒█î┘å ┘ê┘é╪¬ █ü█Æ█ö",
          sensitive: "╪¿┌å┘ê┌║╪î ╪¿╪▓╪▒┌»┘ê┌║ ╪º┘ê╪▒ ╪│╪º┘å╪│ ┌⌐█Æ ┘à╪▒█î╪╢┘ê┌║ ┌⌐█Æ ┘ä█î█Æ ┘à┌⌐┘à┘ä ┘à╪¡┘ü┘ê╪╕█ö",
          windows: "╪¬╪º╪▓█ü █ü┘ê╪º ┌⌐█Æ ┘ä█î█Æ ┌»┌╛╪▒ ┌⌐█î ┌⌐┌╛┌æ┌⌐█î╪º┌║ ┌⌐┌╛┘ä█î ╪▒┌⌐┌╛█î┌║█ö",
        },
      },
      mod: {
        label: "┘à┘å╪º╪│╪¿",
        summary: "╪╣╪º┘à ┘ä┘ê┌»┘ê┌║ ┌⌐█Æ ┘ä█î█Æ █ü┘ê╪º ┘╣┌╛█î┌⌐ █ü█Æ╪î ╪¡╪│╪º╪│ ╪º┘ü╪▒╪º╪» █ü┘ä┌⌐█î ╪º╪¡╪¬█î╪º╪╖ ┌⌐╪▒█î┌║█ö",
        cards: {
          mask: "╪╣╪º┘à ╪º┘ü╪▒╪º╪» ┌⌐┘ê ╪╢╪▒┘ê╪▒╪¬ ┘å█ü█î┌║╪¢ ╪»┌╛┘ê┘ä ┘ê╪º┘ä█î ╪│┌æ┌⌐ ┘╛╪▒ █ü┘ä┌⌐╪º ┘à╪º╪│┌⌐ ┘à┘ü█î╪» █ü█Æ█ö",
          outdoor: "╪¿╪º█ü╪▒ ╪¼╪º ╪│┌⌐╪¬█Æ █ü█î┌║╪î ┘ä█î┌⌐┘å ╪▓█î╪º╪»█ü ┘ä┘à╪¿█î ╪│╪«╪¬ ┘ê╪▒╪▓╪┤ ╪│█Æ ┌»╪▒█î╪▓ ┌⌐╪▒█î┌║█ö",
          sensitive: "╪»┘à█Æ █î╪º ╪º┘ä╪▒╪¼█î ┌⌐█Æ ┘à╪▒█î╪╢ ╪¿╪º█ü╪▒ ╪▓█î╪º╪»█ü ╪»█î╪▒ ╪▒█ü┘å█Æ ┘à█î┌║ ╪º╪¡╪¬█î╪º╪╖ ┌⌐╪▒█î┌║█ö",
          windows: "╪╡╪¿╪¡ ╪º┘ê╪▒ ╪┤╪º┘à ┌⌐█Æ ┘ê┘é╪¬ ┌⌐┌╛┌æ┌⌐█î╪º┌║ ┌⌐┌╛┘ê┘ä█î ╪¼╪º ╪│┌⌐╪¬█î █ü█î┌║█ö",
        },
      },
      usg: {
        label: "╪¡╪│╪º╪│ ╪º┘ü╪▒╪º╪» ┌⌐█Æ ┘ä█î█Æ ┘å┘é╪╡╪º┘å ╪»█ü",
        summary: "╪¿┌å┘ê┌║╪î ╪¿╪▓╪▒┌»┘ê┌║ ╪º┘ê╪▒ ╪│╪º┘å╪│ ┌⌐█Æ ┘à╪▒█î╪╢┘ê┌║ ┌⌐┘ê ╪º╪¡╪¬█î╪º╪╖ ┌⌐█î ╪╢╪▒┘ê╪▒╪¬ █ü█Æ█ö",
        cards: {
          mask: "╪¡╪│╪º╪│ ╪º┘ü╪▒╪º╪» ╪º┘ê╪▒ ┘à┘ê┘╣╪▒ ╪│╪º╪ª█î┌⌐┘ä ╪│┘ê╪º╪▒ ╪¿╪º█ü╪▒ ┘à╪º╪│┌⌐ ╪╢╪▒┘ê╪▒ ┘╛█ü┘å█î┌║█ö",
          outdoor: "╪¿╪º█ü╪▒ ╪▓█î╪º╪»█ü ┘à╪¡┘å╪¬ ┘ê╪º┘ä█î ┘ê╪▒╪▓╪┤ ╪º┘ê╪▒ ┌⌐┌╛█î┘ä ┌⌐┘à ┌⌐╪▒█î┌║█ö",
          sensitive: "╪¿┌å█Æ╪î ╪¿╪▓╪▒┌» ╪º┘ê╪▒ ╪»┘à█Æ ┌⌐█Æ ┘à╪▒█î╪╢ ╪º┘å█ü█î┘ä╪▒ ╪│╪º╪¬┌╛ ╪▒┌⌐┌╛█î┌║ ╪º┘ê╪▒ ╪º┘å╪»╪▒ ╪▒█ü█î┌║█ö",
          windows: "┌»╪▒╪» ╪º┘ê╪▒ ╪»┌╛┘ê█î┌║ ╪│█Æ ╪¿┌å┘å█Æ ┌⌐█Æ ┘ä█î█Æ ┌⌐┌╛┌æ┌⌐█î╪º┌║ ╪▓█î╪º╪»█ü ╪¬╪▒ ╪¿┘å╪» ╪▒┌⌐┌╛█î┌║█ö",
        },
      },
      unh: {
        label: "╪║█î╪▒ ╪╡╪¡╪¬ ╪¿╪«╪┤",
        summary: "█ü┘ê╪º ╪ó┘ä┘ê╪»█ü █ü█Æ ΓÇö █ü╪▒ ╪┤╪«╪╡ ┌⌐┘ê ╪¿╪º█ü╪▒ ┘å┌⌐┘ä╪¬█Æ ┘ê┘é╪¬ ╪º╪¡╪¬█î╪º╪╖ ┌⌐╪▒┘å█î ┌å╪º█ü█î█Æ█ö",
        cards: {
          mask: "╪¿╪º█ü╪▒ ┘å┌⌐┘ä╪¬█Æ ┘ê┘é╪¬ N95 █î╪º KN95 ┘à╪º╪│┌⌐ ┘ä╪º╪▓┘à█î ┘╛█ü┘å█î┌║█ö",
          outdoor: "╪¿╪º█ü╪▒ ┌⌐█î ┘ê╪▒╪▓╪┤ ╪º┘ê╪▒ ╪║█î╪▒ ╪╢╪▒┘ê╪▒█î ┌å█ü┘ä ┘é╪»┘à█î ┘à┘ä╪¬┘ê█î ┌⌐╪▒ ╪»█î┌║█ö",
          sensitive: "╪¿┌å┘ê┌║╪î ╪¿╪▓╪▒┌»┘ê┌║ ╪º┘ê╪▒ ╪»┘ä/┘╛┌╛█î┘╛┌╛┌æ┘ê┌║ ┌⌐█Æ ┘à╪▒█î╪╢┘ê┌║ ┌⌐┘ê ┌»┌╛╪▒ ┌⌐█Æ ╪º┘å╪»╪▒ ╪▒┌⌐┌╛█î┌║█ö",
          windows: "┌⌐┌╛┌æ┌⌐█î╪º┌║ ╪º┘ê╪▒ ╪»╪▒┘ê╪º╪▓█Æ ╪º┌å┌╛█î ╪╖╪▒╪¡ ╪¿┘å╪» ╪▒┌⌐┌╛█î┌║█ö",
        },
      },
      vunh: {
        label: "╪º┘å╪¬█ü╪º╪ª█î ╪║█î╪▒ ╪╡╪¡╪¬ ╪¿╪«╪┤",
        summary: "█ü┘ê╪º ╪┤╪»█î╪» ╪ó┘ä┘ê╪»█ü █ü█Æ ΓÇö ╪║█î╪▒ ╪╢╪▒┘ê╪▒█î ┌»┌╛╪▒ ╪│█Æ ╪¿╪º█ü╪▒ ┘å█ü ┘å┌⌐┘ä█î┌║█ö",
        cards: {
          mask: "╪º┘å╪¬█ü╪º╪ª█î ┘à╪¼╪¿┘ê╪▒█î ┘à█î┌║ ╪¿╪º█ü╪▒ ┘å┌⌐┘ä█î┌║ ╪¬┘ê ┘ü┘╣ N95 ┘à╪º╪│┌⌐ ┘╛█ü┘å█î┌║█ö",
          outdoor: "█ü╪▒ ┘é╪│┘à ┌⌐█î ╪¿█î╪▒┘ê┘å█î ╪│╪▒┌»╪▒┘à█î ╪º┘ê╪▒ ┌⌐┌╛█î┘ä ┌⌐┘ê╪» ┘à┌⌐┘à┘ä ╪¿┘å╪» ╪▒┌⌐┌╛█î┌║█ö",
          sensitive: "╪¿┌å┘ê┌║╪î ╪¿╪▓╪▒┌»┘ê┌║ ╪º┘ê╪▒ ┘à╪▒█î╪╢┘ê┌║ ┘╛╪▒ ╪«╪º╪╡ ┘å╪╕╪▒ ╪▒┌⌐┌╛█î┌║ ╪º┘ê╪▒ ╪¿╪º█ü╪▒ ┘å█ü ╪¼╪º┘å█Æ ╪»█î┌║█ö",
          windows: "┌⌐┌╛┌æ┌⌐█î╪º┌║ ┘à┌⌐┘à┘ä ╪¿┘å╪» ╪▒┌⌐┌╛█î┌║ ╪º┘ê╪▒ ┘à┘à┌⌐┘å █ü┘ê ╪¬┘ê ╪º█î╪ª╪▒ ┘╛█î┘ê╪▒█î┘ü╪º╪ª╪▒ ┌å┘ä╪º╪ª█î┌║█ö",
        },
      },
      haz: {
        label: "╪«╪╖╪▒┘å╪º┌⌐",
        summary: "█ü┘å┌»╪º┘à█î ╪¡╪º┘ä╪¬: ┘ü╪╢╪º ╪«╪╖╪▒┘å╪º┌⌐ ╪¡╪» ╪¬┌⌐ ╪ó┘ä┘ê╪»█ü █ü█Æ█ö",
        cards: {
          mask: "┌⌐╪│█î ╪¿┌╛█î ╪╡┘ê╪▒╪¬ ┘à█î┌║ ╪¿╪º█ü╪▒ ╪¼╪º┘å╪º ┘╛┌æ█Æ ╪¬┘ê ╪╡╪▒┘ü N95/P100 ┘à╪º╪│┌⌐ ┘╛█ü┘å█î┌║█ö",
          outdoor: "╪¿╪º█ü╪▒ ┘å┌⌐┘ä┘å╪º ┘à┌⌐┘à┘ä ╪╖┘ê╪▒ ┘╛╪▒ ╪¬╪▒┌⌐ ┌⌐╪▒ ╪»█î┌║█ö",
          sensitive: "╪│╪º┘å╪│ ┘à█î┌║ ╪¬┌⌐┘ä█î┘ü █ü┘ê ╪¬┘ê ┘ü┘ê╪▒█î ┌ê╪º┌⌐┘╣╪▒ ╪│█Æ ╪▒╪¼┘ê╪╣ ┌⌐╪▒█î┌║█ö",
          windows: "╪¬┘à╪º┘à ┌⌐┌╛┌æ┌⌐█î╪º┌║ ╪º┘ê╪▒ ╪»╪▒┘ê╪º╪▓█Æ ╪│█î┘ä ╪¿┘å╪» ╪▒┌⌐┌╛█î┌║█ö",
        },
      },
    },
  },
  sd: {
    rtl: true,
    brand: "╪│┘å┌î ╪º┘è╪ª╪▒ ┘ê╪º┌å",
    sub: "╪│┘å┌î ╪¼┘è ┘ä╪º╪ª┘è┘ê ┘ç┘ê╪º █╜ AI ╪º┌│┌¬┘┐┘è",
    placeholder: "╪│┘å┌î ╪¼┘ê ┌¬┘ê ╪┤┘ç╪▒ ┘è╪º ╪╣┘ä╪º╪ª┘é┘ê ┘ä┌⌐┘ê (┘à╪½╪º┘ä: ┌¬╪▒╪º┌å┘è╪î ╪¡┘è╪»╪▒╪ó╪¿╪º╪»╪î ┘å┘ê╪º╪¿╪┤╪º┘ç┘ç)...",
    search: "┌│┘ê┘ä┘è┘ê",
    gps: "≡ƒôì ┘à┘å┘ç┘å╪¼┘è ┘ä┘ê┌¬┘è╪┤┘å",
    quickLabel: "┘ç┌¬ ┌¬┘ä┌¬ █╛ ┘╛┘å┘ç┘å╪¼┘ê ╪┤┘ç╪▒ ┌å┘ê┘å┌è┘è┘ê:",
    tabLive: "┘ä╪º╪ª┘è┘ê █╜ ╪º┌│┌¬┘┐┘è",
    tabRank: "╪│┘å┌î ╪▒┘è┘å┌¬┘å┌» (20 ╪┤┘ç╪▒)",
    tabTrends: "╪¬╪º╪▒┘è╪«┘è ┘ä╪º┌Ö┘ê",
    tabAbout: "╪º╪│╪º┘å ╪¿╪º╪¿╪¬",
    updated: "╪¬╪º╪▓┘ê ╪º┘╛┌è┘è┘╜",
    groundSrc: (n) => `┘ä╪º╪ª┘è┘ê ┌»╪▒╪º╪ª┘ê┘å┌è ╪│┘è┘å╪│╪▒╪▓ (${n})`,
    modelSrc: "╪│┘è┘╜┘ä╪º╪ª┘è┘╜ + AI ┘à╪º┌è┘ä",
    sky: {
      clearDay: "╪╡╪º┘ü ╪º╪│",
      clearNight: "╪╡╪º┘ü ╪▒╪º╪¬",
      partly: "┘┐┘ê╪▒╪º ┌¬┌¬╪▒",
      cloudy: "┌¬┌¬╪▒ ┌ç╪º┘å┘è┘ä",
      fog: "┌î┘å┌î / ╪º╪│┘à┘ê┌»",
      rain: "╪¿╪▒╪│╪º╪¬",
      storm: "╪╖┘ê┘ü╪º┘å █╜ ┌»╪¼┌»┘ê┌Ö",
    },
    temp: "┌»╪▒┘à┘è ┘╛╪»",
    feels: "┘à╪¡╪│┘ê╪│ ┌»╪▒┘à┘è",
    hum: "┌»┌╛┘à (┘å┘à█î)",
    wind: "┘ç┘ê╪º ╪¼┘è ╪▒┘ü╪¬╪º╪▒",
    rain: "╪¿╪▒╪│╪º╪¬ ╪¼┘ê ╪º┘à┌¬╪º┘å",
    adviceTitle: "╪╡╪¡╪¬ ┘ä╪º╪í┘É ╪º┘ä┌│ ╪º┘ä┌│ ┘ç╪»╪º┘è╪¬┘ê┘å",
    adviceSub: "┘à┘ê╪¼┘ê╪»┘ç ┘ç┘ê╪º ╪¼┘è ┘à╪╣┘è╪º╪▒ ┘à┘ê╪¼╪¿ ╪º╪¡╪¬┘è╪º╪╖┘è ╪¬╪»╪¿┘è╪▒┘ê┘å",
    adviceLabels: {
      mask: "┘à╪º╪│┌¬",
      outdoor: "┘╗╪º┘ç╪▒ ┘ê┌â┌╗ / ┘ê╪▒╪▓╪┤",
      sensitive: "┘╗╪º╪▒╪î ╪¿╪▓╪▒┌» █╜ ╪»┘à ╪¼╪º ┘à╪▒┘è╪╢",
      windows: "┌»┘ç╪▒ ╪¼┘ê┘å ╪»╪▒┘è┘ê┘å",
    },
    tomTitle: "╪│┌Ç╪º┌╗┘è ╪¼┘è AI ╪º┌│┌¬┘┐┘è",
    tomTag: "Random Forest ML",
    todayAqi: "╪º┌ä ╪¼┘ê ╪º┘å╪»╪º╪▓┘ê",
    tomAqi: "╪│┌Ç╪º┌╗┘è ╪¼┘ê ┘à╪¬┘ê┘é╪╣ AQI",
    tomTemp: "╪│┌Ç╪º┌╗┘è ╪¼┘ê ┌»╪▒┘à┘è ┘╛╪»",
    tomRain: "╪│┌Ç╪º┌╗┘è ╪¿╪▒╪│╪º╪¬",
    tomGain: (g) => `┘à╪º┌è┘ä ╪¿┘ç╪¬╪▒┘è: +${g}%`,
    noTom: "┘ç┘å ╪╣┘ä╪º╪ª┘é┘è ┘ä╪º╪í┘É ╪│┌Ç╪º┌╗┘è ╪¼┘è AI ╪º┌│┌¬┘┐┘è ┘à┘ê╪¼┘ê╪» ┘å╪º┘ç┘è ΓÇö ┘à┘┐┘è 24 ┌¬┘ä╪º┌¬┘å ╪¼┘è ┘╛┘╜┘è ┌Å╪│┘ê.",
    stripTitle: "╪º┘è┘å╪»┌Ö 24 ┌¬┘ä╪º┌¬┘å ╪¼┘è ┘ç┘ê╪º █╜ ┘à┘ê╪│┘à",
    now: "┘ç╪º┌╗┘è",
    sensorsTitle: "┘ê┘è╪¼┘ç╪º ┘ä╪º╪ª┘è┘ê ╪│┘è┘å╪│╪▒╪▓ (OpenAQ)",
    noSensors: "┘ê┘è╪¼┘ç┘ê ┌¬┘ê ┌»╪▒╪º╪ª┘ê┘å┌è ╪│┘è┘å╪│╪▒ ┘å┘ç ┘à┘ä┘è┘ê╪î ╪¬┘å┘ç┘å┌¬╪▒┘è AI/╪│┘è┘╜┘ä╪º╪ª┘è┘╜ ┌è┘è┘╜╪º ┌Å┘è┌⌐╪º╪▒┘è┘ê ┘╛┘è┘ê ┘ê┌â┘è.",
    kmAway: "┌¬┘ä┘ê┘à┘è┘╜╪▒ ┘╛╪▒┘è",
    hrsAgo: "┌¬┘ä╪º┌¬ ╪º┌│",
    rankTitle: "╪│┘å┌î ╪¼┘è 20 ╪┤┘ç╪▒┘å ╪¼┘è ╪¬╪º╪▓┘è ╪▒┘è┘å┌¬┘å┌»",
    rankSub: "╪│┌Ç ┌⌐╪º┘å ╪╡╪º┘ü ┘ç┘ê╪º ┘à┘┐┘è ╪ó┘ç┘è ΓÇö ╪¬┘ü╪╡┘è┘ä ┘ä╪º╪í┘É ┌¬┘å┘ç┘å ╪¿┘ç ╪┤┘ç╪▒ ╪¬┘è ┌¬┘ä┌¬ ┌¬╪▒┘è┘ê",
    trendsTitle: "┘ç┘ê╪º ╪¼┘è ┘à╪╣┘è╪º╪▒ ╪¼┘ê ┘ä╪º┌Ö┘ê",
    selectCity: "╪┤┘ç╪▒ ┌å┘ê┘å┌è┘è┘ê:",
    cleanest24: "┌»╪░╪▒┘è┘ä 24 ┌¬┘ä╪º┌¬┘å █╛ ╪│┌Ç ┌⌐╪º┘å ╪╡╪º┘ü ┘ê┘é╪¬",
    peak24: "┌»╪░╪▒┘è┘ä 24 ┌¬┘ä╪º┌¬┘å █╛ ╪│┌Ç ┌⌐╪º┘å ┘ê┌î┘è┌¬ ┌»╪»┘ä╪º┌╗",
    chart72: "┌»╪░╪▒┘è┘ä 72 ┌¬┘ä╪º┌¬┘å ╪¼┘ê AQI ┌»╪▒╪º┘ü",
    chart30: "┌»╪░╪▒┘è┘ä 30 ┌Å┘è┘å┘ç┘å ╪¼┘ê ╪▒┘ê╪▓╪º┘å┘ê ╪º┘ê╪│╪╖ AQI",
    aboutTitle: "╪│┘å┌î ╪º┘è╪ª╪▒ ┘ê╪º┌å ╪¿╪º╪¿╪¬",
    aboutSub: "╪│┘å┌î ╪¼┘è ╪┤┘ç╪▒┘è┘å ┘ä╪º╪í┘É ╪¬┘è╪▓╪î ╪│╪º╪»┘è █╜ ┘é╪º╪¿┘ä┘É ╪º╪╣╪¬┘à╪º╪» ┘ü╪╢╪º╪ª┘è ┌»╪»┘ä╪º┌╗ ╪¼┘è ┘à╪º┘å┘è┘╜╪▒┘å┌»",
    aboutMissionTitle: "┘ç┘è ╪º┘è┘╛ ┌ç┘ê ┘║╪º┘ç┘è ┘ê╪ª┘è╪ƒ",
    aboutMissionText:
      "╪│┘å┌î ╪º┘è╪ª╪▒ ┘ê╪º┌å ╪¼┘ê ┘à┘é╪╡╪» ╪│┘å┌î ╪¼┘è ┘ç╪▒ ╪┤┘ç╪▒ █╜ ╪╣┘ä╪º╪ª┘é┘è ╪¼┘è ┘à╪º┌╗┘ç┘å ┌⌐┘è ╪º╪▒╪»┘ê╪î ╪│┘å┌î┘è╪î ╪▒┘ê┘à┘å ╪º╪▒╪»┘ê █╜ ╪º┘å┌»╪▒┘è╪▓┘è █╛ ┘ç┘ê╪º ╪¼┘ê ┘à╪╣┘è╪º╪▒ █╜ ╪│┌Ç╪º┌╗┘è ╪¼┘è AI ╪º┌│┌¬┘┐┘è ╪ó╪│╪º┘å┘è╪í┘Ä ╪│╪º┘å ┘ü╪▒╪º┘ç┘à ┌¬╪▒┌╗ ╪ó┘ç┘è.",
    aboutDataTitle: "┌è┘è┘╜╪º █╜ AI ┘à╪º┌è┘ä╪▓",
    aboutDataPoints: [
      "OpenAQ ┘ä╪º╪ª┘è┘ê ┌»╪▒╪º╪ª┘ê┘å┌è ╪│┘è┘å╪│╪▒╪▓ (╪¼╪¬┘è ┘à┘ê╪¼┘ê╪» ┘ç╪¼┘å)",
      "Open-Meteo ╪│┘è┘╜┘ä╪º╪ª┘è┘╜ █╜ ┘à┘ê╪│┘à ╪¼┘ê ┘ä╪º╪ª┘è┘ê ┌è┘è┘╜╪º",
      "╪│┘å┌î ╪¼┘è 20 ╪┤┘ç╪▒┘å ┘ä╪º╪í┘É ┘à┘é╪º┘à┘è Random Forest ML ┘à╪º┌è┘ä╪▓",
      "US EPA ┘à╪╣┘è╪º╪▒ ┘à┘ê╪¼╪¿ PM2.5 ┘à╪º┘å AQI ╪¡╪│╪º╪¿",
    ],
    aboutAccessTitle: "╪│┌Ç┘å┘è ┘ä╪º╪í┘É ╪ó╪│╪º┘å ╪º╪│╪¬╪╣┘à╪º┘ä",
    aboutAccessPoints: [
      "┘ç┌¬ ┌¬┘ä┌¬ █╛ ╪│┘å┌î ╪¼┘è ┘ê┌Å┘å ╪┤┘ç╪▒┘å ╪¼┘è ┌å┘ê┘å┌è",
      "GPS ╪░╪▒┘è╪╣┘è ┘ê┘è╪¼┌╛┘è ╪┤┘ç╪▒ ╪¼┘è ╪«┘ê╪»┌¬╪º╪▒ ╪│┌â╪º┌╗┘╛",
      "┌å╪ª┘å ┘╗┘ê┘ä┘è┘å (╪º╪▒╪»┘ê╪î ╪│┘å┌î┘è╪î ╪▒┘ê┘à┘å ╪º╪▒╪»┘ê╪î ╪º┘å┌»╪▒┘è╪▓┘è) █╛ ┘à┌¬┘à┘ä ╪│┘ç┘ê┘ä╪¬",
    ],
    scaleTitle: "US AQI ╪▒┘å┌»┘å ╪¼┘ê ┌å╪º╪▒┘╜",
    loading: "┌è┘è┘╜╪º ┘ä┘ê┌è ┘┐┘è ╪▒┘ç┘è┘ê ╪ó┘ç┘è...",
    notFound: "┘ç┘è ┘ç┘å┌î ╪│┘å┌î █╛ ┘å┘ç ┘à┘ä┘è┘ê. ┘ç┘è┘║ ┌Å┘å┘ä ╪¬╪¼┘ê┘è╪▓┘ê┘å ╪ó╪▓┘à╪º┘è┘ê:",
    apiErr: "╪¿┘è┌¬ ╪º┘è┘å┌è ╪│╪▒┘ê╪▒ ╪│╪º┘å ╪▒╪º╪¿╪╖┘ê ┘å┘ç ┘┐┘è ╪│┌»┘ç┘è┘ê. ┌å┘è┌¬ ┌¬╪▒┘è┘ê ╪¬┘ç Python ┘ê╪º╪▒┘ê CMD ┌⌐┘ä┘è┘ä ╪ó┘ç┘è.",
    gpsErr: "┘ä┘ê┌¬┘è╪┤┘å ╪¡╪º╪╡┘ä ┘å┘ç ┘┐┘è ╪│┌»┘ç┘è╪î ┘à┘ç╪▒╪¿╪º┘å┘è ┌¬╪▒┘è ╪┤┘ç╪▒ ┘╛╪º┌╗ ┌å┘ê┘å┌è┘è┘ê.",
    footer: "Sindh AirWatch ΓÇó Open-Meteo + OpenAQ + ┘à┘é╪º┘à┘è Random Forest ML ┘à╪º┌è┘ä╪▓",
    cats: {
      good: {
        label: "╪¿┘ç╪¬╪▒┘è┘å (╪╡╪º┘ü ┘ç┘ê╪º)",
        summary: "┘ç┘ê╪º ╪¿┘ä┌¬┘ä ╪╡╪º┘ü ╪ó┘ç┘è ΓÇö ┘╗╪º┘ç╪▒┘è┘å ╪│┌Ç┘å┘è ╪│╪▒┌»╪▒┘à┘è┘å ┘ä╪º╪í┘É ┘à╪¡┘ü┘ê╪╕ ╪ó┘ç┘è.",
        cards: {
          mask: "┘à╪º╪│┌¬ ┘╛╪º╪ª┌╗ ╪¼┘è ┌¬╪º ╪╢╪▒┘ê╪▒╪¬ ┘å╪º┘ç┘è.",
          outdoor: "┌»┘ç┘à┌╗╪î ┌è┘ê┌Ö┌╗ █╜ ╪▒╪º┘å╪»┘è┘å ┘ä╪º╪í┘É ╪¿┘ç╪¬╪▒┘è┘å ┘ê┘é╪¬ ╪ó┘ç┘è.",
          sensitive: "┘╗╪º╪▒┘å╪î ╪¿╪▓╪▒┌»┘å █╜ ╪│╪º┘ç┘ç ╪¼┘è ┘à╪▒┘è╪╢┘å ┘ä╪º╪í┘É ┘à┌¬┘à┘ä ┘à╪¡┘ü┘ê╪╕.",
          windows: "╪¬╪º╪▓┘è ┘ç┘ê╪º ┘ä╪º╪í┘É ┌»┘ç╪▒ ╪¼┘ê┘å ╪»╪▒┘è┘ê┘å ┌⌐┘ä┘è┘ä ╪▒┌⌐┘ê.",
        },
      },
      mod: {
        label: "┘à┘å╪º╪│╪¿",
        summary: "╪╣╪º┘à ┘à╪º┌╗┘ç┘å ┘ä╪º╪í┘É ┘ç┘ê╪º ┘║┘è┌¬ ╪ó┘ç┘è╪î ╪¡╪│╪º╪│ ┘à╪º┌╗┘ç┘ê ┘┐┘ê╪▒┘ê ╪º╪¡╪¬┘è╪º╪╖ ┌¬┘å.",
        cards: {
          mask: "╪╣╪º┘à ┘à╪º┌╗┘ç┘å ┌⌐┘è ╪╢╪▒┘ê╪▒╪¬ ┘å╪º┘ç┘è╪¢ ┘à┘╜┘è ┘ê╪º╪▒┘è ╪▒┘ê┌è ╪¬┘è ┘ç┘ä┌¬┘ê ┘à╪º╪│┌¬ ┘à┘ü┘è╪» ╪ó┘ç┘è.",
          outdoor: "┘╗╪º┘ç╪▒ ┘ê┌â┘è ╪│┌»┘ç╪¼┘è ┘┐┘ê╪î ┘╛╪▒ ╪¬┘à╪º┘à ┌»┘ç┌╗┘è ╪│╪«╪¬ ┘ê╪▒╪▓╪┤ ┌»┘ç┘╜ ┌¬╪▒┘è┘ê.",
          sensitive: "╪»┘à ┘è╪º ╪º┘ä╪▒╪¼┘è ╪¼╪º ┘à╪▒┘è╪╢ ┘╗╪º┘ç╪▒ ┌»┘ç┌╗┘ê ┘ê┘é╪¬ ┘å┘ç ┌»╪░╪º╪▒┘è┘å.",
          windows: "╪╡╪¿╪¡ █╜ ╪┤╪º┘à ╪¼┘è ┘ê┘é╪¬ ╪»╪▒┘è┘ê┘å ┌⌐┘ê┘ä┘è ╪│┌»┘ç╪¼┘å ┘┐┘è┘ê┘å.",
        },
      },
      usg: {
        label: "╪¡╪│╪º╪│ ┘à╪º┌╗┘ç┘å ┘ä╪º╪í┘É ┘å┘é╪╡╪º┘å┌¬╪º╪▒",
        summary: "┘╗╪º╪▒┘å╪î ╪¿╪▓╪▒┌»┘å █╜ ╪│╪º┘ç┘ç ╪¼┘è ┘à╪▒┘è╪╢┘å ┌⌐┘è ╪º╪¡╪¬┘è╪º╪╖ ┌¬╪▒┌╗ ┌»┘ç╪▒╪¼┘è.",
        cards: {
          mask: "╪¡╪│╪º╪│ ┘à╪º┌╗┘ç┘ê █╜ ┘à┘ê┘╜╪▒╪│╪º╪ª┘è┌¬┘ä ╪│┘ê╪º╪▒ ┘╗╪º┘ç╪▒ ┘à╪º╪│┌¬ ╪╢╪▒┘ê╪▒ ┘╛╪º╪ª┘è┘å.",
          outdoor: "┘╗╪º┘ç╪▒ ┌»┘ç┌╗┘è ┘à╪¡┘å╪¬ ┘ê╪º╪▒┘è ┘ê╪▒╪▓╪┤ █╜ ╪▒╪º┘å╪» ┌»┘ç┘╜ ┌¬╪▒┘è┘ê.",
          sensitive: "┘╗╪º╪▒╪î ╪¿╪▓╪▒┌» █╜ ╪»┘à ╪¼╪º ┘à╪▒┘è╪╢ ┌»┘ç╪▒ ╪º┘å╪»╪▒ ╪▒┘ç┘å █╜ ╪»┘ê╪º ╪│╪º┌╗ ╪▒┌⌐┘å.",
          windows: "┘à┘╜┘è █╜ ╪»┘ê┘å┘ç┘è ┌⌐╪º┘å ╪¿┌å┌╗ ┘ä╪º╪í┘É ╪»╪▒┘è┘ê┘å ┌»┘ç┌╗┘ê ┌¬╪▒┘è ╪¿┘å╪» ╪▒┌⌐┘ê.",
        },
      },
      unh: {
        label: "╪║┘è╪▒ ╪╡╪¡╪¬ ╪¿╪«╪┤",
        summary: "┘ç┘ê╪º ┌»╪»┘ä┘è ╪ó┘ç┘è ΓÇö ┘ç╪▒ ┌¬┘å┘ç┘å ┌⌐┘è ┘╗╪º┘ç╪▒ ┘å┌¬╪▒┘å╪»┘è ╪º╪¡╪¬┘è╪º╪╖ ┌¬╪▒┌╗ ┌»┘ç╪▒╪¼┘è.",
        cards: {
          mask: "┘╗╪º┘ç╪▒ ┘å┌¬╪▒┘å╪»┘è N95 ┘è╪º KN95 ┘à╪º╪│┌¬ ┘ä╪º╪▓┘à┘è ┘╛╪º╪ª┘è┘å╪»╪º ┌¬╪▒┘è┘ê.",
          outdoor: "┘╗╪º┘ç╪▒┘è┘å ┘ê╪▒╪▓╪┤ █╜ ╪¿┘å╪º ╪╢╪▒┘ê╪▒╪¬ ┌»┘ç┘à┌╗ ┘à┘ä╪¬┘ê┘è ┌¬╪▒┘è┘ê.",
          sensitive: "┘╗╪º╪▒┘å╪î ╪¿╪▓╪▒┌»┘å █╜ ╪»┘ä ┘è╪º ╪│╪º┘ç┘ç ╪¼┘è ┘à╪▒┘è╪╢┘å ┌⌐┘è ┌»┘ç╪▒ ╪º┘å╪»╪▒ ╪▒┌⌐┘ê.",
          windows: "╪»╪▒┘è┘ê┘å █╜ ╪»╪▒┘ê╪º╪▓╪º ┌å┌▒┘è╪í┘Ä ╪╖╪▒╪¡ ╪¿┘å╪» ╪▒┌⌐┘ê.",
        },
      },
      vunh: {
        label: "╪º┘å╪¬┘ç╪º╪ª┘è ╪║┘è╪▒ ╪╡╪¡╪¬ ╪¿╪«╪┤",
        summary: "┘ç┘ê╪º ╪│╪«╪¬ ┌»╪»┘ä┘è ╪ó┘ç┘è ΓÇö ╪¿┘å╪º ╪╢╪▒┘ê╪▒╪¬ ┌»┘ç╪▒ ┌⌐╪º┘å ┘╗╪º┘ç╪▒ ┘å┘ç ┘å┌¬╪▒┘ê.",
        cards: {
          mask: "┘à╪¼╪¿┘ê╪▒┘è╪í┘Ä █╛ ┘╗╪º┘ç╪▒ ┘å┌¬╪▒┌╗┘ê ┘╛┘ê┘è ╪¬┘ç ┘ü┘╜ N95 ┘à╪º╪│┌¬ ┘╛╪º╪ª┘è┘å╪»╪º ┌¬╪▒┘è┘ê.",
          outdoor: "┘ç╪▒ ┘é╪│┘à ╪¼┘è ┘╗╪º┘ç╪▒┘è┘å ╪│╪▒┌»╪▒┘à┘è █╜ ╪▒╪º┘å╪» ┘à┌¬┘à┘ä ╪¿┘å╪» ╪▒┌⌐┘ê.",
          sensitive: "┘╗╪º╪▒┘å╪î ╪¿╪▓╪▒┌»┘å █╜ ┘à╪▒┘è╪╢┘å ╪¼┘ê ╪«╪º╪╡ ╪«┘è╪º┘ä ╪▒┌⌐┘ê █╜ ┘╗╪º┘ç╪▒ ┘å┘ç ┘à┘ê┌¬┘ä┘è┘ê.",
          windows: "╪»╪▒┘è┘ê┘å ┘à┌¬┘à┘ä ╪¿┘å╪» ╪▒┌⌐┘ê █╜ ┘à┘à┌¬┘å ┘ç╪¼┘è ╪¬┘ç ╪º┘è╪ª╪▒ ┘╛┘è┘ê╪▒┘è┘ü╪º╪ª╪▒ ┘ç┘ä╪º┘è┘ê.",
        },
      },
      haz: {
        label: "╪«╪╖╪▒┘å╪º┌¬",
        summary: "┘ç┘å┌»╪º┘à┘è ╪╡┘ê╪▒╪¬╪¡╪º┘ä: ┘ü╪╢╪º ╪«╪╖╪▒┘å╪º┌¬ ╪¡╪» ╪¬╪º╪ª┘è┘å ┌»╪»┘ä┘è ╪ó┘ç┘è.",
        cards: {
          mask: "╪╢╪▒┘ê╪▒┘è ┘å┌¬╪▒┌╗ ╪¼┘è ╪╡┘ê╪▒╪¬ █╛ ╪▒┌│┘ê N95/P100 ┘à╪º╪│┌¬ ┘╛╪º╪ª┘è┘å╪»╪º ┌¬╪▒┘è┘ê.",
          outdoor: "┘╗╪º┘ç╪▒ ┘å┌¬╪▒┌╗ ┘à┌¬┘à┘ä ╪╖┘ê╪▒ ╪¬┘è ╪¿┘å╪» ┌¬╪▒┘è┘ê.",
          sensitive: "╪│╪º┘ç┘ç █╛ ╪¬┌¬┘ä┘è┘ü ┘ç╪¼┘è ╪¬┘ç ┘ü┘ê╪▒┘è ┌è╪º┌¬┘╜╪▒ ╪│╪º┘å ╪▒╪º╪¿╪╖┘ê ┌¬╪▒┘è┘ê.",
          windows: "╪│┌Ç ╪»╪▒┘è┘ê┘å █╜ ╪»╪▒┘ê╪º╪▓╪º ┌å┌▒┘è ╪▒┘è╪¬ ╪¿┘å╪» ╪▒┌⌐┘ê.",
        },
      },
    },
  },
  ru: {
    rtl: false,
    brand: "Sindh AirWatch",
    sub: "Sindh bhar ki live hawa aur AI forecast",
    placeholder: "Sindh ka koi shehar ya ilaqa likhein (jaise Karachi, Clifton, Nawabshah)...",
    search: "Search",
    gps: "≡ƒôì Meri Location",
    quickLabel: "1-click mein apna shehar chunein:",
    tabLive: "Live & Forecast",
    tabRank: "Sindh Ranking (20 Cities)",
    tabTrends: "Historical Trends",
    tabAbout: "About",
    updated: "Updated",
    groundSrc: (n) => `Live Ground Sensors (${n})`,
    modelSrc: "Satellite + AI Model",
    sky: {
      clearDay: "Saaf Dhoop",
      clearNight: "Saaf Raat",
      partly: "Halke Badal",
      cloudy: "Badal Chhaye Hue",
      fog: "Dhund / Smog",
      rain: "Barish",
      storm: "Aandhi aur Garaj",
    },
    temp: "Temperature",
    feels: "Feels Like",
    hum: "Humidity",
    wind: "Hawa (Wind)",
    rain: "Barish Chance",
    adviceTitle: "Sehat ke liye Alag Alag Hidayat",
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
    noTom: "Is ilaqay ke liye kal ki AI forecast abhi available nahi ΓÇö upar 24 ghante ki strip dekhein.",
    stripTitle: "Agle 24 Ghanton ki Hawa aur Mausam",
    now: "Abhi",
    sensorsTitle: "Qareebi Live Sensors (OpenAQ)",
    noSensors: "Is ilaqay ke qareeb koi active ground sensor nahi mila, is liye AI/satellite data dikhaya ja raha hai.",
    kmAway: "km door",
    hrsAgo: "ghante pehle",
    rankTitle: "Sindh ke 20 Shehron ki Taza Ranking",
    rankSub: "Sab se saaf hawa upar hai ΓÇö detail dekhne ke liye kisi bhi shehar par click karein",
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
      "Sindh AirWatch ka maqsad Sindh ke har shehar aur ilaqay ke logon ko Urdu, Sindhi, Roman Urdu aur English mein live hawa ka haal aur kal ki AI forecast aasani se dena hai taake har koi apni sehat ka khayal rakh sake.",
    aboutDataTitle: "Data aur AI Models",
    aboutDataPoints: [
      "OpenAQ live ground sensors (jahan available hon)",
      "Open-Meteo satellite aur live mausam ka data",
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
    apiErr: "Backend server se rabta nahi ho saka. Check karein ke Python wala CMD khula hua hai.",
    gpsErr: "Location nahi mil saki, please apna shehar khud select karein.",
    footer: "Sindh AirWatch ΓÇó Open-Meteo + OpenAQ + Local Random Forest ML Models",
    cats: {
      good: {
        label: "Behtareen (Saaf Hawa)",
        summary: "Hawa bilkul saaf hai ΓÇö bahar ki tamam activities mehfooz hain.",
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
        summary: "Hawa aalooda hai ΓÇö har shakhs ko bahar nikaltay waqt ehtiyat karni chahiye.",
        cards: {
          mask: "Bahar nikaltay waqt N95 ya KN95 mask lazmi pehnein.",
          outdoor: "Bahar ki exercise aur ghair zaroori walk multawi kar dein.",
          sensitive: "Bachon, buzurgon aur dil/saans ke mareezon ko ghar ke andar rakhein.",
          windows: "Khirkiyan aur darwazay achi tarah band rakhein.",
        },
      },
      vunh: {
        label: "Bohat Ghair Sehat-bakhsh",
        summary: "Hawa shadeed aalooda hai ΓÇö ghair zaroori ghar se bahar na niklein.",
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
    sub: "Real-time Sindh Air Quality & AI Forecasting",
    placeholder: "Search any city or area in Sindh (e.g., Karachi, Clifton, Nawabshah)...",
    search: "Search",
    gps: "≡ƒôì My Location",
    quickLabel: "Quick 1-click city selection:",
    tabLive: "Live & Forecast",
    tabRank: "Sindh Ranking (20 Cities)",
    tabTrends: "Trends",
    tabAbout: "About",
    updated: "Updated",
    groundSrc: (n) => `Live Ground Sensors (${n})`,
    modelSrc: "Satellite + AI Model",
    sky: {
      clearDay: "Clear Sunny",
      clearNight: "Clear Night",
      partly: "Partly Cloudy",
      cloudy: "Cloudy",
      fog: "Hazy / Foggy",
      rain: "Rainy",
      storm: "Thunderstorm",
    },
    temp: "Temperature",
    feels: "Feels Like",
    hum: "Humidity",
    wind: "Wind Speed",
    rain: "Rain Chance",
    adviceTitle: "Actionable Health Advice",
    adviceSub: "Separate precautions based on current air quality",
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
    noTom: "No ML tomorrow forecast for this area yet ΓÇö check the 24-hour strip above.",
    stripTitle: "Next 24 Hours Air & Weather",
    now: "Now",
    sensorsTitle: "Nearby Live Sensors (OpenAQ)",
    noSensors: "No active ground sensor found nearby, showing Satellite + AI estimate.",
    kmAway: "km away",
    hrsAgo: "hrs ago",
    rankTitle: "Live Ranking of 20 Sindh Cities",
    rankSub: "Cleanest air at the top ΓÇö click any city to inspect details",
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
      "Sindh AirWatch brings real-time air quality monitoring and next-day AI forecasting to every city and town in Sindh in Urdu, Sindhi, Roman Urdu, and English so families can protect their health every day.",
    aboutDataTitle: "Data & AI Pipeline",
    aboutDataPoints: [
      "OpenAQ live ground-level monitoring sensors (where available)",
      "Open-Meteo real-time satellite air quality and weather feeds",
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
    apiErr: "Cannot connect to backend server. Make sure your Python Uvicorn CMD is running.",
    gpsErr: "Could not access GPS location. Please select a city manually.",
    footer: "Sindh AirWatch ΓÇó Open-Meteo + OpenAQ + Local Random Forest ML Models",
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
        label: "Unhealthy for Sensitive Groups",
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
        summary: "Polluted air ΓÇö everyone should limit exposure outdoors.",
        cards: {
          mask: "Wear an N95 or KN95 mask whenever stepping outside.",
          outdoor: "Postpone outdoor workouts and non-essential walks.",
          sensitive: "Keep children, seniors, and heart/lung patients indoors.",
          windows: "Keep windows and doors tightly shut.",
        },
      },
      vunh: {
        label: "Very Unhealthy",
        summary: "Severe air pollution ΓÇö avoid unnecessary outdoor trips.",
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
  if (aqi <= 50) return { ...cats.good, color: "#22c55e", bar: "#16a34a" };
  if (aqi <= 100) return { ...cats.mod, color: "#facc15", bar: "#ca8a04" };
  if (aqi <= 150) return { ...cats.usg, color: "#fb923c", bar: "#ea580c" };
  if (aqi <= 200) return { ...cats.unh, color: "#f87171", bar: "#dc2626" };
  if (aqi <= 300) return { ...cats.vunh, color: "#c084fc", bar: "#9333ea" };
  return { ...cats.haz, color: "#fb7185", bar: "#881337" };
}

function getPageSkyGradient(aqi, isDay, isRaining) {
  if (!isDay) {
    return "linear-gradient(180deg, #060b19 0%, #0f172a 48%, #1e293b 100%)";
  }
  if (isRaining) {
    return "linear-gradient(180deg, #64748b 0%, #94a3b8 46%, #cbd5e1 100%)";
  }
  if (aqi > 100) {
    return "linear-gradient(180deg, #7dd3fc 0%, #fed7aa 55%, #fef3c7 100%)";
  }
  return "linear-gradient(180deg, #38bdf8 0%, #bae6fd 45%, #e0f2fe 100%)";
}

function getHeroSkyGradient(aqi, isDay, isRaining) {
  if (!isDay) {
    if (aqi <= 50) return "linear-gradient(155deg, #0b132b 0%, #1c2541 55%, #0f766e 100%)";
    if (aqi <= 100) return "linear-gradient(155deg, #0f172a 0%, #1e293b 55%, #854d0e 100%)";
    if (aqi <= 150) return "linear-gradient(155deg, #0f172a 0%, #27272a 52%, #9a3412 100%)";
    if (aqi <= 200) return "linear-gradient(155deg, #0f172a 0%, #2e1020 52%, #991b1b 100%)";
    return "linear-gradient(155deg, #0f172a 0%, #2e1065 55%, #6b21a8 100%)";
  }
  if (isRaining) {
    return "linear-gradient(150deg, #1e3a5f 0%, #334155 55%, #475569 100%)";
  }
  if (aqi <= 50) return "linear-gradient(145deg, #0284c7 0%, #0ea5e9 55%, #14b8a6 100%)";
  if (aqi <= 100) return "linear-gradient(145deg, #0369a1 0%, #0d9488 52%, #ca8a04 100%)";
  if (aqi <= 150) return "linear-gradient(145deg, #1e3a5f 0%, #b45309 55%, #ea580c 100%)";
  if (aqi <= 200) return "linear-gradient(145deg, #3b1d2e 0%, #991b1b 55%, #dc2626 100%)";
  if (aqi <= 300) return "linear-gradient(145deg, #1e1b4b 0%, #581c87 55%, #9333ea 100%)";
  return "linear-gradient(145deg, #1f0a14 0%, #4c0519 55%, #881337 100%)";
}

function weatherIcon(code, isDay) {
  if (code === 0) return isDay ? "ΓÿÇ∩╕Å" : "≡ƒîÖ";
  if (code === 1 || code === 2) return isDay ? "≡ƒîñ∩╕Å" : "Γÿü∩╕Å";
  if (code === 3) return "Γÿü∩╕Å";
  if (code === 45 || code === 48) return "≡ƒî½∩╕Å";
  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) return "≡ƒîº∩╕Å";
  if (code >= 95) return "Γ¢ê∩╕Å";
  return isDay ? "Γ¢à" : "≡ƒîÖ";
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

function AqiGauge({ aqi, pm25, color }) {
  const r = 68;
  const arcLen = Math.PI * r;
  const pct = Math.min(1, Math.max(0.05, aqi / 300));
  const offset = arcLen * (1 - pct);
  const theta = Math.PI * (1 - pct);
  const dotX = 90 + r * Math.cos(theta);
  const dotY = 92 - r * Math.sin(theta);

  return (
    <div className="aqi-gauge-box" dir="ltr">
      <svg viewBox="0 0 180 108" className="gauge-svg">
        <path
          d="M 22 92 A 68 68 0 0 1 158 92"
          fill="none"
          stroke="rgba(255,255,255,0.22)"
          strokeWidth="12"
          strokeLinecap="round"
        />
        <path
          d="M 22 92 A 68 68 0 0 1 158 92"
          fill="none"
          stroke={color}
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={arcLen}
          strokeDashoffset={offset}
        />
        <circle
          cx={dotX}
          cy={dotY}
          r="6.5"
          fill="#ffffff"
          stroke={color}
          strokeWidth="3.5"
        />
        <text x="90" y="48" textAnchor="middle" fill="rgba(255,255,255,0.85)" fontSize="11" fontWeight="700">
          US AQI
        </text>
        <text x="90" y="84" textAnchor="middle" fill="#ffffff" fontSize="36" fontWeight="800">
          {aqi}
        </text>
      </svg>
      <div className="gauge-pm">PM2.5: {pm25} ┬╡g/m┬│</div>
    </div>
  );
}

function SimpleLineChart({ data, valueKey, labelKey, stroke = "#0f766e" }) {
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

  const linePath = pts.map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
  const areaPath = `${linePath} L${pts[pts.length - 1].x.toFixed(1)},${H - pad} L${pts[0].x.toFixed(1)},${H - pad} Z`;

  return (
    <div className="chart-box">
      <svg viewBox={`0 0 ${W} ${H}`} className="chart-svg">
        <line x1={pad} y1={pad} x2={W - pad} y2={pad} stroke="rgba(148,163,184,0.28)" strokeDasharray="4" />
        <line x1={pad} y1={H / 2} x2={W - pad} y2={H / 2} stroke="rgba(148,163,184,0.28)" strokeDasharray="4" />
        <line x1={pad} y1={H - pad} x2={W - pad} y2={H - pad} stroke="rgba(148,163,184,0.4)" />
        <text x={4} y={pad + 4} fontSize="11" fill="#94a3b8">{maxV}</text>
        <text x={4} y={H / 2 + 4} fontSize="11" fill="#94a3b8">{Math.round((minV + maxV) / 2)}</text>
        <text x={4} y={H - pad + 4} fontSize="11" fill="#94a3b8">{minV}</text>
        <path d={areaPath} fill={stroke} fillOpacity="0.16" />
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
  const [tab, setTab] = useState("live");
  const [query, setQuery] = useState("Karachi");
  const [activeCity, setActiveCity] = useState("Karachi");
  const [suggestions, setSuggestions] = useState([]);
  const [showSug, setShowSug] = useState(false);
  const [trendRange, setTrendRange] = useState('24h');
  const [alertsOn, setAlertsOn] = useState(typeof Notification !== 'undefined' && Notification.permission === 'granted');

  function getAlertInfo(c) {
    if (!c) return null;
    const aqi = Number(c.aqi || 0);
    const temp = Number(c.temp ?? c.temperature ?? 0);
    if (aqi >= 151) return { level: 'danger', bg: 'rgba(220,38,38,0.22)', border: '#ef4444', title: `≡ƒÜ¿ Severe Air Quality Alert (AQI ${Math.round(aqi)})`, students: 'Avoid outdoor sports, assembly, and recess. Wear an N95/KN95 mask outside.', asthma: 'Keep inhalers ready, stay indoors with windows closed, avoid smoke and dust.' };
    if (aqi >= 101) return { level: 'warn', bg: 'rgba(234,88,12,0.22)', border: '#f97316', title: `ΓÜá∩╕Å Unhealthy Air for Sensitive Groups (AQI ${Math.round(aqi)})`, students: 'Limit heavy outdoor play and morning/evening exposure.', asthma: 'Sensitive groups and asthma patients should wear a mask outdoors.' };
    if (temp >= 40) return { level: 'heat', bg: 'rgba(234,88,12,0.22)', border: '#f97316', title: `≡ƒöÑ Extreme Heatwave Alert (${Math.round(temp)}┬░C)`, students: 'Stay hydrated, avoid direct sun between 11 AM and 4 PM.', asthma: 'Rest in cool shaded areas and drink ORS/water frequently.' };
    return null;
  }

  async function enableAlerts() {
    if (typeof Notification === 'undefined') { alert('Browser notifications not supported on this device.'); return; }
    const perm = await Notification.requestPermission();
    if (perm === 'granted') {
      setAlertsOn(true);
      const info = getAlertInfo(placeData?.current);
      new Notification(info ? info.title : 'Sindh AirWatch Alerts Active', { body: info ? `${placeData?.place?.name}: ${info.students}` : `You will be notified if AQI or heat reaches unsafe levels in ${activeCity}.` });
    }
  }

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
  const isDay = nowHour ? nowHour.is_day === 1 : true;
  const wCode = nowHour ? nowHour.weather_code : 0;
  const isRaining =
    (wCode >= 51 && wCode <= 67) ||
    (wCode >= 80 && wCode <= 82) ||
    wCode >= 95 ||
    (cur?.rain ?? 0) >= 60;
  const isHazy = (cur?.aqi ?? 0) > 100;

  useEffect(() => {
    document.documentElement.dir = t.rtl ? "rtl" : "ltr";
    document.documentElement.lang = lang === "ru" ? "en" : lang;
    document.body.classList.toggle("rtl", t.rtl);
  }, [lang, t.rtl]);

  useEffect(() => {
    document.body.classList.toggle("sky-dark", !isDay);
    document.documentElement.style.setProperty(
      "--sky-bg",
      getPageSkyGradient(cur?.aqi ?? 50, isDay, isRaining)
    );
  }, [cur?.aqi, isDay, isRaining]);

  async function loadPlace(qText, coords = null) {
    setLoadingPlace(true);
    setPlaceErr("");
    try {
      const url = coords
        ? `${API_BASE}/api/place?lat=${coords.lat}&lon=${coords.lon}&name=${encodeURIComponent(coords.name)}&district=${encodeURIComponent(coords.district || "Sindh")}`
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
      const res = await fetch(`${API_BASE}/api/trends?city=${encodeURIComponent(cityName)}`);
      const json = await res.json();
      setTrendData(json);
    } catch {
      setTrendData(null);
    } finally {
      setLoadingTrend(false);
    }
  }

  useEffect(() => {
    if (navigator.geolocation) { navigator.geolocation.getCurrentPosition(function(pos) { loadPlace("My Location", { lat: pos.coords.latitude, lon: pos.coords.longitude, name: "My Location", district: "Auto GPS" }); }, function() { loadPlace("Karachi"); }, { enableHighAccuracy: false, timeout: 5000 }); } else { loadPlace("Karachi"); }
  }, []);

  useEffect(() => {
    if (tab === "ranking") loadRanking();
    if (tab === "trends") loadTrends(trendCity);
  }, [tab, trendCity]);

  async function handleQueryChange(val) {
    setQuery(val);
    if (val.trim().length < 2) { setSuggestions([]); setShowSug(false); return; }
    try {
      const res = await fetch(`${API_BASE}/api/suggest?q=${encodeURIComponent(val.trim())}`);
      const json = await res.json();
      setSuggestions(json.results || []);
      setShowSug((json.results || []).length > 0);
    } catch { setSuggestions([]); setShowSug(false); }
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
          const res = await fetch(`${API_BASE}/api/nearest?lat=${latitude}&lon=${longitude}`);
          const json = await res.json();
          const city = json.city || "Karachi";
          const label = `GPS (${city})`;
          setQuery(label);
          setActiveCity(label);
          setTab("live");
          loadPlace(label, { lat: latitude, lon: longitude, name: label, district: `${city} Area` });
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
    <>
      {/* Full-Screen Live Ambient Sky */}
      <div className="global-sky" aria-hidden="true">
        {!isDay &&
          GLOBAL_STARS.map((st, idx) => (
            <span
              key={idx}
              className="star"
              style={{ top: st.top, left: st.left, animationDelay: st.delay }}
            />
          ))}
        <div className="global-cloud g-cloud-1" />
        <div className="global-cloud g-cloud-2" />
        <div className="global-cloud g-cloud-3" />
      </div>

      <div className="app-shell">
        {/* Topbar */}
        <header className="topbar">
          <div className="brand">
            <div className="brand-dot">{weatherIcon(wCode, isDay)}</div>
            <div>
              <div className="brand-title">{t.brand}</div>
              <div className="brand-sub">{t.sub}</div>
            </div>
          </div>
          <div className="lang-switcher">
            {[
              { code: "ur", label: "╪º╪▒╪»┘ê" },
              { code: "sd", label: "╪│┘å┌î┘è" },
              { code: "ru", label: "Roman Urdu" },
              { code: "en", label: "English" },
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
        </header>

        {/* Search + 1-Click Cities */}
        <section className="search-card">
          <form className="search-row" onSubmit={handleSearch}>
            <input
              className="search-input"
              value={query}
              onChange={(e) => handleQueryChange(e.target.value)}
              placeholder={t.placeholder}
            />
            <button type="submit" className="btn-primary">{t.search}</button>
            <button type="button" className="btn-gps" onClick={handleGPS}>{t.gps}</button>
          </form>
          {showSug && suggestions.length > 0 && (
            <div style={{marginTop:8,background:"rgba(15,23,42,0.95)",border:"1px solid rgba(255,255,255,0.15)",borderRadius:12,overflow:"hidden"}}>
              {suggestions.map((item, idx) => (
                <button key={idx} type="button" onClick={() => pickSuggestion(item)} style={{display:"flex",justifyContent:"space-between",width:"100%",padding:"10px 14px",background:"transparent",border:"none",borderBottom:"1px solid rgba(255,255,255,0.08)",color:"#f8fafc",cursor:"pointer",textAlign:"left"}}>
                  <strong>{item.name}</strong>
                  <span style={{opacity:0.7,fontSize:"0.85em"}}>{item.district}</span>
                </button>
              ))}
            </div>
          )}

          <div className="quick-cities-label">{t.quickLabel}</div>
          <div className="city-pills">
            {QUICK_CITIES.map((c) => (
              <button
                key={c.key}
                type="button"
                className={`city-pill ${activeCity.toLowerCase() === c.key.toLowerCase() ? "active" : ""}`}
                onClick={() => pickCity(c.key)}
              >
                {c[lang]}
              </button>
            ))}
          </div>
        </section>

        {/* Tabs */}
        <nav className="tabs-bar">
          <button className={`tab-btn ${tab === "live" ? "active" : ""}`} onClick={() => setTab("live")}>
            {t.tabLive}
          </button>
          <button className={`tab-btn ${tab === "ranking" ? "active" : ""}`} onClick={() => setTab("ranking")}>
            {t.tabRank}
          </button>
          <button className={`tab-btn ${tab === "trends" ? "active" : ""}`} onClick={() => setTab("trends")}>
            {t.tabTrends}
          </button>
          <button className={`tab-btn ${tab === "about" ? "active" : ""}`} onClick={() => setTab("about")}>
            {t.tabAbout}
          </button>
        </nav>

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
                    <button key={s} className="suggest-chip" onClick={() => pickCity(s)}>
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {!loadingPlace && !placeErr && placeData?.found && cur && heroMeta && (
              <>
                {/* Health & Weather Alert Bar + Notification Toggle */}
                {(() => {
                  const alertInfo = getAlertInfo(cur);
                  return (
                    <div style={{marginBottom:14}}>
                      <div style={{display:'flex',justifyContent:'flex-end',marginBottom:alertInfo?8:0}}>
                        <button type='button' onClick={enableAlerts} style={{padding:'6px 12px',borderRadius:999,border:'1px solid rgba(255,255,255,0.2)',background:alertsOn?'rgba(34,197,94,0.2)':'rgba(255,255,255,0.08)',color:'#f8fafc',fontSize:'0.82rem',cursor:'pointer'}}>
                          {alertsOn ? 'Γ£à Live Health Alerts Active' : '≡ƒöö Enable Smog & Heatwave Alerts'}
                        </button>
                      </div>
                      {alertInfo && (
                        <div style={{padding:'14px 16px',borderRadius:14,background:alertInfo.bg,border:`1px solid ${alertInfo.border}`,color:'#fff'}}>
                          <div style={{fontWeight:700,fontSize:'1rem',marginBottom:6}}>{alertInfo.title} - {placeData.place.name}</div>
                          <div style={{fontSize:'0.88rem',lineHeight:1.5}}>
                            <div><strong>≡ƒÄô Students & Kids:</strong> {alertInfo.students}</div>
                            <div><strong>≡ƒ½ü Asthma / Sensitive:</strong> {alertInfo.asthma}</div>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })()}

                {/* Live Animated Weather + AQI Hero Card */}
                <section
                  className="hero-card"
                  style={{ background: getHeroSkyGradient(cur.aqi, isDay, isRaining) }}
                >
                  {/* Animated Sky Scene Layer */}
                  <div className="sky-scene" aria-hidden="true">
                    {isDay ? (
                      <div className="sun-orb" />
                    ) : (
                      <>
                        <div className="moon-orb" />
                        {STARS.map((st, idx) => (
                          <span
                            key={idx}
                            className="star"
                            style={{ top: st.top, left: st.left, animationDelay: st.delay }}
                          />
                        ))}
                      </>
                    )}
                    <div className="cloud cloud-1" />
                    <div className="cloud cloud-2" />
                    <div className="cloud cloud-3" />
                    {isHazy && <div className="haze-layer" />}
                    {isRaining &&
                      RAIN_DROPS.map((rd, idx) => (
                        <span
                          key={idx}
                          className="rain-drop"
                          style={{ left: rd.left, animationDelay: rd.delay }}
                        />
                      ))}
                  </div>

                  {/* Foreground Weather + Gauge Content */}
                  <div className="hero-content">
                    <div className="hero-top">
                      <div>
                        <div className="place-name">{placeData.place.name}</div>
                        <div className="place-meta">
                          {placeData.place.district} ΓÇó {t.updated}: {placeData.stamp}
                        </div>
                      </div>
                      <div className="hero-badges">
                        <span className="sky-badge">
                          {weatherIcon(wCode, isDay)} {getSkyLabel(wCode, isDay, cur.aqi, lang)}
                        </span>
                        <span className="source-badge">
                          {cur.source_type === "ground"
                            ? t.groundSrc(cur.sensor_count)
                            : t.modelSrc}
                        </span>
                      </div>
                    </div>

                    <div className="hero-main">
                      <AqiGauge aqi={cur.aqi} pm25={cur.pm25} color={heroMeta.color} />
                      <div>
                        <div className="aqi-cat-row">
                          <div className="aqi-cat">{heroMeta.label}</div>
                          {cur.temp !== null && (
                            <span className="hero-temp-pill">
                              {weatherIcon(wCode, isDay)} {cur.temp}┬░C
                            </span>
                          )}
                        </div>
                        <div className="advice-box">{heroMeta.summary}</div>
                      </div>
                    </div>

                    <div className="weather-grid">
                      <div className="wx-item">
                        <div className="wx-head">
                          <span className="wx-icon">≡ƒîí∩╕Å</span>
                          <span className="wx-label">{t.temp}</span>
                        </div>
                        <div className="wx-val">{cur.temp !== null ? `${cur.temp}┬░C` : "--"}</div>
                      </div>
                      <div className="wx-item">
                        <div className="wx-head">
                          <span className="wx-icon">≡ƒîñ∩╕Å</span>
                          <span className="wx-label">{t.feels}</span>
                        </div>
                        <div className="wx-val">{cur.feels !== null ? `${cur.feels}┬░C` : "--"}</div>
                      </div>
                      <div className="wx-item">
                        <div className="wx-head">
                          <span className="wx-icon">≡ƒÆº</span>
                          <span className="wx-label">{t.hum}</span>
                        </div>
                        <div className="wx-val">{cur.hum !== null ? `${cur.hum}%` : "--"}</div>
                      </div>
                      <div className="wx-item">
                        <div className="wx-head">
                          <span className="wx-icon">≡ƒÆ¿</span>
                          <span className="wx-label">{t.wind}</span>
                        </div>
                        <div className="wx-val">{cur.wind !== null ? `${cur.wind} km/h` : "--"}</div>
                      </div>
                      <div className="wx-item">
                        <div className="wx-head">
                          <span className="wx-icon">≡ƒîº∩╕Å</span>
                          <span className="wx-label">{t.rain}</span>
                        </div>
                        <div className="wx-val">{cur.rain !== null ? `${cur.rain}%` : "--"}</div>
                      </div>
                    </div>
                  </div>
                </section>

                {/* Separate Health Advice Cards */}
                <section className="card">
                  <div className="card-header">
                    <div>
                      <div className="card-title">{t.adviceTitle}</div>
                      <div className="card-sub">{t.adviceSub}</div>
                    </div>
                  </div>
                  <div className="advice-grid">
                    <div className="advice-card">
                      <div className="advice-icon">≡ƒÿ╖</div>
                      <div>
                        <div className="advice-card-title">{t.adviceLabels.mask}</div>
                        <div className="advice-card-text">{heroMeta.cards.mask}</div>
                      </div>
                    </div>
                    <div className="advice-card">
                      <div className="advice-icon">≡ƒÅâ</div>
                      <div>
                        <div className="advice-card-title">{t.adviceLabels.outdoor}</div>
                        <div className="advice-card-text">{heroMeta.cards.outdoor}</div>
                      </div>
                    </div>
                    <div className="advice-card">
                      <div className="advice-icon">≡ƒæ╢</div>
                      <div>
                        <div className="advice-card-title">{t.adviceLabels.sensitive}</div>
                        <div className="advice-card-text">{heroMeta.cards.sensitive}</div>
                      </div>
                    </div>
                    <div className="advice-card">
                      <div className="advice-icon">≡ƒ¬ƒ</div>
                      <div>
                        <div className="advice-card-title">{t.adviceLabels.windows}</div>
                        <div className="advice-card-text">{heroMeta.cards.windows}</div>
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
                          style={{ color: getAqiMeta(tom.tomorrow_aqi, lang).bar }}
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
                        <div className="tom-aqi" style={{ fontSize: "1.45rem" }}>
                          {tom.temp_max}┬░ / {tom.temp_min}┬░C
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

                {/* 24-Hour Strip */}
                {placeData.hourly_24h?.length > 0 && (
                  <section className="card">
                    <div className="card-header">
                      <div className="card-title">{t.stripTitle}</div>
                    </div>
                    {(() => { const list = placeData.strip || []; const crit = list.filter((x) => x.aqi >= 101 || (x.temp !== null && x.temp >= 40) || (x.wind !== null && x.wind >= 35)); if (!list.length) return null; const maxAqi = Math.max(...list.map((x) => x.aqi || 0)); const maxTemp = Math.max(...list.map((x) => (x.temp !== null ? x.temp : -99))); return crit.length > 0 ? (<div style={{margin:'8px 0 12px',padding:'10px 12px',borderRadius:10,background:'rgba(234,88,12,0.18)',border:'1px solid #f97316',color:'#fff',fontSize:'0.85rem'}}><strong>ΓÜá∩╕Å Critical Hours ({crit.length}h):</strong> {crit.slice(0,6).map((x)=>x.time).join(', ')}{crit.length>6?'...':''} ΓÇó Peak AQI {maxAqi}{maxTemp>-50?` ΓÇó Max ${maxTemp}┬░C`:''}</div>) : (<div style={{margin:'8px 0 12px',padding:'8px 12px',borderRadius:10,background:'rgba(34,197,94,0.14)',border:'1px solid rgba(34,197,94,0.4)',color:'#dcfce7',fontSize:'0.84rem'}}>Γ£à Next 24h Clear: No severe smog, heatwave, or high-wind hours expected.</div>); })()}
<div className="strip-scroll">
                      {placeData.hourly_24h.map((h, i) => {
                        const meta = getAqiMeta(h.aqi, lang);
                        return (
                          <div key={i} className={`strip-item ${h.is_now ? "is-now" : ""}`} style={{border:h.aqi>=151?'1px solid #ef4444':(h.aqi>=101||(h.temp!==null&&h.temp>=40)||(h.wind!==null&&h.wind>=35))?'1px solid #f97316':undefined,background:h.aqi>=151?'rgba(220,38,38,0.18)':(h.aqi>=101||(h.temp!==null&&h.temp>=40)||(h.wind!==null&&h.wind>=35))?'rgba(234,88,12,0.15)':undefined}}>
                            <div className="strip-time">{h.is_now ? t.now : h.time}</div>
                            <div className="strip-icon">{weatherIcon(h.weather_code, h.is_day)}</div>
                            <div className="strip-aqi" style={{ background: meta.bar }}>
                              {h.aqi}
                            </div>
                            <div className="strip-temp">{h.temp !== null ? `${h.temp}┬░C` : "--"}</div>
                            <div className="strip-wind">{h.wind !== null ? `${h.wind} km/h` : ""}</div>
                          </div>
                        );
                      })}
                    </div>
                  </section>
                )}

                {/* Live Ground Sensors */}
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
                              PM2.5: {s.pm25} ΓÇó {s.distance_km} {t.kmAway} ΓÇó {s.age_hours} {t.hrsAgo}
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
              <div className="loader-box" style={{ boxShadow: "none", border: "none", background: "transparent" }}>
                <div className="spinner" />
                <div>{t.loading}</div>
              </div>
            ) : (
              <div className="rank-list">
                {ranking.map((r, idx) => {
                  const meta = getAqiMeta(r.aqi, lang);
                  const pct = Math.min(100, Math.round((r.aqi / 250) * 100));
                  return (
                    <div key={r.city} className="rank-row" onClick={() => pickCity(r.city)}>
                      <div className="rank-num">#{idx + 1}</div>
                      <div className="rank-city">{r.city}</div>
                      <div className="rank-bar-wrap">
                        <div className="rank-bar" style={{ width: `${pct}%`, background: meta.bar }} />
                      </div>
                      <div className="rank-temp">{r.temp !== null ? `${r.temp}┬░C` : "--"}</div>
                      <div className="rank-aqi" style={{ background: meta.bar }}>{r.aqi}</div>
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
              <div className="loader-box" style={{ boxShadow: "none", border: "none", background: "transparent" }}>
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
                        style={{ color: getAqiMeta(trendData.cleanest.aqi, lang).bar }}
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
                        style={{ color: getAqiMeta(trendData.peak.aqi, lang).bar }}
                      >
                        AQI {trendData.peak.aqi}
                      </div>
                      <div className="tom-meta">{trendData.peak.time}</div>
                    </div>
                  )}
                </div>

                {(() => { const series = trendRange === '24h' ? (trendData.hourly_72h || []).slice(-24) : trendRange === '7d' ? (trendData.daily_30d || []).slice(-7) : (trendData.daily_30d || []); const lKey = trendRange === '24h' ? 'time' : 'date'; const mid = Math.floor(series.length / 2); const avg = (arr) => arr.length ? arr.reduce((sum, x) => sum + Number(x.aqi || 0), 0) / arr.length : 0; const diff = series.length >= 4 ? Math.round(avg(series.slice(mid)) - avg(series.slice(0, mid))) : 0; const status = diff <= -5 ? { txt: `≡ƒôë Improving (-${Math.abs(diff)} AQI)`, bg: 'rgba(34,197,94,0.18)', bd: '#22c55e', col: '#dcfce7' } : diff >= 5 ? { txt: `≡ƒôê Worsening (+${diff} AQI)`, bg: 'rgba(239,68,68,0.2)', bd: '#ef4444', col: '#fee2e2' } : { txt: 'Γ₧û Stable Trend', bg: 'rgba(56,189,248,0.16)', bd: '#38bdf8', col: '#e0f2fe' }; return (<div className='card' style={{ boxShadow: 'none', marginBottom: 14 }}><div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}><div style={{ display: 'flex', gap: 6 }}>{[['24h', '24-Hour'], ['7d', '7-Day'], ['30d', 'Monthly (30d)']].map(([k, lbl]) => (<button key={k} type='button' onClick={() => setTrendRange(k)} style={{ padding: '6px 12px', borderRadius: 999, border: '1px solid rgba(255,255,255,0.2)', background: trendRange === k ? '#0ea5e9' : 'rgba(255,255,255,0.08)', color: '#fff', fontSize: '0.82rem', fontWeight: 600, cursor: 'pointer' }}>{lbl}</button>))}</div><span style={{ padding: '5px 10px', borderRadius: 999, background: status.bg, border: `1px solid ${status.bd}`, color: status.col, fontSize: '0.82rem', fontWeight: 600 }}>{status.txt}</span></div><SimpleLineChart data={series} valueKey='aqi' labelKey={lKey} stroke={diff >= 5 ? '#f97316' : '#14b8a6'} /></div>); })()}
                <div className="card" style={{ boxShadow: "none" }}>
                  <div className="card-title" style={{ marginBottom: 10 }}>{t.chart72}</div>
                  <SimpleLineChart
                    data={trendData.hourly_72h}
                    valueKey="aqi"
                    labelKey="time"
                    stroke="#14b8a6"
                  />
                </div>

                <div className="card" style={{ boxShadow: "none", marginBottom: 0 }}>
                  <div className="card-title" style={{ marginBottom: 10 }}>{t.chart30}</div>
                  <SimpleLineChart
                    data={trendData.daily_30d}
                    valueKey="aqi"
                    labelKey="date"
                    stroke="#38bdf8"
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

            <div className="card-title" style={{ marginBottom: 10 }}>{t.scaleTitle}</div>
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
          <div style={{ marginTop: "6px", fontSize: "0.9em", opacity: 0.9 }}>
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
    </>
  );
}
