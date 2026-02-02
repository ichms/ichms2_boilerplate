import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../../lib/utils";
import type { DisabledProps, CommonProps } from "../../../types";

/**
 * Input Variants
 * 
 * Figma 디자인 시스템의 Input 컴포넌트 variants
 * - size: 입력 필드 크기 (sm, md, lg)
 * - variant: 입력 필드 스타일 (default, error)
 */
const inputVariants = cva(
  [
    // Base styles
    "w-full rounded-[var(--radius-lg)]",
    "border border-[var(--border-default)]",
    "bg-[var(--background-secondary)] text-[var(--text-primary)]",
    "placeholder:text-[var(--text-tertiary)]",
    "transition-colors",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-0",
    "focus-visible:ring-[var(--border-focus)]",
    "disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-[var(--background-disabled)]",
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

export interface InputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size">,
    VariantProps<typeof inputVariants>,
    CommonProps,
    DisabledProps {
  /**
   * 입력 필드의 좌측에 표시될 아이콘 또는 텍스트
   */
  leftElement?: React.ReactNode;
  /**
   * 입력 필드의 우측에 표시될 아이콘 또는 버튼
   */
  rightElement?: React.ReactNode;
  /**
   * 에러 메시지
   */
  error?: string;
  /**
   * 도움말 텍스트
   */
  helperText?: string;
  /**
   * 라벨
   */
  label?: string;
  /**
   * 필수 입력 여부
   */
  required?: boolean;
}

/**
 * Input Component
 * 
 * @description
 * Figma 디자인 시스템을 기반으로 한 입력 필드 컴포넌트입니다.
 * 
 * @example
 * ```tsx
 * <Input placeholder="Enter your name" />
 * 
 * <Input
 *   label="Email"
 *   type="email"
 *   required
 *   placeholder="email@example.com"
 * />
 * 
 * <Input
 *   error="This field is required"
 *   variant="error"
 * />
 * ```
 */
export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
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
    const inputId = id || React.useId();
    const errorId = error ? `${inputId}-error` : undefined;
    const helperTextId = helperText ? `${inputId}-helper` : undefined;
    const hasError = Boolean(error);

    return (
      <div className="w-full">
        {label && (
          <label
            htmlFor={inputId}
            className="block text-sm font-medium text-[var(--text-primary)] mb-1.5"
          >
            {label}
            {required && (
              <span className="text-[var(--color-error-500)] ml-1" aria-label="required">
                *
              </span>
            )}
          </label>
        )}

        <div className="relative">
          {leftElement && (
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--icon-secondary)]">
              {leftElement}
            </div>
          )}

          <input
            ref={ref}
            id={inputId}
            className={cn(
              inputVariants({ size, variant: hasError ? "error" : variant }),
              leftElement && "pl-10",
              rightElement && "pr-10",
              className
            )}
            disabled={disabled}
            aria-invalid={hasError}
            aria-describedby={
              [errorId, helperTextId].filter(Boolean).join(" ") || undefined
            }
            {...props}
          />

          {rightElement && (
            <div className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--icon-secondary)]">
              {rightElement}
            </div>
          )}
        </div>

        {error && (
          <p
            id={errorId}
            className="mt-1.5 text-sm text-[var(--color-error-600)]"
            role="alert"
          >
            {error}
          </p>
        )}

        {helperText && !error && (
          <p
            id={helperTextId}
            className="mt-1.5 text-sm text-[var(--text-tertiary)]"
          >
            {helperText}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";
