"use client";

import { OnboardingStepDefinition } from "../../../types/onBoardingModule/onboarding.types";

interface StepperProps {
  steps: OnboardingStepDefinition[];
  currentStep: number;
  onStepClick?: (index: number) => void;
}

const groupOrder = [
  "Account setup",
  "Workspace setup",
  "Invite team members",
] as const;

const groupIcons = {
  "Account setup": (
    <svg
      width="18"
      height="18"
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="10" cy="6.2" r="1" fill="currentColor" />
      <path
        d="M10 9.1V13"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  ),
  "Workspace setup": (
    <svg
      width="18"
      height="18"
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M3 7.5H17V15C17 15.9 16.3 16.6 15.4 16.6H4.6C3.7 16.6 3 15.9 3 15V7.5Z"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M7 7.5V5.8C7 4.81 7.81 4 8.8 4H11.2C12.19 4 13 4.81 13 5.8V7.5"
        stroke="currentColor"
        strokeWidth="1.6"
      />
    </svg>
  ),
  "Invite team members": (
    <svg
      width="18"
      height="18"
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="8" cy="8.3" r="2.4" stroke="currentColor" strokeWidth="1.4" />
      <circle
        cx="13.3"
        cy="7.6"
        r="1.9"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path
        d="M4.8 14.4C5.6 12.9 7.1 12 8.8 12C10.4 12 11.8 12.8 12.7 14.2"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  ),
};

export function Stepper({ steps, currentStep, onStepClick }: StepperProps) {
  const groupProgress = groupOrder.map((group) => {
    const indices = steps
      .map((step, index) => ({ group: step.group, index }))
      .filter((entry) => entry.group === group)
      .map((entry) => entry.index);

    return {
      group,
      complete: indices.every((index) => index < currentStep),
      active: indices.some((index) => index === currentStep),
      available: indices.some((index) => index <= currentStep),
      targetIndex: indices[0] ?? 0,
    };
  });

  return (
    <div className="relative flex w-38 shrink-0 flex-col gap-3">
      <div className="absolute left-5 w-0.5 h-full bg-[#e7e1f5]" />
      {groupProgress.map((item) => {
        const tone = item.complete || item.active ? "#5733c1" : "#555555";
        const background = item.complete || item.active ? "#f4effb" : "#ffffff";
        const text = item.available ? "#111111" : "#555555";

        return (
          <button
            key={item.group}
            type="button"
            onClick={() => onStepClick?.(item.targetIndex)}
            disabled={!item.available}
            className="relative z-10 flex items-center gap-3 text-left disabled:cursor-default"
          >
            <span
              className="flex h-10 w-10 items-center justify-center rounded-sm border border-[#eeeeee] shrink-0"
              style={{ color: tone, backgroundColor: background }}
            >
              {groupIcons[item.group]}
            </span>
            <span
              className="text-[15px] leading-[1.28]"
              style={{ color: text }}
            >
              {item.group}
            </span>
          </button>
        );
      })}
    </div>
  );
}
