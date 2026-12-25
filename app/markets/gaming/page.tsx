"use client";

import { useEffect, useRef, useState } from "react";
import { SiteShell } from "../../components/SiteShell";
import { useLanguage } from "../../components/LanguageProvider";
import "./gaming.css";

/**
 * Where every "Reserve for $50" button goes.
 * Replace with the Stripe Payment Link (or other checkout URL) once it exists.
 */
const RESERVE_URL = `mailto:gabriel@plectrum.biz?subject=${encodeURIComponent(
  "Plectrum Gaming | $50 early-access reservation",
)}`;

type Zone = "chest" | "shoulders" | "arms" | "hand";

const copy = {
  en: {
    marketsLabel: "Other markets",
    markets: [
      ["Gaming & XR", true],
      ["Longevity & Cognitive Presence", false],
      ["Defense", false],
      ["Automotive", false],
      ["Esports", false],
    ] as [string, boolean][],
    soon: "Soon",
    badge: "Early-access reservations now open",
    kicker: "Wearable haptics for gaming and XR",
    title: ["Feel the Game."],
    intro:
      "Plectrum adds the missing sense to the games you play: real touch, delivered through a smart shirt and a pair of gloves, in sync with every moment on screen.",
    reserve: "Reserve for $50",
    how: "See how it works",
    refundNote: "Fully refunded if we do not go into production",
    stats: [
      ["$50", "Refundable early-access reservation"],
      ["Shirt + Gloves", "Upper body and both hands"],
      ["Real time", "Touch synced to what happens on screen"],
      ["Android · Windows · XR", "SDK, including Unity"],
    ],
    gearLabel: "The gear",
    gearTitle: ["One Shirt. A Pair of Gloves.", "Every World You Play."],
    gearBody:
      "A shirt and a pair of gloves, independently controlled tactile points, and one goal: to make what happens on screen land on your body. Hits are directional: a shot from the left lands on the left, and something behind you is felt on your back.",
    gearPoints: [
      ["Chest & back", "Impacts, pressure and direction, felt front or back."],
      ["Shoulders & upper arms", "Recoil, contact and movement from the shoulders to the elbows."],
      ["Forearms", "Contact and movement down to the wrists."],
      ["Hands", "Touch, grip and texture on both hands, from palm to fingertips."],
    ],
    worldsTitle: ["Real Touch.", "Wherever the Game", "Takes You."],
    worldsBody:
      "Your room stays your room. Your body goes into the game. Plectrum turns game events into precise physical sensations, so a world you only saw becomes a world you feel.",
    worldsFrom: "Your room",
    worldsTo: "Your game",
    worldsHint: "Switch to step in",
    features: {
      intensityLabel: "01",
      intensityTitle: "From a Whisper to an Impact",
      intensityBody:
        "Every tactile point is programmable in intensity and pattern: a faint tick of something nearby, a heartbeat, the full weight of a hit.",
      intensityLevels: ["Whisper", "Light", "Pulse", "Strong", "Impact"],
      intensityHint: "Drag to set the intensity",
      mapLabel: "02",
      mapTitle: "Feel Where It Came From",
      mapBody:
        "Hits are directional. A shot from the left lands on the left. Something behind you is felt on your back. Pick a zone to see where it is felt.",
      zones: { chest: "Chest", shoulders: "Shoulders", arms: "Arms", hand: "Hands" },
    },
    playLabel: "Made for play",
    playTitle: ["Play the Worlds", "You Already Love."],
    playBody:
      "Battles, scares, or just a high five with a friend across the world. The more you imagine, the more there is to feel.",
    worlds: [
      ["Action", "Every hit has a direction", "/gaming/world-action.webp"],
      ["Horror", "Feel your heart pounding", "/gaming/world-horror.webp"],
      ["Social", "A touch from far away", "/gaming/world-social.webp"],
      ["Imagination", "Anything you can imagine, and beyond", "/gaming/world-imagine.webp"],
    ],
    worksWith: "Works with",
    platforms: ["XR headsets", "Windows PC", "Android", "Unity SDK"],
    wearTitle: "Easy to Wear. Easy to Play.",
    wear: [
      ["A shirt that fits like a base layer", "Light, fitted fabric with the tactile points built in. Put it on and play."],
      ["Gloves for real interaction", "A pair of gloves with tactile points on the fingertips and palms, made for hand tracking: no controller in your hands, just your hands, feeling what they touch."],
      ["Wireless", "Bluetooth connection and USB-C charging. No cables between you and the game."],
      ["Pair once, play everywhere", "One setup in the app, then the wearables follow the game."],
    ],
    reserveLabel: "Early-access reservation",
    reserveTitle: ["Reserve for $50.", "Be First to Feel It."],
    reserveBody: "Reservers get first access to Plectrum's gaming wearables, before they are offered to the public.",
    perks: [
      ["Early access", "Your private link arrives before public sales open."],
      ["First-batch priority", "Reserved orders ship from the very first production run."],
      ["Shape the product", "Reservers are invited to share feedback during development."],
      ["Fully refundable", "If we do not go into production, your $50 is refunded in full."],
    ],
    cardTitle: "Plectrum Gaming reservation",
    cardToday: "today",
    cardRefund: "Refunded in full if we do not go into production",
    cardRows: [
      ["Includes", "Shirt + pair of gloves"],
      ["Access", "Before public sales"],
      ["Shipping", "First production batch"],
    ],
    cardButton: "Reserve my spot for $50",
    steps: [
      ["Reserve today", "Pay $50 to lock in your early-access spot."],
      ["Hear it first", "Progress updates and launch timing, before anyone else."],
      ["Claim your gear", "When production starts, complete your order with priority."],
    ],
    faqLabel: "Questions",
    faqTitle: ["Questions,", "Answered."],
    faq: [
      ["What do I get for $50?", "An early-access spot: first access before public sales, priority shipping from the first production batch, and an invitation to share feedback during development."],
      ["Can I get my $50 back?", "Yes. If Plectrum does not go into production of the gaming wearables, your $50 is refunded in full."],
      ["Which wearables are included?", "The gaming line starts with the Plectrum smart shirt and a pair of smart gloves."],
      ["When will it ship?", "A launch date has not been announced yet. Reservers will be the first to hear about timing."],
      ["Which platforms are supported?", "Plectrum's SDK supports Android, Windows and XR environments, with development environments for Unity. Supported games will be announced as development progresses."],
    ],
    finalTitle: ["Claim Your", "Early-Access Spot."],
    finalBody: "First access, first-batch priority, and a $50 reservation refunded in full if we do not go into production.",
    floating: "Reserve for $50",
  },
  he: {
    marketsLabel: "שווקים נוספים",
    markets: [
      ["גיימינג ו־XR", true],
      ["Longevity & Cognitive Presence", false],
      ["ביטחון", false],
      ["רכב", false],
      ["ספורט אלקטרוני", false],
    ] as [string, boolean][],
    soon: "בקרוב",
    badge: "ההרשמה לגישה מוקדמת פתוחה",
    kicker: "לבוש הפטי לגיימינג ול־XR",
    title: ["להרגיש את המשחק."],
    intro:
      "פלקטרום מוסיפה את החוש החסר למשחקים שלכם: מגע אמיתי, דרך חולצה חכמה וזוג כפפות, בסנכרון עם כל רגע על המסך.",
    reserve: "שריון ב־$50",
    how: "איך זה עובד",
    refundNote: "החזר מלא אם לא נעבור לייצור",
    stats: [
      ["$50", "שריון גישה מוקדמת בהחזר מלא"],
      ["Shirt + Gloves", "פלג גוף עליון ושתי הידיים"],
      ["Real time", "מגע מסונכרן עם מה שקורה על המסך"],
      ["Android · Windows · XR", "סביבות פיתוח (SDK), כולל Unity"],
    ],
    gearLabel: "הציוד",
    gearTitle: ["חולצה אחת. זוג כפפות.", "כל עולם שאתם משחקים בו."],
    gearBody:
      "חולצה וזוג כפפות, נקודות מגע הנשלטות בנפרד, ומטרה אחת: שמה שקורה על המסך ינחת על הגוף. הפגיעות כיווניות: ירייה משמאל נוחתת משמאל, ומשהו מאחוריכם מורגש בגב.",
    gearPoints: [
      ["חזה וגב", "פגיעות, לחץ וכיוון, מלפנים או מאחור."],
      ["כתפיים וזרועות עליונות", "רתע, מגע ותנועה מהכתפיים ועד המרפקים."],
      ["אמות", "מגע ותנועה עד שורש כף היד."],
      ["ידיים", "מגע, אחיזה ומרקם בשתי הידיים, מכף היד ועד קצות האצבעות."],
    ],
    worldsTitle: ["מגע אמיתי.", "לכל מקום", "שהמשחק לוקח אתכם."],
    worldsBody:
      "החדר נשאר החדר שלכם. הגוף נכנס למשחק. פלקטרום מתרגמת אירועים במשחק לתחושות פיזיות מדויקות, כך שעולם שרק ראיתם הופך לעולם שאתם מרגישים.",
    worldsFrom: "החדר שלכם",
    worldsTo: "המשחק שלכם",
    worldsHint: "החליפו כדי להיכנס",
    features: {
      intensityLabel: "01",
      intensityTitle: "מלחישה ועד פגיעה",
      intensityBody:
        "כל נקודת מגע ניתנת לתכנות בעוצמה ובדפוס: תקתוק עדין של משהו קרוב, דופק, או כל המשקל של פגיעה.",
      intensityLevels: ["לחישה", "קל", "פעימה", "חזק", "פגיעה"],
      intensityHint: "גררו כדי לקבוע עוצמה",
      mapLabel: "02",
      mapTitle: "להרגיש מאיפה זה הגיע",
      mapBody:
        "הפגיעות כיווניות. ירייה משמאל נוחתת משמאל. משהו מאחוריכם מורגש בגב. בחרו אזור כדי לראות איפה מרגישים.",
      zones: { chest: "חזה", shoulders: "כתפיים", arms: "זרועות", hand: "ידיים" },
    },
    playLabel: "נבנה למשחק",
    playTitle: ["לשחק בעולמות", "שאתם כבר אוהבים."],
    playBody:
      "קרבות, אימה, או סתם כיף עם חבר מהצד השני של העולם. ככל שמדמיינים יותר, יש יותר מה להרגיש.",
    worlds: [
      ["אקשן", "לכל פגיעה יש כיוון", "/gaming/world-action.webp"],
      ["אימה", "תרגישו את דפיקות הלב", "/gaming/world-horror.webp"],
      ["חברתי", "מגע מרחוק", "/gaming/world-social.webp"],
      ["דמיון", "כל מה שתרצו לדמיין, ומעבר לו", "/gaming/world-imagine.webp"],
    ],
    worksWith: "עובד עם",
    platforms: ["משקפי XR", "Windows PC", "Android", "Unity SDK"],
    wearTitle: "קל ללבוש. קל לשחק.",
    wear: [
      ["חולצה שמתלבשת כמו שכבת בסיס", "בד קל וצמוד עם נקודות המגע בתוכו. לובשים ומשחקים."],
      ["כפפות לאינטראקציה אמיתית", "זוג כפפות עם נקודות מגע בקצות האצבעות ובכפות הידיים, שנבנו למעקב ידיים: בלי שלט ביד, רק הידיים שלכם, שמרגישות את מה שהן נוגעות בו."],
      ["אלחוטי", "חיבור Bluetooth וטעינת USB-C. בלי כבלים בינכם לבין המשחק."],
      ["מצמידים פעם אחת, משחקים בכל מקום", "הגדרה אחת באפליקציה, ומשם הלבישים עוקבים אחרי המשחק."],
    ],
    reserveLabel: "שריון גישה מוקדמת",
    reserveTitle: ["שריון ב־$50.", "ראשונים להרגיש."],
    reserveBody: "מי ששריין מקבל גישה ראשונה ללבישים לגיימינג של פלקטרום, לפני שהם מוצעים לציבור.",
    perks: [
      ["גישה מוקדמת", "קישור פרטי יגיע אליכם לפני פתיחת המכירה לציבור."],
      ["עדיפות בסבב הראשון", "הזמנות משוריינות יישלחו מסבב הייצור הראשון."],
      ["השפעה על המוצר", "משריינים מוזמנים לשתף משוב במהלך הפיתוח."],
      ["החזר מלא", "אם לא נעבור לייצור, ה־$50 יוחזרו במלואם."],
    ],
    cardTitle: "שריון Plectrum Gaming",
    cardToday: "היום",
    cardRefund: "החזר מלא אם לא נעבור לייצור",
    cardRows: [
      ["כולל", "חולצה + זוג כפפות"],
      ["גישה", "לפני המכירה לציבור"],
      ["משלוח", "מסבב הייצור הראשון"],
    ],
    cardButton: "לשריון המקום ב־$50",
    steps: [
      ["משריינים היום", "תשלום של $50 נועל את המקום שלכם בגישה המוקדמת."],
      ["שומעים ראשונים", "עדכוני התקדמות ומועדי השקה, לפני כולם."],
      ["מממשים את ההזמנה", "כשהייצור מתחיל, משלימים את ההזמנה בעדיפות."],
    ],
    faqLabel: "שאלות",
    faqTitle: ["שאלות", "ותשובות."],
    faq: [
      ["מה מקבלים תמורת $50?", "מקום בגישה המוקדמת: גישה ראשונה לפני המכירה לציבור, עדיפות במשלוח מסבב הייצור הראשון והזמנה לשתף משוב במהלך הפיתוח."],
      ["אפשר לקבל את ה־$50 בחזרה?", "כן. אם פלקטרום לא תעבור לייצור של הלבישים לגיימינג, ה־$50 יוחזרו במלואם."],
      ["אילו פריטים כלולים?", "קו הגיימינג מתחיל בחולצה החכמה ובזוג הכפפות החכמות של פלקטרום."],
      ["מתי זה יישלח?", "מועד השקה עדיין לא פורסם. המשריינים יהיו הראשונים לשמוע על לוחות הזמנים."],
      ["באילו פלטפורמות זה נתמך?", "ה־SDK של פלקטרום תומך בסביבות Android, Windows ו־XR, וכולל סביבות פיתוח ל־Unity. משחקים נתמכים יפורסמו עם התקדמות הפיתוח."],
    ],
    finalTitle: ["שריינו את המקום", "שלכם בגישה המוקדמת."],
    finalBody: "גישה ראשונה, עדיפות בסבב הראשון ושריון של $50 בהחזר מלא אם לא נעבור לייצור.",
    floating: "שריון ב־$50",
  },
};

/** Touch points detected on /gaming/body.webp, in percent of the image.
 * shoulders = shoulders and upper arms (above the elbow), arms = forearms. */
const zoneDots: Record<Zone, [number, number][]> = {
  chest: [[39.3, 18], [60.3, 18], [42.1, 18.6], [57.4, 18.6], [45.1, 19], [54.5, 19], [48.3, 19.3], [51.4, 19.3], [38.3, 20.8], [61.2, 20.8], [41.5, 21.3], [58.1, 21.4], [44.8, 21.8], [54.9, 21.8], [48.2, 22.1], [51.6, 22.1], [37.5, 23.8], [62.1, 23.8], [41, 24.3], [58.7, 24.4], [44.5, 24.7], [55.2, 24.7], [48.1, 24.9], [51.6, 24.9], [36.9, 27.1], [62.8, 27.1], [40.6, 27.6], [59.1, 27.6], [44.3, 27.9], [55.4, 27.9], [48, 28.1], [51.7, 28.1], [62.7, 30.6], [36.8, 30.7], [40.4, 31.1], [59.2, 31.1], [44.2, 31.2], [55.5, 31.3], [48, 31.4], [51.7, 31.4], [37.4, 33.9], [62.2, 34.1], [40.8, 34.4], [58.8, 34.4], [44.3, 34.6], [55.3, 34.6], [48, 34.7], [51.7, 34.7], [61.3, 37.1], [38.1, 37.2], [41, 37.7], [58.5, 37.7], [44.4, 37.9], [48, 37.9], [51.6, 37.9], [55.2, 37.9], [41, 40.9], [58.5, 40.9], [44.4, 41.1], [48, 41.1], [51.6, 41.1], [55.1, 41.1], [58.4, 44.1], [41, 44.2], [44.4, 44.3], [48, 44.3], [51.6, 44.3], [55.1, 44.3], [41.1, 47.4], [58.3, 47.4], [44.5, 47.5], [55, 47.5], [51.6, 47.6], [47.9, 47.7], [41.1, 50.7], [58.2, 50.7], [44.5, 50.9], [55, 50.9], [47.9, 51], [51.5, 51], [41.1, 54], [58.2, 54], [44.5, 54.3], [54.9, 54.3], [48, 54.4], [51.5, 54.4], [58.3, 57.3], [41.1, 57.4], [54.9, 57.5], [44.5, 57.7], [48, 57.8], [51.5, 57.8], [58.2, 60.8], [41.1, 60.9], [44.4, 61.1], [54.9, 61.1], [47.9, 61.2], [51.5, 61.2], [41.1, 64.2], [58.1, 64.2], [54.9, 64.4], [44.5, 64.5], [47.9, 64.6], [51.4, 64.6], [58.1, 67.4], [41.1, 67.5], [54.8, 67.7], [44.5, 67.8], [47.9, 67.9], [51.4, 67.9], [41.1, 70.7], [58.1, 70.7], [44.5, 71], [54.8, 71], [47.9, 71.1], [51.4, 71.1], [41.1, 73.9], [58, 73.9], [44.5, 74.1], [54.7, 74.1], [47.9, 74.3], [51.3, 74.3]],
  shoulders: [[37, 11.7], [62.4, 11.7], [65.2, 13.1], [34.1, 13.2], [37.6, 13.3], [61.7, 13.3], [67.3, 13.8], [32.2, 13.9], [64.3, 14.6], [34.9, 14.7], [70.3, 14.8], [29, 14.9], [30.1, 15.7], [69.3, 15.7], [32.4, 16.5], [26.6, 16.6], [66.8, 16.6], [72.9, 16.6], [27.8, 17.5], [71.6, 17.6], [29.8, 18.9], [69.6, 18.9], [24.1, 19.4], [75.2, 19.4], [73.9, 20], [25.4, 20.1], [27.4, 21.4], [71.8, 21.4], [23.8, 23.1], [75.5, 23.1], [25.8, 24.3], [73.4, 24.4], [22.7, 26.6], [76.6, 26.6], [24.8, 27.5], [74.4, 27.5], [21.4, 32.8], [77.9, 33.2], [24.4, 33.5], [74.9, 33.5], [78.1, 35.8], [21.1, 35.9], [23.6, 36.6], [75.7, 36.7], [20.3, 39.1], [78.9, 39.2], [22.7, 39.9], [76.5, 39.9], [19.8, 42.1], [79.4, 42.2], [22.1, 42.9], [77.2, 43]],
  arms: [[18.1, 47.9], [81.1, 48], [17.5, 50.7], [81.8, 50.8], [20.6, 51.1], [78.8, 51.2], [17.1, 53.6], [82.2, 53.7], [20.4, 54], [79.1, 54.1], [16.8, 56.8], [82.6, 56.8], [19.9, 57], [79.4, 57.1], [16.6, 59.8], [82.8, 59.8], [19.4, 60.1], [80, 60.2], [16.2, 62.7], [83.2, 62.8], [18.9, 63], [80.5, 63.1], [15.7, 65.5], [83.9, 65.7], [18.3, 65.9], [81, 66]],
  hand: [[15.3, 74.7], [84.1, 74.7], [17.5, 75.1], [81.9, 75.1], [19.6, 75.3], [79.9, 75.3], [11.3, 75.6], [88, 75.6], [14.5, 77], [84.9, 77], [90.2, 77.1], [9.2, 77.2], [20.2, 77.5], [79.1, 77.5], [16.4, 77.6], [18.2, 77.7], [81.1, 77.7], [83.1, 77.7], [7.1, 79.1], [92.3, 79.1], [13.4, 79.3], [85.9, 79.3], [20.6, 79.7], [78.8, 79.7], [15.8, 80.1], [83.6, 80.1], [18.2, 80.3], [81.2, 80.3], [12.4, 81.6], [87, 81.6], [78.5, 81.8], [20.9, 81.9], [15.4, 82.6], [81.1, 82.6], [84, 82.6], [18.2, 82.7], [21.6, 83.8], [11.1, 84], [77.8, 84], [88.2, 84], [18.3, 85.4], [14.6, 85.5], [80.9, 85.5], [84.7, 85.5], [77.1, 85.6], [22.2, 85.7], [89.1, 86.3], [10.4, 86.4], [22.6, 87.7], [76.7, 87.7], [18.3, 87.9], [80.9, 87.9], [14.3, 88.3], [85, 88.3], [9.6, 88.6], [89.7, 88.7], [18.4, 90.3], [80.8, 90.3], [14, 90.8], [85.3, 90.9]],
};

const pointZones: Zone[] = ["chest", "shoulders", "arms", "hand"];

function Lines({ lines }: { lines: string[] }) {
  return <>{lines.map((line, index) => <span className="g-line" key={index}>{line}</span>)}</>;
}

function Arrow() {
  return <span className="g-arrow" aria-hidden="true">→</span>;
}

export default function GamingPage() {
  const { language } = useLanguage();
  const t = language === "he" ? copy.he : copy.en;
  const heroRef = useRef<HTMLElement>(null);
  const reserveRef = useRef<HTMLElement>(null);
  const [pastHero, setPastHero] = useState(false);
  const [atReserve, setAtReserve] = useState(false);
  const [level, setLevel] = useState(3);
  const [zone, setZone] = useState<Zone>("chest");
  const [inGame, setInGame] = useState(false);
  const [autoSwitch, setAutoSwitch] = useState(true);
  const [marketsOpen, setMarketsOpen] = useState(false);
  const marketsRef = useRef<HTMLDivElement>(null);
  const [world, setWorld] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const heroObserver = new IntersectionObserver(([entry]) => setPastHero(!entry.isIntersecting), {
      rootMargin: "-160px 0px 0px 0px",
    });
    const reserveObserver = new IntersectionObserver(([entry]) => setAtReserve(entry.isIntersecting), {
      threshold: 0.15,
    });
    if (heroRef.current) heroObserver.observe(heroRef.current);
    if (reserveRef.current) reserveObserver.observe(reserveRef.current);
    return () => {
      heroObserver.disconnect();
      reserveObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!autoSwitch || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setInGame((value) => !value), 3600);
    return () => window.clearInterval(timer);
  }, [autoSwitch]);

  useEffect(() => {
    if (!marketsOpen) return;
    const close = (event: MouseEvent | KeyboardEvent) => {
      if (event instanceof KeyboardEvent ? event.key === "Escape" : !marketsRef.current?.contains(event.target as Node)) {
        setMarketsOpen(false);
      }
    };
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", close);
    };
  }, [marketsOpen]);

  const chooseView = (game: boolean) => {
    setAutoSwitch(false);
    setInGame(game);
  };

  const showFloating = pastHero && !atReserve;
  const f = t.features;

  return (
    <SiteShell>
      <div className="g-page">
        {/* ---------- HERO ---------- */}
        <section className="g-hero" ref={heroRef}>
          <div className="g-hero-media" aria-hidden="true" />
          <div className="g-hero-copy">
            <div className="g-hero-top">
              <div className="g-markets" ref={marketsRef}>
                <button
                  type="button"
                  className="g-markets-toggle"
                  aria-expanded={marketsOpen}
                  aria-controls="g-markets-menu"
                  onClick={() => setMarketsOpen((value) => !value)}
                >
                  <span>{t.marketsLabel}</span>
                  <strong>{t.markets.find(([, active]) => active)?.[0]}</strong>
                  <svg viewBox="0 0 12 8" aria-hidden="true"><path d="M1 1.5 6 6.5l5-5" /></svg>
                </button>
                {marketsOpen && (
                  <ul className="g-markets-menu" id="g-markets-menu">
                    {t.markets.map(([name, active]) => (
                      <li key={name} className={active ? "is-active" : "is-disabled"} aria-disabled={active ? undefined : true}>
                        <bdi dir="auto">{name}</bdi>
                        {active ? <i aria-hidden="true" /> : <small>{t.soon}</small>}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              <p className="g-badge"><i aria-hidden="true" />{t.badge}</p>
            </div>
            <p className="g-kicker">{t.kicker}</p>
            <h1><Lines lines={t.title} /></h1>
            <p className="g-hero-intro">{t.intro}</p>
            <div className="g-hero-actions">
              <a className="g-btn g-btn-primary" href={RESERVE_URL}>{t.reserve}<Arrow /></a>
              <a className="g-btn g-btn-ghost" href="#gear">{t.how}</a>
            </div>
            <p className="g-hero-note">{t.refundNote}</p>
          </div>
          <div className="g-hero-stats">
            {t.stats.map(([value, label]) => (
              <div key={value}>
                <strong><bdi dir="ltr">{value}</bdi></strong>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ---------- THE GEAR ---------- */}
        <section className="g-gear" id="gear">
          <div className="g-gear-copy">
            <p className="g-dot-label">{t.gearLabel}</p>
            <h2><Lines lines={t.gearTitle} /></h2>
            <p>{t.gearBody}</p>
            <ul className="g-gear-points">
              {t.gearPoints.map(([title, body], index) => {
                const key = pointZones[index];
                return (
                  <li key={title}>
                    <button
                      type="button"
                      className={key === zone ? "g-gear-point is-active" : "g-gear-point"}
                      aria-pressed={key === zone}
                      onClick={() => setZone(key)}
                      onPointerEnter={(event) => event.pointerType === "mouse" && setZone(key)}
                    >
                      <i aria-hidden="true" />
                      <span><strong>{title}</strong><span>{body}</span></span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
          <figure className="g-body">
            {/* eslint-disable-next-line @next/next/no-img-element -- generated product photograph */}
            <img src="/gaming/body.webp" alt="Plectrum gaming shirt and a pair of gloves with touch points" width={1024} height={1024} loading="lazy" />
            {(Object.keys(zoneDots) as Zone[]).map((key) =>
              zoneDots[key].map(([x, y], index) => (
                <i
                  className={key === zone ? "g-spot is-active" : "g-spot"}
                  style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${(index % 7) * 120}ms` }}
                  aria-hidden="true"
                  key={`${key}-${index}`}
                />
              )),
            )}
          </figure>
        </section>

        {/* ---------- ROOM TO GAME (light sheet) ---------- */}
        <section className="g-sheet g-sheet-light g-worlds">
          <div className="g-worlds-copy">
            <h2><Lines lines={t.worldsTitle} /></h2>
            <p>{t.worldsBody}</p>
            <div className="g-worlds-switch" role="group" aria-label={t.worldsHint}>
              <button type="button" className={inGame ? "" : "is-on"} aria-pressed={!inGame} onClick={() => chooseView(false)}>
                {t.worldsFrom}
              </button>
              <button type="button" className={inGame ? "is-on" : ""} aria-pressed={inGame} onClick={() => chooseView(true)}>
                {t.worldsTo}
              </button>
            </div>
          </div>
          <figure className={inGame ? "g-worlds-figure is-game" : "g-worlds-figure"}>
            {/* eslint-disable-next-line @next/next/no-img-element -- generated photograph */}
            <img src="/gaming/room.webp" alt="" width={1024} height={1024} loading="lazy" />
            {/* eslint-disable-next-line @next/next/no-img-element -- generated photograph */}
            <img className="g-worlds-game" src="/gaming/game.webp" alt="" width={1024} height={1024} loading="lazy" />
            <figcaption>{inGame ? t.worldsTo : t.worldsFrom}</figcaption>
          </figure>
        </section>

        {/* ---------- FEATURE CARDS ---------- */}
        <section className="g-sheet g-sheet-light g-features">
          {/* 01 intensity */}
          <article className="g-card g-card-blue">
            <div className="g-card-copy">
              <span className="g-card-num">{f.intensityLabel}</span>
              <h3>{f.intensityTitle}</h3>
              <p>{f.intensityBody}</p>
              <div className="g-level">
                <strong>{level}</strong>
                <span>{f.intensityLevels[level - 1]}</span>
              </div>
              <input
                className="g-level-input"
                type="range"
                min={1}
                max={5}
                step={1}
                value={level}
                onChange={(event) => setLevel(Number(event.target.value))}
                aria-label={f.intensityHint}
              />
              <p className="g-hint g-hint-light">{f.intensityHint}</p>
            </div>
            <div className="g-pulse-stage" aria-hidden="true" style={{ "--lvl": level } as React.CSSProperties}>
              <div className="g-pulse-core" />
              {[0, 1, 2, 3, 4].map((ring) => (
                <i key={ring} className={ring < level ? "is-on" : ""} style={{ "--i": ring } as React.CSSProperties} />
              ))}
            </div>
          </article>

        </section>

        {/* ---------- WORLDS GALLERY ---------- */}
        <section className="g-play">
          <div className="g-play-head">
            <p className="g-dot-label">{t.playLabel}</p>
            <h2><Lines lines={t.playTitle} /></h2>
            <p>{t.playBody}</p>
          </div>
          <div className="g-panels">
            {t.worlds.map(([name, line, image], index) => (
              <button
                type="button"
                className={world === index ? "g-panel is-open" : "g-panel"}
                onMouseEnter={() => setWorld(index)}
                onFocus={() => setWorld(index)}
                onClick={() => setWorld(index)}
                aria-expanded={world === index}
                key={name}
                style={{ backgroundImage: `url(${image})` }}
              >
                <span className="g-panel-name">{name}</span>
                <span className="g-panel-line">{line}</span>
              </button>
            ))}
          </div>
          <div className="g-works">
            <span>{t.worksWith}</span>
            {t.platforms.map((platform) => <b key={platform}><bdi dir="auto">{platform}</bdi></b>)}
          </div>
        </section>

        {/* ---------- EASY TO WEAR ---------- */}
        <section className="g-wear">
          <figure className="g-wear-image">
            {/* eslint-disable-next-line @next/next/no-img-element -- generated photograph */}
            <img src="/gaming/gloves.webp" alt="A pair of Plectrum gaming gloves, hands free, making a pinch gesture" width={1024} height={1024} loading="lazy" />
          </figure>
          <div className="g-wear-copy">
            <h2>{t.wearTitle}</h2>
            <ol>
              {t.wear.map(([title, body], index) => (
                <li key={title}>
                  <span>0{index + 1}</span>
                  <div><h3>{title}</h3><p>{body}</p></div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ---------- RESERVE ---------- */}
        <section className="g-reserve" id="reserve" ref={reserveRef}>
          <div className="g-reserve-grid">
            <div className="g-reserve-copy">
              <p className="g-dot-label">{t.reserveLabel}</p>
              <h2><Lines lines={t.reserveTitle} /></h2>
              <p>{t.reserveBody}</p>
              <ul className="g-perks">
                {t.perks.map(([title, body], index) => (
                  <li key={title}>
                    <i aria-hidden="true">{["◆", "◷", "▲", "↺"][index]}</i>
                    <div><strong>{title}</strong><span>{body}</span></div>
                  </li>
                ))}
              </ul>
            </div>
            <aside className="g-reserve-card">
              <p className="g-reserve-card-title">{t.cardTitle}</p>
              <div className="g-price">
                <strong><bdi dir="ltr">$50</bdi></strong>
                <span>{t.cardToday}</span>
              </div>
              <p className="g-reserve-card-refund">{t.cardRefund}</p>
              <dl>
                {t.cardRows.map(([label, value]) => (
                  <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
                ))}
              </dl>
              <a className="g-btn g-btn-primary g-btn-block" href={RESERVE_URL}>{t.cardButton}<Arrow /></a>
            </aside>
          </div>
          <ol className="g-steps">
            {t.steps.map(([title, body], index) => (
              <li key={title}>
                <span>0{index + 1}</span>
                <h3>{title}</h3>
                <p>{body}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* ---------- FAQ ---------- */}
        <section className="g-sheet g-sheet-light g-faq">
          <div className="g-faq-head">
            <p className="g-dot-label g-dot-label-dark">{t.faqLabel}</p>
            <h2><Lines lines={t.faqTitle} /></h2>
          </div>
          <div className="g-faq-list">
            {t.faq.map(([question, answer], index) => {
              const open = openFaq === index;
              return (
                <div className={open ? "g-faq-item is-open" : "g-faq-item"} key={question}>
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={`g-faq-${index}`}
                    onClick={() => setOpenFaq(open ? null : index)}
                  >
                    <span>{question}</span><i aria-hidden="true" />
                  </button>
                  <div className="g-faq-answer" id={`g-faq-${index}`} hidden={!open}><p>{answer}</p></div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ---------- FINAL CTA ---------- */}
        <section className="g-final">
          <div className="g-final-media" aria-hidden="true" />
          <div className="g-final-copy">
            <h2><Lines lines={t.finalTitle} /></h2>
            <p>{t.finalBody}</p>
            <a className="g-btn g-btn-primary" href={RESERVE_URL}>{t.reserve}<Arrow /></a>
          </div>
        </section>
      </div>

      <a
        className={showFloating ? "g-floating is-visible" : "g-floating"}
        href={RESERVE_URL}
        aria-hidden={!showFloating}
        tabIndex={showFloating ? 0 : -1}
      >
        <i aria-hidden="true" />{t.floating}<Arrow />
      </a>
    </SiteShell>
  );
}
