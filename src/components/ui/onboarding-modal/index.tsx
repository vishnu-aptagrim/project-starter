"use client";

import { useEffect } from "react";
import { OnboardingModal } from "./OnboardingModal";
import { UseOnboardingFlowResult } from "@/types/onBoardingModule/onboarding.types";
import {
  fakeSubmit,
  onboardingSteps,
} from "@/hooks/onBoardingModule/useOnboardingFlow";
import { validateAllSteps } from "@/utils/onBoardingModule/validation";

export { OnboardingModal } from "./OnboardingModal";
export type { OnboardingModalProps } from "./OnboardingModal";

export function HiringManagerOnboardingModalDemo(
  props: Parameters<typeof OnboardingModal>[0],
) {
  // useEffect(() => {
  //   const listener = async () => {
  //     void listener;
  //   };

  //   window.addEventListener("onboarding-submit-internal", listener);
  //   return () => {
  //     window.removeEventListener("onboarding-submit-internal", listener);
  //   };
  // }, []);

  return <OnboardingModal {...props} />;
}

export async function submitStandaloneFlow(flow: UseOnboardingFlowResult) {
  const allErrors = validateAllSteps(onboardingSteps, flow.data);
  if (Object.keys(allErrors).length > 0) {
    const firstInvalid = onboardingSteps.findIndex(
      (step) => allErrors[step.id],
    );
    if (firstInvalid >= 0) {
      flow.jumpToStep(firstInvalid);
    }
    return;
  }

  await fakeSubmit(flow.data);
}
