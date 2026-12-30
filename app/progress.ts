"use client";
import { useSyncExternalStore } from "react";
import { useAccount } from "./account-context";
import { courses } from "./course-data";
const key = "mlw-course-progress-v1";
let fallback: string | undefined;
function read() {
  try {
    return fallback ?? localStorage.getItem(key) ?? "{}";
  } catch {
    return fallback ?? "{}";
  }
}
function subscribe(update: () => void) {
  window.addEventListener("storage", update);
  window.addEventListener(key, update);
  return () => {
    window.removeEventListener("storage", update);
    window.removeEventListener(key, update);
  };
}
function parse(raw: string) {
  const progress: Record<string, number> = {};
  try {
    const data = JSON.parse(raw);
    for (const course of courses) {
      const count = data?.[course.id];
      if (
        Number.isInteger(count) &&
        count > 0 &&
        count <= course.lessons.length
      )
        progress[course.id] = count;
    }
  } catch {
    /* Ignore invalid saved data. */
  }
  return progress;
}
export function useProgress() {
  const user = useAccount();
  const guest = useSyncExternalStore(subscribe, read, () => "{}");
  return user?.progress ?? parse(guest);
}
export function complete(id: string, count: number) {
  const progress = parse(read());
  progress[id] = Math.max(count, progress[id] ?? 0);
  const data = JSON.stringify(progress);
  try {
    localStorage.setItem(key, data);
    fallback = undefined;
  } catch {
    fallback = data;
  }
  window.dispatchEvent(new Event(key));
}
