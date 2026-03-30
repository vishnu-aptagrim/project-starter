"use client";

import { ComponentPropsWithoutRef, ReactNode } from "react";

function fieldClass(hasError: boolean): string {
  return [
    "w-full rounded-[8px] border bg-[#fafafa] px-4 py-3 text-[14px] leading-[1.28] text-[#111111] outline-none transition",
    hasError
      ? "border-[#d14343] focus:border-[#d14343] focus:ring-2 focus:ring-[#f9d9d9]"
      : "border-[#eeeeee] focus:border-[#5130b2] focus:ring-2 focus:ring-[#ece5fb]",
    "placeholder:text-[#777777]",
  ].join(" ");
}

interface BaseFieldProps {
  label?: string;
  hint?: string;
  error?: string;
  icon?: ReactNode;
}

export function FieldShell({
  label,
  hint,
  error,
  children,
}: BaseFieldProps & { children: ReactNode }) {
  return (
    <label className="flex w-full flex-col gap-1 text-left">
      {label ? (
        <span className="text-[12px] font-medium tracking-[0.01em] text-[#555555]">
          {label}
        </span>
      ) : null}
      {children}
      {error ? (
        <span className="px-1 text-[11px] leading-tight text-[#d14343]">
          {error}
        </span>
      ) : hint ? (
        <span className="px-1 text-[11px] leading-tight text-[#666666]">
          {hint}
        </span>
      ) : null}
    </label>
  );
}

export function TextField({
  label,
  hint,
  error,
  icon,
  className = "",
  ...props
}: BaseFieldProps & ComponentPropsWithoutRef<"input">) {
  return (
    <FieldShell label={label} hint={hint} error={error}>
      <span className="relative block w-full">
        <input
          className={`${fieldClass(Boolean(error))} ${icon ? "pr-11" : ""} ${className}`}
          {...props}
        />
        {icon ? (
          <span className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-[#555555]">
            {icon}
          </span>
        ) : null}
      </span>
    </FieldShell>
  );
}

export function TextAreaField({
  label,
  hint,
  error,
  className = "",
  ...props
}: BaseFieldProps & ComponentPropsWithoutRef<"textarea">) {
  return (
    <FieldShell label={label} hint={hint} error={error}>
      <textarea
        className={`${fieldClass(Boolean(error))} min-h-35 resize-none ${className}`}
        {...props}
      />
    </FieldShell>
  );
}

export function SelectField({
  label,
  hint,
  error,
  className = "",
  children,
  ...props
}: BaseFieldProps & ComponentPropsWithoutRef<"select">) {
  return (
    <FieldShell label={label} hint={hint} error={error}>
      <span className="relative block w-full">
        <select
          className={`${fieldClass(Boolean(error))} appearance-none pr-10 ${className}`}
          {...props}
        >
          {children}
        </select>
        <span className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-[#555555]">
          <svg
            width="16"
            height="16"
            viewBox="0 0 20 20"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M5 7.5L10 12.5L15 7.5"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </span>
    </FieldShell>
  );
}
