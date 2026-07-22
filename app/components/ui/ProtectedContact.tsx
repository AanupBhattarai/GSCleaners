"use client";

import { useEffect, useState } from "react";
import {
  buildEmail,
  buildMailto,
  buildTel,
  formatPhone,
  PHONE_NUMBERS,
} from "@/lib/obfuscate";

export function ProtectedEmail({ className }: { className?: string }) {
  const [revealed, setRevealed] = useState(false);
  useEffect(() => setRevealed(true), []);

  if (!revealed) {
    return (
      <span className={className}>contact [at] gscleaners [dot] org</span>
    );
  }

  return (
    <a href={buildMailto()} className={className}>
      {buildEmail()}
    </a>
  );
}

export function ProtectedPhone({
  which,
  className,
}: {
  which: keyof typeof PHONE_NUMBERS;
  className?: string;
}) {
  const [revealed, setRevealed] = useState(false);
  useEffect(() => setRevealed(true), []);

  if (!revealed) {
    return <span className={className}>Call/text us</span>;
  }

  const digits = PHONE_NUMBERS[which];
  return (
    <a href={buildTel(digits)} className={className}>
      {formatPhone(digits)}
    </a>
  );
}
