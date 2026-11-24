// src/lib/ai/mr-aj-client-brain.ts
// Rule-based and offline: matches keywords (English or Hausa) to an intent.
// Edit the answers below to match your real details. Anything that can change
// (fees, schedule) is sent to WhatsApp on purpose instead of hardcoded.

export type AjEmotion = "welcome" | "neutral" | "thinking" | "excited" | "sad";
export type AjLink = { label: string; href: string };
export type AjReply = {
  text: string;
  emotion: AjEmotion;
  suggestions: string[];
  link?: AjLink;
};

export type AiResponse = AjReply; // kept for older imports

type Lang = "en" | "ha";
type Bi = Record<Lang, string>;
type Intent = {
  keys: string[];
  emotion: AjEmotion;
  text: Bi;
  chip?: Bi;
  next: string[];
  link?: { href: string } & Bi;
};

const WA = {
  href: "https://wa.me/2349035105110",
  en: "Message Mr. AJ on WhatsApp",
  ha: "Tura wa Mr. AJ saƙo a WhatsApp",
};

const STARTERS = ["courses", "fees", "fluency", "level"];

const INTENTS: Record<string, Intent> = {
  courses: {
    keys: ["course", "class", "programme", "program", "learn", "teach", "kwas", "darasi", "karatu", "koyo"],
    emotion: "excited",
    chip: { en: "What courses do you offer?", ha: "Waɗanne kwasa-kwasai kuke da su?" },
    text: {
      en: "AJ Academy has two courses:\n\n• Mastering English Through Hausa, for Hausa speakers who want fluent English.\n• Complete Hausa Mastery for English Speakers, for people learning Hausa from scratch.",
      ha: "AJ Academy na da kwasa-kwasai guda biyu:\n\n• Mastering English Through Hausa, ga masu jin Hausa da suke son su kware a Turanci.\n• Complete Hausa Mastery for English Speakers, ga masu koyon Hausa daga farko.",
    },
    link: { href: "#courses", en: "See both courses", ha: "Duba kwasa-kwasan" },
    next: ["fees", "duration", "certificate"],
  },
  fees: {
    keys: ["fee", "price", "cost", "pay", "much", "promo", "kudi", "kuɗi", "farashi", "biya", "nawa"],
    emotion: "neutral",
    chip: { en: "How much does it cost?", ha: "Nawa ne kuɗin?" },
    text: {
      en: "We intentionally keep our courses extremely accessible and affordable for everyone. Chat with me directly on WhatsApp at 09035105110 to claim the current student enrollment promo!",
      ha: "Mun saukaka kuɗin kwas ɗin domin kowa ya samu damar karatu! Don samun rangwame na musamman na yau, yi mini magana kai tsaye a WhatsApp: 09035105110, zan aiko maka cikakken bayanin biya da rangwamen da ake da shi yanzu.",
    },
    link: WA,
    next: ["enroll", "certificate", "duration"],
  },
  enroll: {
    keys: ["how to start", "start", "enrol", "register", "join", "apply", "sign up", "rajista", "shiga", "yaya zan fara", "yadda zan fara", "ta yaya zan fara"],
    emotion: "excited",
    chip: { en: "How do I enroll?", ha: "Yaya zan yi rajista?" },
    text: {
      en: "Getting started takes less than 2 minutes:\n1. Choose your track on this page (English through Hausa OR Hausa for English speakers).\n2. Click 'Enroll Now' or chat directly with me on WhatsApp: 09035105110.\n3. Access your video lessons instantly on your smartphone!",
      ha: "Fara karatu yana da sauƙi sosai! Matakai 3 ne kawai:\n1. Zaɓi kwas ɗinka a wannan shafi ('Kwarewa a Turanci Cikin Hausa' ko 'Koyon Hausa').\n2. Danna 'Yi Rajista' ko ka tuntuɓe ni a WhatsApp: 09035105110.\n3. Fara kallon darussanka a wayarka nan take!",
    },
    link: { href: "#courses", en: "Choose a course", ha: "Zaɓi kwas" },
    next: ["fees", "certificate", "contact"],
  },
  duration: {
    keys: ["duration", "how long", "how many weeks", "weeks", "months", "schedule", "lokaci", "tsawon", "har yaushe"],
    emotion: "neutral",
    chip: { en: "How long is each course?", ha: "Har yaushe kwas ɗin yake?" },
    text: {
      en: "Each course card on this page shows its duration and level. For class times or a schedule, ask Mr. AJ on WhatsApp.",
      ha: "Kowane kati na kwas a wannan shafi yana nuna tsawon lokaci da matakin. Don lokutan darasi ko jadawali, ka tambayi Mr. AJ a WhatsApp.",
    },
    link: { href: "#courses", en: "See durations", ha: "Duba tsawon lokaci" },
    next: ["fees", "enroll", "level"],
  },
  fluency: {
    keys: ["how long before", "how long until", "how long will", "how soon", "result", "fast", "quick", "fluent", "fluency", "progress", "weeks", "fara magana", "sakamako", "mako", "kware", "ƙware", "ƙwarewa", "sauri", "yaushe"],
    emotion: "excited",
    chip: { en: "How fast can I become fluent?", ha: "Yaushe zan ƙware?" },
    text: {
      en: "Great question! Most students notice a huge leap in their confidence within just 2 weeks. With 20 minutes of daily practice, you will form complete sentences effortlessly by Week 4, and engage in fluent conversations by Week 8!",
      ha: "Kyakkyawar tambaya! Cikin makonni 2 kacal na farko za ka fara lura da babban canji a furucin kalmominka. Idan ka bi darussan kowace rana na minti 20, a mako na 4 za ka iya gina jimloli da kanka, a mako na 8 kuma za ka yi magana ba tare da fargaba ba!",
    },
    link: { href: "/quiz", en: "Check your level first", ha: "Fara da gwajin matakinka" },
    next: ["shy", "enroll", "certificate"],
  },
  level: {
    keys: ["quiz", "test", "level", "placement", "assess", "matsayi", "gwaji", "mataki"],
    emotion: "excited",
    chip: { en: "How do I test my level?", ha: "Yaya zan gwada matakina?" },
    text: {
      en: "The level test is a 5-minute interactive quiz guided by Mr. AJ AI. It shows your current speaking level in English or Hausa, so you know where to start.",
      ha: "Gwajin matakin tambayoyi ne na mintuna 5 da Mr. AJ AI ke jagoranta. Yana nuna matakin magana da kake kai a Turanci ko Hausa, don ka san inda za ka fara.",
    },
    link: { href: "/quiz", en: "Start the 5-minute test", ha: "Fara gwajin mintuna 5" },
    next: ["courses", "enroll", "fluency"],
  },
  about: {
    keys: ["who", "adam", "jeta", "teacher", "instructor", "about", "malami", "wane", "wace"],
    emotion: "neutral",
    chip: { en: "Who is Mr. AJ?", ha: "Wane ne Mr. AJ?" },
    text: {
      en: "Mr. AJ is Adam Jeta, an English and Hausa teacher with 570K+ followers and 4M+ likes online (@English-with-AJ). AJ Academy is his official learning platform.",
      ha: "Mr. AJ shi ne Adam Jeta, malamin Turanci da Hausa mai mabiya sama da 570K da likes sama da miliyan 4 a yanar gizo (@English-with-AJ). AJ Academy shafinsa na karatu na hukuma ne.",
    },
    link: { href: "#about", en: "Read his story", ha: "Karanta labarinsa" },
    next: ["courses", "certificate", "contact"],
  },
  method: {
    keys: ["method", "approach", "lessons", "hanyar", "koyarwa"],
    emotion: "neutral",
    chip: { en: "How are lessons taught?", ha: "Yaya ake koyarwa?" },
    text: {
      en: "The Teaching Method section of this page explains how lessons work.",
      ha: "Sashen Teaching Method na wannan shafi yana bayyana yadda ake koyarwa.",
    },
    link: { href: "#method", en: "See the method", ha: "Duba hanyar koyarwa" },
    next: ["courses", "level", "enroll"],
  },
  contact: {
    keys: ["contact", "whatsapp", "phone", "call", "email", "number", "tuntuɓa", "tuntuɓi", "waya", "lamba"],
    emotion: "neutral",
    chip: { en: "How can I contact you?", ha: "Yaya zan tuntuɓe ku?" },
    text: {
      en: "You can reach Mr. AJ on WhatsApp at 09035105110, or by email at mrajofficial3510@gmail.com.",
      ha: "Za ka iya tuntuɓar Mr. AJ ta WhatsApp a 09035105110, ko ta imel: mrajofficial3510@gmail.com.",
    },
    link: WA,
    next: ["fees", "enroll", "courses"],
  },
  shy: {
    keys: ["shy", "nervous", "afraid", "scared", "embarrassed", "hesitate", "fear", "kunya", "tsoro", "shakka", "kasa magana"],
    emotion: "welcome",
    chip: { en: "I'm too shy to speak", ha: "Ina jin kunyar magana" },
    text: {
      en: "You are not alone! Over 80% of our learners were once terrified of making grammar mistakes in front of others. My method lets you practice privately through audio feedback until you feel 100% unstoppable.",
      ha: "Kada ka damu ko kaɗan, abokina! Sama da kashi 80% na ɗalibanmu sun fara ne da tsoro ko kunya. Tsarinmu yana ba ka damar yin atisaye a ɓoye, kana aiko mini da sautin muryarka don gyara, har sai ƙwarin gwiwarka ya cika 100%!",
    },
    next: ["enroll", "fluency", "courses"],
  },
  certificate: {
    keys: ["certificate", "diploma", "accredit", "cv", "resume", "shaida", "takarda"],
    emotion: "excited",
    chip: { en: "Do I get a certificate?", ha: "Zan samu takardar shaida?" },
    text: {
      en: "Yes, absolutely! Upon completing the video lectures and scoring 80%+ on your final assessment, you receive an official, verifiable AJ Academy Certificate of Completion signed by Adam Jeta.",
      ha: "Kwarai kuwa! Da zarar ka kammala darussan bidiyo ka kuma samu aƙalla 80% a jarabawar ƙarshe, za a ba ka Takardar Shaida (Verified Certificate) ta AJ Academy mai sa hannun Adam Jeta, wadda za ka iya amfani da ita wajen neman aiki ko ci gaban karatu.",
    },
    next: ["fees", "enroll", "courses"],
  },
  hausa_course: {
    keys: ["learn hausa", "foreigner", "expat", "non hausa", "english to hausa", "koyon hausa", "koyin hausa", "bako", "turanci zuwa hausa"],
    emotion: "welcome",
    chip: { en: "Can I learn Hausa in English?", ha: "Zan iya koyon Hausa ta Turanci?" },
    text: {
      en: "Our 'Complete Hausa Mastery' track is purpose-built for non-Hausa speakers! You will learn standard Hausa pronunciation, cultural etiquette, travel greetings, and market negotiations using clear English instruction.",
      ha: "Idan kana da aboki baƙo ko wanda ba Bahaushe ba, kwas ɗinmu na 'Complete Hausa Mastery' zai koya masa Hausa tun daga tushe har zuwa gaisuwa da kasuwanci cikin Turanci!",
    },
    link: { href: "#courses", en: "See the Hausa course", ha: "Duba kwas ɗin Hausa" },
    next: ["enroll", "fees", "level"],
  },
  discouraged: {
    keys: ["hard", "difficult", "failed", "not good", "struggle", "wahala", "gaji", "ban iya"],
    emotion: "sad",
    chip: { en: "Is it too hard for me?", ha: "Shin zai yi min wahala?" },
    text: {
      en: "Don't be discouraged! Traditional textbooks fail because they teach dry rules without relatable context. With our step-by-step approach, speaking becomes second nature. You can do this!",
      ha: "Kada ka fid da rai! Babu wanda aka haifa yana jin Turanci. Dalilin da ya sa na ƙirƙiri wannan tsari shi ne don in sauƙaƙa maka komai a yarenka na gida. Tare da ni, za ka iya!",
    },
    next: ["shy", "level", "enroll"],
  },
  thanks: {
    keys: ["thanks", "thank", "nagode", "godiya", "na gode"],
    emotion: "excited",
    text: {
      en: "You're welcome! Is there anything else you'd like to know?",
      ha: "Ba komai! Akwai wani abu kuma da kake son sani?",
    },
    next: STARTERS,
  },
  // Lowest priority: only wins when nothing else matches
  greeting: {
    keys: ["hello", "hi", "hey", "sannu", "barka", "salam", "good morning", "good afternoon"],
    emotion: "welcome",
    text: { en: "Hello! What would you like to know?", ha: "Sannu! Me kake son sani?" },
    next: STARTERS,
  },
};

const FALLBACK: Intent = {
  keys: [],
  emotion: "sad",
  text: {
    en: "I'm not sure I understood that. Pick one of these, or ask Mr. AJ directly on WhatsApp.",
    ha: "Ban fahimci wannan sosai ba. Zaɓi ɗaya daga cikin waɗannan, ko ka tambayi Mr. AJ kai tsaye a WhatsApp.",
  },
  link: WA,
  next: ["courses", "fees", "enroll", "contact"],
};

const norm = (s: string) => s.toLowerCase().normalize("NFC").trim();

function findIntent(input: string): Intent {
  const text = norm(input);

  // A tapped suggestion matches its intent exactly
  for (const intent of Object.values(INTENTS)) {
    if (intent.chip && (norm(intent.chip.en) === text || norm(intent.chip.ha) === text)) return intent;
  }

  const tokens = text.split(/[^\p{L}\p{N}']+/u).filter(Boolean);
  let best: Intent = FALLBACK;
  let bestScore = 0;

  for (const intent of Object.values(INTENTS)) {
    let score = 0;
    for (const key of intent.keys) {
      const hit = key.includes(" ")
        ? text.includes(key)
        : tokens.some((t) => t === key || (key.length >= 4 && t.startsWith(key)));
      if (hit) score += key.includes(" ") ? 2 : 1; // phrases are stronger evidence
    }
    if (score > bestScore) {
      best = intent;
      bestScore = score;
    }
  }
  return best;
}

const chipsFor = (ids: string[], lang: Lang) =>
  ids.map((id) => INTENTS[id]?.chip?.[lang]).filter((c): c is string => Boolean(c));

export function getStarterChips(language: string): string[] {
  return chipsFor(STARTERS, language === "ha" ? "ha" : "en");
}

export function getMrAjReply(input: string, language: string): AjReply {
  const lang: Lang = language === "ha" ? "ha" : "en";
  const intent = findIntent(input);
  return {
    text: intent.text[lang],
    emotion: intent.emotion,
    suggestions: chipsFor(intent.next, lang),
    link: intent.link ? { href: intent.link.href, label: intent.link[lang] } : undefined,
  };
}