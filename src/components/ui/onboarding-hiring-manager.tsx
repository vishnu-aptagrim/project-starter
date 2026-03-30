import type { ReactNode } from "react";

const imgLogoIcon =
  "https://www.figma.com/api/mcp/asset/949cd408-85b4-4653-9cd0-da5439f0929c";

type IconProps = {
  className?: string;
};

function InfoIcon({ className = "" }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle cx="10" cy="10" r="8" stroke="#555555" strokeWidth="1.6" />
      <circle cx="10" cy="6.4" r="1" fill="#555555" />
      <path
        d="M10 9V13.4"
        stroke="#555555"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

function BriefcaseIcon({ className = "" }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M2.8 7.2H17.2V15.2C17.2 16.1 16.5 16.8 15.6 16.8H4.4C3.5 16.8 2.8 16.1 2.8 15.2V7.2Z"
        stroke="#555555"
        strokeWidth="1.6"
      />
      <path
        d="M7 7.2V5.6C7 4.7 7.7 4 8.6 4H11.4C12.3 4 13 4.7 13 5.6V7.2"
        stroke="#555555"
        strokeWidth="1.6"
      />
      <path d="M2.8 10.4H17.2" stroke="#555555" strokeWidth="1.6" />
    </svg>
  );
}

function TeamIcon({ className = "" }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle cx="10" cy="10" r="8" stroke="#555555" strokeWidth="1.6" />
      <circle cx="8" cy="9" r="2" stroke="#555555" strokeWidth="1.4" />
      <circle cx="13" cy="8.4" r="1.6" stroke="#555555" strokeWidth="1.2" />
      <path
        d="M4.8 14.4C5.7 12.9 7.2 12 8.9 12C10.5 12 12 12.9 12.8 14.4"
        stroke="#555555"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M12.1 13.3C12.6 12.7 13.4 12.3 14.2 12.3C15 12.3 15.7 12.7 16.2 13.3"
        stroke="#555555"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

type StepProps = {
  label: string;
  icon: ReactNode;
};

function StepItem({ label, icon }: StepProps) {
  return (
    <div className="relative z-10 flex items-center gap-1">
      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#fafafa] p-1.5">
        {icon}
      </div>
      <p className="text-left text-[16px] leading-[1.28] font-normal text-[#111111]">
        {label}
      </p>
    </div>
  );
}

export function OnboardingHiringManagerCard() {
  return (
    <section
      aria-label="Onboarding hiring manager"
      className="relative block h-[514px] w-full max-w-[640px] overflow-hidden rounded-[24px] border border-[#eeeeee] bg-white"
    >
      <div className="absolute right-0 top-0 h-full w-[135px] bg-[#f4effb]" />

      <div className="absolute left-[39px] top-[31px] flex h-[450px] w-[404px] flex-col justify-between">
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <div className="relative h-14 w-14 overflow-hidden rounded-[8px] border border-[#eeeeee] shadow-[2px_2px_6px_0px_rgba(0,0,0,0.03),8px_9px_12px_0px_rgba(0,0,0,0.02),17px_20px_16px_0px_rgba(0,0,0,0.01),30px_35px_19px_0px_rgba(0,0,0,0),47px_55px_20px_0px_rgba(0,0,0,0)]">
              <img
                src={imgLogoIcon}
                alt="Aptagrim logo"
                className="h-full w-full rounded-[8px] object-cover"
              />
            </div>

            <div className="text-left">
              <h2 className="text-[23px] leading-[1.3] font-medium text-[#111111]">
                Welcome, Delhi.
              </h2>
              <p className="text-[16px] leading-[1.45] font-normal text-[#555555]">
                Let&apos;s set up Aptagrim&apos;s hiring workspace
              </p>
            </div>
          </div>

          <div className="pl-2">
            <div className="relative flex w-fit flex-col gap-2">
              <div className="absolute bottom-[16px] left-[15px] top-[16px] w-px bg-[#dddddd]" />
              <StepItem
                label="Account setup"
                icon={<InfoIcon className="h-5 w-5" />}
              />
              <StepItem
                label="Workspace setup"
                icon={<BriefcaseIcon className="h-5 w-5" />}
              />
              <StepItem
                label="Invite team members"
                icon={<TeamIcon className="h-5 w-5" />}
              />
            </div>
          </div>
        </div>

        <button
          type="button"
          className="flex w-fit items-center justify-center rounded-full bg-[#5130b2] px-4 py-3 text-[14px] leading-[1.28] font-normal text-white"
        >
          Let&apos;s go!
        </button>
      </div>
    </section>
  );
}
