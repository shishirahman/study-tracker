import type { Subject } from "./types";

const KEY = "study-tracker-v1";

export function loadSubjects(): Subject[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Subject[]) : [];
  } catch {
    return [];
  }
}

export function saveSubjects(subjects: Subject[]): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(KEY, JSON.stringify(subjects));
}
