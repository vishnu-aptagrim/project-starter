"use client";

import { TextAreaField, TextField } from "../components/FormField";
import { StepComponentProps } from "../../../types/onBoardingModule/onboarding.types";

export function OrganizationProfileSetupStep({
  data,
  updateData,
  errors,
}: StepComponentProps<"organization-profile-setup">) {
  const profile = data.organizationProfile;

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center gap-4 rounded-[12px]">
        <button
          type="button"
          onClick={() =>
            updateData("organizationProfile", {
              ...profile,
              companyVideoName:
                profile.companyVideoName || "aptagrim-intro-video.mp4",
            })
          }
          className="flex h-14 w-14 items-center justify-center rounded-[8px] border border-[#eeeeee] bg-[#ebf4ff] text-[#0b63ce]"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M12 16V7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M8.5 10.5L12 7L15.5 10.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M5 16.5V17.4C5 18.28 5.72 19 6.6 19H17.4C18.28 19 19 18.28 19 17.4V16.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </button>
        <div>
          <p className="text-[14px] leading-[1.28] text-[#111111]">Upload a company video</p>
          <p className="text-[14px] leading-[1.28] text-[#555555]">Max file size: 50 MB</p>
        </div>
      </div>

      <TextAreaField
        value={profile.companyDescription}
        onChange={(event) =>
          updateData("organizationProfile", {
            ...profile,
            companyDescription: event.target.value,
          })
        }
        error={errors.companyDescription}
        placeholder="Tell candidates what your company does, your culture, and what makes it a great place to work."
      />

      <TextField
        value={profile.supportEmail}
        onChange={(event) =>
          updateData("organizationProfile", {
            ...profile,
            supportEmail: event.target.value,
          })
        }
        error={errors.supportEmail}
        hint="Applicants can reach out here if they need help."
        placeholder="Enter a support email for applicants"
        icon={
          <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path d="M3 5.6C3 4.72 3.72 4 4.6 4H15.4C16.28 4 17 4.72 17 5.6V14.4C17 15.28 16.28 16 15.4 16H4.6C3.72 16 3 15.28 3 14.4V5.6Z" stroke="currentColor" strokeWidth="1.5" />
            <path d="M4.6 6L10 10.3L15.4 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        }
      />
    </div>
  );
}
