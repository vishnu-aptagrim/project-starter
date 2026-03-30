"use client";

// import { ButtonComponent as Button } from "@/ui/button";
// import { OnboardingHiringManagerCard } from "@/ui/onboarding-hiring-manager";
import { useEffect, useState } from "react";
import { ChipDesignShowcase } from "./ui/chip-design";
import { Button } from "./ui/button/button";
import { SearchBar } from "./ui/search-bar/SearchBar";
import { Calendar } from "./ui/calender";
import { HiringManagerOnboardingModalDemo } from "./ui/onboarding-modal";

export default function Test() {
  const [date, setDate] = useState<string | undefined>("");

  const [open, setOpen] = useState(false);

  useEffect(() => {
    console.log({ date });
  }, [date]);

  return (
    <div className="flex flex-col items-center gap-2 justify-center min-h-dvh">
      <ChipDesignShowcase />

      {/* <Button
        disabled={false}
        leftSection={
          <img src={"/icons/plus-icon.svg"} width={16} height={16} />
        }
        onClick={() => setOpen(true)}
      >
        Create Assessment
      </Button> */}

      <Button variant="outline">Create Assessment</Button>
      <div className="w-full max-w-105 px-4">
        <SearchBar aria-label="Search requisition" />
      </div>

      <section className="flex gap-2 items-center">
        <Calendar mode="single" selected={date} onSelect={setDate} />
      </section>

      {/* <OnboardingHiringManagerCard /> */}

      <HiringManagerOnboardingModalDemo open={open} onOpenChange={setOpen} />
    </div>
  );
}
