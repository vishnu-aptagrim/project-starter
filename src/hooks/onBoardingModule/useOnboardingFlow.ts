"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  OnboardingData,
  OnboardingErrors,
  OnboardingStepDefinition,
  TeamMemberInvite,
  UseOnboardingFlowOptions,
  UseOnboardingFlowResult,
} from "../../types/onBoardingModule/onboarding.types";
import { validateAllSteps, validateStep } from "../../utils/onBoardingModule/validation";

const STORAGE_KEY = "hiring-manager-onboarding-flow";

function createTeamMember(index: number): TeamMemberInvite {
  return {
    id: `member-${index + 1}`,
    email: "",
    role: "",
  };
}

export const onboardingSteps: OnboardingStepDefinition[] = [
  {
    id: "welcome",
    title: "Welcome, Delhi.",
    subtitle: "Let’s set up Aptagrim’s hiring workspace",
    group: "Account setup",
  },
  {
    id: "basic-company-info",
    title: "Let’s set up Aptagrim’s hiring workspace",
    subtitle: "Account setup",
    group: "Account setup",
  },
  {
    id: "avatar-generation",
    title: "Generate your hiring avatar",
    subtitle: "Create your profile",
    group: "Account setup",
  },
  {
    id: "organization-profile-setup",
    title: "Set up your organisation profile",
    subtitle: "Set up your organisation profile",
    group: "Workspace setup",
  },
  {
    id: "team-selection",
    title: "Delhi, hiring is better with your team",
    subtitle: "Let’s invite your team members in this workspace.",
    group: "Invite team members",
  },
  {
    id: "action-selection",
    title: "You’re all set!",
    subtitle: "Your workspace is set up. Choose your first step.",
    group: "Invite team members",
  },
];

export function createInitialOnboardingData(): OnboardingData {
  return {
    basicInfo: {
      fullName: "Delhi",
      companyWebsite: "",
      phoneNumber: "",
      jobTitle: "",
      industry: "",
    },
    avatar: {
      avatarMode: "skipped",
      uploadedImageName: "",
      selectedAvatarId: "",
    },
    organizationProfile: {
      companyVideoName: "",
      companyDescription: "",
      supportEmail: "",
    },
    teamSelection: {
      members: [createTeamMember(0), createTeamMember(1), createTeamMember(2)],
    },
    actionSelection: {
      selectedAction: "",
    },
  };
}

async function fakeSubmit(data: OnboardingData): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, 1300));

  if (data.organizationProfile.supportEmail.includes("fail")) {
    throw new Error("We couldn’t finish setup. Try a different support email.");
  }
}

export function useOnboardingFlow({
  isOpen,
  persistOnClose = false,
  localStorageKey = STORAGE_KEY,
  onOpenChange,
  onSubmitSuccess,
}: UseOnboardingFlowOptions): UseOnboardingFlowResult {
  const [currentStep, setCurrentStep] = useState(0);
  const [data, setData] = useState<OnboardingData>(createInitialOnboardingData);
  const [errors, setErrors] = useState<OnboardingErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionError, setSubmissionError] = useState("");
  const submitLockRef = useRef(false);

  useEffect(() => {
    if (!persistOnClose || typeof window === "undefined") {
      return;
    }

    const raw = window.localStorage.getItem(localStorageKey);
    if (!raw) {
      return;
    }

    try {
      const parsed = JSON.parse(raw) as { data: OnboardingData; currentStep: number };
      setData(parsed.data ?? createInitialOnboardingData());
      setCurrentStep(
        Math.max(0, Math.min(parsed.currentStep ?? 0, onboardingSteps.length - 1)),
      );
    } catch {
      window.localStorage.removeItem(localStorageKey);
    }
  }, [localStorageKey, persistOnClose]);

  useEffect(() => {
    if (!persistOnClose || typeof window === "undefined") {
      return;
    }

    window.localStorage.setItem(
      localStorageKey,
      JSON.stringify({ data, currentStep }),
    );
  }, [currentStep, data, localStorageKey, persistOnClose]);

  const reset = useCallback(() => {
    setCurrentStep(0);
    setData(createInitialOnboardingData());
    setErrors({});
    setIsSubmitting(false);
    setSubmissionError("");

    if (persistOnClose && typeof window !== "undefined") {
      window.localStorage.removeItem(localStorageKey);
    }
  }, [localStorageKey, persistOnClose]);

  const close = useCallback(() => {
    onOpenChange(false);
    if (!persistOnClose) {
      reset();
    }
  }, [onOpenChange, persistOnClose, reset]);

  const updateData: UseOnboardingFlowResult["updateData"] = useCallback(
    (section, value) => {
      setData((previous) => ({
        ...previous,
        [section]:
          typeof value === "function"
            ? (value as (arg: OnboardingData[typeof section]) => OnboardingData[typeof section])(
                previous[section],
              )
            : value,
      }));

      const stepId = onboardingSteps[currentStep]?.id;
      if (stepId) {
        setErrors((previous) => ({ ...previous, [stepId]: {} }));
      }
      setSubmissionError("");
    },
    [currentStep],
  );

  const goBack = useCallback(() => {
    if (isSubmitting) {
      return;
    }

    setCurrentStep((previous) => Math.max(0, previous - 1));
    setSubmissionError("");
  }, [isSubmitting]);

  const jumpToStep = useCallback(
    (index: number) => {
      if (isSubmitting) {
        return;
      }

      const safeIndex = Math.max(0, Math.min(index, onboardingSteps.length - 1));
      setCurrentStep(safeIndex);
      setSubmissionError("");
    },
    [isSubmitting],
  );

  const goNext = useCallback(async () => {
    if (isSubmitting || submitLockRef.current) {
      return;
    }

    submitLockRef.current = true;

    try {
      const currentStepId = onboardingSteps[currentStep].id;
      const stepErrors = validateStep(currentStepId, data);
      if (Object.keys(stepErrors).length > 0) {
        setErrors((previous) => ({ ...previous, [currentStepId]: stepErrors }));
        return;
      }

      setErrors((previous) => ({ ...previous, [currentStepId]: {} }));
      setCurrentStep((previous) =>
        Math.min(previous + 1, onboardingSteps.length - 1),
      );
      setSubmissionError("");
    } finally {
      submitLockRef.current = false;
    }
  }, [currentStep, data, isSubmitting]);

  const submit = useCallback(async () => {
    if (isSubmitting || submitLockRef.current) {
      return;
    }

    submitLockRef.current = true;
    setSubmissionError("");

    try {
      const nextErrors = validateAllSteps(onboardingSteps, data);
      if (Object.keys(nextErrors).length > 0) {
        setErrors(nextErrors);
        const firstInvalid = onboardingSteps.findIndex((step) => nextErrors[step.id]);
        if (firstInvalid >= 0) {
          setCurrentStep(firstInvalid);
        }
        return;
      }

      setErrors({});
      setIsSubmitting(true);
      await fakeSubmit(data);
      onSubmitSuccess?.(data);
      close();
    } catch (error) {
      setSubmissionError(
        error instanceof Error ? error.message : "Something went wrong.",
      );
    } finally {
      setIsSubmitting(false);
      submitLockRef.current = false;
    }
  }, [close, data, isSubmitting, onSubmitSuccess]);

  useEffect(() => {
    if (!isOpen && !persistOnClose) {
      reset();
    }
  }, [isOpen, persistOnClose, reset]);

  const result = useMemo<UseOnboardingFlowResult>(
    () => ({
      currentStep,
      currentStepDefinition: onboardingSteps[currentStep],
      steps: onboardingSteps,
      data,
      errors,
      isSubmitting,
      submissionError,
      canGoBack: currentStep > 0,
      isLastStep: currentStep === onboardingSteps.length - 1,
      goNext,
      goBack,
      jumpToStep,
      updateData,
      close,
      reset,
    }),
    [close, currentStep, data, errors, goBack, goNext, isSubmitting, jumpToStep, reset, submissionError, updateData],
  );

  return {
    ...result,
    goNext,
    close,
    reset,
    jumpToStep,
    goBack,
  } as UseOnboardingFlowResult & { submit?: () => Promise<void> };
}

export async function submitOnboardingFlow(
  flow: Pick<UseOnboardingFlowResult, "isSubmitting" | "reset">,
): Promise<void> {
  void flow;
}

export { fakeSubmit };
