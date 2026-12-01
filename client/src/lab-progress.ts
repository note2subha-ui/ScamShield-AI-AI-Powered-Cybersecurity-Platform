export const labTopicIds = [
  "phishing",
  "smishing",
  "vishing",
  "qr",
  "upi",
  "fakeKYC",
  "lottery",
  "investment",
  "socialEngineering",
  "identityTheft",
  "passwords",
  "mfa",
  "safeBrowsing",
  "remoteAccess",
] as const;

export type LabTopicId = (typeof labTopicIds)[number];

const storageKey = "scamshield-awareness-progress-v1";

export function getCompletedLabTopics(): LabTopicId[] {
  const stored = window.localStorage.getItem(storageKey);
  if (stored === null) return [];
  const parsed: unknown = JSON.parse(stored);
  if (!Array.isArray(parsed)) {
    throw new Error("Stored learning progress is invalid.");
  }
  const completed: LabTopicId[] = [];
  for (const topic of parsed) {
    if (!isLabTopicId(topic)) {
      throw new Error("Stored learning progress is invalid.");
    }
    completed.push(topic);
  }
  return [...new Set(completed)];
}

export function markLabTopicComplete(topic: LabTopicId): LabTopicId[] {
  const completed = new Set(getCompletedLabTopics());
  completed.add(topic);
  const result = [...completed];
  window.localStorage.setItem(storageKey, JSON.stringify(result));
  return result;
}

export function clearLabProgress(): void {
  window.localStorage.removeItem(storageKey);
}

function isLabTopicId(value: unknown): value is LabTopicId {
  return (
    typeof value === "string" && labTopicIds.some((topic) => topic === value)
  );
}
