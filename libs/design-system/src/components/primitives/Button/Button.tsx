import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../../lib/utils";
import type { DisabledProps, LoadingProps, CommonProps } from "../../../types";

/**
 * Button Variants
 * 
 * Figma 디자인 시스템의 Button 컴포넌트 variants
 * - variant: 버튼 스타일 (default, primary, secondary, outline, ghost, link)
 * - size: 버튼 크기 (sm, md, lg)
 * - fullWidth: 전체 너비 사용 여부
 */
const buttonVariants = cva(
  [
    // Base styles
    "inline-flex items-center justify-center gap-2",
    "font-medium transition-all",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
    "disabled:pointer-events-none disabled:opacity-50",
    "select-none",
  ],
  {
    variants: {
      variant: {
        default: [
          "bg-[var(--background-secondary)] text-[var(--text-primary)]",
          "border border-[var(--border-default)]",
          "hover:bg-[var(--background-hover)]",
          "active:bg-[var(--background-active)]",
        ],
        primary: [
          "bg-[var(--color-primary)] text-white",
          "hover:bg-[var(--color-primary-700)]",
          "active:bg-[var(--color-primary-800)]",
          "focus-visible:ring-[var(--color-primary-500)]",
        ],
        secondary: [
          "bg-[var(--color-secondary)] text-white",
          "hover:bg-[var(--color-gray-700)]",
          "active:bg-[var(--color-gray-800)]",
        ],
        outline: [
          "border-2 border-[var(--border-default)] bg-transparent",
          "text-[var(--text-primary)]",
          "hover:bg-[var(--background-hover)]",
          "active:bg-[var(--background-active)]",
        ],
        ghost: [
          "bg-transparent text-[var(--text-primary)]",
          "hover:bg-[var(--background-hover)]",
          "active:bg-[var(--background-active)]",
        ],
        link: [
          "bg-transparent text-[var(--text-link)]",
          "underline-offset-4 hover:underline",
          "hover:text-[var(--text-link-hover)]",
        ],
      },
      size: {
        sm: "h-8 px-3 text-sm rounded-[var(--radius-md)]",
        md: "h-10 px-4 text-base rounded-[var(--radius-lg)]",
        lg: "h-12 px-6 text-lg rounded-[var(--radius-xl)]",
      },
      fullWidth: {
        true: "w-full",
        false: "w-auto",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
      fullWidth: false,
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants>,
    CommonProps,
    DisabledProps,
    LoadingProps {
  /**
   * 버튼의 좌측에 표시될 아이콘
   */
  leftIcon?: React.ReactNode;
  /**
   * 버튼의 우측에 표시될 아이콘
   */
  rightIcon?: React.ReactNode;
  /**
   * 버튼이 로딩 중일 때 표시될 스피너 아이콘
   */
  loadingIcon?: React.ReactNode;
}

/**
 * Button Component
 * 
 * @description
 * Figma 디자인 시스템을 기반으로 한 버튼 컴포넌트입니다.
 * 
 * @example
 * ```tsx
 * <Button variant="primary" size="md">
 *   Click me
 * </Button>
 * 
 * <Button variant="outline" leftIcon={<Icon />}>
 *   With Icon
 * </Button>
 * 
 * <Button isLoading loadingText="Processing...">
 *   Submit
 * </Button>
 * ```
 */
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      fullWidth,
      disabled,
      isLoading,
      loadingText,
      leftIcon,
      rightIcon,
      loadingIcon,
      children,
      ...props
    },
    ref
  ) => {
    const isDisabled = disabled || isLoading;

    return (
      <button
        ref={ref}
        className={cn(buttonVariants({ variant, size, fullWidth }), className)}
        disabled={isDisabled}
        aria-busy={isLoading}
        aria-disabled={isDisabled}
        {...props}
      >
        {isLoading ? (
          <>
            {loadingIcon || <LoadingSpinner />}
            {loadingText || children}
          </>
        ) : (
          <>
            {leftIcon && <span className="inline-flex shrink-0">{leftIcon}</span>}
            {children}
            {rightIcon && <span className="inline-flex shrink-0">{rightIcon}</span>}
          </>
        )}
      </button>
    );
  }
);

Button.displayName = "Button";

/**
 * Loading Spinner Component
 * 버튼 로딩 상태에서 사용되는 스피너
 */
const LoadingSpinner = () => (
  <svg
    className="animate-spin h-4 w-4"
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <circle
      className="opacity-25"
      cx="12"
      cy="12"
      r="10"
      stroke="currentColor"
      strokeWidth="4"
    />
    <path
      className="opacity-75"
      fill="currentColor"
      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
    />
  </svg>
);
