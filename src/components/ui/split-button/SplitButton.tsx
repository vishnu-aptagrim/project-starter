"use client";

import { cn } from "@/utils/cn/cn";
import { ComponentPropsWithoutRef } from "react";

type SplitButtonState =
  | "default"
  | "hover"
  | "focused"
  | "disabled"
  | "pressed";
type SplitButtonType = "primary" | "outline";

type SplitButtonProps = Omit<
  ComponentPropsWithoutRef<"div">,
  "children" | "className"
> & {
  className?: string;
  label?: string;
  showLeadingIcon?: boolean;
  state?: SplitButtonState;
  type?: SplitButtonType;
  onActionClick?: () => void;
  onMenuClick?: () => void;
};

function PlusCircleIcon({ tone }: { tone: "light" | "dark" }) {
  const color = tone === "light" ? "#ffffff" : "#111111";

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

function ChevronDownIcon({ tone }: { tone: "light" | "dark" }) {
  const color = tone === "light" ? "#ffffff" : "#111111";

  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="m4.667 6.667 3.333 3.333 3.333-3.333"
        stroke={color}
        strokeWidth="1.333"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

type SegmentStyles = {
  wrapper: string;
  main: string;
  menu: string;
  text: string;
  iconTone: "light" | "dark";
  disabled: boolean;
};

function stylesFor(
  type: SplitButtonType,
  state: SplitButtonState,
): SegmentStyles {
  if (type === "primary") {
    return {
      wrapper: state === "disabled" ? "opacity-25" : "",
      main: cn(
        "bg-[#5130b2] text-white border border-transparent",
        state === "hover" && "bg-[#472a9d]",
        state === "focused" && "border-2 border-[#0075f5] bg-[#5130b2]",
      ),
      menu: cn(
        "bg-[#5130b2] text-white border border-transparent",
        state === "hover" && "bg-[#472a9d]",
        state === "focused" && "border-2 border-[#0075f5] bg-[#5130b2]",
        state === "pressed" && "bg-[#472a9d] rounded-[100px]",
      ),
      text: "text-white",
      iconTone: "light",
      disabled: state === "disabled",
    };
  }

  return {
    wrapper: state === "disabled" ? "opacity-25" : "",
    main: cn(
      "border border-[#eeeeee] bg-white text-[#111111]",
      state === "hover" && "bg-[#f6f6f6]",
      state === "focused" && "border-2 border-[#0075f5] bg-white",
      state === "pressed" && "bg-white",
    ),
    menu: cn(
      "border border-[#eeeeee] bg-white text-[#111111]",
      state === "hover" && "bg-[#f6f6f6]",
      state === "focused" && "border-2 border-[#0075f5] bg-white",
      state === "pressed" && "bg-[#f6f6f6] rounded-[100px]",
    ),
    text: "text-[#111111]",
    iconTone: "dark",
    disabled: state === "disabled",
  };
}

export function SplitButton({
  className,
  label = "Button",
  showLeadingIcon = true,
  state = "default",
  type = "primary",
  onActionClick,
  onMenuClick,
  ...props
}: SplitButtonProps) {
  const styles = stylesFor(type, state);
  const disabled = styles.disabled;

  return (
    <div
      {...props}
      className={cn(
        "inline-flex items-start gap-0.5",
        styles.wrapper,
        className,
      )}
    >
      <button
        type="button"
        disabled={disabled}
        onClick={onActionClick}
        className={cn(
          "inline-flex min-h-10 select-none items-center justify-center gap-2 rounded-bl-[28px] rounded-br-sm rounded-tl-[28px] rounded-tr-sm px-4 py-2.75",
          "font-inherit text-[14px] leading-[1.28] font-normal outline-none disabled:cursor-not-allowed",
          styles.main,
        )}
      >
        {showLeadingIcon ? (
          <span className="inline-flex size-4 shrink-0 items-center justify-center">
            <PlusCircleIcon tone={styles.iconTone} />
          </span>
        ) : null}
        <span className={cn("whitespace-nowrap", styles.text)}>{label}</span>
      </button>
      <button
        type="button"
        disabled={disabled}
        onClick={onMenuClick}
        aria-label={`${label} options`}
        className={cn(
          "inline-flex size-10 select-none items-center justify-center rounded-bl-lg rounded-br-[100px] rounded-tl-lg rounded-tr-[100px] p-3",
          "outline-none disabled:cursor-not-allowed",
          styles.menu,
        )}
      >
        <span className="inline-flex size-4 shrink-0 items-center justify-center">
          <ChevronDownIcon tone={styles.iconTone} />
        </span>
      </button>
    </div>
  );
}
