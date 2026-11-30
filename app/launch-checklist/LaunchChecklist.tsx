"use client";

import { useMemo, useSyncExternalStore } from "react";

const groups = [
  {
    title: "01 · Foundation",
    note: "Make the identity and first pilot concrete.",
    items: [
      "Confirm the final name, mission and one-line description",
      "Choose Brussels, Luxembourg or both for the first pilot",
      "Secure the domain and matching social handles",
      "Create the official contact inbox",
    ],
  },
  {
    title: "02 · Safety & trust",
    note: "Set clear boundaries before inviting anyone in.",
    items: [
      "Ask a qualified wellbeing professional to review the first program",
      "Draft safeguarding, conduct and complaints policies",
      "Write clear crisis-support and non-clinical service wording",
      "Prepare privacy, photo consent and data-retention rules",
    ],
  },
  {
    title: "03 · First program",
    note: "Keep the first experience small enough to learn from.",
    items: [
      "Select one pilot format from the three program pillars",
      "Confirm facilitator, venue, date, capacity and participant age range",
      "Create a simple session plan and accessibility check",
      "Prepare anonymous participant feedback questions",
    ],
  },
  {
    title: "04 · Website ready",
    note: "Replace every temporary detail before the link travels.",
    items: [
      "Connect the contact form to the official inbox",
      "Add confirmed program dates, location and eligibility",
      "Add volunteer application and official social links",
      "Check every link, form, mobile screen and line of copy",
    ],
  },
  {
    title: "05 · Soft launch",
    note: "Learn quietly before announcing widely.",
    items: [
      "Share privately with five trusted young people and partners",
      "Collect feedback and fix the confusing parts",
      "Confirm one owner for weekly messages and follow-up",
      "Announce the first pilot with a clear sign-up deadline",
    ],
  },
];

const allItems = groups.flatMap((group) => group.items);
const storageKey = "mind-over-numb-launch-checklist";
const updateEvent = "mind-over-numb-checklist-updated";

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(updateEvent, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(updateEvent, onChange);
  };
}

function getSnapshot() {
  return window.localStorage.getItem(storageKey) ?? "[]";
}

function getServerSnapshot() {
  return "[]";
}

export function LaunchChecklist() {
  const savedChecklist = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const completed = useMemo<string[]>(() => {
    try {
      const parsed = JSON.parse(savedChecklist);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }, [savedChecklist]);

  const progress = useMemo(
    () => Math.round((completed.length / allItems.length) * 100),
    [completed],
  );

  function toggle(item: string) {
    const next = completed.includes(item)
      ? completed.filter((savedItem) => savedItem !== item)
      : [...completed, item];
    window.localStorage.setItem(storageKey, JSON.stringify(next));
    window.dispatchEvent(new Event(updateEvent));
  }

  function reset() {
    window.localStorage.removeItem(storageKey);
    window.dispatchEvent(new Event(updateEvent));
  }

  return (
    <section className="checklist-section wrap">
      <div className="grid checklist-layout">
        <aside className="progress-panel">
          <p className="label">Your progress</p>
          <strong>{progress}%</strong>
          <div className="progress-track" role="progressbar" aria-label="Launch progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress}>
            <span style={{ width: `${progress}%` }} />
          </div>
          <p>{completed.length} of {allItems.length} launch tasks complete</p>
          <button type="button" onClick={reset}>Reset checklist</button>
          <small>Progress is saved only on this device.</small>
        </aside>

        <div className="checklist-groups">
          {groups.map((group, groupIndex) => (
            <section className="checklist-group" key={group.title}>
              <div className="checklist-group-heading">
                <h2>{group.title}</h2>
                <p>{group.note}</p>
              </div>
              <div className="checklist-items">
                {group.items.map((item, itemIndex) => {
                  const isCompleted = completed.includes(item);
                  return (
                    <label className={isCompleted ? "check-item is-complete" : "check-item"} key={item}>
                      <input
                        type="checkbox"
                        checked={isCompleted}
                        onChange={() => toggle(item)}
                        data-testid={`launch-task-${groupIndex}-${itemIndex}`}
                      />
                      <span className="custom-check" aria-hidden="true">{isCompleted ? "X" : ""}</span>
                      <span>{item}</span>
                    </label>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
