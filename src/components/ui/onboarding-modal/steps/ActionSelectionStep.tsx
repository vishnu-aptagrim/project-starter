"use client";

import { StepComponentProps } from "../../../types/onBoardingModule/onboarding.types";

const actions = [
  {
    id: "job",
    title: "Create your first job",
    description: "Add a role and start receiving applicants.",
    accent: "bg-[#dbeafc]",
  },
  {
    id: "assessment",
    title: "Generate assessments with AI",
    description: "Generate skill, psychometric or coding tests tailored to your role.",
    accent: "bg-[#ecd9fb]",
  },
  {
    id: "tour",
    title: "Explore application",
    description: "Take a quick tour to see how hiring works in psyHire.",
    accent: "bg-[#f0e8ff]",
  },
] as const;

export function ActionSelectionStep({
  data,
  updateData,
  errors,
}: StepComponentProps<"action-selection">) {
  const selected = data.actionSelection.selectedAction;

  return (
    <div className="flex flex-col gap-5">
      <div>
        <h2 className="text-[23px] leading-[1.3] font-medium text-[#111111]">
          You&apos;re all set!
        </h2>
        <p className="text-[16px] leading-[1.28] text-[#555555]">
          Your workspace is set up. Choose your first step.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-[1.25fr_1fr]">
        <div className="grid gap-4">
          {actions.slice(0, 2).map((action) => {
            const isSelected = selected === action.id;
            return (
              <button
                key={action.id}
                type="button"
                onClick={() =>
                  updateData("actionSelection", { selectedAction: action.id })
                }
                className={`relative flex min-h-[160px] flex-col justify-between overflow-hidden rounded-[16px] border bg-[#fafafa] p-5 text-left transition ${isSelected ? "border-[#5130b2] ring-2 ring-[#ece5fb]" : "border-[#eeeeee] hover:border-[#d9cff6]"}`}
              >
                <div>
                  <p className="text-[16px] leading-[1.28] font-medium text-[#111111]">
                    {action.title}
                  </p>
                  <p className="max-w-[270px] text-[14px] leading-[1.45] text-[#555555]">
                    {action.description}
                  </p>
                </div>
                <span className="text-[28px] text-[#111111]">↗</span>
                <span className={`absolute -bottom-7 -right-7 h-28 w-28 rounded-[28px] opacity-80 ${action.accent}`} />
              </button>
            );
          })}
        </div>

        {actions.slice(2).map((action) => {
          const isSelected = selected === action.id;
          return (
            <button
              key={action.id}
              type="button"
              onClick={() =>
                updateData("actionSelection", { selectedAction: action.id })
              }
              className={`relative flex min-h-[334px] flex-col justify-between overflow-hidden rounded-[16px] border bg-[#fafafa] p-5 text-left transition ${isSelected ? "border-[#5130b2] ring-2 ring-[#ece5fb]" : "border-[#eeeeee] hover:border-[#d9cff6]"}`}
            >
              <div>
                <p className="text-[16px] leading-[1.28] font-medium text-[#111111]">
                  {action.title}
                </p>
                <p className="text-[14px] leading-[1.45] text-[#555555]">
                  {action.description}
                </p>
              </div>
              <span className="text-[28px] text-[#111111]">↗</span>
              <span className={`absolute -bottom-16 -right-16 h-64 w-64 rounded-[32px] ${action.accent}`} />
            </button>
          );
        })}
      </div>

      {errors.selectedAction ? (
        <p className="text-[11px] leading-[1.25] text-[#d14343]">
          {errors.selectedAction}
        </p>
      ) : null}
    </div>
  );
}
