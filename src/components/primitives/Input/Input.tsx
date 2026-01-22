import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import type { DisabledProps, CommonProps } from "@/types";

/**
 * Input Variants
 * 
 * Figma 디자인 시스템의 Input 컴포넌트 variants
 * 
 * @description
 * CVA(Class Variance Authority)를 사용하여 입력 필드의 다양한 스타일을 관리합니다.
 * 모든 스타일은 디자인 토큰(CSS Variables)을 기반으로 구성되어 일관성을 유지합니다.
 * shadcn/ui의 기본 구조를 유지하면서 프로젝트의 디자인 시스템을 적용했습니다.
 * 
 * @variants
 * - **size**: 입력 필드 크기
 *   - `sm`: 작은 크기 (32px 높이)
 *   - `md`: 중간 크기 (40px 높이, 기본값)
 *   - `lg`: 큰 크기 (48px 높이)
 * 
 * - **variant**: 입력 필드 상태 스타일
 *   - `default`: 기본 스타일
 *   - `error`: 에러 상태 (빨간 테두리, 에러 포커스 링)
 */
const inputVariants = cva(
  [
    // Base styles
    "flex w-full rounded-[var(--radius-lg)]",
    "border border-[var(--border-default)]",
    "bg-[var(--background-secondary)] text-[var(--text-primary)]",
    "placeholder:text-[var(--text-tertiary)]",
    "transition-colors",
    // Focus styles
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-0",
    "focus-visible:ring-[var(--border-focus)]",
    // Disabled styles
    "disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-[var(--background-disabled)]",
    // File input styles
    "file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-[var(--text-primary)]",
  ],
  {
    variants: {
      size: {
        sm: "h-8 px-3 text-sm",
        md: "h-10 px-4 text-base",
        lg: "h-12 px-5 text-lg",
      },
      variant: {
        default: "",
        error: [
          "border-[var(--border-error)]",
          "focus-visible:ring-[var(--border-error)]",
        ],
      },
    },
    defaultVariants: {
      size: "md",
      variant: "default",
    },
  }
);

/**
 * Input Component Props
 * 
 * @interface InputProps
 * @extends {Omit<React.InputHTMLAttributes<HTMLInputElement>, "size">}
 * @extends {VariantProps<typeof inputVariants>}
 */
export interface InputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size">,
    VariantProps<typeof inputVariants>,
    CommonProps,
    DisabledProps {
  /**
   * 입력 필드의 좌측에 표시될 요소
   * 주로 아이콘이나 접두사 텍스트로 사용됩니다.
   * 
   * @example
   * ```tsx
   * <Input
   *   leftElement={<Search size={16} />}
   *   placeholder="Search..."
   * />
   * ```
   */
  leftElement?: React.ReactNode;
  
  /**
   * 입력 필드의 우측에 표시될 요소
   * 아이콘, 버튼, 접미사 텍스트 등으로 사용됩니다.
   * 
   * @example
   * ```tsx
   * <Input
   *   type="password"
   *   rightElement={
   *     <button onClick={togglePassword}>
   *       <Eye size={16} />
   *     </button>
   *   }
   * />
   * ```
   */
  rightElement?: React.ReactNode;
  
  /**
   * 에러 메시지
   * 제공되면 입력 필드는 에러 상태가 되고, 필드 아래에 메시지가 표시됩니다.
   * 
   * @example
   * ```tsx
   * <Input
   *   label="Email"
   *   error="This email is already registered"
   * />
   * ```
   */
  error?: string;
  
  /**
   * 도움말 텍스트
   * 입력 필드에 대한 추가 설명이나 가이드를 제공합니다.
   * 
   * @example
   * ```tsx
   * <Input
   *   label="Password"
   *   type="password"
   *   helperText="Must be at least 8 characters"
   * />
   * ```
   */
  helperText?: string;
  
  /**
   * 입력 필드의 라벨
   * 접근성을 위해 자동으로 input과 연결됩니다.
   * 
   * @example
   * ```tsx
   * <Input label="Username" placeholder="Enter your username" />
   * ```
   */
  label?: string;
  
  /**
   * 필수 입력 여부
   * true일 경우 라벨 옆에 * 표시가 나타납니다.
   * 
   * @example
   * ```tsx
   * <Input label="Email" required />
   * ```
   */
  required?: boolean;
}

/**
 * Input Component
 * 
 * @description
 * Figma 디자인 시스템과 shadcn/ui를 결합한 입력 필드 컴포넌트입니다.
 * 텍스트, 이메일, 비밀번호 등 다양한 타입의 입력을 지원하며,
 * 라벨, 에러 메시지, 도움말, 아이콘 등을 함께 사용할 수 있습니다.
 * 
 * ### 주요 특징
 * - ✅ 디자인 토큰 기반 스타일링
 * - ✅ shadcn/ui의 깔끔한 구조
 * - ✅ 3가지 size 지원
 * - ✅ 에러 상태 자동 처리
 * - ✅ 라벨 및 필수 표시
 * - ✅ 도움말 텍스트 지원
 * - ✅ 좌측/우측 요소 (아이콘, 버튼)
 * - ✅ File input 스타일 지원
 * - ✅ 완벽한 접근성 (ARIA, 라벨 연결)
 * 
 * @example
 * **기본 사용**
 * ```tsx
 * <Input placeholder="Enter your name" />
 * ```
 * 
 * @example
 * **라벨과 필수 표시**
 * ```tsx
 * <Input
 *   label="Email"
 *   type="email"
 *   required
 *   placeholder="email@example.com"
 * />
 * ```
 * 
 * @example
 * **에러 상태**
 * ```tsx
 * <Input
 *   label="Email"
 *   error="This field is required"
 * />
 * ```
 * 
 * @example
 * **아이콘과 함께**
 * ```tsx
 * <Input
 *   label="Search"
 *   leftElement={<Search size={16} />}
 *   placeholder="Search..."
 * />
 * ```
 * 
 * @example
 * **비밀번호 토글**
 * ```tsx
 * <Input
 *   label="Password"
 *   type={showPassword ? "text" : "password"}
 *   rightElement={
 *     <button onClick={() => setShowPassword(!showPassword)}>
 *       {showPassword ? <EyeOff /> : <Eye />}
 *     </button>
 *   }
 * />
 * ```
 * 
 * @example
 * **File input**
 * ```tsx
 * <Input
 *   type="file"
 *   label="Upload file"
 *   accept="image/*"
 * />
 * ```
 */
export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      type,
      size,
      variant,
      leftElement,
      rightElement,
      error,
      helperText,
      label,
      required,
      id,
      disabled,
      ...props
    },
    ref
  ) => {
    // Generate unique ID if not provided
    const inputId = id || React.useId();
    const errorId = `${inputId}-error`;
    const helperId = `${inputId}-helper`;

    // Determine variant based on error state
    const effectiveVariant = error ? "error" : variant;

    // If no label, leftElement, rightElement, error, or helperText, render simple input
    if (!label && !leftElement && !rightElement && !error && !helperText) {
      return (
        <input
          ref={ref}
          id={inputId}
          type={type}
          className={cn(inputVariants({ size, variant: effectiveVariant }), className)}
          disabled={disabled}
          aria-invalid={!!error}
          {...props}
        />
      );
    }

    return (
      <div className="w-full">
        {/* Label */}
        {label && (
          <label
            htmlFor={inputId}
            className="block text-sm font-medium text-[var(--text-primary)] mb-2"
          >
            {label}
            {required && <span className="text-[var(--color-error)] ml-1">*</span>}
          </label>
        )}

        {/* Input Wrapper (for leftElement/rightElement) */}
        <div className="relative">
          {/* Left Element */}
          {leftElement && (
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-secondary)] pointer-events-none">
              {leftElement}
            </div>
          )}

          {/* Input */}
          <input
            ref={ref}
            id={inputId}
            type={type}
            className={cn(
              inputVariants({ size, variant: effectiveVariant }),
              leftElement && "pl-10",
              rightElement && "pr-10",
              className
            )}
            disabled={disabled}
            aria-invalid={!!error}
            aria-describedby={
              error ? errorId : helperText ? helperId : undefined
            }
            {...props}
          />

          {/* Right Element */}
          {rightElement && (
            <div className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-secondary)]">
              {rightElement}
            </div>
          )}
        </div>

        {/* Error Message */}
        {error && (
          <p
            id={errorId}
            className="mt-1.5 text-sm text-[var(--color-error)]"
            role="alert"
          >
            {error}
          </p>
        )}

        {/* Helper Text */}
        {!error && helperText && (
          <p
            id={helperId}
            className="mt-1.5 text-sm text-[var(--text-secondary)]"
          >
            {helperText}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";

export { inputVariants };
