import { SplitButton } from "@/ui/split-button";

export default function SplitButtonsComponent() {
  return (
    <div className="flex flex-col gap-4 px-4">
      <div className="flex flex-wrap gap-4">
        <SplitButton type="primary" state="default" />
        <SplitButton type="primary" state="hover" />
        <SplitButton type="primary" state="focused" />
        <SplitButton type="primary" state="disabled" />
        <SplitButton type="primary" state="pressed" />
      </div>
      <div className="flex flex-wrap gap-4">
        <SplitButton type="outline" state="default" />
        <SplitButton type="outline" state="hover" />
        <SplitButton type="outline" state="pressed" />
        <SplitButton type="outline" state="focused" />
        <SplitButton type="outline" state="disabled" />
      </div>
    </div>
  );
}
