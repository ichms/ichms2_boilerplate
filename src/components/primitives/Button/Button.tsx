import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import type { DisabledProps, LoadingProps, CommonProps } from "@/types";

/**
 * Button Variants
 * 
 * Figma 디자인 시스템의 Button 컴포넌트 variants
 * 
 * @description
 * CVA(Class Variance Authority)를 사용하여 버튼의 다양한 스타일을 관리합니다.
 * 모든 스타일은 디자인 토큰(CSS Variables)을 기반으로 구성되어 일관성을 유지합니다.
 * shadcn/ui의 기본 구조를 유지하면서 프로젝트의 디자인 시스템을 적용했습니다.
 * 
 * @variants
 * - **variant**: 버튼 스타일 변형
 *   - `default`: 기본 스타일 (보조 액션)
 *   - `primary`: 주요 액션 (CTA, 중요한 버튼)
 *   - `secondary`: 부차적 액션
 *   - `outline`: 테두리만 있는 스타일 (취소, 덜 중요한 액션)
 *   - `ghost`: 투명 배경 (최소한의 강조)
 *   - `link`: 링크 스타일 (텍스트 링크처럼 보이는 버튼)
 *   - `destructive`: 삭제/위험한 액션
 * 
 * - **size**: 버튼 크기
 *   - `sm`: 작은 크기 (32px 높이)
 *   - `md`: 중간 크기 (40px 높이, 기본값)
 *   - `lg`: 큰 크기 (48px 높이)
 *   - `icon`: 아이콘 전용 (정사각형)
 * 
 * - **fullWidth**: 전체 너비 사용 여부
 *   - `true`: 부모 요소의 전체 너비 사용
 *   - `false`: 컨텐츠에 맞는 너비 (기본값)
 */
const buttonVariants = cva(
  [
    // Base styles
    "inline-flex items-center justify-center gap-2",
    "whitespace-nowrap rounded-[var(--radius-lg)]",
    "font-medium transition-all",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
    "disabled:pointer-events-none disabled:opacity-50",
    "select-none",
    "[&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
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
        destructive: [
          "bg-[var(--color-error)] text-white",
          "hover:bg-[var(--color-error-700)]",
          "active:bg-[var(--color-error-800)]",
          "focus-visible:ring-[var(--color-error-500)]",
        ],
      },
      size: {
        sm: "h-8 px-3 text-sm rounded-[var(--radius-sm)]",
        md: "h-10 px-4 text-base rounded-[var(--radius-lg)]",
        lg: "h-12 px-6 text-lg rounded-[var(--radius-xl)]",
        icon: "h-10 w-10",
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

/**
 * Button Component Props
 * 
 * @interface ButtonProps
 * @extends {React.ButtonHTMLAttributes<HTMLButtonElement>}
 * @extends {VariantProps<typeof buttonVariants>}
 */
export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants>,
    CommonProps,
    DisabledProps,
    LoadingProps {
  /**
   * Radix UI Slot을 사용하여 버튼을 다른 컴포넌트로 렌더링
   * Link나 다른 컴포넌트에 버튼 스타일을 적용할 때 유용합니다.
   * 
   * @example
   * ```tsx
   * <Button asChild>
   *   <Link href="/about">About</Link>
   * </Button>
   * ```
   */
  asChild?: boolean;
  
  /**
   * 버튼의 좌측에 표시될 아이콘
   * 
   * @example
   * ```tsx
   * <Button leftIcon={<Plus size={16} />}>
   *   Add Item
   * </Button>
   * ```
   */
  leftIcon?: React.ReactNode;
  
  /**
   * 버튼의 우측에 표시될 아이콘
   * 
   * @example
   * ```tsx
   * <Button rightIcon={<ChevronRight size={16} />}>
   *   Next
   * </Button>
   * ```
   */
  rightIcon?: React.ReactNode;
  
  /**
   * 버튼이 로딩 중일 때 표시될 커스텀 스피너 아이콘
   * 제공하지 않으면 기본 스피너가 사용됩니다.
   * 
   * @example
   * ```tsx
   * <Button 
   *   isLoading 
   *   loadingIcon={<CustomSpinner />}
   * >
   *   Submit
   * </Button>
   * ```
   */
  loadingIcon?: React.ReactNode;
}

/**
 * Button Component
 * 
 * @description
 * Figma 디자인 시스템과 shadcn/ui를 결합한 버튼 컴포넌트입니다.
 * Radix UI의 Slot을 사용하여 다형성을 지원하며, 디자인 토큰을 통해 일관된 스타일을 제공합니다.
 * 
 * ### 주요 특징
 * - ✅ 디자인 토큰 기반 스타일링
 * - ✅ 7가지 variant 지원 (destructive 포함)
 * - ✅ 4가지 size 지원 (icon 포함)
 * - ✅ Radix UI Slot 지원 (asChild)
 * - ✅ 로딩 상태 자동 처리
 * - ✅ 아이콘 지원 (좌측/우측)
 * - ✅ 전체 너비 옵션
 * - ✅ 완벽한 접근성 (ARIA 속성, 키보드 네비게이션)
 * 
 * @example
 * **기본 사용**
 * ```tsx
 * <Button variant="primary" size="md">
 *   Click me
 * </Button>
 * ```
 * 
 * @example
 * **asChild로 Link에 적용**
 * ```tsx
 * <Button asChild variant="primary">
 *   <Link href="/dashboard">Go to Dashboard</Link>
 * </Button>
 * ```
 * 
 * @example
 * **아이콘과 함께**
 * ```tsx
 * <Button variant="outline" leftIcon={<Plus size={16} />}>
 *   Add Item
 * </Button>
 * 
 * <Button variant="primary" rightIcon={<ChevronRight size={16} />}>
 *   Next
 * </Button>
 * ```
 * 
 * @example
 * **로딩 상태**
 * ```tsx
 * <Button isLoading loadingText="Processing...">
 *   Submit
 * </Button>
 * ```
 * 
 * @example
 * **삭제 버튼**
 * ```tsx
 * <Button variant="destructive" leftIcon={<Trash2 size={16} />}>
 *   Delete Account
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
      asChild = false,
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
    const Comp = asChild ? Slot : "button";
    const isDisabled = disabled || isLoading;

    // asChild일 때는 아이콘과 로딩 상태를 지원하지 않음
    if (asChild) {
      return (
        <Comp
          ref={ref}
          className={cn(buttonVariants({ variant, size, fullWidth }), className)}
          {...props}
        />
      );
    }

    return (
      <Comp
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
      </Comp>
    );
  }
);

Button.displayName = "Button";

/**
 * Loading Spinner Component
 * 
 * @description
 * 버튼 로딩 상태에서 사용되는 기본 스피너 컴포넌트입니다.
 * SVG 애니메이션을 사용하여 부드러운 회전 효과를 제공합니다.
 * 
 * @private
 * @internal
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

export { buttonVariants };
