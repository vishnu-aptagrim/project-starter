export type OnboardingStepId =
  | "welcome"
  | "basic-company-info"
  | "avatar-generation"
  | "organization-profile-setup"
  | "team-selection"
  | "action-selection";

export type TeamRole = "Hiring team" | "Interview panelist" | "Admin";

export interface BasicCompanyInfoData {
  fullName: string;
  companyWebsite: string;
  phoneNumber: string;
  jobTitle: string;
  industry: string;
}

export interface AvatarGenerationData {
  avatarMode: "upload" | "generated" | "skipped";
  uploadedImageName: string;
  selectedAvatarId: string;
}

export interface OrganizationProfileSetupData {
  companyVideoName: string;
  companyDescription: string;
  supportEmail: string;
}

export interface TeamMemberInvite {
  id: string;
  email: string;
  role: TeamRole | "";
}

export interface ActionSelectionData {
  selectedAction: "job" | "assessment" | "tour" | "";
}

export interface OnboardingData {
  basicInfo: BasicCompanyInfoData;
  avatar: AvatarGenerationData;
  organizationProfile: OrganizationProfileSetupData;
  teamSelection: {
    members: TeamMemberInvite[];
  };
  actionSelection: ActionSelectionData;
}

export type StepErrors = Record<string, string>;

export type OnboardingErrors = Partial<Record<OnboardingStepId, StepErrors>>;

export interface OnboardingStepDefinition {
  id: OnboardingStepId;
  title: string;
  subtitle: string;
  group: "Account setup" | "Workspace setup" | "Invite team members";
}

export interface StepComponentProps<TStep extends OnboardingStepId = OnboardingStepId> {
  data: OnboardingData;
  updateData: <TSection extends keyof OnboardingData>(
    section: TSection,
    value:
      | OnboardingData[TSection]
      | ((previous: OnboardingData[TSection]) => OnboardingData[TSection]),
  ) => void;
  errors: StepErrors;
  stepId: TStep;
}

export interface UseOnboardingFlowOptions {
  isOpen: boolean;
  persistOnClose?: boolean;
  localStorageKey?: string;
  onOpenChange: (open: boolean) => void;
  onSubmitSuccess?: (data: OnboardingData) => void;
}

export interface UseOnboardingFlowResult {
  currentStep: number;
  currentStepDefinition: OnboardingStepDefinition;
  steps: OnboardingStepDefinition[];
  data: OnboardingData;
  errors: OnboardingErrors;
  isSubmitting: boolean;
  submissionError: string;
  canGoBack: boolean;
  isLastStep: boolean;
  goNext: () => Promise<void>;
  goBack: () => void;
  jumpToStep: (index: number) => void;
  updateData: <TSection extends keyof OnboardingData>(
    section: TSection,
    value:
      | OnboardingData[TSection]
      | ((previous: OnboardingData[TSection]) => OnboardingData[TSection]),
  ) => void;
  close: () => void;
  reset: () => void;
}
