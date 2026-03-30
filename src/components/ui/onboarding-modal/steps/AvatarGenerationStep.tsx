"use client";

import { StepComponentProps } from "../../../types/onBoardingModule/onboarding.types";

const avatarOptions = [
  { id: "violet", label: "Violet", gradient: "from-[#d6ccfb] to-[#f2edfe]" },
  { id: "blue", label: "Blue", gradient: "from-[#d7ebff] to-[#f1f8ff]" },
  { id: "peach", label: "Peach", gradient: "from-[#ffe8cf] to-[#fff7ed]" },
  { id: "mint", label: "Mint", gradient: "from-[#dff7ef] to-[#f4fcf8]" },
];

export function AvatarGenerationStep({
  data,
  updateData,
  errors,
}: StepComponentProps<"avatar-generation">) {
  const avatar = data.avatar;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
        <div className="flex flex-col gap-4">
          <button
            type="button"
            onClick={() =>
              updateData("avatar", {
                ...avatar,
                avatarMode: "upload",
                uploadedImageName: avatar.uploadedImageName || "portrait-upload.png",
              })
            }
            className="relative flex h-[160px] w-[160px] items-center justify-center overflow-hidden rounded-full bg-[#ebf4ff] text-[#0b63ce] transition hover:scale-[1.01]"
          >
            <svg width="52" height="52" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M12 16V7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              <path d="M8.5 10.5L12 7L15.5 10.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M5 15.5V17.2C5 18.19 5.81 19 6.8 19H17.2C18.19 19 19 18.19 19 17.2V15.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
            <span className="absolute bottom-4 rounded-[8px] border border-[#b9b1cb] bg-white px-3 py-2 text-[16px] leading-[1.35] text-[#111111]">
              Upload image
            </span>
          </button>

          <p className="max-w-[380px] text-[16px] leading-[1.45] text-[#111111]">
            No professional headshot? No problem. Upload any photo and we&apos;ll create a custom avatar for your hiring profile.
          </p>

          {(errors.uploadedImageName || errors.selectedAvatarId) ? (
            <p className="text-[11px] leading-[1.25] text-[#d14343]">
              {errors.uploadedImageName || errors.selectedAvatarId}
            </p>
          ) : null}
        </div>

        <div className="grid grid-cols-2 gap-3 lg:w-[220px]">
          {avatarOptions.map((option) => {
            const selected = avatar.selectedAvatarId === option.id;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() =>
                  updateData("avatar", {
                    ...avatar,
                    avatarMode: "generated",
                    selectedAvatarId: option.id,
                  })
                }
                className={`flex aspect-square items-end rounded-[24px] border p-3 text-left transition ${selected ? "border-[#5130b2] ring-2 ring-[#ece5fb]" : "border-[#eeeeee]"} bg-gradient-to-br ${option.gradient}`}
              >
                <span className="rounded-full bg-white/85 px-2 py-1 text-[12px] font-medium text-[#111111]">
                  {option.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex items-center justify-end">
        <button
          type="button"
          onClick={() =>
            updateData("avatar", {
              ...avatar,
              avatarMode: "skipped",
              selectedAvatarId: "",
            })
          }
          className="rounded-[8px] px-4 py-2 text-[14px] leading-[1.28] text-[#555555] transition hover:bg-[#f6f3fd] hover:text-[#111111]"
        >
          Skip
        </button>
      </div>
    </div>
  );
}
