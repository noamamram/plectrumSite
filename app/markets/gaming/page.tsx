"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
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

type Sensation = "ant" | "rain" | "heart" | "tap" | "hit" | "blast";

/** Order of the sensations in the touch section, and how deep each one is (1 to 5). */
const sensationKeys: Sensation[] = ["ant", "rain", "heart", "tap", "hit", "blast"];
const sensationDepth: Record<Sensation, number> = { ant: 1, rain: 2, heart: 3, tap: 2, hit: 4, blast: 5 };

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
    kicker: "Haptic wearables for gaming and XR",
    title: ["Feel the Game."],
    intro:
      "Games already look and sound real. Plectrum adds the sense they were missing: touch. A haptic shirt and haptic gloves let you feel every explosion, every hit and every hand on your shoulder, right where it happens.",
    reserve: "Reserve for $50",
    how: "See how it works",
    refundNote: "Fully refunded if we do not go into production",
    stats: [
      ["24", "Haptic points in the shirt"],
      ["24 + 24", "Haptic points in the gloves, 24 in each"],
      ["Real time", "Touch in sync with the game"],
      ["Unity SDK", "Android · Windows · XR"],
    ],
    storyLabel: "The missing sense",
    storyTitle: ["Games Got Sight and Sound.", "Now They Get Touch."],
    storyBody: [
      "For years, touch in games meant a rumble in the controller: the same buzz for an explosion, a raindrop or a friend's hand, and only in your palms. Plectrum brings real touch into the game: precise, located and layered, across your upper body and your hands.",
      "Plectrum's touch technology was built for the world of wellness, where touch has to be precise, gentle and reliable. In gaming, that precision is a huge advantage: it turns a game you watch into a game you are inside. Once you have felt it, there is no going back.",
    ],
    compareHead: ["Controller rumble", "Plectrum"],
    compare: [
      ["One motor, in your hands", "24 haptic points in the shirt, 24 in each glove"],
      ["The same buzz for everything", "From an ant's footstep to an explosion"],
      ["You feel that something happened", "You feel what happened, and where"],
    ],
    productsLabel: "Two wearables",
    productsTitle: ["Two Ways", "Into the Game."],
    productsBody: "Wear the shirt, the gloves, or both together. Each one adds a new layer of touch to the game.",
    products: [
      {
        name: "Plectrum Haptic Shirt",
        count: "24",
        unit: "haptic points",
        body: "Feel the game on your upper body: explosions and hits, recoil, a heartbeat, wind and rain, and a teammate's hand on your shoulder.",
        image: "/gaming/shirt.webp",
        alt: "The Plectrum haptic shirt with its haptic points glowing",
      },
      {
        name: "Plectrum Haptic Gloves",
        count: "24",
        unit: "haptic points in each glove",
        body: "Feel what your hands touch: the texture of an object, the grip of a weapon, a friend's high five. Built for hand tracking, with no controller in your hands.",
        image: "/gaming/gloves.webp",
        alt: "A pair of Plectrum haptic gloves, hands free, making a pinch gesture",
      },
    ],
    touchLabel: "Continuity and depth",
    touchTitle: ["From an Ant on Your Arm", "to an Explosion in Your Chest."],
    touchBody:
      "Real touch is not just on or off. Plectrum moves touch smoothly from point to point, so it can travel across your skin, and changes its depth, from the faintest tickle to a blast that shakes you.",
    touchHint: "Pick a sensation",
    touchCaption: "Shirt · 24 haptic points",
    depthLabel: "Depth",
    depthLevels: ["Faint", "Light", "Medium", "Strong", "Full force"],
    sensations: {
      ant: ["An ant on your arm", "Tiny steps that travel smoothly across your skin."],
      rain: ["Rain", "Light, scattered drops, each in its own place."],
      heart: ["Heartbeat", "A steady double beat in your chest."],
      tap: ["A teammate's tap", "Two taps on the shoulder: I'm here."],
      hit: ["A hit", "Sharp, sudden, exactly where it landed."],
      blast: ["An explosion", "A shockwave that sweeps across your whole body."],
    } as Record<Sensation, [string, string]>,
    worldsTitle: ["Step Out of Your Room.", "Step Into the Game."],
    worldsBody:
      "Put on the shirt and the gloves, and the game reaches you: rain on your hands, a teammate's hand on your shoulder, and the blast in front of you, felt in your chest.",
    worldsFrom: "Your room",
    worldsTo: "Your game",
    worldsHint: "Switch to step in",
    playLabel: "Made for play",
    playTitle: ["Every Kind of Game.", "Every Kind of Touch."],
    playBody:
      "Action and shooters are where it hits hardest: explosions, hits, the team beside you. But touch lives in the small moments too: wind, rain, a heartbeat, a dark presence behind you, a character's hand in yours.",
    worlds: [
      ["Action", "Explosions, hits and recoil", "/gaming/world-action.webp"],
      ["Horror", "Your heart pounding, something behind you", "/gaming/world-horror.webp"],
      ["Social", "A teammate's hand, a friend's high five", "/gaming/world-social.webp"],
      ["Imagination", "Wind, rain, and anything else you can imagine", "/gaming/world-imagine.webp"],
    ],
    worksWith: "Works with",
    platforms: ["XR headsets", "Windows PC", "Android", "Unity SDK"],
    wearTitle: "Easy to Wear. Easy to Play.",
    wear: [
      ["Fits like a base layer", "A light, fitted shirt with the haptic points built in. Put it on and play."],
      ["Hands free", "Gloves made for hand tracking: no controller, just your hands, feeling what they touch."],
      ["Wireless", "Bluetooth connection and USB-C charging. No cables between you and the game."],
      ["Shirt, gloves, or both", "The game works with whatever you are wearing, and every piece adds more touch."],
    ],
    reserveLabel: "Early-access reservation",
    reserveTitle: ["Reserve for $50.", "Be First to Feel It."],
    reserveBody: "Reservers get first access to Plectrum's haptic shirt and gloves for gaming, before they are offered to the public.",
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
      ["Choose", "Shirt, gloves, or both"],
      ["Access", "Before public sales"],
      ["Shipping", "First production batch"],
    ],
    cardButton: "Reserve my spot for $50",
    steps: [
      ["Reserve today", "Pay $50 to lock in your early-access spot."],
      ["Hear it first", "Progress updates and launch timing, before anyone else."],
      ["Claim your gear", "When production starts, choose your wearables and complete your order with priority."],
    ],
    faqLabel: "Questions",
    faqTitle: ["Questions,", "Answered."],
    faq: [
      ["What do I get for $50?", "An early-access spot: first access before public sales, priority shipping from the first production batch, and an invitation to share feedback during development."],
      ["Can I get my $50 back?", "Yes. If Plectrum does not go into production of the gaming wearables, your $50 is refunded in full."],
      ["Which wearables are there?", "Two: the Plectrum haptic shirt, with 24 haptic points, and Plectrum haptic gloves, with 24 haptic points in each glove. Use either one, or both together."],
      ["How is this different from controller vibration?", "A controller vibrates the same way for everything, and only in your hands. Plectrum spreads touch across your upper body and your hands, moves it smoothly between points and changes its depth, so you feel what happened and where."],
      ["When will it ship?", "A launch date has not been announced yet. Reservers will be the first to hear about timing."],
      ["Which platforms are supported?", "Plectrum's SDK supports Android, Windows and XR environments, with development environments for Unity. Supported games will be announced as development progresses."],
    ],
    finalTitle: ["Once You Feel It,", "There's No Going Back."],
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
    kicker: "לבישים הפטיים לגיימינג ול־XR",
    title: ["להרגיש את המשחק."],
    intro:
      "משחקים כבר נראים ונשמעים אמיתיים. פלקטרום מוסיפה את החוש שהיה חסר להם: מגע. חולצה הפטית וכפפות הפטיות שמאפשרות להרגיש כל פיצוץ, כל פגיעה וכל יד על הכתף, בדיוק במקום שבו זה קורה.",
    reserve: "שריון ב־$50",
    how: "איך זה עובד",
    refundNote: "החזר מלא אם לא נעבור לייצור",
    stats: [
      ["24", "נקודות רטט בחולצה"],
      ["24 + 24", "נקודות רטט בכפפות, 24 בכל כפפה"],
      ["Real time", "מגע בסנכרון עם המשחק"],
      ["Unity SDK", "Android · Windows · XR"],
    ],
    storyLabel: "החוש החסר",
    storyTitle: ["למשחקים יש מראה וצליל.", "עכשיו יש להם גם מגע."],
    storyBody: [
      "במשך שנים, מגע במשחקים היה רטט בשלט: אותו זמזום לפיצוץ, לטיפת גשם או ליד של חבר, ורק בכפות הידיים. פלקטרום מכניסה למשחק מגע אמיתי: מדויק, ממוקם ורב־שכבתי, בפלג הגוף העליון ובידיים.",
      "טכנולוגיית המגע של פלקטרום נבנתה לעולמות הוולנס, שבהם מגע חייב להיות מדויק, עדין ואמין. בגיימינג הדיוק הזה הוא יתרון עצום: הוא הופך משחק שצופים בו למשחק שנמצאים בתוכו. מי שהרגיש את זה פעם, לא חוזר אחורה.",
    ],
    compareHead: ["רטט בשלט", "פלקטרום"],
    compare: [
      ["מנוע אחד, בכפות הידיים", "24 נקודות רטט בחולצה, 24 בכל כפפה"],
      ["אותו זמזום לכל דבר", "מצעד של נמלה ועד פיצוץ"],
      ["מרגישים שמשהו קרה", "מרגישים מה קרה, ואיפה"],
    ],
    productsLabel: "שני לבישים",
    productsTitle: ["שתי דרכים", "להיכנס למשחק."],
    productsBody: "חולצה, כפפות, או שתיהן יחד. כל אחת מוסיפה למשחק שכבה חדשה של מגע.",
    products: [
      {
        name: "החולצה ההפטית של פלקטרום",
        count: "24",
        unit: "נקודות רטט",
        body: "להרגיש את המשחק בפלג הגוף העליון: פיצוצים ופגיעות, רתע, דפיקות לב, רוח וגשם, ויד של חבר לקבוצה על הכתף.",
        image: "/gaming/shirt.webp",
        alt: "החולצה ההפטית של פלקטרום עם נקודות הרטט מוארות",
      },
      {
        name: "הכפפות ההפטיות של פלקטרום",
        count: "24",
        unit: "נקודות רטט בכל כפפה",
        body: "להרגיש את מה שהידיים נוגעות בו: המרקם של חפץ, האחיזה בנשק, כיף מחבר. נבנו למעקב ידיים, בלי שלט ביד.",
        image: "/gaming/gloves.webp",
        alt: "זוג כפפות הפטיות של פלקטרום, ידיים חופשיות בתנועת צביטה",
      },
    ],
    touchLabel: "רציפות ועומק",
    touchTitle: ["מנמלה שהולכת על היד", "ועד פיצוץ שמרעיד את החזה."],
    touchBody:
      "מגע אמיתי הוא לא רק דולק או כבוי. פלקטרום מעבירה את המגע ברצף מנקודה לנקודה, כך שהוא יכול לנוע על העור, ומשנה את העומק שלו, מהדגדוג העדין ביותר ועד הדף שמטלטל אתכם.",
    touchHint: "בחרו תחושה",
    touchCaption: "חולצה · 24 נקודות רטט",
    depthLabel: "עומק",
    depthLevels: ["עדין", "קל", "בינוני", "חזק", "מלוא העוצמה"],
    sensations: {
      ant: ["נמלה על היד", "צעדים זעירים שנעים ברצף על העור."],
      rain: ["גשם", "טיפות קלות ומפוזרות, כל אחת במקום שלה."],
      heart: ["דפיקות לב", "פעימה כפולה וקבועה בחזה."],
      tap: ["טפיחה של חבר לקבוצה", "שתי טפיחות על הכתף: אני כאן."],
      hit: ["פגיעה", "חדה, פתאומית, בדיוק איפה שנחתה."],
      blast: ["פיצוץ", "גל הדף שעובר על כל הגוף."],
    } as Record<Sensation, [string, string]>,
    worldsTitle: ["לצאת מהחדר.", "להיכנס למשחק."],
    worldsBody:
      "לובשים את החולצה ואת הכפפות, והמשחק מגיע אליכם: גשם על הידיים, יד של חבר לקבוצה על הכתף, והפיצוץ שמולכם מורגש בחזה.",
    worldsFrom: "החדר שלכם",
    worldsTo: "המשחק שלכם",
    worldsHint: "החליפו כדי להיכנס",
    playLabel: "נבנה למשחק",
    playTitle: ["כל סוג של משחק.", "כל סוג של מגע."],
    playBody:
      "במשחקי אקשן ויריות זה מכה הכי חזק: פיצוצים, פגיעות, הצוות שלצדכם. אבל מגע חי גם ברגעים הקטנים: רוח, גשם, דפיקות לב, נוכחות אפלה מאחוריכם, יד של דמות שאוחזת בידכם.",
    worlds: [
      ["אקשן", "פיצוצים, פגיעות ורתע", "/gaming/world-action.webp"],
      ["אימה", "דפיקות לב, ומשהו מאחוריכם", "/gaming/world-horror.webp"],
      ["חברתי", "יד של חבר לקבוצה, כיף מחבר", "/gaming/world-social.webp"],
      ["דמיון", "רוח, גשם, וכל מה שתרצו לדמיין", "/gaming/world-imagine.webp"],
    ],
    worksWith: "עובד עם",
    platforms: ["משקפי XR", "Windows PC", "Android", "Unity SDK"],
    wearTitle: "קל ללבוש. קל לשחק.",
    wear: [
      ["מתלבשת כמו שכבת בסיס", "חולצה קלה וצמודה עם נקודות הרטט בתוכה. לובשים ומשחקים."],
      ["ידיים חופשיות", "כפפות שנבנו למעקב ידיים: בלי שלט, רק הידיים שלכם, שמרגישות את מה שהן נוגעות בו."],
      ["אלחוטי", "חיבור Bluetooth וטעינת USB-C. בלי כבלים בינכם לבין המשחק."],
      ["חולצה, כפפות או שתיהן", "המשחק עובד עם מה שאתם לובשים, וכל פריט מוסיף עוד מגע."],
    ],
    reserveLabel: "שריון גישה מוקדמת",
    reserveTitle: ["שריון ב־$50.", "ראשונים להרגיש."],
    reserveBody: "מי ששריין מקבל גישה ראשונה לחולצה ולכפפות ההפטיות של פלקטרום לגיימינג, לפני שהן מוצעות לציבור.",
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
      ["בחירה", "חולצה, כפפות או שתיהן"],
      ["גישה", "לפני המכירה לציבור"],
      ["משלוח", "מסבב הייצור הראשון"],
    ],
    cardButton: "לשריון המקום ב־$50",
    steps: [
      ["משריינים היום", "תשלום של $50 נועל את המקום שלכם בגישה המוקדמת."],
      ["שומעים ראשונים", "עדכוני התקדמות ומועדי השקה, לפני כולם."],
      ["מממשים את ההזמנה", "כשהייצור מתחיל, בוחרים את הלבישים ומשלימים את ההזמנה בעדיפות."],
    ],
    faqLabel: "שאלות",
    faqTitle: ["שאלות", "ותשובות."],
    faq: [
      ["מה מקבלים תמורת $50?", "מקום בגישה המוקדמת: גישה ראשונה לפני המכירה לציבור, עדיפות במשלוח מסבב הייצור הראשון והזמנה לשתף משוב במהלך הפיתוח."],
      ["אפשר לקבל את ה־$50 בחזרה?", "כן. אם פלקטרום לא תעבור לייצור של הלבישים לגיימינג, ה־$50 יוחזרו במלואם."],
      ["אילו לבישים יש?", "שניים: החולצה ההפטית של פלקטרום, עם 24 נקודות רטט, והכפפות ההפטיות של פלקטרום, עם 24 נקודות רטט בכל כפפה. אפשר להשתמש באחד מהם, או בשניהם יחד."],
      ["במה זה שונה מהרטט של השלט?", "שלט רוטט באותה צורה לכל דבר, ורק בידיים. פלקטרום פורשת את המגע על פלג הגוף העליון ועל הידיים, מעבירה אותו ברצף בין נקודות ומשנה את העומק שלו, כך שמרגישים מה קרה ואיפה."],
      ["מתי זה יישלח?", "מועד השקה עדיין לא פורסם. המשריינים יהיו הראשונים לשמוע על לוחות הזמנים."],
      ["באילו פלטפורמות זה נתמך?", "ה־SDK של פלקטרום תומך בסביבות Android, Windows ו־XR, וכולל סביבות פיתוח ל־Unity. משחקים נתמכים יפורסמו עם התקדמות הפיתוח."],
    ],
    finalTitle: ["מי שהרגיש פעם,", "לא חוזר אחורה."],
    finalBody: "גישה ראשונה, עדיפות בסבב הראשון ושריון של $50 בהחזר מלא אם לא נעבור לייצור.",
    floating: "שריון ב־$50",
  },
};

/* ---------- Touch field: the haptic points of the real shirt (/gaming/shirt.webp) ---------- */

/** Haptic points visible on the front of the shirt photo, in percent of the image. */
const points: { x: number; y: number }[] = [
  [29.4, 16.2], [69.2, 16.2],
  [20, 27.6], [38.3, 25.9], [60.9, 25.9], [79.3, 27.6],
  [18, 42.4], [49.7, 42.7], [81.5, 42.4],
  [15.8, 56.2], [83.6, 56.2],
  [42.1, 64.1], [57.3, 64.1],
  [15.8, 70.6], [83.6, 70.6],
  [39.3, 78.9], [60.1, 78.9],
  [15.7, 82.3], [83.7, 82.3],
].map(([x, y]) => ({ x, y }));

/** Deterministic noise in [0, 1). */
const noise = (n: number) => {
  const v = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return v - Math.floor(v);
};

const near = (x: number, y: number, cx: number, cy: number, radius: number) =>
  Math.max(0, 1 - Math.hypot(x - cx, y - cy) / radius);

const bump = (phase: number, at: number, width: number) => Math.exp(-(((phase - at) / width) ** 2));

/** The ant walks up the sleeve, from the wrist to the shoulder, passing between the haptic points. */
const antPath = [[15.7, 86], [15.7, 82.3], [15.8, 70.6], [15.8, 56.2], [18, 42.4], [20, 27.6], [29.4, 16.2], [36, 12]];
const antSegments = antPath.slice(1).map(([x, y], index) => Math.hypot(x - antPath[index][0], y - antPath[index][1]));
const antLength = antSegments.reduce((sum, length) => sum + length, 0);

const antAt = (t: number) => {
  let distance = ((t / 9) % 1) * antLength;
  for (let index = 0; index < antSegments.length; index++) {
    if (distance <= antSegments[index]) {
      const k = distance / antSegments[index];
      const [x0, y0] = antPath[index];
      const [x1, y1] = antPath[index + 1];
      return { x: x0 + (x1 - x0) * k, y: y0 + (y1 - y0) * k };
    }
    distance -= antSegments[index];
  }
  return { x: antPath[0][0], y: antPath[0][1] };
};

/** Intensity (0 to 1) of every haptic point at time t, in seconds. */
function sample(sensation: Sensation, t: number): number[] {
  switch (sensation) {
    case "ant": {
      const ant = antAt(t);
      return points.map(({ x, y }) => 0.5 * near(x, y, ant.x, ant.y, 13));
    }
    case "rain":
      return points.map((_, i) => {
        const cycle = 1.1 + noise(i) * 1.2;
        const phase = (t + noise(i + 40) * cycle) % cycle;
        return 0.5 * Math.max(0, 1 - phase / 0.16);
      });
    case "heart": {
      const phase = t % 1.05;
      const beat = bump(phase, 0.08, 0.05) + 0.7 * bump(phase, 0.34, 0.05);
      return points.map(({ x, y }) => Math.min(1, 0.85 * beat * near(x, y, 60.9, 25.9, 24)));
    }
    case "tap": {
      const phase = t % 2.2;
      const taps = bump(phase, 0.25, 0.05) + bump(phase, 0.55, 0.05);
      return points.map(({ x, y }) => 0.7 * taps * near(x, y, 69.2, 16.2, 15));
    }
    case "hit": {
      const cycle = Math.floor(t / 1.7);
      const phase = t % 1.7;
      const target = points[Math.floor(noise(cycle) * points.length)];
      const envelope = phase < 0.04 ? phase / 0.04 : Math.exp(-(phase - 0.04) * 6);
      return points.map(({ x, y }) => envelope * near(x, y, target.x, target.y, 17));
    }
    case "blast": {
      const phase = t % 2.8;
      const front = phase * 80;
      return points.map(({ x, y }, i) => {
        const d = Math.hypot(x + 20, y - 45);
        const wave = Math.max(0, 1 - Math.abs(d - front) / 26);
        const rumble = 0.45 * Math.exp(-phase * 1.6) * (0.6 + 0.4 * noise(i + Math.floor(t * 18)));
        return Math.min(1, wave + (front > d ? rumble : 0));
      });
    }
  }
}

const PHONE_QUERY = "(max-width: 820px)";

/** On phones the worlds gallery follows the scroll, so hover and focus must not open a world. */
const scrollDrivenWorlds = () => window.matchMedia(PHONE_QUERY).matches;

function TouchField({ sensation, caption, alt }: { sensation: Sensation; caption: string; alt: string }) {
  const dotRefs = useRef<(HTMLElement | null)[]>([]);
  const antRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const paint = (t: number) => {
      sample(sensation, t).forEach((value, index) => dotRefs.current[index]?.style.setProperty("--v", value.toFixed(3)));
      if (antRef.current) {
        const ant = antAt(t);
        antRef.current.style.left = `${ant.x}%`;
        antRef.current.style.top = `${ant.y}%`;
      }
    };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      paint(sensation === "blast" ? 0.6 : sensation === "tap" ? 0.25 : sensation === "heart" ? 0.08 : 4);
      return;
    }
    let frame = 0;
    const start = performance.now();
    const loop = (now: number) => {
      paint((now - start) / 1000);
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frame);
  }, [sensation]);

  return (
    <figure className="g-field">
      <div className="g-field-shirt">
        {/* eslint-disable-next-line @next/next/no-img-element -- generated product photograph */}
        <img src="/gaming/shirt.webp" alt={alt} width={1024} height={1024} loading="lazy" />
        {points.map(({ x, y }, index) => (
          <i
            key={index}
            aria-hidden="true"
            style={{ left: `${x}%`, top: `${y}%` }}
            ref={(node) => { dotRefs.current[index] = node; }}
          />
        ))}
        {sensation === "ant" && <b className="g-field-ant" aria-hidden="true" ref={antRef} />}
      </div>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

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
  const [sensation, setSensation] = useState<Sensation>("ant");
  const [autoSensation, setAutoSensation] = useState(true);
  const [inGame, setInGame] = useState(false);
  const [autoSwitch, setAutoSwitch] = useState(true);
  const [marketsOpen, setMarketsOpen] = useState(false);
  const marketsRef = useRef<HTMLDivElement>(null);
  const [world, setWorld] = useState(0);
  const panelsRef = useRef<HTMLDivElement>(null);

  const progressRef = useRef<HTMLDivElement>(null);

  /**
   * On phones the worlds are a deck of sticky cards: each one pins under the progress bar and the
   * next slides up over it. Layout is pure CSS, so fast scrolls and taps cannot break it; this only
   * paints the progress bar and dims the card being covered.
   */
  useEffect(() => {
    const deck = panelsRef.current;
    const bar = progressRef.current;
    if (!deck || !bar) return;
    const phone = window.matchMedia(PHONE_QUERY);
    const cards = Array.from(deck.children) as HTMLElement[];
    const segments = Array.from(bar.children) as HTMLElement[];
    let frame = 0;
    const paint = () => {
      frame = 0;
      if (!phone.matches || cards.length < 2) {
        cards.forEach((card) => card.style.removeProperty("--cover"));
        return;
      }
      const height = cards[0].offsetHeight;
      const gap = parseFloat(getComputedStyle(cards[1]).marginTop) || 0;
      const step = height + gap;
      const scrolled = parseFloat(getComputedStyle(cards[0]).top) - deck.getBoundingClientRect().top;
      const last = cards.length - 1;
      const linger = Math.max(1, deck.offsetHeight - (last * step + height));
      segments.forEach((segment, index) => {
        const span = index === last ? linger : step;
        const fill = Math.min(1, Math.max(0, (scrolled - index * step) / span));
        segment.style.setProperty("--fill", fill.toFixed(3));
        segment.classList.toggle("is-on", (index === 0 || scrolled >= index * step - 1) && (index === last || scrolled < (index + 1) * step));
      });
      cards.forEach((card, index) => {
        const cover = index === last ? 0 : Math.min(1, Math.max(0, (scrolled - index * step) / step));
        card.style.setProperty("--cover", cover.toFixed(3));
      });
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };
    paint();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [language]);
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
    if (!autoSensation || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(
      () => setSensation((value) => sensationKeys[(sensationKeys.indexOf(value) + 1) % sensationKeys.length]),
      4200,
    );
    return () => window.clearInterval(timer);
  }, [autoSensation]);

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

  const chooseSensation = (key: Sensation) => {
    setAutoSensation(false);
    setSensation(key);
  };

  const showFloating = pastHero && !atReserve;
  const depth = sensationDepth[sensation];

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
              <a className="g-btn g-btn-ghost" href="#story">{t.how}</a>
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

        {/* ---------- THE MISSING SENSE ---------- */}
        <section className="g-story" id="story">
          <div className="g-story-head">
            <p className="g-dot-label">{t.storyLabel}</p>
            <h2><Lines lines={t.storyTitle} /></h2>
          </div>
          <div className="g-story-body">
            {t.storyBody.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            <div className="g-compare" role="table">
              <div className="g-compare-row g-compare-head" role="row">
                {t.compareHead.map((head) => <span role="columnheader" key={head}>{head}</span>)}
              </div>
              {t.compare.map(([before, after]) => (
                <div className="g-compare-row" role="row" key={before}>
                  <span role="cell">{before}</span>
                  <span role="cell">{after}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- TWO WEARABLES ---------- */}
        <section className="g-products">
          <div className="g-products-head">
            <p className="g-dot-label">{t.productsLabel}</p>
            <h2><Lines lines={t.productsTitle} /></h2>
            <p>{t.productsBody}</p>
          </div>
          <div className="g-products-grid">
            {t.products.map((product) => (
              <article className="g-product" key={product.name}>
                <figure>
                  {/* eslint-disable-next-line @next/next/no-img-element -- generated product photograph */}
                  <img src={product.image} alt={product.alt} width={1024} height={1024} loading="lazy" />
                </figure>
                <div className="g-product-copy">
                  <h3>{product.name}</h3>
                  <p className="g-product-count"><strong>{product.count}</strong><span>{product.unit}</span></p>
                  <p>{product.body}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ---------- CONTINUITY AND DEPTH (light sheet) ---------- */}
        <section className="g-sheet g-sheet-light g-touch">
          <div className="g-touch-copy">
            <p className="g-dot-label g-dot-label-dark">{t.touchLabel}</p>
            <h2><Lines lines={t.touchTitle} /></h2>
            <p>{t.touchBody}</p>
            <div className="g-sensations" role="group" aria-label={t.touchHint}>
              {sensationKeys.map((key) => (
                <button
                  type="button"
                  key={key}
                  className={key === sensation ? "is-on" : ""}
                  aria-pressed={key === sensation}
                  onClick={() => chooseSensation(key)}
                >
                  <strong>{t.sensations[key][0]}</strong>
                  <span className="g-sensation-depth" aria-hidden="true">
                    {[1, 2, 3, 4, 5].map((level) => <i key={level} className={level <= sensationDepth[key] ? "is-on" : ""} />)}
                  </span>
                </button>
              ))}
            </div>
          </div>
          <div className="g-touch-stage">
            <TouchField sensation={sensation} caption={t.touchCaption} alt={t.products[0].alt} />
            <div className="g-touch-readout" aria-live="polite">
              <strong>{t.sensations[sensation][0]}</strong>
              <p>{t.sensations[sensation][1]}</p>
              <div className="g-depth">
                <span>{t.depthLabel}</span>
                <span className="g-depth-bar" aria-hidden="true">
                  {[1, 2, 3, 4, 5].map((level) => <i key={level} className={level <= depth ? "is-on" : ""} />)}
                </span>
                <b>{t.depthLevels[depth - 1]}</b>
              </div>
            </div>
          </div>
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

        {/* ---------- WORLDS GALLERY ---------- */}
        <section className="g-play">
          <div className="g-play-head">
            <p className="g-dot-label">{t.playLabel}</p>
            <h2><Lines lines={t.playTitle} /></h2>
            <p>{t.playBody}</p>
          </div>
          <div className="g-panels-runway">
            <div className="g-panels-progress" ref={progressRef} aria-hidden="true">
              {t.worlds.map(([name]) => (
                <span key={name}>
                  <b>{name}</b>
                  <i />
                </span>
              ))}
            </div>
            <div className="g-panels" ref={panelsRef}>
              {t.worlds.map(([name, line, image], index) => (
                <button
                  type="button"
                  className={world === index ? "g-panel is-open" : "g-panel"}
                  onMouseEnter={() => { if (!scrollDrivenWorlds()) setWorld(index); }}
                  onFocus={() => { if (!scrollDrivenWorlds()) setWorld(index); }}
                  onClick={() => { if (!scrollDrivenWorlds()) setWorld(index); }}
                  aria-expanded={world === index}
                  key={name}
                  style={{ backgroundImage: `url(${image})`, "--i": index } as CSSProperties}
                >
                  <span className="g-panel-name">{name}</span>
                  <span className="g-panel-line">{line}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="g-works">
            <span>{t.worksWith}</span>
            {t.platforms.map((platform) => <b key={platform}><bdi dir="auto">{platform}</bdi></b>)}
          </div>
        </section>

        {/* ---------- EASY TO WEAR ---------- */}
        <section className="g-wear g-wear-strip">
          <h2>{t.wearTitle}</h2>
          <ol>
            {t.wear.map(([title, body], index) => (
              <li key={title}>
                <span>0{index + 1}</span>
                <div><h3>{title}</h3><p>{body}</p></div>
              </li>
            ))}
          </ol>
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
