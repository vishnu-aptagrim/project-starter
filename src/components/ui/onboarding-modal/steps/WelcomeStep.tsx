"use client";

import { StepComponentProps } from "../../../types/onBoardingModule/onboarding.types";

const logoAsset =
  "https://www.figma.com/api/mcp/asset/bbaae85e-44a8-486e-be79-b19a10ca159a";

export function WelcomeStep({ data }: StepComponentProps<"welcome">) {
  const firstName = data.basicInfo.fullName.trim().split(" ")[0] || "Delhi";

  return (
    <div className="flex h-full flex-col justify-between">
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-3">
          <div className="h-14 w-14 overflow-hidden rounded-[8px] border border-[#eeeeee] shadow-[2px_2px_6px_rgba(0,0,0,0.03),8px_9px_12px_rgba(0,0,0,0.02),17px_20px_16px_rgba(0,0,0,0.01)]">
            <img src={logoAsset} alt="Company logo" className="h-full w-full object-cover" />
          </div>
          <div>
            <h2 className="text-[23px] leading-[1.3] font-medium text-[#111111]">
              Welcome, {firstName}.
            </h2>
            <p className="text-[16px] leading-[1.45] text-[#555555]">
              Let&apos;s set up Aptagrim&apos;s hiring workspace.
            </p>
          </div>
        </div>

        <div className="space-y-3 pl-3 text-[#111111]">
          <p className="text-[16px] leading-[1.28]">Account setup</p>
          <p className="text-[16px] leading-[1.28]">Workspace setup</p>
          <p className="text-[16px] leading-[1.28]">Invite team members</p>
        </div>
      </div>

      <div className="rounded-full bg-[#5130b2] px-4 py-3 text-center text-[14px] leading-[1.28] text-white shadow-[0_16px_32px_rgba(81,48,178,0.18)] w-fit">
        Let&apos;s go!
      </div>
    </div>
  );
}
