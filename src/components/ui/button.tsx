import { Button } from "@base-ui/react";
import { ComponentPropsWithoutRef, ReactNode } from "react";

interface Props extends Omit<ComponentPropsWithoutRef<typeof Button>, "children"> {
  leftSection?: ReactNode;
  children: ReactNode;
}

export function ButtonComponent({
  leftSection,
  children,
  className,
  ...props
}: Props) {
  return (
    <Button
      focusableWhenDisabled={true}
      {...props}
      className={`flex items-center justify-center gap-2 h-10 px-3.5 m-0 outline-0 text-white rounded-3xl bg-primary font-inherit text-base font-medium leading-6 select-none hover:data-disabled:bg-gray-50 active:data-disabled:bg-gray-50 active:bg-gray-200 active:shadow-[inset_0_1px_3px_rgba(0,0,0,0.1)] active:border-t-gray-300 active:data-disabled:shadow-none active:data-disabled:border-t-gray-200 focus-visible:outline-2 focus-visible:outline-blue-800 focus-visible:-outline-offset-1 data-disabled:text-gray-500 cursor-pointer hover:data-disabled:scale-100 hover:scale-105 transition-all ${
        className ?? ""
      }`}
    >
      {leftSection && <span>{leftSection}</span>}
      {children}
    </Button>
  );
}
