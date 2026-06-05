import type { CareActionId, EventType } from "../types";

export type CareAction = {
  id: CareActionId;
  label: string;
  description: string;
  type: EventType;
  tone: "positive" | "request" | "urgent" | "routine";
  requiresConfirmation?: boolean;
};

export const careActions: CareAction[] = [
  {
    id: "okay",
    label: "I'm okay",
    description: "A calm check-in for the family circle.",
    type: "reassurance",
    tone: "positive"
  },
  {
    id: "call",
    label: "Call me",
    description: "A gentle request for someone to call soon.",
    type: "request",
    tone: "request"
  },
  {
    id: "help",
    label: "I need help",
    description: "Sends an urgent alert after confirmation.",
    type: "urgent",
    tone: "urgent",
    requiresConfirmation: true
  },
  {
    id: "home",
    label: "I'm home",
    description: "Lets everyone know the care user arrived home.",
    type: "routine",
    tone: "routine"
  },
  {
    id: "ate",
    label: "I ate",
    description: "A simple daily care update.",
    type: "routine",
    tone: "routine"
  },
  {
    id: "medication",
    label: "Medication taken",
    description: "Marks medication as taken for the care circle.",
    type: "routine",
    tone: "routine"
  }
];
