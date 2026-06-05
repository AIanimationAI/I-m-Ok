export type CareActionId =
  | "okay"
  | "call"
  | "help"
  | "home"
  | "ate"
  | "medication";

export type EventStatus = "new" | "seen" | "handling" | "resolved";

export type EventType = "reassurance" | "request" | "urgent" | "routine";

export type CareEvent = {
  id: string;
  profileName: string;
  actionId: CareActionId;
  label: string;
  type: EventType;
  status: EventStatus;
  createdAt: string;
};

export type CareProfile = {
  id: string;
  name: string;
};
