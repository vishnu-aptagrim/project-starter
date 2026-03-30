"use client";

interface NavigationButtonsProps {
  canGoBack: boolean;
  isLastStep: boolean;
  isSubmitting: boolean;
  onBack: () => void;
  onNext: () => void;
  onSubmit: () => void;
  submitLabel?: string;
  nextLabel?: string;
  backLabel?: string;
}

function buttonClass(variant: "primary" | "ghost", disabled = false): string {
  return [
    "inline-flex min-w-[108px] items-center justify-center rounded-[10px] px-4 py-3 text-[14px] leading-[1.28] transition disabled:cursor-not-allowed",
    variant === "primary"
      ? disabled
        ? "bg-[#d9cff6] text-white"
        : "bg-[#5130b2] text-white hover:bg-[#43279a]"
      : disabled
        ? "text-[#b1aebd]"
        : "text-[#555555] hover:bg-[#f6f3fd] hover:text-[#111111]",
  ].join(" ");
}

export function NavigationButtons({
  canGoBack,
  isLastStep,
  isSubmitting,
  onBack,
  onNext,
  onSubmit,
  submitLabel = "Submit",
  nextLabel = "Continue",
  backLabel = "Back",
}: NavigationButtonsProps) {
  return (
    <div className="flex items-center justify-between gap-4">
      <button
        type="button"
        onClick={onBack}
        disabled={!canGoBack || isSubmitting}
        className={buttonClass("ghost", !canGoBack || isSubmitting)}
      >
        {backLabel}
      </button>

      <div className="flex items-center gap-2">
        {!isLastStep ? (
          <button
            type="button"
            onClick={onNext}
            disabled={isSubmitting}
            className={buttonClass("primary", isSubmitting)}
          >
            {nextLabel}
          </button>
        ) : (
          <button
            type="button"
            onClick={onSubmit}
            disabled={isSubmitting}
            className={buttonClass("primary", isSubmitting)}
          >
            {isSubmitting ? "Submitting..." : submitLabel}
          </button>
        )}
      </div>
    </div>
  );
}
