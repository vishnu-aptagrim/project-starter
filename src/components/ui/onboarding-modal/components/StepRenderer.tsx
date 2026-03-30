"use client";

import { OnboardingData, OnboardingStepId, StepComponentProps, StepErrors } from "../../../types/onBoardingModule/onboarding.types";
import { ActionSelectionStep } from "../steps/ActionSelectionStep";
import { AvatarGenerationStep } from "../steps/AvatarGenerationStep";
import { BasicCompanyInfoStep } from "../steps/BasicCompanyInfoStep";
import { OrganizationProfileSetupStep } from "../steps/OrganizationProfileSetupStep";
import { TeamSelectionStep } from "../steps/TeamSelectionStep";
import { WelcomeStep } from "../steps/WelcomeStep";

interface StepRendererProps {
  stepId: OnboardingStepId;
  data: OnboardingData;
  updateData: StepComponentProps["updateData"];
  errors: StepErrors;
}

export function StepRenderer({ stepId, data, updateData, errors }: StepRendererProps) {
  const props = { data, updateData, errors, stepId } as StepComponentProps;

  switch (stepId) {
    case "welcome":
      return <WelcomeStep {...(props as StepComponentProps<"welcome">)} />;
    case "basic-company-info":
      return (
        <BasicCompanyInfoStep
          {...(props as StepComponentProps<"basic-company-info">)}
        />
      );
    case "avatar-generation":
      return (
        <AvatarGenerationStep
          {...(props as StepComponentProps<"avatar-generation">)}
        />
      );
    case "organization-profile-setup":
      return (
        <OrganizationProfileSetupStep
          {...(props as StepComponentProps<"organization-profile-setup">)}
        />
      );
    case "team-selection":
      return (
        <TeamSelectionStep
          {...(props as StepComponentProps<"team-selection">)}
        />
      );
    case "action-selection":
      return (
        <ActionSelectionStep
          {...(props as StepComponentProps<"action-selection">)}
        />
      );
    default:
      return null;
  }
}
