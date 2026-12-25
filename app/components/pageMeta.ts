import type { Language } from "./language";

/** Nav-aligned page labels used in document titles: `[label] | Plectrum` */
export const pageLabels: Record<string, Record<Language, string>> = {
  "/": {
    en: "Smart Tactile Feedback",
    he: "וויסות חושי מרחוק",
    ar: "تكامل حسي عن بُعد",
    ru: "Дистанционная сенсорная интеграция",
  },
  "/technology": {
    en: "Technology",
    he: "טכנולוגיה",
    ar: "التكنولوجيا",
    ru: "Технология",
  },
  "/clinical": {
    en: "Applications",
    he: "תחומי יישום",
    ar: "التطبيق السريري",
    ru: "Клиника",
  },
  "/prototypes": {
    en: "Prototypes",
    he: "אבות טיפוס",
    ar: "النماذج الأولية",
    ru: "Прототипы",
  },
  "/company": {
    en: "Company",
    he: "החברה",
    ar: "الشركة",
    ru: "Компания",
  },
  "/markets": {
    en: "Other Markets",
    he: "שווקים נוספים",
    ar: "أسواق أخرى",
    ru: "Другие рынки",
  },
  "/markets/gaming": {
    en: "Gaming & XR",
    he: "גיימינג ו־XR",
    ar: "الألعاب وXR",
    ru: "Игры и XR",
  },
};

const descriptions: Record<string, Record<Language, string>> = {
  "/": {
    en: "Plectrum brings physical support to the digital world. Plectrum's smart wearables deliver soothing, remote touch sensations to help manage daily stress, support a balanced routine, and provide tracking and data measurement throughout the hours of product usage.",
    he: "Plectrum מאפשרת התערבות פיזית מדידה הנשלטת בתוכנה באמצעות אבות טיפוס של רטט מדויק ופלטפורמת FABTIVE לבד אקטיבי.",
    ar: "تتيح Plectrum تدخلاً جسديًا قابلاً للقياس والتحكم عبر نماذج اهتزاز دقيقة ومنصة FABTIVE للنسيج النشط.",
    ru: "Plectrum обеспечивает измеримое программное физическое вмешательство через вибрационные прототипы и запатентованную платформу активной ткани FABTIVE.",
  },
  "/technology": {
    en: "Working vibration prototypes for current validation work and FABTIVE, the patented active-fabric platform for continuous sensory integration.",
    he: "אבות טיפוס רטט לעבודת אימות נוכחית ו־FABTIVE, פלטפורמת הבד האקטיבי הפטנטית לאינטגרציה חושית רציפה.",
    ar: "نماذج اهتزاز لأعمال التحقق الحالية وFABTIVE، منصة النسيج النشط المحمية ببراءة للتكامل الحسي المستمر.",
    ru: "Вибрационные прототипы для текущей валидации и FABTIVE — запатентованная платформа активной ткани для непрерывной сенсорной интеграции.",
  },
  "/clinical": {
    en: "Professional sensory integration with working vibration prototypes and FABTIVE active fabric for continuous physical sensation.",
    he: "אינטגרציה חושית מקצועית עם אבות טיפוס רטט ו־FABTIVE, בד אקטיבי לתחושה פיזית רציפה.",
    ar: "تكامل حسي مهني مع نماذج اهتزاز عاملة ونسيج FABTIVE النشط للإحساس الجسدي المستمر.",
    ru: "Профессиональная сенсорная интеграция с вибрационными прототипами и активной тканью FABTIVE.",
  },
  "/prototypes": {
    en: "Explore Plectrum's four functional vibration prototypes in 3D, distinct from the patented FABTIVE active-fabric platform.",
    he: "גלו בתלת־ממד את ארבעת אבות הטיפוס הפונקציונליים של Plectrum, הנפרדים מפלטפורמת FABTIVE.",
    ar: "استكشف نماذج Plectrum الأربعة الوظيفية ثلاثية الأبعاد، وهي مختلفة عن منصة FABTIVE.",
    ru: "Изучите четыре функциональных вибрационных прототипа Plectrum в 3D, отдельно от платформы FABTIVE.",
  },
  "/company": {
    en: "Plectrum combines software, clinical practice and wearable prototypes while developing FABTIVE active fabric.",
    he: "Plectrum מחברת תוכנה, פרקטיקה קלינית ואבות טיפוס לבישים, ומפתחת את FABTIVE.",
    ar: "تجمع Plectrum بين البرمجيات والممارسة السريرية والنماذج القابلة للارتداء مع تطوير FABTIVE.",
    ru: "Plectrum объединяет ПО, клиническую практику и носимые прототипы, развивая FABTIVE.",
  },
  "/markets": {
    en: "Beyond wellness: the markets Plectrum's programmable-touch platform can add to, starting with gaming and XR.",
    he: "מעבר לרווחה: השווקים שפלטפורמת המגע הניתן לתכנות של Plectrum יכולה להוסיף להם, החל מגיימינג ו־XR.",
    ar: "ما بعد الرفاهية: الأسواق التي يمكن لمنصة اللمس القابل للبرمجة من Plectrum أن تضيف إليها، بدءًا بالألعاب وXR.",
    ru: "За пределами wellness: рынки для программируемого осязания Plectrum, начиная с игр и XR.",
  },
  "/markets/gaming": {
    en: "Feel the game, not just see it. Plectrum brings programmable touch to gaming and XR. Reserve early access for $50, refundable if we do not go into production.",
    he: "להרגיש את המשחק, לא רק לראות אותו. Plectrum מביאה מגע ניתן לתכנות לגיימינג ול־XR. שריון גישה מוקדמת ב־$50, בהחזר מלא אם לא נעבור לייצור.",
    ar: "اشعر باللعبة، لا تكتفِ برؤيتها. احجز وصولًا مبكرًا مقابل 50$، قابلة للاسترداد إن لم ننتقل إلى الإنتاج.",
    ru: "Почувствуйте игру. Ранний доступ за $50 с возвратом, если продукт не пойдёт в производство.",
  },
};

export function localizedTitle(route: string, language: Language): string {
  if (route === "/" && language === "en") {
    return "Remote Wellness via Advanced Wearables.";
  }
  if (route === "/") {
    return `Plectrum | ${pageLabels["/"][language]}`;
  }
  const label = pageLabels[route]?.[language] ?? pageLabels["/"][language];
  return `${label} | Plectrum`;
}

export function localizedDescription(route: string, language: Language): string {
  return descriptions[route]?.[language] ?? descriptions["/"][language];
}

export function getRouteMeta(route: string, language: Language) {
  return {
    title: localizedTitle(route, language),
    description: localizedDescription(route, language),
  };
}
