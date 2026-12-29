"use client";

import { useEffect, useState } from "react";

function getNextMonthLabel() {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "numeric",
  }).formatToParts(new Date());
  const year = Number(parts.find((part) => part.type === "year")?.value);
  const month = Number(parts.find((part) => part.type === "month")?.value);
  const nextMonth = new Date(Date.UTC(year, month, 1));
  const monthLabel = new Intl.DateTimeFormat("en-US", {
    timeZone: "UTC",
    month: "short",
  }).format(nextMonth).toUpperCase();
  const yearLabel = new Intl.DateTimeFormat("en-US", {
    timeZone: "UTC",
    year: "2-digit",
  }).format(nextMonth);

  return `${monthLabel} ’${yearLabel}`;
}

export default function BookingBadge() {
  const [nextMonthLabel, setNextMonthLabel] = useState("NEXT MONTH");

  useEffect(() => {
    const updateLabel = () => setNextMonthLabel(getNextMonthLabel());
    updateLabel();
    const intervalId = window.setInterval(updateLabel, 60_000);
    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-accent/60 px-3 py-1.5 font-mono text-[9px] tracking-wide text-accent">
      ● BOOKING NEW PROJECTS — {nextMonthLabel}
    </span>
  );
}
