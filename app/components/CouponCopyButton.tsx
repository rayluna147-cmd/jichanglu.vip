import React, { useState } from "react";
import { Check, Copy } from "lucide-react";

interface CouponCopyButtonProps {
  code: string;
  compact?: boolean;
}

export function CouponCopyButton({ code, compact = false }: CouponCopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={`复制优惠码 ${code}`}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        padding: compact ? "4px 9px" : "7px 12px",
        background: copied ? "#F7E651" : "#191721",
        color: copied ? "#191721" : "#F7E651",
        border: "2px solid #191721",
        fontFamily: "var(--font-mono)",
        fontSize: compact ? "0.78rem" : "0.84rem",
        fontWeight: 800,
        cursor: "pointer",
      }}
    >
      <span>{code}</span>
      {copied ? <Check size={14} /> : <Copy size={14} />}
    </button>
  );
}
