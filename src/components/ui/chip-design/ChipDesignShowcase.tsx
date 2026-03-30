"use client";

import { Chip } from "./Chip";

export function ChipDesignShowcase() {
  return (
    <section className="flex w-full justify-center px-4 py-10">
      <div className="rounded-[28px] border border-dashed border-[#7c3aed] bg-white p-5">
        <div className="flex flex-col gap-4">
          <Chip />
          <Chip state="hovered" />
          <Chip state="selected" />
          <Chip state="disabled" />
          <Chip state="focused" />
        </div>
      </div>
    </section>
  );
}
