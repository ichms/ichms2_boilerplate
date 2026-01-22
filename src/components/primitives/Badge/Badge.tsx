import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import type { CommonProps } from "@/types";

/**
 * Badge Variants
 * 
 * Figma 디자인 시스템의 Badge 컴포넌트 variants
 * 
 * @description
 * CVA(Class Variance Authority)를 사용하여 배지의 다양한 스타일을 관리합니다.
 * 모든 스타일은 디자인 토큰(CSS Variables)을 기반으로 구성되어 일관성을 유지합니다.
 * shadcn/ui의 기본 구조를 유지하면서 프로젝트의 디자인 시스템을 적용했습니다.
 * 
 * @variants
 * - **variant**: 배지 스타일 변형
 *   - `default`: 기본 스타일 (중립적인 정보)
 *   - `primary`: 주요 강조 (새 기능, 중요 라벨)
 *   - `secondary`: 부차적 강조
 *   - `success`: 성공/활성 상태 (완료, 온라인)
 *   - `warning`: 경고 상태 (대기중, 주의)
 *   - `error`: 에러/중요 상태 (실패, 오프라인)
 *   - `destructive`: 삭제/위험한 상태 (shadcn 호환)
 *   - `outline`: 테두리만 있는 스타일
 * 
 * - **size**: 배지 크기
 *   - `sm`: 작은 크기 (20px 높이)
 *   - `md`: 중간 크기 (24px 높이, 기본값)
 *   - `lg`: 큰 크기 (28px 높이)
 */
const badgeVariants = cva(
  [
    // Base styles
    "inline-flex items-center justify-center gap-1",
    "font-medium whitespace-nowrap",
    "transition-colors",
    "border",
    "focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:ring-offset-2",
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
        destructive: [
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

/**
 * Badge Component Props
 * 
 * @interface BadgeProps
 * @extends {React.HTMLAttributes<HTMLSpanElement>}
 * @extends {VariantProps<typeof badgeVariants>}
 */
export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants>,
    CommonProps {
  /**
   * 배지의 좌측에 표시될 아이콘
   * 아이콘을 통해 배지의 의미를 시각적으로 강화할 수 있습니다.
   * 
   * @example
   * ```tsx
   * <Badge variant="success" leftElement={<Check size={12} />}>
   *   Verified
   * </Badge>
   * ```
   */
  leftElement?: React.ReactNode;
  
  /**
   * 배지의 우측에 표시될 요소
   * 주로 제거 버튼이나 추가 아이콘으로 사용됩니다.
   * 
   * @example
   * ```tsx
   * <Badge 
   *   variant="primary" 
   *   rightElement={<X size={12} onClick={handleRemove} />}
   * >
   *   Removable Tag
   * </Badge>
   * ```
   */
  rightElement?: React.ReactNode;
  
  /**
   * 배지 좌측에 작은 점(dot)을 표시할지 여부
   * 실시간 상태나 알림을 나타낼 때 유용합니다.
   * 
   * @example
   * ```tsx
   * <Badge variant="success" dot>
   *   Online
   * </Badge>
   * ```
   */
  dot?: boolean;
}

/**
 * Badge Component
 * 
 * @description
 * Figma 디자인 시스템과 shadcn/ui를 결합한 배지 컴포넌트입니다.
 * 상태, 라벨, 카테고리, 태그 등을 표시하는데 사용됩니다.
 * 
 * ### 주요 특징
 * - ✅ 디자인 토큰 기반 스타일링
 * - ✅ 8가지 variant 지원 (destructive 포함)
 * - ✅ 3가지 size 지원
 * - ✅ 상태 표시 dot 지원
 * - ✅ 아이콘 지원 (좌측/우측)
 * - ✅ 제거 가능한 배지 구현 가능
 * - ✅ 접근성 지원 (focus ring)
 * 
 * @example
 * **기본 사용**
 * ```tsx
 * <Badge variant="primary">New</Badge>
 * <Badge variant="success">Active</Badge>
 * <Badge variant="warning">Pending</Badge>
 * <Badge variant="destructive">Deprecated</Badge>
 * ```
 * 
 * @example
 * **상태 표시 (Dot)**
 * ```tsx
 * <Badge variant="success" dot>
 *   Online
 * </Badge>
 * ```
 * 
 * @example
 * **아이콘과 함께**
 * ```tsx
 * <Badge variant="primary" leftElement={<Star size={12} />}>
 *   Featured
 * </Badge>
 * ```
 * 
 * @example
 * **제거 가능한 배지**
 * ```tsx
 * <Badge 
 *   variant="secondary"
 *   rightElement={
 *     <button onClick={handleRemove}>
 *       <X size={12} />
 *     </button>
 *   }
 * >
 *   Tag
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

export { badgeVariants };
