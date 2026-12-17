"use client";

import { useEffect, useState } from "react";

type CountdownValue = { days: number; hours: number; minutes: number; seconds: number };

function calculate(target: string): CountdownValue {
  const remaining = new Date(target).getTime() - Date.now();
  if (remaining <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  return {
    days: Math.floor(remaining / 86_400_000),
    hours: Math.floor((remaining / 3_600_000) % 24),
    minutes: Math.floor((remaining / 60_000) % 60),
    seconds: Math.floor((remaining / 1_000) % 60),
  };
}

export function useCountdown(target: string): CountdownValue | null {
  const [value, setValue] = useState<CountdownValue | null>(null);
  useEffect(() => {
    setValue(calculate(target));
    const interval = window.setInterval(() => setValue(calculate(target)), 1000);
    return () => window.clearInterval(interval);
  }, [target]);
  return value;
}
