"use client";

import * as React from "react";
import * as DropdownMenuPrimitive from "@radix-ui/react-dropdown-menu";
import { Check, ChevronRight, Circle } from "lucide-react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * DropdownMenu Variants
 * 
 * Figma 디자인 시스템의 DropdownMenu 컴포넌트 variants
 */
const dropdownMenuContentVariants = cva(
  [
    // Base styles
    "z-[var(--z-index-dropdown)]",
    "min-w-[8rem]",
    "overflow-hidden overflow-y-auto",
    "rounded-[var(--radius-lg)]",
    "border border-[var(--border-default)]",
    "bg-[var(--background-primary)]",
    "text-[var(--text-primary)]",
    "shadow-[var(--shadow-lg)]",
    // Animations
    "data-[state=open]:animate-in data-[state=closed]:animate-out",
    "data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
    "data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95",
    "data-[side=bottom]:slide-in-from-top-2",
    "data-[side=left]:slide-in-from-right-2",
    "data-[side=right]:slide-in-from-left-2",
    "data-[side=top]:slide-in-from-bottom-2",
    "origin-[--radix-dropdown-menu-content-transform-origin]",
  ],
  {
    variants: {
      size: {
        sm: "p-1 text-sm max-h-[12rem]",
        md: "p-1 text-base max-h-[16rem]",
        lg: "p-1.5 text-base max-h-[20rem]",
      },
    },
    defaultVariants: {
      size: "md",
    },
  }
);

const dropdownMenuItemVariants = cva(
  [
    // Base styles
    "relative flex cursor-default select-none items-center gap-2",
    "rounded-[var(--radius-md)]",
    "px-2 py-1.5",
    "outline-none transition-colors",
    // Hover & Focus states
    "hover:bg-[var(--background-hover)]",
    "focus:bg-[var(--background-hover)]",
    "focus:text-[var(--text-primary)]",
    // Disabled state
    "data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
    // Icon styles
    "[&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  ],
  {
    variants: {
      inset: {
        true: "pl-8",
        false: "",
      },
    },
    defaultVariants: {
      inset: false,
    },
  }
);

const dropdownMenuLabelVariants = cva(
  [
    "px-2 py-1.5",
    "text-xs font-semibold",
    "text-[var(--text-secondary)]",
    "uppercase tracking-wider",
  ],
  {
    variants: {
      inset: {
        true: "pl-8",
        false: "",
      },
    },
    defaultVariants: {
      inset: false,
    },
  }
);

const dropdownMenuSeparatorVariants = cva([
  "-mx-1 my-1 h-px",
  "bg-[var(--border-default)]",
]);

/**
 * DropdownMenu Root Component
 * 
 * @description
 * Radix UI 기반의 드롭다운 메뉴 루트 컴포넌트입니다.
 */
const DropdownMenu = DropdownMenuPrimitive.Root;

/**
 * DropdownMenu Trigger Component
 * 
 * @description
 * 드롭다운 메뉴를 여는 트리거 버튼입니다.
 */
const DropdownMenuTrigger = DropdownMenuPrimitive.Trigger;

/**
 * DropdownMenu Group Component
 * 
 * @description
 * 드롭다운 메뉴 아이템들을 그룹화합니다.
 */
const DropdownMenuGroup = DropdownMenuPrimitive.Group;

/**
 * DropdownMenu Portal Component
 * 
 * @description
 * 드롭다운 메뉴를 포털로 렌더링합니다.
 */
const DropdownMenuPortal = DropdownMenuPrimitive.Portal;

/**
 * DropdownMenu Sub Component
 * 
 * @description
 * 서브 메뉴를 생성합니다.
 */
const DropdownMenuSub = DropdownMenuPrimitive.Sub;

/**
 * DropdownMenu RadioGroup Component
 * 
 * @description
 * 라디오 버튼 그룹을 생성합니다.
 */
const DropdownMenuRadioGroup = DropdownMenuPrimitive.RadioGroup;

/**
 * DropdownMenuSubTrigger Component
 * 
 * @description
 * 서브 메뉴를 여는 트리거 아이템입니다.
 * 
 * @example
 * ```tsx
 * <DropdownMenuSubTrigger>
 *   More options
 * </DropdownMenuSubTrigger>
 * ```
 */
const DropdownMenuSubTrigger = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.SubTrigger>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.SubTrigger> & {
    inset?: boolean;
  }
>(({ className, inset, children, ...props }, ref) => (
  <DropdownMenuPrimitive.SubTrigger
    ref={ref}
    className={cn(dropdownMenuItemVariants({ inset }), className)}
    {...props}
  >
    {children}
    <ChevronRight className="ml-auto" />
  </DropdownMenuPrimitive.SubTrigger>
));
DropdownMenuSubTrigger.displayName =
  DropdownMenuPrimitive.SubTrigger.displayName;

/**
 * DropdownMenuSubContent Component
 * 
 * @description
 * 서브 메뉴의 컨텐츠를 렌더링합니다.
 * 
 * @example
 * ```tsx
 * <DropdownMenuSubContent>
 *   <DropdownMenuItem>Sub item 1</DropdownMenuItem>
 * </DropdownMenuSubContent>
 * ```
 */
const DropdownMenuSubContent = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.SubContent>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.SubContent>
>(({ className, ...props }, ref) => (
  <DropdownMenuPrimitive.SubContent
    ref={ref}
    className={cn(dropdownMenuContentVariants(), className)}
    {...props}
  />
));
DropdownMenuSubContent.displayName =
  DropdownMenuPrimitive.SubContent.displayName;

/**
 * DropdownMenuContent Component
 * 
 * @description
 * 드롭다운 메뉴의 메인 컨텐츠를 렌더링합니다.
 * 
 * @example
 * ```tsx
 * <DropdownMenuContent size="md">
 *   <DropdownMenuItem>Item 1</DropdownMenuItem>
 *   <DropdownMenuItem>Item 2</DropdownMenuItem>
 * </DropdownMenuContent>
 * ```
 */
export interface DropdownMenuContentProps
  extends React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Content>,
    VariantProps<typeof dropdownMenuContentVariants> {}

const DropdownMenuContent = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.Content>,
  DropdownMenuContentProps
>(({ className, sideOffset = 4, size, ...props }, ref) => (
  <DropdownMenuPrimitive.Portal>
    <DropdownMenuPrimitive.Content
      ref={ref}
      sideOffset={sideOffset}
      className={cn(dropdownMenuContentVariants({ size }), className)}
      {...props}
    />
  </DropdownMenuPrimitive.Portal>
));
DropdownMenuContent.displayName = DropdownMenuPrimitive.Content.displayName;

/**
 * DropdownMenuItem Component
 * 
 * @description
 * 드롭다운 메뉴의 개별 아이템입니다.
 * 
 * @example
 * ```tsx
 * <DropdownMenuItem onSelect={() => console.log('clicked')}>
 *   Click me
 * </DropdownMenuItem>
 * 
 * <DropdownMenuItem inset>
 *   Indented item
 * </DropdownMenuItem>
 * ```
 */
const DropdownMenuItem = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Item> & {
    inset?: boolean;
  }
>(({ className, inset, ...props }, ref) => (
  <DropdownMenuPrimitive.Item
    ref={ref}
    className={cn(dropdownMenuItemVariants({ inset }), className)}
    {...props}
  />
));
DropdownMenuItem.displayName = DropdownMenuPrimitive.Item.displayName;

/**
 * DropdownMenuCheckboxItem Component
 * 
 * @description
 * 체크박스를 포함한 드롭다운 메뉴 아이템입니다.
 * 
 * @example
 * ```tsx
 * <DropdownMenuCheckboxItem checked={isChecked} onCheckedChange={setIsChecked}>
 *   Show notifications
 * </DropdownMenuCheckboxItem>
 * ```
 */
const DropdownMenuCheckboxItem = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.CheckboxItem>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.CheckboxItem>
>(({ className, children, checked, ...props }, ref) => (
  <DropdownMenuPrimitive.CheckboxItem
    ref={ref}
    className={cn(
      dropdownMenuItemVariants(),
      "pl-8 pr-2",
      className
    )}
    checked={checked}
    {...props}
  >
    <span className="absolute left-2 flex h-3.5 w-3.5 items-center justify-center">
      <DropdownMenuPrimitive.ItemIndicator>
        <Check className="h-4 w-4" />
      </DropdownMenuPrimitive.ItemIndicator>
    </span>
    {children}
  </DropdownMenuPrimitive.CheckboxItem>
));
DropdownMenuCheckboxItem.displayName =
  DropdownMenuPrimitive.CheckboxItem.displayName;

/**
 * DropdownMenuRadioItem Component
 * 
 * @description
 * 라디오 버튼을 포함한 드롭다운 메뉴 아이템입니다.
 * 
 * @example
 * ```tsx
 * <DropdownMenuRadioGroup value={value} onValueChange={setValue}>
 *   <DropdownMenuRadioItem value="option1">
 *     Option 1
 *   </DropdownMenuRadioItem>
 *   <DropdownMenuRadioItem value="option2">
 *     Option 2
 *   </DropdownMenuRadioItem>
 * </DropdownMenuRadioGroup>
 * ```
 */
const DropdownMenuRadioItem = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.RadioItem>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.RadioItem>
>(({ className, children, ...props }, ref) => (
  <DropdownMenuPrimitive.RadioItem
    ref={ref}
    className={cn(
      dropdownMenuItemVariants(),
      "pl-8 pr-2",
      className
    )}
    {...props}
  >
    <span className="absolute left-2 flex h-3.5 w-3.5 items-center justify-center">
      <DropdownMenuPrimitive.ItemIndicator>
        <Circle className="h-2 w-2 fill-current" />
      </DropdownMenuPrimitive.ItemIndicator>
    </span>
    {children}
  </DropdownMenuPrimitive.RadioItem>
));
DropdownMenuRadioItem.displayName = DropdownMenuPrimitive.RadioItem.displayName;

/**
 * DropdownMenuLabel Component
 * 
 * @description
 * 드롭다운 메뉴의 라벨/헤더입니다.
 * 
 * @example
 * ```tsx
 * <DropdownMenuLabel>My Account</DropdownMenuLabel>
 * ```
 */
const DropdownMenuLabel = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.Label>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Label> & {
    inset?: boolean;
  }
>(({ className, inset, ...props }, ref) => (
  <DropdownMenuPrimitive.Label
    ref={ref}
    className={cn(dropdownMenuLabelVariants({ inset }), className)}
    {...props}
  />
));
DropdownMenuLabel.displayName = DropdownMenuPrimitive.Label.displayName;

/**
 * DropdownMenuSeparator Component
 * 
 * @description
 * 드롭다운 메뉴 아이템들 사이의 구분선입니다.
 * 
 * @example
 * ```tsx
 * <DropdownMenuItem>Item 1</DropdownMenuItem>
 * <DropdownMenuSeparator />
 * <DropdownMenuItem>Item 2</DropdownMenuItem>
 * ```
 */
const DropdownMenuSeparator = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.Separator>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Separator>
>(({ className, ...props }, ref) => (
  <DropdownMenuPrimitive.Separator
    ref={ref}
    className={cn(dropdownMenuSeparatorVariants(), className)}
    {...props}
  />
));
DropdownMenuSeparator.displayName = DropdownMenuPrimitive.Separator.displayName;

/**
 * DropdownMenuShortcut Component
 * 
 * @description
 * 키보드 단축키를 표시하는 컴포넌트입니다.
 * 
 * @example
 * ```tsx
 * <DropdownMenuItem>
 *   Open
 *   <DropdownMenuShortcut>⌘O</DropdownMenuShortcut>
 * </DropdownMenuItem>
 * ```
 */
const DropdownMenuShortcut = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLSpanElement>) => {
  return (
    <span
      className={cn(
        "ml-auto text-xs tracking-widest",
        "text-[var(--text-tertiary)]",
        className
      )}
      {...props}
    />
  );
};
DropdownMenuShortcut.displayName = "DropdownMenuShortcut";

export {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuGroup,
  DropdownMenuPortal,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuRadioGroup,
};
