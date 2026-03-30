"use client";

import { SelectField, TextField } from "../components/FormField";
import { StepComponentProps } from "../../../types/onBoardingModule/onboarding.types";

const titles = ["Hiring Manager", "Talent Lead", "Recruiter", "Founder"];
const industries = ["Technology", "Healthcare", "Fintech", "Manufacturing"];

function inputIcon(kind: "user" | "globe" | "phone") {
  if (kind === "user") {
    return (
      <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <circle cx="10" cy="6.3" r="2.6" stroke="currentColor" strokeWidth="1.5" />
        <path d="M4.8 15.3C5.7 13 7.6 11.8 10 11.8C12.4 11.8 14.3 13 15.2 15.3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    );
  }

  if (kind === "globe") {
    return (
      <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <circle cx="10" cy="10" r="7.5" stroke="currentColor" strokeWidth="1.5" />
        <path d="M2.8 10H17.2" stroke="currentColor" strokeWidth="1.5" />
        <path d="M10 2.8C11.8 4.7 12.8 7.2 12.8 10C12.8 12.8 11.8 15.3 10 17.2C8.2 15.3 7.2 12.8 7.2 10C7.2 7.2 8.2 4.7 10 2.8Z" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    );
  }

  return (
    <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M6.8 3.8H13.2C14.1 3.8 14.8 4.5 14.8 5.4V8.1C14.8 8.6 14.6 9.1 14.2 9.5L12.7 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M7.2 16.2C5.5 15.4 4.1 14 3.3 12.3C2.9 11.5 3.2 10.5 4 10L5.6 9.1C6.2 8.8 6.9 8.9 7.3 9.4L8.6 10.9C9 11.3 9.1 11.9 8.8 12.4L8.3 13.2C8.9 14.1 9.6 14.9 10.5 15.5L11.3 15C11.8 14.7 12.4 14.8 12.8 15.2L14.3 16.5C14.8 16.9 14.9 17.6 14.6 18.2L13.8 19.6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function BasicCompanyInfoStep({
  data,
  updateData,
  errors,
}: StepComponentProps<"basic-company-info">) {
  const basicInfo = data.basicInfo;

  return (
    <div className="flex flex-col gap-4">
      <TextField
        placeholder="Enter your full name"
        value={basicInfo.fullName}
        onChange={(event) =>
          updateData("basicInfo", { ...basicInfo, fullName: event.target.value })
        }
        error={errors.fullName}
        icon={inputIcon("user")}
      />
      <TextField
        placeholder="Add company website"
        value={basicInfo.companyWebsite}
        onChange={(event) =>
          updateData("basicInfo", {
            ...basicInfo,
            companyWebsite: event.target.value,
          })
        }
        error={errors.companyWebsite}
        icon={inputIcon("globe")}
      />
      <TextField
        placeholder="Enter your phone number"
        value={basicInfo.phoneNumber}
        onChange={(event) =>
          updateData("basicInfo", { ...basicInfo, phoneNumber: event.target.value })
        }
        error={errors.phoneNumber}
        hint="Only used for internal team setup"
        icon={inputIcon("phone")}
      />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <SelectField
          value={basicInfo.jobTitle}
          onChange={(event) =>
            updateData("basicInfo", { ...basicInfo, jobTitle: event.target.value })
          }
          error={errors.jobTitle}
        >
          <option value="">Select your job title</option>
          {titles.map((title) => (
            <option key={title} value={title}>
              {title}
            </option>
          ))}
        </SelectField>
        <SelectField
          value={basicInfo.industry}
          onChange={(event) =>
            updateData("basicInfo", { ...basicInfo, industry: event.target.value })
          }
          error={errors.industry}
        >
          <option value="">Select industry</option>
          {industries.map((industry) => (
            <option key={industry} value={industry}>
              {industry}
            </option>
          ))}
        </SelectField>
      </div>
    </div>
  );
}
