import type { CareAction } from "./careActions";
import type { CareEvent, CareProfile, EventStatus } from "../types";

const STORAGE_KEY = "ani-beseder-events-v1";

export const demoProfile: CareProfile = {
  id: "profile-rivka",
  name: "Rivka"
};

const readFromStorage = (): CareEvent[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const writeToStorage = (events: CareEvent[]) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(events));
};

const sortNewestFirst = (events: CareEvent[]) =>
  [...events].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

export const eventStore = {
  list(): CareEvent[] {
    return sortNewestFirst(readFromStorage());
  },

  create(action: CareAction, profile: CareProfile): CareEvent {
    const event: CareEvent = {
      id: crypto.randomUUID(),
      profileName: profile.name,
      actionId: action.id,
      label: action.label,
      type: action.type,
      status: "new",
      createdAt: new Date().toISOString()
    };

    writeToStorage([event, ...readFromStorage()]);
    return event;
  },

  updateStatus(eventId: string, status: EventStatus): CareEvent[] {
    const events = readFromStorage().map((event) =>
      event.id === eventId ? { ...event, status } : event
    );
    writeToStorage(events);
    return sortNewestFirst(events);
  },

  clearDemo(): CareEvent[] {
    writeToStorage([]);
    return [];
  }
};
