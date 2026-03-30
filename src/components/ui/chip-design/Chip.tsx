"use client";

import { cn } from "@/utils/cn/cn";
import { ButtonHTMLAttributes } from "react";

type ChipState = "default" | "hovered" | "focused" | "selected" | "disabled";

export type ChipProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "children" | "disabled"
> & {
  badgeCount?: number;
  className?: string;
  indicatorLevels?: boolean;
  label?: string;
  showBadge?: boolean;
  showLeadingIcon?: boolean;
  showTrailingIcon?: boolean;
  state?: ChipState;
};

function PlusCircleIcon({ selected = false }: { selected?: boolean }) {
  const color = selected ? "#5733c1" : "#111111";

  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="8" cy="8" r="6" stroke={color} strokeWidth="1.333" />
      <path
        d="M8 5.333v5.334M5.333 8h5.334"
        stroke={color}
        strokeWidth="1.333"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CookieIcon({ selected = false }: { selected?: boolean }) {
  const stroke = selected ? "#5733c1" : "#111111";

  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M8 14a6 6 0 1 0 0-12c.12 0 .24.004.36.011a1.84 1.84 0 0 0 2.73 2.095A1.842 1.842 0 0 0 13.99 6.6c.007.133.01.266.01.4A6 6 0 0 1 8 14Z"
        stroke={stroke}
        strokeWidth="1.333"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="6.1" cy="6.35" r="0.7" fill={stroke} />
      <circle cx="9.3" cy="8.1" r="0.7" fill={stroke} />
      <circle cx="6.9" cy="10.1" r="0.7" fill={stroke} />
    </svg>
  );
}

function Indicator() {
  return (
    <span className="inline-flex items-center gap-1">
      <span className="h-3.5 w-1 rounded-lg bg-[#5733c1]" />
      <span className="h-3.5 w-1 rounded-lg bg-[#5733c1]" />
      <span className="h-3.5 w-1 rounded-lg bg-[#5733c1]" />
    </span>
  );
}

function stylesFor(state: ChipState) {
  if (state === "selected") {
    return {
      wrapper: "rounded-[32px] border border-[#5733c1] bg-[#f6f6f6]",
      text: "text-[#5733c1]",
      disabled: false,
      selected: true,
    };
  }

  if (state === "focused") {
    return {
      wrapper: "rounded-[32px] border-[1.5px] border-[#0075f5] bg-white",
      text: "text-[#111111]",
      disabled: false,
      selected: false,
    };
  }

  if (state === "hovered") {
    return {
      wrapper: "rounded-[8px] border border-[#eeeeee] bg-white",
      text: "text-[#111111]",
      disabled: false,
      selected: false,
    };
  }

  if (state === "disabled") {
    return {
      wrapper: "rounded-[32px] border border-[#111111] bg-[#f6f6f6] opacity-25",
      text: "text-[#111111]",
      disabled: true,
      selected: false,
    };
  }

  return {
    wrapper: "rounded-[32px] border border-[#eeeeee] bg-white",
    text: "text-[#111111]",
    disabled: false,
    selected: false,
  };
}

export function Chip({
  badgeCount = 13,
  className,
  indicatorLevels = false,
  label = "Chip text",
  showBadge = false,
  showLeadingIcon = true,
  showTrailingIcon = true,
  state = "default",
  type = "button",
  ...props
}: ChipProps) {
  const styles = stylesFor(state);

  return (
    <button
      {...props}
      type={type}
      disabled={styles.disabled}
      className={cn(
        "inline-flex min-h-8 items-center gap-1.5 px-2 py-2 text-left outline-none",
        "font-sans text-[12px] leading-[1.28] font-normal",
        styles.wrapper,
        className,
      )}
    >
      <span className="inline-flex items-center gap-1.5">
        {showLeadingIcon ? (
          <span className="inline-flex size-4 shrink-0 items-center justify-center">
            <PlusCircleIcon selected={styles.selected} />
          </span>
        ) : null}
        <span className={cn("whitespace-nowrap", styles.text)}>{label}</span>
      </span>
      {showBadge ? (
        <span className="inline-flex size-4 shrink-0 items-center justify-center rounded-[20px] bg-[#ce2f27] px-0.75 py-0.5 font-mono text-[10px] leading-tight text-[#fcefee]">
          {badgeCount}
        </span>
      ) : null}
      {showTrailingIcon ? (
        <span className="inline-flex size-4 shrink-0 items-center justify-center">
          <CookieIcon selected={styles.selected} />
        </span>
      ) : null}
      {indicatorLevels ? <Indicator /> : null}
    </button>
  );
}
