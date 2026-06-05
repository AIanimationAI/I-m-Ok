import {
  Check,
  CheckCircle2,
  Clock3,
  HeartHandshake,
  HelpCircle,
  Home,
  LayoutDashboard,
  MessageCircle,
  Phone,
  Send,
  ShieldCheck,
  Share2,
  Soup,
  Tablet,
  UserRoundCheck,
  X
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { careActions, type CareAction } from "./data/careActions";
import { demoProfile, eventStore } from "./data/eventStore";
import { getCopy, hasNativeCopy, type AppCopy } from "./i18n/copy";
import { languageCodes, rtlLanguages } from "./i18n/languages";
import type { CareActionId, CareEvent, CareProfile, EventStatus } from "./types";

type Screen = "landing" | "care" | "dashboard" | "history" | "account";
type NotificationChannel = "app" | "whatsapp" | "telegram" | "share";
type ContactChannel = "phone" | "whatsapp" | "telegram";

type AccountProfile = CareProfile & {
  phone: string;
  note: string;
};

type CircleContact = {
  id: string;
  name: string;
  phone: string;
  relation: string;
  channel: ContactChannel;
};

const actionIcons: Record<CareActionId, typeof CheckCircle2> = {
  okay: CheckCircle2,
  call: Phone,
  help: HelpCircle,
  home: Home,
  ate: Soup,
  medication: Tablet
};

const childGlyphs: Record<CareActionId, string> = {
  okay: "🙂",
  call: "☎️",
  help: "🆘",
  home: "🏠",
  ate: "🍽️",
  medication: "💊"
};

const notificationIcons: Record<NotificationChannel, typeof MessageCircle> = {
  app: HeartHandshake,
  whatsapp: MessageCircle,
  telegram: Send,
  share: Share2
};

const typeStyles = {
  reassurance: "bg-sage/15 text-moss",
  request: "bg-skysoft text-ink",
  urgent: "bg-blush text-rose",
  routine: "bg-oat/60 text-ink"
};

const buttonToneStyles: Record<CareAction["tone"], string> = {
  positive: "bg-moss text-white shadow-soft active:bg-ink",
  request: "bg-skysoft text-ink shadow-soft active:bg-oat",
  urgent: "bg-rose text-white shadow-soft active:bg-red-800",
  routine: "bg-white text-ink shadow-soft active:bg-oat"
};

const formatTime = (iso: string | undefined, language: string, emptyLabel: string) => {
  if (!iso) return emptyLabel;
  return new Intl.DateTimeFormat(language, {
    hour: "numeric",
    minute: "2-digit",
    month: "short",
    day: "numeric"
  }).format(new Date(iso));
};

const needsFamilyAction = (event?: CareEvent) =>
  Boolean(event && event.status !== "resolved" && (event.type === "urgent" || event.type === "request"));

function getInitialLanguage() {
  const saved = localStorage.getItem("ani-beseder-language");
  if (saved && (languageCodes as readonly string[]).includes(saved)) return saved;
  const browserLanguage = navigator.language?.split("-")[0];
  return browserLanguage && (languageCodes as readonly string[]).includes(browserLanguage) ? browserLanguage : "en";
}

function getInitialChildMode() {
  return localStorage.getItem("ani-beseder-child-mode") === "true";
}

function getInitialNotificationChannel(): NotificationChannel {
  const saved = localStorage.getItem("ani-beseder-notification-channel");
  return saved === "whatsapp" || saved === "telegram" || saved === "share" ? saved : "app";
}

function getInitialAccountProfile(): AccountProfile {
  try {
    const saved = localStorage.getItem("ani-beseder-account-profile");
    if (saved) {
      const parsed = JSON.parse(saved);
      return {
        id: "profile-local",
        name: String(parsed.name || demoProfile.name),
        phone: String(parsed.phone || ""),
        note: String(parsed.note || "")
      };
    }
  } catch {
    // Keep the demo resilient if local data is edited manually.
  }

  return { id: "profile-local", name: demoProfile.name, phone: "", note: "" };
}

function getInitialContacts(): CircleContact[] {
  try {
    const saved = localStorage.getItem("ani-beseder-circle-contacts");
    const parsed = saved ? JSON.parse(saved) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function escapeVCard(value: string) {
  return value.replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/,/g, "\\,").replace(/;/g, "\\;");
}

function downloadVCard(contact: { name: string; phone: string; note?: string }) {
  const lines = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `FN:${escapeVCard(contact.name)}`,
    contact.phone ? `TEL;TYPE=CELL:${escapeVCard(contact.phone)}` : "",
    contact.note ? `NOTE:${escapeVCard(contact.note)}` : "",
    "END:VCARD"
  ].filter(Boolean);
  const blob = new Blob([lines.join("\n")], { type: "text/vcard;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${contact.name || "ani-beseder-contact"}.vcf`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function buildNotificationMessage(event: CareEvent, copy: AppCopy, language: string) {
  return [
    copy.shareTitle,
    `${copy.messageProfile}: ${event.profileName}`,
    `${copy.messageStatus}: ${copy.actions[event.actionId].label}`,
    `${copy.status}: ${copy.types[event.type]}`,
    `${copy.time}: ${formatTime(event.createdAt, language, copy.noUpdatesYet)}`
  ].join("\n");
}

async function openNotificationChannel(channel: NotificationChannel, message: string, title: string) {
  if (channel === "app") return;

  const encodedMessage = encodeURIComponent(message);

  if (channel === "whatsapp") {
    window.open(`https://wa.me/?text=${encodedMessage}`, "_blank", "noopener,noreferrer");
    return;
  }

  if (channel === "telegram") {
    window.open(`https://t.me/share/url?text=${encodedMessage}`, "_blank", "noopener,noreferrer");
    return;
  }

  if (navigator.share) {
    await navigator.share({ title, text: message });
    return;
  }

  window.open(`mailto:?subject=${encodeURIComponent(title)}&body=${encodedMessage}`, "_blank", "noopener,noreferrer");
}

function getLanguageName(code: string, displayLanguage: string) {
  try {
    const displayNames = new Intl.DisplayNames([displayLanguage], { type: "language" });
    return displayNames.of(code) ?? code;
  } catch {
    return code;
  }
}

function LanguageSelector({
  language,
  onLanguageChange,
  copy
}: {
  language: string;
  onLanguageChange: (language: string) => void;
  copy: AppCopy;
}) {
  const options = useMemo(
    () =>
      languageCodes
        .map((code) => ({
          code,
          name: getLanguageName(code, language)
        }))
        .sort((a, b) => a.name.localeCompare(b.name, language)),
    [language]
  );

  return (
    <div className="mt-4 rounded-[2rem] border border-oat/70 bg-white/90 p-4 shadow-soft">
      <label className="block text-lg font-bold text-ink" htmlFor="language-select">
        {copy.languageLabel}
      </label>
      <select
        id="language-select"
        className="mt-2 min-h-16 w-full rounded-3xl border-2 border-oat bg-cream px-4 text-2xl font-bold text-ink"
        value={language}
        onChange={(event) => onLanguageChange(event.target.value)}
      >
        {options.map((option) => (
          <option key={option.code} value={option.code}>
            {option.name} ({option.code})
          </option>
        ))}
      </select>
      {!hasNativeCopy(language) ? (
        <p className="mt-2 text-sm font-semibold text-moss">{copy.fallbackNote}</p>
      ) : null}
    </div>
  );
}

function AppHeader({
  language,
  onLanguageChange,
  copy
}: {
  language: string;
  onLanguageChange: (language: string) => void;
  copy: AppCopy;
}) {
  return (
    <header className="px-5 pb-3 pt-[calc(env(safe-area-inset-top)+1rem)]">
      <div className="mx-auto max-w-xl">
        <div className="flex items-center gap-3">
          <div className="grid h-14 w-14 place-items-center rounded-[1.35rem] bg-white shadow-soft">
            <HeartHandshake aria-hidden="true" className="h-8 w-8 text-moss" />
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-moss">Ani Beseder</p>
            <h1 className="text-3xl font-bold leading-tight text-ink">{copy.appSubtitle}</h1>
          </div>
        </div>
        <LanguageSelector language={language} onLanguageChange={onLanguageChange} copy={copy} />
      </div>
    </header>
  );
}

function LandingPage({ copy, onOpenCare, onOpenFamily }: { copy: AppCopy; onOpenCare: () => void; onOpenFamily: () => void }) {
  const cards = [
    { title: copy.landingProblemTitle, body: copy.landingProblemBody, icon: HelpCircle },
    { title: copy.landingValueTitle, body: copy.landingValueBody, icon: HeartHandshake },
    { title: copy.landingFamilyTitle, body: copy.landingFamilyBody, icon: UserRoundCheck },
    { title: copy.landingChildTitle, body: copy.landingChildBody, icon: ShieldCheck },
    { title: copy.landingTrustTitle, body: copy.landingTrustBody, icon: CheckCircle2 }
  ];

  return (
    <section aria-labelledby="landing-title" className="mx-auto max-w-xl px-5 pb-28">
      <div className="rounded-[2.25rem] border border-oat/70 bg-white/90 p-6 shadow-soft">
        <div className="mb-6 rounded-[2rem] bg-cream p-6 text-center">
          <p className="hand-title text-6xl font-black leading-none text-ink">I'm OK!</p>
          <div className="mx-auto mt-3 h-4 w-44 rounded-full bg-sage/70" aria-hidden="true" />
          <p className="mt-5 text-lg font-bold uppercase tracking-wider text-moss">{copy.landingEyebrow}</p>
        </div>
        <h2 id="landing-title" className="mt-3 text-4xl font-bold leading-tight text-ink">
          {copy.landingTitle}
        </h2>
        <p className="mt-4 text-2xl leading-relaxed text-ink/80">{copy.landingIntro}</p>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <button
            type="button"
            className="min-h-20 rounded-3xl bg-moss px-5 text-2xl font-bold text-white shadow-soft"
            onClick={onOpenCare}
          >
            {copy.landingPrimaryCta}
          </button>
          <button
            type="button"
            className="min-h-20 rounded-3xl border-2 border-oat bg-white px-5 text-2xl font-bold text-ink shadow-soft"
            onClick={onOpenFamily}
          >
            {copy.landingSecondaryCta}
          </button>
        </div>
      </div>

      <div className="mt-5 grid gap-4">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <article key={card.title} className="rounded-[2rem] border border-oat/70 bg-white/95 p-5 shadow-soft">
              <div className="flex gap-4">
                <div className="grid h-16 w-16 shrink-0 place-items-center rounded-3xl bg-cream text-moss">
                  <Icon aria-hidden="true" className="h-9 w-9" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-ink">{card.title}</h3>
                  <p className="mt-2 text-xl leading-relaxed text-ink/75">{card.body}</p>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <div className="mt-4 rounded-[2rem] border border-oat/70 bg-skysoft p-5 shadow-soft">
        <h3 className="text-2xl font-bold text-ink">{copy.landingWhoTitle}</h3>
        <ul className="mt-3 grid gap-3">
          {copy.landingWhoItems.map((item) => (
            <li key={item} className="flex items-center gap-3 text-lg font-semibold text-ink">
              <CheckCircle2 aria-hidden="true" className="h-6 w-6 shrink-0 text-moss" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function CareButtonScreen({
  onCreateEvent,
  copy,
  language,
  accountProfile,
  childMode,
  onChildModeChange,
  notificationChannel,
  onNotificationChannelChange
}: {
  onCreateEvent: (action: CareAction) => CareEvent;
  copy: AppCopy;
  language: string;
  accountProfile: AccountProfile;
  childMode: boolean;
  onChildModeChange: (enabled: boolean) => void;
  notificationChannel: NotificationChannel;
  onNotificationChannelChange: (channel: NotificationChannel) => void;
}) {
  const [pendingAction, setPendingAction] = useState<CareAction | null>(null);
  const [confirmation, setConfirmation] = useState<string | null>(null);

  const sendAction = (action: CareAction) => {
    const event = onCreateEvent(action);
    const message = buildNotificationMessage(event, copy, language);
    setPendingAction(null);
    setConfirmation(copy.sent);
    openNotificationChannel(notificationChannel, message, copy.shareTitle).catch(() => undefined);
    window.setTimeout(() => setConfirmation(null), 3600);
  };

  const channels: Array<{ id: NotificationChannel; label: string }> = [
    { id: "app", label: copy.notificationAppOnly },
    { id: "whatsapp", label: copy.notificationWhatsApp },
    { id: "telegram", label: copy.notificationTelegram },
    { id: "share", label: copy.notificationShare }
  ];

  return (
    <section aria-labelledby="care-title" className="mx-auto max-w-xl px-5 pb-28">
      <div className="mb-5 rounded-[2rem] bg-white/90 p-5 shadow-soft">
        <p className="text-lg text-moss">{copy.hello}, {accountProfile.name}</p>
        <h2 id="care-title" className="text-4xl font-bold leading-tight text-ink">
          {childMode ? copy.childCareTitle : copy.careTitle}
        </h2>
        <div className="mt-4 rounded-[1.5rem] bg-cream p-4 text-center">
          <p className="hand-title text-5xl font-black leading-none text-ink">I'm OK!</p>
          <div className="mx-auto mt-2 h-3 w-32 rounded-full bg-sage/70" aria-hidden="true" />
        </div>
      </div>

      <div className="mb-5 rounded-3xl border border-oat/70 bg-white/90 p-4 shadow-soft">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-lg font-bold text-ink">{copy.childModeLabel}</p>
            <p className="mt-1 text-base text-ink/70">{copy.childVisualHint}</p>
          </div>
          <button
            type="button"
            className={`min-h-16 rounded-full px-6 text-xl font-bold ${
              childMode ? "bg-moss text-white" : "border-2 border-oat bg-cream text-ink"
            }`}
            onClick={() => onChildModeChange(!childMode)}
            aria-pressed={childMode}
          >
            {childMode ? copy.childModeOn : copy.childModeOff}
          </button>
        </div>
      </div>

      <div className="mb-5 rounded-3xl border border-oat/70 bg-white/90 p-4 shadow-soft">
        <p className="text-lg font-bold text-ink">{copy.notificationLabel}</p>
        <div className="mt-3 grid grid-cols-2 gap-3">
          {channels.map((channel) => {
            const Icon = notificationIcons[channel.id];
            const isActive = notificationChannel === channel.id;
            return (
              <button
                key={channel.id}
                type="button"
                className={`min-h-20 rounded-3xl px-3 text-lg font-bold ${
                  isActive ? "bg-moss text-white" : "border-2 border-oat bg-cream text-ink"
                }`}
                onClick={() => onNotificationChannelChange(channel.id)}
                aria-pressed={isActive}
              >
                <Icon aria-hidden="true" className="mx-auto mb-1 h-6 w-6" />
                {channel.label}
              </button>
            );
          })}
        </div>
        <p className="mt-3 text-sm font-semibold text-moss">{copy.notificationHint}</p>
      </div>

      {confirmation ? (
        <div
          className={`mb-5 rounded-3xl border border-sage/30 bg-white p-5 font-semibold text-moss shadow-soft ${
            childMode ? "grid place-items-center gap-3 text-center text-2xl" : "flex items-center gap-3 text-lg"
          }`}
          role="status"
          aria-live="polite"
        >
          {childMode ? (
            <CheckCircle2 aria-hidden="true" className="h-20 w-20" />
          ) : (
            <Check aria-hidden="true" className="h-7 w-7" />
          )}
          <span>{childMode ? copy.childSentVisual : confirmation}</span>
        </div>
      ) : null}

      <div className={childMode ? "grid grid-cols-2 gap-4" : "grid gap-4"}>
        {careActions.map((action) => {
          const Icon = actionIcons[action.id];
          const actionCopy = copy.actions[action.id];
          return (
            <button
              key={action.id}
              type="button"
              className={`rounded-[2rem] border border-oat/60 px-5 py-5 transition-transform active:scale-[0.98] ${buttonToneStyles[action.tone]} ${
                childMode ? "min-h-48 text-center" : "min-h-36 text-start"
              }`}
              onClick={() => (action.requiresConfirmation ? setPendingAction(action) : sendAction(action))}
              aria-describedby={`${action.id}-description`}
            >
              <span className={childMode ? "grid place-items-center gap-3" : "flex items-center gap-4"}>
                <span
                  className={
                    childMode
                      ? "grid h-28 w-28 place-items-center rounded-[2rem] bg-white/75 text-current"
                      : "grid h-20 w-20 shrink-0 place-items-center rounded-3xl bg-white/70 text-current"
                  }
                >
                  {childMode ? (
                    <Icon aria-hidden="true" className="h-16 w-16" />
                  ) : (
                    <Icon aria-hidden="true" className="h-11 w-11" />
                  )}
                </span>
                <span>
                  <span className={`block font-bold leading-tight ${childMode ? "text-2xl" : "text-4xl"}`}>
                    {actionCopy.label}
                  </span>
                  <span id={`${action.id}-description`} className={`mt-2 block opacity-80 ${childMode ? "sr-only" : "text-xl"}`}>
                    {actionCopy.description}
                  </span>
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {pendingAction ? (
        <div
          className="fixed inset-0 z-40 grid place-items-end bg-ink/45 p-4 sm:place-items-center"
          role="dialog"
          aria-modal="true"
          aria-labelledby="urgent-confirm-title"
        >
          <div className="w-full max-w-xl rounded-[2rem] bg-white p-6 shadow-soft">
            <div className="mb-4 flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold uppercase tracking-wider text-rose">{copy.urgentAlert}</p>
                <h3 id="urgent-confirm-title" className="mt-1 text-3xl font-bold text-ink">
                  {copy.urgentConfirm}
                </h3>
              </div>
              <button
                type="button"
                className="grid h-12 w-12 place-items-center rounded-full bg-oat/60 text-ink"
                onClick={() => setPendingAction(null)}
                aria-label={copy.urgentCancelLabel}
              >
                <X aria-hidden="true" className="h-6 w-6" />
              </button>
            </div>
            <p className="mb-6 text-xl leading-relaxed text-ink/80">
              {copy.urgentDescription}
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                className="min-h-16 rounded-3xl bg-oat px-5 text-xl font-bold text-ink"
                onClick={() => setPendingAction(null)}
              >
                {copy.notNow}
              </button>
              <button
                type="button"
                className="min-h-16 rounded-3xl bg-rose px-5 text-xl font-bold text-white"
                onClick={() => sendAction(pendingAction)}
              >
                {copy.yesSendHelp}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}

function FamilyDashboard({
  events,
  onStatusChange,
  copy,
  language
}: {
  events: CareEvent[];
  onStatusChange: (eventId: string, status: EventStatus) => void;
  copy: AppCopy;
  language: string;
}) {
  const latest = events[0];
  const latestAction = latest ? copy.actions[latest.actionId] : undefined;

  return (
    <section aria-labelledby="dashboard-title" className="mx-auto max-w-xl px-5 pb-28">
      <div className="mb-5">
        <p className="text-lg text-moss">{copy.familyDashboard}</p>
        <h2 id="dashboard-title" className="text-4xl font-bold leading-tight text-ink">
          {copy.latestStatus}
        </h2>
      </div>

      <div className="rounded-[2rem] bg-white p-6 shadow-soft">
        {latest ? (
          <>
            <div className="mb-6 flex items-center gap-4">
              <div className="grid h-16 w-16 place-items-center rounded-3xl bg-cream text-moss">
                <UserRoundCheck aria-hidden="true" className="h-9 w-9" />
              </div>
              <div>
                <p className="text-lg text-ink/70">{copy.profile}</p>
                <p className="text-3xl font-bold text-ink">{latest.profileName}</p>
              </div>
            </div>

            <dl className="grid gap-4">
              <div>
                <dt className="text-base font-semibold text-ink/60">{copy.lastButtonPressed}</dt>
                <dd className="mt-1 text-3xl font-bold text-ink">{latestAction?.label ?? latest.label}</dd>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-3xl bg-cream p-4">
                  <dt className="text-base font-semibold text-ink/60">{copy.time}</dt>
                  <dd className="mt-1 text-xl font-bold text-ink">
                    {formatTime(latest.createdAt, language, copy.noUpdatesYet)}
                  </dd>
                </div>
                <div className="rounded-3xl bg-cream p-4">
                  <dt className="text-base font-semibold text-ink/60">{copy.status}</dt>
                  <dd className="mt-1">
                    <span className={`inline-flex rounded-full px-3 py-1 text-lg font-bold ${typeStyles[latest.type]}`}>
                      {copy.types[latest.type]}
                    </span>
                  </dd>
                </div>
              </div>
              <div className="rounded-3xl bg-cream p-4">
                <dt className="text-base font-semibold text-ink/60">{copy.familyResponse}</dt>
                <dd className="mt-1 text-xl font-bold text-ink">{copy.statuses[latest.status]}</dd>
              </div>
            </dl>

            {needsFamilyAction(latest) ? (
              <div className="mt-6 grid gap-3">
                <button
                  type="button"
                  className="min-h-16 rounded-3xl bg-skysoft px-5 text-xl font-bold text-ink"
                  onClick={() => onStatusChange(latest.id, "seen")}
                >
                  {copy.statuses.seen}
                </button>
                <button
                  type="button"
                  className="min-h-16 rounded-3xl bg-oat px-5 text-xl font-bold text-ink"
                  onClick={() => onStatusChange(latest.id, "handling")}
                >
                  {copy.statuses.handling}
                </button>
                <button
                  type="button"
                  className="min-h-16 rounded-3xl bg-moss px-5 text-xl font-bold text-white"
                  onClick={() => onStatusChange(latest.id, "resolved")}
                >
                  {copy.statuses.resolved}
                </button>
              </div>
            ) : null}
          </>
        ) : (
          <div className="py-10 text-center">
            <ShieldCheck aria-hidden="true" className="mx-auto h-16 w-16 text-sage" />
            <p className="mt-4 text-2xl font-bold text-ink">{copy.noCheckins}</p>
            <p className="mt-2 text-lg text-ink/70">{copy.pressCareButton}</p>
          </div>
        )}
      </div>
    </section>
  );
}

function EventHistory({
  events,
  onClear,
  copy,
  language
}: {
  events: CareEvent[];
  onClear: () => void;
  copy: AppCopy;
  language: string;
}) {
  return (
    <section aria-labelledby="history-title" className="mx-auto max-w-xl px-5 pb-28">
      <div className="mb-5 flex items-end justify-between gap-4">
        <div>
          <p className="text-lg text-moss">{copy.eventHistory}</p>
          <h2 id="history-title" className="text-4xl font-bold leading-tight text-ink">
            {copy.timeline}
          </h2>
        </div>
        {events.length ? (
          <button
            type="button"
            className="rounded-full bg-white px-4 py-3 text-base font-bold text-moss shadow-soft"
            onClick={onClear}
          >
            {copy.clear}
          </button>
        ) : null}
      </div>

      {events.length ? (
        <ol className="relative grid gap-4">
          {events.map((event) => {
            const Icon = actionIcons[event.actionId];
            const actionCopy = copy.actions[event.actionId];
            return (
              <li key={event.id} className="rounded-[2rem] bg-white p-5 shadow-soft">
                <div className="flex gap-4">
                  <div className="grid h-14 w-14 shrink-0 place-items-center rounded-3xl bg-cream text-moss">
                    <Icon aria-hidden="true" className="h-8 w-8" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-2xl font-bold text-ink">{actionCopy.label}</p>
                      <span className={`rounded-full px-3 py-1 text-sm font-bold ${typeStyles[event.type]}`}>
                        {copy.types[event.type]}
                      </span>
                    </div>
                    <p className="mt-1 flex items-center gap-2 text-lg text-ink/70">
                      <Clock3 aria-hidden="true" className="h-5 w-5" />
                      {formatTime(event.createdAt, language, copy.noUpdatesYet)}
                    </p>
                    <p className="mt-2 text-base font-semibold text-moss">
                      {copy.familyResponse}: {copy.statuses[event.status]}
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      ) : (
        <div className="rounded-[2rem] bg-white p-8 text-center shadow-soft">
          <Clock3 aria-hidden="true" className="mx-auto h-16 w-16 text-sage" />
          <p className="mt-4 text-2xl font-bold text-ink">{copy.timelineEmpty}</p>
          <p className="mt-2 text-lg text-ink/70">{copy.savedHere}</p>
        </div>
      )}
    </section>
  );
}

function AccountScreen({
  copy,
  accountProfile,
  onAccountChange,
  onSaveAccount,
  contacts,
  onAddContact,
  onRemoveContact
}: {
  copy: AppCopy;
  accountProfile: AccountProfile;
  onAccountChange: (profile: AccountProfile) => void;
  onSaveAccount: () => void;
  contacts: CircleContact[];
  onAddContact: (contact: CircleContact) => void;
  onRemoveContact: (contactId: string) => void;
}) {
  const [savedMessage, setSavedMessage] = useState("");
  const [draftContact, setDraftContact] = useState({
    name: "",
    phone: "",
    relation: "",
    channel: "phone" as ContactChannel
  });

  const channelLabels: Record<ContactChannel, string> = {
    phone: copy.channelPhone,
    whatsapp: copy.channelWhatsApp,
    telegram: copy.channelTelegram
  };

  const saveAccount = () => {
    onSaveAccount();
    setSavedMessage(copy.accountSaved);
    window.setTimeout(() => setSavedMessage(""), 2600);
  };

  const addContact = () => {
    if (!draftContact.name.trim() && !draftContact.phone.trim()) return;
    onAddContact({
      id: crypto.randomUUID(),
      name: draftContact.name.trim() || draftContact.phone.trim(),
      phone: draftContact.phone.trim(),
      relation: draftContact.relation.trim(),
      channel: draftContact.channel
    });
    setDraftContact({ name: "", phone: "", relation: "", channel: "phone" });
  };

  return (
    <section aria-labelledby="account-title" className="mx-auto max-w-xl px-5 pb-32">
      <div className="mb-5 rounded-[2rem] bg-white/90 p-5 shadow-soft">
        <p className="text-lg font-bold text-moss">{copy.navAccount}</p>
        <h2 id="account-title" className="text-4xl font-bold leading-tight text-ink">
          {copy.accountTitle}
        </h2>
        <p className="mt-2 text-xl leading-relaxed text-ink/75">{copy.accountSubtitle}</p>
      </div>

      <div className="grid gap-4">
        <div className="rounded-[2rem] border border-oat/70 bg-white/95 p-5 shadow-soft">
          <div className="grid gap-4">
            <label className="grid gap-2 text-lg font-bold text-ink">
              {copy.profileNameLabel}
              <input
                className="min-h-16 rounded-3xl border-2 border-oat bg-cream px-4 text-2xl font-bold text-ink"
                value={accountProfile.name}
                onChange={(event) => onAccountChange({ ...accountProfile, name: event.target.value })}
              />
            </label>
            <label className="grid gap-2 text-lg font-bold text-ink">
              {copy.profilePhoneLabel}
              <input
                className="min-h-16 rounded-3xl border-2 border-oat bg-cream px-4 text-2xl font-bold text-ink"
                inputMode="tel"
                value={accountProfile.phone}
                onChange={(event) => onAccountChange({ ...accountProfile, phone: event.target.value })}
              />
            </label>
            <label className="grid gap-2 text-lg font-bold text-ink">
              {copy.profileNoteLabel}
              <textarea
                className="min-h-28 rounded-3xl border-2 border-oat bg-cream px-4 py-3 text-xl font-semibold text-ink"
                value={accountProfile.note}
                onChange={(event) => onAccountChange({ ...accountProfile, note: event.target.value })}
              />
            </label>
          </div>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              className="min-h-16 rounded-3xl bg-moss px-5 text-xl font-bold text-white"
              onClick={saveAccount}
            >
              {copy.saveAccount}
            </button>
            <button
              type="button"
              className="min-h-16 rounded-3xl border-2 border-oat bg-white px-5 text-xl font-bold text-ink"
              onClick={() =>
                downloadVCard({
                  name: accountProfile.name,
                  phone: accountProfile.phone,
                  note: accountProfile.note
                })
              }
            >
              {copy.phoneBookProfile}
            </button>
          </div>
          {savedMessage ? <p className="mt-3 text-lg font-bold text-moss">{savedMessage}</p> : null}
        </div>

        <div className="rounded-[2rem] border border-oat/70 bg-white/95 p-5 shadow-soft">
          <h3 className="text-3xl font-bold text-ink">{copy.careCircleTitle}</h3>
          <div className="mt-4 grid gap-3">
            <input
              className="min-h-16 rounded-3xl border-2 border-oat bg-cream px-4 text-xl font-bold text-ink"
              placeholder={copy.contactNameLabel}
              value={draftContact.name}
              onChange={(event) => setDraftContact({ ...draftContact, name: event.target.value })}
            />
            <input
              className="min-h-16 rounded-3xl border-2 border-oat bg-cream px-4 text-xl font-bold text-ink"
              inputMode="tel"
              placeholder={copy.contactPhoneLabel}
              value={draftContact.phone}
              onChange={(event) => setDraftContact({ ...draftContact, phone: event.target.value })}
            />
            <input
              className="min-h-16 rounded-3xl border-2 border-oat bg-cream px-4 text-xl font-bold text-ink"
              placeholder={copy.relationPlaceholder}
              value={draftContact.relation}
              onChange={(event) => setDraftContact({ ...draftContact, relation: event.target.value })}
            />
            <label className="grid gap-2 text-lg font-bold text-ink">
              {copy.contactChannelLabel}
              <select
                className="min-h-16 rounded-3xl border-2 border-oat bg-cream px-4 text-xl font-bold text-ink"
                value={draftContact.channel}
                onChange={(event) =>
                  setDraftContact({ ...draftContact, channel: event.target.value as ContactChannel })
                }
              >
                <option value="phone">{copy.channelPhone}</option>
                <option value="whatsapp">{copy.channelWhatsApp}</option>
                <option value="telegram">{copy.channelTelegram}</option>
              </select>
            </label>
            <button
              type="button"
              className="min-h-16 rounded-3xl bg-moss px-5 text-xl font-bold text-white"
              onClick={addContact}
            >
              {copy.addContact}
            </button>
          </div>
        </div>

        <div className="grid gap-3">
          {contacts.length ? (
            contacts.map((contact) => (
              <article key={contact.id} className="rounded-[2rem] border border-oat/70 bg-white/95 p-5 shadow-soft">
                <div className="flex items-start gap-4">
                  <div className="grid h-16 w-16 shrink-0 place-items-center rounded-3xl bg-cream text-moss">
                    <UserRoundCheck aria-hidden="true" className="h-9 w-9" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h4 className="text-2xl font-bold text-ink">{contact.name}</h4>
                    <p className="mt-1 text-lg font-semibold text-ink/70">{contact.relation || channelLabels[contact.channel]}</p>
                    <p className="mt-1 text-xl font-bold text-moss">{contact.phone}</p>
                    <div className="mt-4 grid gap-2">
                      <a
                        className="grid min-h-14 place-items-center rounded-3xl bg-skysoft px-4 text-lg font-bold text-ink"
                        href={contact.phone ? `tel:${contact.phone}` : undefined}
                      >
                        {copy.callContact}
                      </a>
                      <button
                        type="button"
                        className="min-h-14 rounded-3xl border-2 border-oat bg-white px-4 text-lg font-bold text-ink"
                        onClick={() =>
                          downloadVCard({
                            name: contact.name,
                            phone: contact.phone,
                            note: contact.relation
                          })
                        }
                      >
                        {copy.phoneBookContact}
                      </button>
                      <button
                        type="button"
                        className="min-h-14 rounded-3xl bg-blush px-4 text-lg font-bold text-rose"
                        onClick={() => onRemoveContact(contact.id)}
                      >
                        {copy.removeContact}
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))
          ) : (
            <div className="rounded-[2rem] bg-white p-8 text-center shadow-soft">
              <UserRoundCheck aria-hidden="true" className="mx-auto h-16 w-16 text-sage" />
              <p className="mt-4 text-2xl font-bold text-ink">{copy.noContacts}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function BottomNavigation({
  activeScreen,
  onChange,
  copy
}: {
  activeScreen: Screen;
  onChange: (screen: Screen) => void;
  copy: AppCopy;
}) {
  const items = [
    { id: "landing" as const, label: copy.navAbout, icon: ShieldCheck },
    { id: "care" as const, label: copy.navCare, icon: HeartHandshake },
    { id: "dashboard" as const, label: copy.navFamily, icon: LayoutDashboard },
    { id: "history" as const, label: copy.navHistory, icon: Clock3 },
    { id: "account" as const, label: copy.navAccount, icon: UserRoundCheck }
  ];

  return (
    <nav
      aria-label={copy.mainScreens}
      className="fixed inset-x-0 bottom-0 z-30 border-t border-oat/80 bg-cream/95 px-3 pb-[calc(env(safe-area-inset-bottom)+0.75rem)] pt-3 backdrop-blur"
    >
      <div className="mx-auto grid max-w-xl grid-cols-5 gap-2">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = activeScreen === item.id;
          return (
            <button
              key={item.id}
              type="button"
              className={`min-h-20 rounded-3xl px-1 text-sm font-bold transition ${
                isActive ? "bg-moss text-white shadow-soft" : "border border-oat bg-white text-ink"
              }`}
              onClick={() => onChange(item.id)}
              aria-current={isActive ? "page" : undefined}
            >
              <Icon aria-hidden="true" className="mx-auto mb-1 h-6 w-6" />
              {item.label}
            </button>
          );
        })}
      </div>
    </nav>
  );
}

export function App() {
  const [screen, setScreen] = useState<Screen>("landing");
  const [events, setEvents] = useState<CareEvent[]>(() => eventStore.list());
  const [language, setLanguage] = useState(() => getInitialLanguage());
  const [childMode, setChildMode] = useState(() => getInitialChildMode());
  const [notificationChannel, setNotificationChannel] = useState<NotificationChannel>(() =>
    getInitialNotificationChannel()
  );
  const [accountProfile, setAccountProfile] = useState<AccountProfile>(() => getInitialAccountProfile());
  const [contacts, setContacts] = useState<CircleContact[]>(() => getInitialContacts());

  const latestEvent = useMemo(() => events[0], [events]);
  const copy = useMemo(() => getCopy(language), [language]);
  const direction = rtlLanguages.has(language.split("-")[0]) ? "rtl" : "ltr";

  useEffect(() => {
    localStorage.setItem("ani-beseder-language", language);
    document.documentElement.lang = language;
    document.documentElement.dir = direction;
  }, [direction, language]);

  useEffect(() => {
    localStorage.setItem("ani-beseder-child-mode", String(childMode));
  }, [childMode]);

  useEffect(() => {
    localStorage.setItem("ani-beseder-notification-channel", notificationChannel);
  }, [notificationChannel]);

  useEffect(() => {
    localStorage.setItem("ani-beseder-circle-contacts", JSON.stringify(contacts));
  }, [contacts]);

  const saveAccount = () => {
    localStorage.setItem("ani-beseder-account-profile", JSON.stringify(accountProfile));
  };

  const addContact = (contact: CircleContact) => {
    setContacts((current) => [contact, ...current]);
  };

  const removeContact = (contactId: string) => {
    setContacts((current) => current.filter((contact) => contact.id !== contactId));
  };

  const createEvent = (action: CareAction) => {
    const event = eventStore.create(action, accountProfile);
    setEvents(eventStore.list());
    if (event.type === "urgent" || event.type === "request") {
      setScreen("dashboard");
    }
    return event;
  };

  const updateStatus = (eventId: string, status: EventStatus) => {
    setEvents(eventStore.updateStatus(eventId, status));
  };

  return (
    <main className="min-h-screen" dir={direction}>
      <AppHeader language={language} onLanguageChange={setLanguage} copy={copy} />
      {screen === "landing" ? (
        <LandingPage copy={copy} onOpenCare={() => setScreen("care")} onOpenFamily={() => setScreen("dashboard")} />
      ) : null}
      {screen === "care" ? (
        <CareButtonScreen
          onCreateEvent={createEvent}
          copy={copy}
          language={language}
          accountProfile={accountProfile}
          childMode={childMode}
          onChildModeChange={setChildMode}
          notificationChannel={notificationChannel}
          onNotificationChannelChange={setNotificationChannel}
        />
      ) : null}
      {screen === "dashboard" ? (
        <FamilyDashboard events={events} onStatusChange={updateStatus} copy={copy} language={language} />
      ) : null}
      {screen === "history" ? (
        <EventHistory
          events={events}
          onClear={() => setEvents(eventStore.clearDemo())}
          copy={copy}
          language={language}
        />
      ) : null}
      {screen === "account" ? (
        <AccountScreen
          copy={copy}
          accountProfile={accountProfile}
          onAccountChange={setAccountProfile}
          onSaveAccount={saveAccount}
          contacts={contacts}
          onAddContact={addContact}
          onRemoveContact={removeContact}
        />
      ) : null}
      <BottomNavigation activeScreen={screen} onChange={setScreen} copy={copy} />
      <div className="sr-only" aria-live="polite">
        {latestEvent
          ? `${copy.actions[latestEvent.actionId].label} ${copy.sentAt} ${formatTime(
              latestEvent.createdAt,
              language,
              copy.noUpdatesYet
            )}`
          : copy.noEventsYet}
      </div>
    </main>
  );
}
