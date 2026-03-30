import {
  OnboardingData,
  OnboardingErrors,
  OnboardingStepDefinition,
  OnboardingStepId,
  StepErrors,
} from "../../types/onBoardingModule/onboarding.types";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^[0-9+()\-\s]{7,20}$/;

export function isValidUrl(value: string): boolean {
  if (!value.trim()) {
    return false;
  }

  try {
    const normalized = value.startsWith("http") ? value : `https://${value}`;
    const parsed = new URL(normalized);
    return Boolean(parsed.hostname.includes("."));
  } catch {
    return false;
  }
}

function validateBasicCompanyInfo(data: OnboardingData): StepErrors {
  const errors: StepErrors = {};
  const { fullName, companyWebsite, phoneNumber, jobTitle, industry } =
    data.basicInfo;

  if (!fullName.trim()) {
    errors.fullName = "Enter your full name.";
  }

  if (!companyWebsite.trim()) {
    errors.companyWebsite = "Add your company website.";
  } else if (!isValidUrl(companyWebsite)) {
    errors.companyWebsite = "Enter a valid company website.";
  }

  if (!phoneNumber.trim()) {
    errors.phoneNumber = "Enter your phone number.";
  } else if (!phonePattern.test(phoneNumber)) {
    errors.phoneNumber = "Enter a valid phone number.";
  }

  if (!jobTitle.trim()) {
    errors.jobTitle = "Select your job title.";
  }

  if (!industry.trim()) {
    errors.industry = "Select your industry.";
  }

  return errors;
}

function validateAvatarGeneration(data: OnboardingData): StepErrors {
  const errors: StepErrors = {};
  const { avatarMode, uploadedImageName, selectedAvatarId } = data.avatar;

  if (avatarMode === "upload" && !uploadedImageName.trim()) {
    errors.uploadedImageName = "Upload an image or skip this step.";
  }

  if (avatarMode === "generated" && !selectedAvatarId.trim()) {
    errors.selectedAvatarId = "Choose an avatar option to continue.";
  }

  return errors;
}

function validateOrganizationProfile(data: OnboardingData): StepErrors {
  const errors: StepErrors = {};
  const { companyDescription, supportEmail } = data.organizationProfile;

  if (!companyDescription.trim()) {
    errors.companyDescription = "Describe your company for candidates.";
  } else if (companyDescription.trim().length < 40) {
    errors.companyDescription = "Add a little more detail for candidates.";
  }

  if (!supportEmail.trim()) {
    errors.supportEmail = "Enter a support email for applicants.";
  } else if (!emailPattern.test(supportEmail)) {
    errors.supportEmail = "Enter a valid support email.";
  }

  return errors;
}

function validateTeamSelection(data: OnboardingData): StepErrors {
  const errors: StepErrors = {};
  const activeMembers = data.teamSelection.members.filter(
    (member) => member.email.trim() || member.role,
  );

  activeMembers.forEach((member, index) => {
    if (!member.email.trim()) {
      errors[`member-email-${member.id}`] = `Enter an email for teammate ${index + 1}.`;
    } else if (!emailPattern.test(member.email)) {
      errors[`member-email-${member.id}`] = `Enter a valid email for teammate ${index + 1}.`;
    }

    if (!member.role) {
      errors[`member-role-${member.id}`] = `Select a role for teammate ${index + 1}.`;
    }
  });

  return errors;
}

function validateActionSelection(data: OnboardingData): StepErrors {
  const errors: StepErrors = {};

  if (!data.actionSelection.selectedAction) {
    errors.selectedAction = "Choose your first next step.";
  }

  return errors;
}

export function validateStep(
  stepId: OnboardingStepId,
  data: OnboardingData,
): StepErrors {
  switch (stepId) {
    case "welcome":
      return {};
    case "basic-company-info":
      return validateBasicCompanyInfo(data);
    case "avatar-generation":
      return validateAvatarGeneration(data);
    case "organization-profile-setup":
      return validateOrganizationProfile(data);
    case "team-selection":
      return validateTeamSelection(data);
    case "action-selection":
      return validateActionSelection(data);
    default:
      return {};
  }
}

export function validateAllSteps(
  steps: OnboardingStepDefinition[],
  data: OnboardingData,
): OnboardingErrors {
  return steps.reduce<OnboardingErrors>((accumulator, step) => {
    const stepErrors = validateStep(step.id, data);
    if (Object.keys(stepErrors).length > 0) {
      accumulator[step.id] = stepErrors;
    }
    return accumulator;
  }, {});
}
