"use client";

import { useEffect, useId } from "react";
import { createPortal } from "react-dom";
import { NavigationButtons } from "./components/NavigationButtons";
import { StepRenderer } from "./components/StepRenderer";
import { Stepper } from "./components/Stepper";
import { UseOnboardingFlowOptions } from "@/types/onBoardingModule/onboarding.types";
import {
  onboardingSteps,
  useOnboardingFlow,
} from "@/hooks/onBoardingModule/useOnboardingFlow";
import { validateAllSteps } from "@/utils/onBoardingModule/validation";

export interface OnboardingModalProps extends Pick<
  UseOnboardingFlowOptions,
  "persistOnClose" | "onSubmitSuccess"
> {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title?: string;
}

// function useMounted(): boolean {
//   const [mounted, setMounted] = useState(false);

//   useEffect(() => {
//     setMounted(true);
//   }, []);

//   return mounted;
// }

export function OnboardingModal({
  open,
  onOpenChange,
  persistOnClose = false,
  onSubmitSuccess,
}: OnboardingModalProps) {
  // const mounted = useMounted();
  const titleId = useId();
  const descriptionId = useId();
  const flow = useOnboardingFlow({
    isOpen: open,
    persistOnClose,
    onOpenChange,
    onSubmitSuccess,
  });

  useEffect(() => {
    if (!open) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        flow.close();
      }

      if (
        event.key === "Enter" &&
        !(event.target instanceof HTMLTextAreaElement)
      ) {
        event.preventDefault();
        if (flow.isLastStep) {
          void handleSubmit();
        } else {
          void flow.goNext();
        }
      }
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [flow, open]);

  const handleSubmit = async () => {
    const nextErrors = validateAllSteps(onboardingSteps, flow.data);
    if (Object.keys(nextErrors).length > 0) {
      const firstInvalid = onboardingSteps.findIndex(
        (step) => nextErrors[step.id],
      );
      if (firstInvalid >= 0) {
        flow.jumpToStep(firstInvalid);
      }
      return;
    }

    const submitEvent = new CustomEvent("onboarding-submit");
    window.dispatchEvent(submitEvent);
  };

  useEffect(() => {
    if (!open) {
      return;
    }

    const listener = async () => {
      const mod = await import("./submit");
      await mod.submitFlow(flow);
    };

    window.addEventListener("onboarding-submit", listener as EventListener);
    return () => {
      window.removeEventListener(
        "onboarding-submit",
        listener as EventListener,
      );
    };
  }, [flow, open]);

  // if (!mounted || !open) {
  //   return null;
  // }

  if (!open) return null;

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(17,17,17,0.42)] px-4 py-8">
      <div
        className="absolute inset-0"
        aria-hidden="true"
        onClick={() => {
          if (!flow.isSubmitting) {
            flow.close();
          }
        }}
      />

      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        className="relative w-full max-w-248.5 overflow-hidden rounded-3xl border border-[#eeeeee] bg-white shadow-[0_30px_90px_rgba(17,17,17,0.18)]"
      >
        <div className="absolute right-0 top-0 h-full w-34 bg-[#f4effb]" />

        <div className="relative grid min-h-128.5 grid-cols-1 gap-8 px-8 py-8 lg:grid-cols-[152px_minmax(0,1fr)] lg:px-8 lg:py-9">
          <Stepper
            steps={flow.steps}
            currentStep={flow.currentStep}
            onStepClick={flow.jumpToStep}
          />

          <div className="flex min-h-108.5 flex-col gap-6">
            <header className="pr-12">
              <h1
                id={titleId}
                className="text-[16px] leading-[1.35] font-medium text-[#111111]"
              >
                {flow.currentStepDefinition.title}
              </h1>
              <p
                id={descriptionId}
                className="text-[14px] leading-[1.28] text-[#555555]"
              >
                {flow.currentStepDefinition.subtitle}
              </p>
            </header>

            <div className="flex-1 overflow-hidden">
              <div className="h-full rounded-2xl">
                <StepRenderer
                  stepId={flow.currentStepDefinition.id}
                  data={flow.data}
                  updateData={flow.updateData}
                  errors={flow.errors[flow.currentStepDefinition.id] ?? {}}
                />
              </div>
            </div>

            <div className="flex items-center justify-between gap-6 pt-2">
              <div className="flex items-center gap-2">
                {Array.from({ length: 3 }, (_, index) => {
                  const stepThresholds = [1, 3, 5];
                  const active = flow.currentStep >= stepThresholds[index];
                  return (
                    <span
                      key={index}
                      className={`h-2 w-8 rounded-2xl ${active ? "bg-[#5733c1]" : "bg-[#f4effb]"}`}
                    />
                  );
                })}
              </div>

              <div className="flex flex-col items-end gap-2">
                {flow.submissionError ? (
                  <p className="text-[11px] leading-tight text-[#d14343]">
                    {flow.submissionError}
                  </p>
                ) : null}
                <NavigationButtons
                  canGoBack={flow.canGoBack}
                  isLastStep={flow.isLastStep}
                  isSubmitting={flow.isSubmitting}
                  onBack={flow.goBack}
                  onNext={() => {
                    void flow.goNext();
                  }}
                  onSubmit={() => {
                    void handleSubmit();
                  }}
                  submitLabel="Finish setup"
                />
              </div>
            </div>
          </div>
        </div>

        {flow.isSubmitting ? (
          <div className="absolute inset-0 flex items-end justify-end bg-[linear-gradient(180deg,rgba(255,255,255,0.76)_0%,rgba(244,239,251,0.96)_100%)] p-14">
            <div className="flex items-center gap-3 text-[17px] leading-[1.45] font-medium text-[#5733c1]">
              <span className="h-4 w-4 animate-pulse rounded-sm border-2 border-[#5733c1] bg-[#f4effb]" />
              Preparing your hiring workspace...
            </div>
          </div>
        ) : null}
      </section>
    </div>,
    document.body,
  );
}
