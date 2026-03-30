import { cn } from "@/utils/cn/cn";
import { Button as BaseButton } from "@base-ui/react";
import { ComponentPropsWithoutRef, ReactNode } from "react";

type ButtonVariant = "primary" | "tonal" | "outline" | "default" | "icon";

type BaseProps = Omit<
  ComponentPropsWithoutRef<typeof BaseButton>,
  "children" | "className"
> & {
  variant?: ButtonVariant;
  className?: string;
};

type IconButtonProps = BaseProps & {
  variant: "icon";
  icon: ReactNode;
  children?: never;
  leftSection?: never;
  rightSection?: never;
  "aria-label": string;
};

type ContentButtonProps = BaseProps & {
  variant?: Exclude<ButtonVariant, "icon">;
  children: ReactNode;
  leftSection?: ReactNode;
  rightSection?: ReactNode;
  icon?: never;
};

export type ButtonProps = IconButtonProps | ContentButtonProps;

const sharedClasses =
  "inline-flex select-none items-center justify-center font-inherit text-[14px] leading-[1.28] font-normal transition-[background-color,border-color,color,box-shadow,transform,border-radius] outline-none disabled:cursor-not-allowed";

const variantClasses: Record<ButtonVariant, string> = {
  primary: cn(
    "min-h-10 gap-2 rounded-[8px] px-4 py-3",
    "border border-transparent",
    "bg-primary text-white",
    "hover:bg-[#472a9d]",
    "focus-visible:ring-2 focus-visible:ring-[#0075f5] focus-visible:ring-offset-0",
    "disabled:bg-primary disabled:text-white disabled:opacity-25",
  ),
  tonal: cn(
    "min-h-10 gap-2 rounded-[8px] px-4 py-3",
    "border border-transparent",
    "bg-[#f4effb] text-[#5733c1]",
    "hover:bg-[#efe9fb]",
    "focus-visible:ring-2 focus-visible:ring-[#0075f5] focus-visible:ring-offset-0",
    "disabled:bg-[#f4effb] disabled:text-[#5733c1] disabled:opacity-25",
  ),
  outline: cn(
    "min-h-10 gap-2 rounded-[8px] px-4 py-3",
    "border border-[#aaaaaa] bg-white text-[#111111]",
    "hover:bg-[#f6f6f6]",
    "focus-visible:ring-2 focus-visible:ring-[#0075f5] focus-visible:ring-offset-0",
    "disabled:bg-[#f6f6f6] disabled:text-[#111111] disabled:opacity-25",
  ),
  default: cn(
    "min-h-10 gap-2 rounded-full px-4 py-3",
    "border border-transparent bg-transparent text-[#111111]",
    "hover:bg-[#f6f6f6]",
    "focus-visible:rounded-[8px] focus-visible:ring-2 focus-visible:ring-[#0075f5] focus-visible:ring-offset-0",
    "disabled:bg-[#f6f6f6] disabled:text-[#111111] disabled:opacity-25",
  ),
  icon: cn(
    "size-10 rounded-[8px] p-3",
    "border border-[#aaaaaa] bg-white text-[#111111]",
    "hover:rounded-[12px] hover:bg-[#f6f6f6]",
    "focus-visible:ring-2 focus-visible:ring-[#0075f5] focus-visible:ring-offset-0",
    "disabled:bg-[#f6f6f6] disabled:text-[#111111] disabled:opacity-25",
  ),
};

function iconTone(variant: ButtonVariant) {
  switch (variant) {
    case "primary":
      return "text-white";
    case "tonal":
      return "text-[#5733c1]";
    case "outline":
    case "default":
    case "icon":
    default:
      return "text-[#111111]";
  }
}

function sectionClass(variant: ButtonVariant, size: "leading" | "trailing") {
  return cn(
    "inline-flex shrink-0 items-center justify-center",
    size === "leading" ? "size-4" : "size-5",
    iconTone(variant),
  );
}

export function Button({
  variant = "primary",
  className,
  disabled,
  ...props
}: ButtonProps) {
  if (variant === "icon") {
    const { icon, ...buttonProps } = props;

    return (
      <BaseButton
        {...buttonProps}
        disabled={disabled}
        focusableWhenDisabled
        className={cn(sharedClasses, variantClasses.icon, className)}
      >
        <span aria-hidden="true" className={sectionClass("icon", "leading")}>
          {icon}
        </span>
      </BaseButton>
    );
  }

  const { leftSection, rightSection, children, ...buttonProps } = props;

  return (
    <BaseButton
      {...buttonProps}
      disabled={disabled}
      focusableWhenDisabled
      className={cn(sharedClasses, variantClasses[variant], className)}
    >
      {leftSection ? (
        <span aria-hidden="true" className={sectionClass(variant, "leading")}>
          {leftSection}
        </span>
      ) : null}
      <span className="inline-flex items-center justify-center gap-2 whitespace-nowrap">
        {children}
      </span>
      {rightSection ? (
        <span aria-hidden="true" className={sectionClass(variant, "trailing")}>
          {rightSection}
        </span>
      ) : null}
    </BaseButton>
  );
}
