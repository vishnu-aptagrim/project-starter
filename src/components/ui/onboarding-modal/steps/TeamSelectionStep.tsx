"use client";

import { SelectField, TextField } from "../components/FormField";
import { StepComponentProps, TeamMemberInvite } from "../../../types/onBoardingModule/onboarding.types";

const roles = ["Hiring team", "Interview panelist", "Admin"] as const;

function avatarTone(index: number) {
  const tones = [
    "bg-[#f4effb] text-[#5733c1]",
    "bg-[#fff7eb] text-[#a35f02]",
    "bg-[#ebf4ff] text-[#0159b8]",
  ];

  return tones[index % tones.length];
}

function initials(member: TeamMemberInvite): string {
  const value = member.email.trim();
  if (!value) {
    return "?";
  }

  return value.charAt(0).toUpperCase();
}

export function TeamSelectionStep({
  data,
  updateData,
  errors,
}: StepComponentProps<"team-selection">) {
  const members = data.teamSelection.members;

  const updateMember = (id: string, partial: Partial<TeamMemberInvite>) => {
    updateData("teamSelection", {
      members: members.map((member) =>
        member.id === id ? { ...member, ...partial } : member,
      ),
    });
  };

  const addMember = () => {
    updateData("teamSelection", {
      members: [
        ...members,
        {
          id: `member-${Date.now()}`,
          email: "",
          role: "",
        },
      ],
    });
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-[-12px]">
        {members.slice(0, 4).map((member, index) => (
          <div
            key={member.id}
            className={`-mr-3 flex h-11 w-11 items-center justify-center rounded-full border border-[#e8e8e8] text-[18px] ${avatarTone(index)}`}
          >
            {initials(member)}
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-4">
        {members.map((member) => (
          <div key={member.id} className="grid grid-cols-1 gap-4 md:grid-cols-[1fr_164px]">
            <TextField
              placeholder="user.name@aptagrim.com"
              value={member.email}
              onChange={(event) =>
                updateMember(member.id, { email: event.target.value })
              }
              error={errors[`member-email-${member.id}`]}
            />
            <SelectField
              value={member.role}
              onChange={(event) =>
                updateMember(member.id, {
                  role: event.target.value as TeamMemberInvite["role"],
                })
              }
              error={errors[`member-role-${member.id}`]}
            >
              <option value="">Select role</option>
              {roles.map((role) => (
                <option key={role} value={role}>
                  {role}
                </option>
              ))}
            </SelectField>
          </div>
        ))}
      </div>

      <div>
        <button
          type="button"
          onClick={addMember}
          className="rounded-[8px] px-2 py-2 text-[14px] leading-[1.28] text-[#0075f5] transition hover:bg-[#eef6ff]"
        >
          + Add another
        </button>
      </div>
    </div>
  );
}
