import { cn } from "@/utils/cn/cn";
import { ComponentPropsWithoutRef, ReactNode } from "react";

const headingSizeClasses = {
  xsmall: "text-[23px] leading-[1.3] font-medium",
  small: "text-[28px] leading-[1.25] font-medium",
  medium: "text-[34px] leading-[1.2] font-bold",
  large: "text-[41px] leading-[1.2] font-bold",
  xlarge: "text-[49px] leading-[1.15] font-bold",
  "2xlarge": "text-[59px] leading-[1.1] font-bold",
  "3xlarge": "text-[71px] leading-[1.1] font-bold",
  "4xlarge": "text-[85px] leading-[1.1] font-bold",
} as const;

export type HeadingSize = keyof typeof headingSizeClasses;

export type HeadingProps = Omit<ComponentPropsWithoutRef<"h1">, "children"> & {
  children: ReactNode;
  size?: HeadingSize;
};

export function Heading({
  children,
  className,
  size = "medium",
  ...props
}: HeadingProps) {
  return (
    <h1
      {...props}
      className={cn(
        "text-[#111111] font-sans not-italic",
        headingSizeClasses[size],
        className,
      )}
    >
      {children}
    </h1>
  );
}
