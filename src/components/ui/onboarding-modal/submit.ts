"use client";

import { onboardingSteps } from "../../hooks/onBoardingModule/useOnboardingFlow";
import { UseOnboardingFlowResult } from "../../types/onBoardingModule/onboarding.types";
import { validateAllSteps } from "../../utils/onBoardingModule/validation";

export async function submitFlow(flow: UseOnboardingFlowResult) {
  const allErrors = validateAllSteps(onboardingSteps, flow.data);
  if (Object.keys(allErrors).length > 0) {
    const firstInvalid = onboardingSteps.findIndex((step) => allErrors[step.id]);
    if (firstInvalid >= 0) {
      flow.jumpToStep(firstInvalid);
    }
    return;
  }

  const event = new CustomEvent("onboarding-submit-internal");
  window.dispatchEvent(event);
}
