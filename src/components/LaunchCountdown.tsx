import { useEffect, useState } from "react";

const LAUNCH = new Date("2026-12-10T00:00:00Z").getTime();

const remaining = () => {
  const diff = Math.max(0, LAUNCH - Date.now());
  return {
    done: diff === 0,
    parts: [
      { label: "Days", value: Math.floor(diff / 86400000) },
      { label: "Hours", value: Math.floor(diff / 3600000) % 24 },
      { label: "Minutes", value: Math.floor(diff / 60000) % 60 },
      { label: "Seconds", value: Math.floor(diff / 1000) % 60 },
    ],
  };
};

export const LaunchCountdown = () => {
  const [time, setTime] = useState(remaining);

  useEffect(() => {
    const timer = window.setInterval(() => setTime(remaining()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="mb-12 flex flex-col gap-6 border-y border-border py-8 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <span className="text-xs font-semibold uppercase tracking-widest text-accent">Book Launch</span>
        <p className="mt-2 text-xl font-bold text-foreground">
          {time.done ? "The new books are out now" : "Thursday, 10 December 2026"}
        </p>
      </div>
      {!time.done && (
        <div className="flex gap-6 sm:gap-8" role="timer" aria-label="Time until the book launch">
          {time.parts.map((part) => (
            <div key={part.label} className="text-center">
              <span className="block font-display text-3xl sm:text-4xl font-semibold tabular-nums text-foreground">
                {String(part.value).padStart(2, "0")}
              </span>
              <span className="mt-1 block text-xs uppercase tracking-widest text-muted-foreground">{part.label}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
