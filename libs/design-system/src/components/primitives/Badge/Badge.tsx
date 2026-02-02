import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../../lib/utils";
import type { CommonProps } from "../../../types";

/**
 * Badge Variants
 * 
 * Figma 디자인 시스템의 Badge 컴포넌트 variants
 * - variant: 배지 스타일 (default, primary, secondary, success, warning, error)
 * - size: 배지 크기 (sm, md, lg)
 */
const badgeVariants = cva(
  [
    // Base styles
    "inline-flex items-center justify-center gap-1",
    "font-medium whitespace-nowrap",
    "transition-colors",
    "border",
  ],
  {
    variants: {
      variant: {
        default: [
          "bg-[var(--color-gray-100)] text-[var(--text-primary)]",
          "border-[var(--border-default)]",
        ],
        primary: [
          "bg-[var(--color-primary-100)] text-[var(--color-primary-700)]",
          "border-[var(--color-primary-200)]",
        ],
        secondary: [
          "bg-[var(--color-gray-100)] text-[var(--color-gray-700)]",
          "border-[var(--color-gray-200)]",
        ],
        success: [
          "bg-[var(--color-success-100)] text-[var(--color-success-700)]",
          "border-[var(--color-success-200)]",
        ],
        warning: [
          "bg-[var(--color-warning-100)] text-[var(--color-warning-700)]",
          "border-[var(--color-warning-200)]",
        ],
        error: [
          "bg-[var(--color-error-100)] text-[var(--color-error-700)]",
          "border-[var(--color-error-200)]",
        ],
        outline: [
          "bg-transparent text-[var(--text-primary)]",
          "border-[var(--border-default)]",
        ],
      },
      size: {
        sm: "h-5 px-2 text-xs rounded-[var(--radius-base)]",
        md: "h-6 px-2.5 text-sm rounded-[var(--radius-md)]",
        lg: "h-7 px-3 text-base rounded-[var(--radius-lg)]",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants>,
    CommonProps {
  /**
   * 배지의 좌측에 표시될 아이콘 또는 점(dot)
   */
  leftElement?: React.ReactNode;
  /**
   * 배지의 우측에 표시될 아이콘 또는 닫기 버튼
   */
  rightElement?: React.ReactNode;
  /**
   * 점(dot)을 표시할지 여부
   */
  dot?: boolean;
}

/**
 * Badge Component
 * 
 * @description
 * Figma 디자인 시스템을 기반으로 한 배지 컴포넌트입니다.
 * 상태, 라벨, 카테고리 등을 표시하는데 사용됩니다.
 * 
 * @example
 * ```tsx
 * <Badge variant="primary">New</Badge>
 * 
 * <Badge variant="success" dot>
 *   Active
 * </Badge>
 * 
 * <Badge variant="error" rightElement={<X size={12} />}>
 *   Removable
 * </Badge>
 * ```
 */
export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  (
    {
      className,
      variant,
      size,
      leftElement,
      rightElement,
      dot,
      children,
      ...props
    },
    ref
  ) => {
    return (
      <span
        ref={ref}
        className={cn(badgeVariants({ variant, size }), className)}
        {...props}
      >
        {dot && (
          <span
            className="w-1.5 h-1.5 rounded-full bg-current"
            aria-hidden="true"
          />
        )}
        {leftElement && (
          <span className="inline-flex shrink-0">{leftElement}</span>
        )}
        {children}
        {rightElement && (
          <span className="inline-flex shrink-0">{rightElement}</span>
        )}
      </span>
    );
  }
);

Badge.displayName = "Badge";
