"use client";

import { cn } from "@/utils/cn/cn";
import { ComponentPropsWithoutRef } from "react";

type SearchBarProps = Omit<ComponentPropsWithoutRef<"input">, "type"> & {
  onVoiceSearch?: () => void;
};

function SearchIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M7.333 12.667A5.333 5.333 0 1 0 7.333 2a5.333 5.333 0 0 0 0 10.667Z"
        stroke="currentColor"
        strokeWidth="1.333"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="m14 14-2.9-2.9"
        stroke="currentColor"
        strokeWidth="1.333"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MicIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M10 12.5a2.917 2.917 0 0 0 2.917-2.917V6.667a2.917 2.917 0 1 0-5.834 0v2.916A2.917 2.917 0 0 0 10 12.5Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M5.833 9.167A4.167 4.167 0 1 0 14.167 9.167"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M10 13.333v3.334"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M7.5 16.667h5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function SearchBar({
  className,
  placeholder = "Search requisition by ID, Job title ",
  onVoiceSearch,
  ...props
}: SearchBarProps) {
  return (
    <label
      className={cn(
        "flex min-w-[360px] items-center gap-2 rounded-[40px] border border-[#eeeeee] bg-[#fafafa] px-4 py-3",
        "transition-colors focus-within:border-[#d9d9d9]",
        className,
      )}
    >
      <span className="flex size-4 shrink-0 items-center justify-center text-[#111111]">
        <SearchIcon />
      </span>
      <input
        {...props}
        type="search"
        placeholder={placeholder}
        className={cn(
          "min-w-0 flex-1 bg-transparent text-[14px] leading-[1.45] text-[#111111] outline-none",
          "placeholder:text-[#111111]",
        )}
      />
      {onVoiceSearch ? (
        <button
          type="button"
          aria-label="Voice search"
          onClick={onVoiceSearch}
          className="flex size-5 shrink-0 items-center justify-center text-[#555555] outline-none transition-colors hover:text-[#111111] focus-visible:text-[#111111]"
        >
          <MicIcon />
        </button>
      ) : (
        <span className="flex size-5 shrink-0 items-center justify-center text-[#555555]">
          <MicIcon />
        </span>
      )}
    </label>
  );
}
