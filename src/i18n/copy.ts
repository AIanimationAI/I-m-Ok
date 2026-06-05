import type { CareActionId, EventStatus, EventType } from "../types";

export type AppCopy = {
  appSubtitle: string;
  languageLabel: string;
  languageHelp: string;
  childModeLabel: string;
  childModeOff: string;
  childModeOn: string;
  childCareTitle: string;
  childVisualHint: string;
  childSentVisual: string;
  notificationLabel: string;
  notificationAppOnly: string;
  notificationWhatsApp: string;
  notificationTelegram: string;
  notificationShare: string;
  notificationHint: string;
  shareTitle: string;
  messageProfile: string;
  messageStatus: string;
  hello: string;
  careTitle: string;
  sent: string;
  urgentAlert: string;
  urgentConfirm: string;
  urgentDescription: string;
  urgentCancelLabel: string;
  notNow: string;
  yesSendHelp: string;
  familyDashboard: string;
  latestStatus: string;
  profile: string;
  lastButtonPressed: string;
  time: string;
  status: string;
  familyResponse: string;
  noUpdatesYet: string;
  noCheckins: string;
  pressCareButton: string;
  eventHistory: string;
  timeline: string;
  clear: string;
  timelineEmpty: string;
  savedHere: string;
  navCare: string;
  navFamily: string;
  navHistory: string;
  navAbout: string;
  navAccount: string;
  mainScreens: string;
  noEventsYet: string;
  sentAt: string;
  fallbackNote: string;
  accountTitle: string;
  accountSubtitle: string;
  profileNameLabel: string;
  profilePhoneLabel: string;
  profileNoteLabel: string;
  saveAccount: string;
  accountSaved: string;
  phoneBookProfile: string;
  careCircleTitle: string;
  contactNameLabel: string;
  contactPhoneLabel: string;
  contactRelationLabel: string;
  contactChannelLabel: string;
  addContact: string;
  phoneBookContact: string;
  removeContact: string;
  callContact: string;
  noContacts: string;
  relationPlaceholder: string;
  channelPhone: string;
  channelWhatsApp: string;
  channelTelegram: string;
  landingEyebrow: string;
  landingTitle: string;
  landingIntro: string;
  landingPrimaryCta: string;
  landingSecondaryCta: string;
  landingProblemTitle: string;
  landingProblemBody: string;
  landingValueTitle: string;
  landingValueBody: string;
  landingFamilyTitle: string;
  landingFamilyBody: string;
  landingChildTitle: string;
  landingChildBody: string;
  landingTrustTitle: string;
  landingTrustBody: string;
  landingWhoTitle: string;
  landingWhoItems: string[];
  actions: Record<CareActionId, { label: string; description: string }>;
  statuses: Record<EventStatus, string>;
  types: Record<EventType, string>;
};

const en: AppCopy = {
  appSubtitle: "Care circle demo",
  languageLabel: "Language",
  languageHelp: "All standard languages are available. Untranslated demo text falls back to English.",
  childModeLabel: "Child mode",
  childModeOff: "Adult",
  childModeOn: "Child",
  childCareTitle: "Tap the picture",
  childVisualHint: "Big pictures help children choose without reading.",
  childSentVisual: "All good. We told your circle.",
  notificationLabel: "Send update to",
  notificationAppOnly: "App only",
  notificationWhatsApp: "WhatsApp",
  notificationTelegram: "Telegram",
  notificationShare: "Share",
  notificationHint: "WhatsApp and Telegram open with a ready message. You still confirm sending there.",
  shareTitle: "Ani Beseder update",
  messageProfile: "Profile",
  messageStatus: "Status",
  hello: "Hello",
  careTitle: "How are you right now?",
  sent: "Sent. Your circle has been notified.",
  urgentAlert: "Urgent alert",
  urgentConfirm: "Send \"I need help\"?",
  urgentDescription: "This will notify the family dashboard as urgent.",
  urgentCancelLabel: "Cancel urgent alert",
  notNow: "Not now",
  yesSendHelp: "Yes, send help",
  familyDashboard: "Family dashboard",
  latestStatus: "Latest status",
  profile: "Profile",
  lastButtonPressed: "Last button pressed",
  time: "Time",
  status: "Status",
  familyResponse: "Family response",
  noUpdatesYet: "No updates yet",
  noCheckins: "No check-ins yet",
  pressCareButton: "Press a care button to see it appear here.",
  eventHistory: "Event history",
  timeline: "Timeline",
  clear: "Clear",
  timelineEmpty: "Timeline is empty",
  savedHere: "Each pressed care button will be saved here.",
  navCare: "Care",
  navFamily: "Family",
  navHistory: "History",
  navAbout: "About",
  navAccount: "Account",
  mainScreens: "Main screens",
  noEventsYet: "No events yet",
  sentAt: "sent at",
  fallbackNote: "Demo text is shown in English for this language.",
  accountTitle: "Account and care circle",
  accountSubtitle: "Save the care profile and trusted contacts for the demo.",
  profileNameLabel: "Profile name",
  profilePhoneLabel: "Profile phone",
  profileNoteLabel: "Care note",
  saveAccount: "Save account",
  accountSaved: "Saved locally.",
  phoneBookProfile: "Add profile to phone book",
  careCircleTitle: "Care circle contacts",
  contactNameLabel: "Contact name",
  contactPhoneLabel: "Phone number",
  contactRelationLabel: "Relation",
  contactChannelLabel: "Preferred channel",
  addContact: "Add contact",
  phoneBookContact: "Add to phone book",
  removeContact: "Remove",
  callContact: "Call",
  noContacts: "No trusted contacts yet.",
  relationPlaceholder: "Daughter, neighbor, caregiver...",
  channelPhone: "Phone",
  channelWhatsApp: "WhatsApp",
  channelTelegram: "Telegram",
  landingEyebrow: "A quiet safety layer for everyday care",
  landingTitle: "Ani Beseder helps families know that someone they love is okay.",
  landingIntro:
    "Many people do not need a full medical system. They need one simple way to say: I am okay, call me, I am home, I ate, I took medication, or I need help.",
  landingPrimaryCta: "Try the care buttons",
  landingSecondaryCta: "Open family view",
  landingProblemTitle: "The problem",
  landingProblemBody:
    "Families worry between phone calls. Older adults, children, and people living alone may not want to write messages or explain every detail.",
  landingValueTitle: "The platform",
  landingValueBody:
    "Ani Beseder turns small daily signals into a clear care timeline. One tap creates a status update that the trusted circle can see and respond to.",
  landingFamilyTitle: "For the circle",
  landingFamilyBody:
    "Family members see the latest status, mark that they have seen it, take responsibility, and resolve urgent requests.",
  landingChildTitle: "For children and non-readers",
  landingChildBody:
    "A child-friendly mode uses large visual buttons so a child can show what is happening without needing to read.",
  landingTrustTitle: "Calm by design",
  landingTrustBody:
    "The MVP avoids chat, payments, marketplaces, and complex login. It focuses on reassurance, urgent signals, and a simple shared history.",
  landingWhoTitle: "Useful for",
  landingWhoItems: ["Older adults living alone", "Children after school", "Caregivers and family circles"],
  actions: {
    okay: { label: "I'm okay", description: "A calm check-in for the family circle." },
    call: { label: "Call me", description: "A gentle request for someone to call soon." },
    help: { label: "I need help", description: "Sends an urgent alert after confirmation." },
    home: { label: "I'm home", description: "Lets everyone know the care user arrived home." },
    ate: { label: "I ate", description: "A simple daily care update." },
    medication: { label: "Medication taken", description: "Marks medication as taken for the care circle." }
  },
  statuses: {
    new: "New",
    seen: "Seen",
    handling: "Handling",
    resolved: "Resolved"
  },
  types: {
    reassurance: "Reassurance",
    request: "Request",
    urgent: "Urgent",
    routine: "Routine"
  }
};

const ru: AppCopy = {
  ...en,
  childModeLabel: "Детский режим",
  childModeOff: "Взрослый",
  childModeOn: "Ребёнок",
  childCareTitle: "Нажми картинку",
  childVisualHint: "Большие картинки помогают ребёнку выбрать без чтения.",
  childSentVisual: "Всё хорошо. Мы сообщили близким.",
  appSubtitle: "Демо круга заботы",
  languageLabel: "Язык",
  languageHelp: "Доступны все стандартные языки. Непереведённые тексты демо остаются на английском.",
  hello: "Здравствуйте",
  careTitle: "Как вы сейчас?",
  sent: "Отправлено. Ваш круг заботы уведомлён.",
  urgentAlert: "Срочное сообщение",
  urgentConfirm: "Отправить «Мне нужна помощь»?",
  urgentDescription: "Это появится на семейной панели как срочное.",
  urgentCancelLabel: "Отменить срочное сообщение",
  notNow: "Не сейчас",
  yesSendHelp: "Да, отправить",
  familyDashboard: "Панель семьи",
  latestStatus: "Последний статус",
  profile: "Профиль",
  lastButtonPressed: "Последняя кнопка",
  time: "Время",
  status: "Тип",
  familyResponse: "Ответ семьи",
  noUpdatesYet: "Пока нет обновлений",
  noCheckins: "Пока нет отметок",
  pressCareButton: "Нажмите кнопку заботы, чтобы увидеть событие здесь.",
  eventHistory: "История событий",
  timeline: "Лента",
  clear: "Очистить",
  timelineEmpty: "Лента пуста",
  savedHere: "Каждое нажатие кнопки будет сохранено здесь.",
  navCare: "Забота",
  navFamily: "Семья",
  navHistory: "История",
  navAbout: "Зачем",
  mainScreens: "Основные экраны",
  noEventsYet: "Событий пока нет",
  sentAt: "отправлено в",
  fallbackNote: "Для этого языка текст демо показан на английском.",
  landingEyebrow: "Тихий слой безопасности для ежедневной заботы",
  landingTitle: "Ani Beseder помогает семье знать, что с близким человеком всё в порядке.",
  landingIntro:
    "Не всем нужна сложная медицинская система. Иногда нужен один простой способ сказать: я в порядке, позвоните мне, я дома, я поел(а), лекарство принято или мне нужна помощь.",
  landingPrimaryCta: "Попробовать кнопки",
  landingSecondaryCta: "Открыть панель семьи",
  landingProblemTitle: "Проблема",
  landingProblemBody:
    "Семья переживает между звонками. Пожилым людям, детям и людям, живущим одним, не всегда удобно писать сообщения или объяснять детали.",
  landingValueTitle: "Платформа",
  landingValueBody:
    "Ani Beseder превращает маленькие ежедневные сигналы в понятную ленту заботы. Одно нажатие создаёт статус, который видит доверенный круг.",
  landingFamilyTitle: "Для круга близких",
  landingFamilyBody:
    "Родные видят последний статус, отмечают, что увидели, берут ситуацию в работу и закрывают срочные просьбы.",
  landingChildTitle: "Для детей и тех, кто не читает",
  landingChildBody:
    "Детский режим использует большие визуальные кнопки, чтобы ребёнок мог показать, что происходит, без чтения.",
  landingTrustTitle: "Спокойствие по дизайну",
  landingTrustBody:
    "MVP не строит чат, платежи, маркетплейс или сложный логин. Он фокусируется на спокойствии, срочных сигналах и простой общей истории.",
  landingWhoTitle: "Кому полезно",
  landingWhoItems: ["Пожилым людям, живущим одним", "Детям после школы", "Семьям и caregiver-кругам"],
  actions: {
    okay: { label: "Я в порядке", description: "Спокойная отметка для близких." },
    call: { label: "Позвоните мне", description: "Мягкая просьба, чтобы кто-то позвонил." },
    help: { label: "Мне нужна помощь", description: "Отправляет срочное сообщение после подтверждения." },
    home: { label: "Я дома", description: "Сообщает близким, что человек вернулся домой." },
    ate: { label: "Я поел(а)", description: "Простое ежедневное обновление." },
    medication: { label: "Лекарство принято", description: "Отмечает приём лекарства для круга заботы." }
  },
  statuses: {
    new: "Новое",
    seen: "Просмотрено",
    handling: "В работе",
    resolved: "Решено"
  },
  types: {
    reassurance: "Спокойно",
    request: "Просьба",
    urgent: "Срочно",
    routine: "Обычное"
  }
};

const he: AppCopy = {
  ...en,
  childModeLabel: "מצב ילדים",
  childModeOff: "מבוגר",
  childModeOn: "ילד/ה",
  childCareTitle: "לחצו על התמונה",
  childVisualHint: "תמונות גדולות עוזרות לבחור גם בלי לקרוא.",
  childSentVisual: "הכול בסדר. עדכנו את המעגל שלך.",
  appSubtitle: "דמו למעגל תמיכה",
  languageLabel: "שפה",
  languageHelp: "כל השפות הסטנדרטיות זמינות. טקסט שלא תורגם יוצג באנגלית.",
  hello: "שלום",
  careTitle: "איך את/ה מרגיש/ה עכשיו?",
  sent: "נשלח. מעגל התמיכה עודכן.",
  urgentAlert: "התראה דחופה",
  urgentConfirm: "לשלוח \"אני צריך/ה עזרה\"?",
  urgentDescription: "זה יסומן כדחוף בלוח המשפחה.",
  urgentCancelLabel: "ביטול התראה דחופה",
  notNow: "לא עכשיו",
  yesSendHelp: "כן, לשלוח",
  familyDashboard: "לוח משפחה",
  latestStatus: "סטטוס אחרון",
  profile: "פרופיל",
  lastButtonPressed: "הכפתור האחרון",
  time: "זמן",
  status: "סוג",
  familyResponse: "תגובה משפחתית",
  noUpdatesYet: "אין עדכונים עדיין",
  noCheckins: "אין סימונים עדיין",
  pressCareButton: "לחצו על כפתור כדי לראות אותו כאן.",
  eventHistory: "היסטוריית אירועים",
  timeline: "ציר זמן",
  clear: "ניקוי",
  timelineEmpty: "ציר הזמן ריק",
  savedHere: "כל לחיצה תישמר כאן.",
  navCare: "טיפול",
  navFamily: "משפחה",
  navHistory: "היסטוריה",
  navAbout: "למה",
  mainScreens: "מסכים ראשיים",
  noEventsYet: "אין אירועים עדיין",
  sentAt: "נשלח בשעה",
  landingEyebrow: "שכבת ביטחון שקטה לשגרה",
  landingTitle: "Ani Beseder עוזרת למשפחה לדעת שמי שאוהבים בסדר.",
  landingIntro:
    "לא תמיד צריך מערכת רפואית מורכבת. לפעמים צריך דרך אחת פשוטה לומר: אני בסדר, תתקשרו אליי, אני בבית, אכלתי, לקחתי תרופה או אני צריך/ה עזרה.",
  landingPrimaryCta: "לנסות את הכפתורים",
  landingSecondaryCta: "לפתוח לוח משפחה",
  landingProblemTitle: "הבעיה",
  landingProblemBody:
    "משפחות דואגות בין שיחות. מבוגרים, ילדים ואנשים שגרים לבד לא תמיד רוצים לכתוב הודעות או להסביר פרטים.",
  landingValueTitle: "הפלטפורמה",
  landingValueBody:
    "Ani Beseder הופכת סימנים יומיומיים קטנים לציר זמן ברור של דאגה. לחיצה אחת יוצרת סטטוס שהמעגל הקרוב יכול לראות.",
  landingFamilyTitle: "למעגל הקרוב",
  landingFamilyBody:
    "בני משפחה רואים את הסטטוס האחרון, מסמנים שראו, לוקחים אחריות וסוגרים בקשות דחופות.",
  landingChildTitle: "לילדים ולמי שלא קורא",
  landingChildBody:
    "מצב ילדים משתמש בכפתורים חזותיים גדולים כדי שילד יוכל להראות מה קורה גם בלי לקרוא.",
  landingTrustTitle: "שקט לפי תכנון",
  landingTrustBody:
    "ה-MVP לא בונה צ׳אט, תשלומים, מרקטפלייס או התחברות מורכבת. הוא מתמקד בהרגעה, איתותים דחופים והיסטוריה משותפת פשוטה.",
  landingWhoTitle: "מתאים ל",
  landingWhoItems: ["מבוגרים שגרים לבד", "ילדים אחרי בית ספר", "משפחות ומעגלי טיפול"],
  actions: {
    okay: { label: "אני בסדר", description: "עדכון רגוע למעגל המשפחה." },
    call: { label: "תתקשרו אליי", description: "בקשה עדינה לשיחה בקרוב." },
    help: { label: "אני צריך/ה עזרה", description: "שולח התראה דחופה אחרי אישור." },
    home: { label: "אני בבית", description: "מעדכן שהמשתמש הגיע הביתה." },
    ate: { label: "אכלתי", description: "עדכון יומי פשוט." },
    medication: { label: "לקחתי תרופה", description: "מסמן שהתרופה נלקחה." }
  },
  statuses: {
    new: "חדש",
    seen: "נצפה",
    handling: "בטיפול",
    resolved: "נפתר"
  },
  types: {
    reassurance: "הרגעה",
    request: "בקשה",
    urgent: "דחוף",
    routine: "שגרה"
  }
};

const ar: AppCopy = {
  ...en,
  childModeLabel: "وضع الطفل",
  childModeOff: "بالغ",
  childModeOn: "طفل",
  childCareTitle: "اضغط على الصورة",
  childVisualHint: "الصور الكبيرة تساعد الطفل على الاختيار بدون قراءة.",
  childSentVisual: "كل شيء بخير. أخبرنا دائرة الرعاية.",
  appSubtitle: "عرض تجريبي لدائرة الرعاية",
  languageLabel: "اللغة",
  languageHelp: "كل اللغات القياسية متاحة. النص غير المترجم يظهر بالإنجليزية.",
  hello: "مرحباً",
  careTitle: "كيف حالك الآن؟",
  sent: "تم الإرسال. تم إبلاغ دائرة الرعاية.",
  urgentAlert: "تنبيه عاجل",
  urgentConfirm: "إرسال \"أحتاج إلى مساعدة\"؟",
  urgentDescription: "سيظهر هذا كتنبيه عاجل في لوحة العائلة.",
  urgentCancelLabel: "إلغاء التنبيه العاجل",
  notNow: "ليس الآن",
  yesSendHelp: "نعم، أرسل",
  familyDashboard: "لوحة العائلة",
  latestStatus: "آخر حالة",
  profile: "الملف",
  lastButtonPressed: "آخر زر تم ضغطه",
  time: "الوقت",
  status: "النوع",
  familyResponse: "استجابة العائلة",
  noUpdatesYet: "لا توجد تحديثات بعد",
  noCheckins: "لا توجد إشارات بعد",
  pressCareButton: "اضغط زر رعاية ليظهر هنا.",
  eventHistory: "سجل الأحداث",
  timeline: "الخط الزمني",
  clear: "مسح",
  timelineEmpty: "الخط الزمني فارغ",
  savedHere: "سيتم حفظ كل ضغطة زر هنا.",
  navCare: "رعاية",
  navFamily: "العائلة",
  navHistory: "السجل",
  mainScreens: "الشاشات الرئيسية",
  noEventsYet: "لا توجد أحداث بعد",
  sentAt: "أُرسل في",
  actions: {
    okay: { label: "أنا بخير", description: "تسجيل هادئ لدائرة العائلة." },
    call: { label: "اتصلوا بي", description: "طلب لطيف لمكالمة قريباً." },
    help: { label: "أحتاج إلى مساعدة", description: "يرسل تنبيهاً عاجلاً بعد التأكيد." },
    home: { label: "أنا في البيت", description: "يخبر الجميع أن المستخدم وصل إلى البيت." },
    ate: { label: "أكلت", description: "تحديث يومي بسيط." },
    medication: { label: "تم أخذ الدواء", description: "يسجل أخذ الدواء لدائرة الرعاية." }
  },
  statuses: {
    new: "جديد",
    seen: "تمت الرؤية",
    handling: "قيد المعالجة",
    resolved: "تم الحل"
  },
  types: {
    reassurance: "طمأنة",
    request: "طلب",
    urgent: "عاجل",
    routine: "روتيني"
  }
};

const fr: AppCopy = {
  ...en,
  appSubtitle: "Démo du cercle de soin",
  languageLabel: "Langue",
  languageHelp: "Langues disponibles pour cette démo: anglais, hébreu, russe, arabe et français.",
  childModeLabel: "Mode enfant",
  childModeOff: "Adulte",
  childModeOn: "Enfant",
  childCareTitle: "Touche l'image",
  childVisualHint: "De grandes images aident un enfant à choisir sans lire.",
  childSentVisual: "Tout va bien. Ton cercle a été prévenu.",
  notificationLabel: "Envoyer la mise à jour vers",
  notificationAppOnly: "App seulement",
  notificationWhatsApp: "WhatsApp",
  notificationTelegram: "Telegram",
  notificationShare: "Partager",
  notificationHint:
    "WhatsApp et Telegram s'ouvrent avec un message prêt. L'envoi est confirmé dans l'application choisie.",
  shareTitle: "Mise à jour Ani Beseder",
  messageProfile: "Profil",
  messageStatus: "Statut",
  hello: "Bonjour",
  careTitle: "Comment allez-vous maintenant ?",
  sent: "Envoyé. Votre cercle a été prévenu.",
  urgentAlert: "Alerte urgente",
  urgentConfirm: "Envoyer « J'ai besoin d'aide » ?",
  urgentDescription: "Cela apparaîtra comme urgent sur le tableau familial.",
  urgentCancelLabel: "Annuler l'alerte urgente",
  notNow: "Pas maintenant",
  yesSendHelp: "Oui, envoyer",
  familyDashboard: "Tableau familial",
  latestStatus: "Dernier statut",
  profile: "Profil",
  lastButtonPressed: "Dernier bouton",
  time: "Heure",
  status: "Type",
  familyResponse: "Réponse de la famille",
  noUpdatesYet: "Aucune mise à jour",
  noCheckins: "Aucun signal pour l'instant",
  pressCareButton: "Appuyez sur un bouton de soin pour le voir ici.",
  eventHistory: "Historique",
  timeline: "Chronologie",
  clear: "Effacer",
  timelineEmpty: "La chronologie est vide",
  savedHere: "Chaque bouton appuyé sera enregistré ici.",
  navCare: "Soin",
  navFamily: "Famille",
  navHistory: "Historique",
  navAbout: "Pourquoi",
  mainScreens: "Écrans principaux",
  noEventsYet: "Aucun événement",
  sentAt: "envoyé à",
  fallbackNote: "Le texte de démonstration est affiché en anglais pour cette langue.",
  landingEyebrow: "Une couche de sécurité douce pour le quotidien",
  landingTitle: "Ani Beseder aide les familles à savoir qu'une personne aimée va bien.",
  landingIntro:
    "Tout le monde n'a pas besoin d'un système médical complet. Parfois, il faut juste un moyen simple de dire: je vais bien, appelez-moi, je suis à la maison, j'ai mangé, j'ai pris mon médicament ou j'ai besoin d'aide.",
  landingPrimaryCta: "Essayer les boutons",
  landingSecondaryCta: "Ouvrir la vue famille",
  landingProblemTitle: "Le problème",
  landingProblemBody:
    "Les familles s'inquiètent entre deux appels. Les personnes âgées, les enfants et les personnes vivant seules ne veulent pas toujours écrire ou expliquer les détails.",
  landingValueTitle: "La plateforme",
  landingValueBody:
    "Ani Beseder transforme de petits signaux du quotidien en une chronologie claire. Un seul appui crée un statut visible par le cercle de confiance.",
  landingFamilyTitle: "Pour le cercle proche",
  landingFamilyBody:
    "Les proches voient le dernier statut, indiquent qu'ils l'ont vu, prennent la responsabilité et résolvent les demandes urgentes.",
  landingChildTitle: "Pour les enfants et les non-lecteurs",
  landingChildBody:
    "Le mode enfant utilise de grands boutons visuels pour montrer ce qui se passe sans avoir besoin de lire.",
  landingTrustTitle: "Calme par conception",
  landingTrustBody:
    "Le MVP évite le chat, les paiements, la marketplace et l'authentification complexe. Il se concentre sur la réassurance, les signaux urgents et un historique simple.",
  landingWhoTitle: "Utile pour",
  landingWhoItems: ["Personnes âgées vivant seules", "Enfants après l'école", "Familles et cercles de soin"],
  actions: {
    okay: { label: "Je vais bien", description: "Un signal calme pour rassurer le cercle familial." },
    call: { label: "Appelez-moi", description: "Une demande simple pour qu'un proche appelle bientôt." },
    help: { label: "J'ai besoin d'aide", description: "Envoie une alerte urgente après confirmation." },
    home: { label: "Je suis à la maison", description: "Indique que la personne est rentrée chez elle." },
    ate: { label: "J'ai mangé", description: "Une mise à jour quotidienne simple." },
    medication: { label: "Médicament pris", description: "Indique que le médicament a été pris." }
  },
  statuses: {
    new: "Nouveau",
    seen: "Vu",
    handling: "Pris en charge",
    resolved: "Résolu"
  },
  types: {
    reassurance: "Rassurant",
    request: "Demande",
    urgent: "Urgent",
    routine: "Routine"
  }
};

const sa: AppCopy = {
  ...en,
  childModeLabel: "बाल-रूपम्",
  childModeOff: "प्रौढः",
  childModeOn: "बालः",
  childCareTitle: "चित्रं स्पृशतु",
  childVisualHint: "महती चित्राणि अपठित्वा चयनं साहाय्यं कुर्वन्ति।",
  childSentVisual: "सर्वं कुशलम्। वृत्तं सूचितम्।",
  appSubtitle: "सेवा-वृत्तस्य प्रदर्शनम्",
  languageLabel: "भाषा",
  hello: "नमस्ते",
  careTitle: "अधुना भवतः अवस्था का?",
  sent: "प्रेषितम्। भवतः वृत्तं सूचितम्।",
  urgentAlert: "तात्कालिक-सूचना",
  urgentConfirm: "\"मम साहाय्यं आवश्यकम्\" प्रेषयामि?",
  urgentDescription: "एतत् परिवार-पटले तात्कालिकरूपेण दृश्यते।",
  notNow: "न इदानीम्",
  yesSendHelp: "आम्, प्रेषय",
  familyDashboard: "परिवार-पटलम्",
  latestStatus: "नवीनतम-स्थिति",
  profile: "परिचयः",
  lastButtonPressed: "अन्तिमं बटनम्",
  time: "समयः",
  status: "प्रकारः",
  familyResponse: "परिवारस्य प्रतिक्रिया",
  eventHistory: "घटनाः",
  timeline: "कालरेखा",
  clear: "शोधय",
  navCare: "सेवा",
  navFamily: "परिवारः",
  navHistory: "इतिहासः",
  actions: {
    okay: { label: "अहं कुशलम्", description: "परिवाराय शान्त-सूचना।" },
    call: { label: "मां आह्वयतु", description: "शीघ्रं दूरवाणी-कथनस्य विनयः।" },
    help: { label: "मम साहाय्यं आवश्यकम्", description: "निश्चयानन्तरं तात्कालिक-सूचना प्रेष्यते।" },
    home: { label: "अहं गृहे अस्मि", description: "गृहम् आगतः इति सूचयति।" },
    ate: { label: "अहं खादितवान्/खादितवती", description: "दैनिक-सूचना।" },
    medication: { label: "औषधं गृहीतम्", description: "औषध-ग्रहणं सूचयति।" }
  }
};

export const copies: Record<string, AppCopy> = { en, ru, he, ar, fr };

export const getCopy = (language: string): AppCopy => copies[language] ?? copies[language.split("-")[0]] ?? en;

export const hasNativeCopy = (language: string) =>
  Boolean(copies[language] || copies[language.split("-")[0]]);
