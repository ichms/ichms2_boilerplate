import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * AuthLayout Props
 */
export interface AuthLayoutProps {
  /**
   * 메인 콘텐츠 (로그인/회원가입 폼)
   */
  children: React.ReactNode;
  /**
   * 로고/제목 영역
   */
  logo?: React.ReactNode;
  /**
   * 하단 링크/텍스트
   */
  footer?: React.ReactNode;
  /**
   * 최대 너비 (기본: md)
   */
  maxWidth?: "sm" | "md" | "lg";
  /**
   * 추가 className
   */
  className?: string;
}

const maxWidths = {
  sm: "max-w-sm",   // 384px
  md: "max-w-md",   // 448px
  lg: "max-w-lg",   // 512px
};

/**
 * AuthLayout Component
 * 
 * @description
 * 인증 페이지(로그인, 회원가입)를 위한 레이아웃입니다.
 * 화면 중앙에 카드 형태로 배치됩니다.
 * 
 * @example
 * ```tsx
 * <AuthLayout
 *   logo={<Logo />}
 *   footer={<AuthFooter />}
 *   maxWidth="md"
 * >
 *   <LoginForm />
 * </AuthLayout>
 * ```
 */
export const AuthLayout = ({
  children,
  logo,
  footer,
  maxWidth = "md",
  className,
}: AuthLayoutProps) => {
  return (
    <div
      className={cn(
        "min-h-screen flex items-center justify-center",
        "bg-[var(--background-primary)]",
        "p-4",
        className
      )}
    >
      <div className={cn("w-full", maxWidths[maxWidth])}>
        {/* Logo / Title */}
        {logo && (
          <div className="mb-8 text-center">
            {logo}
          </div>
        )}

        {/* Main Card */}
        <div className="bg-[var(--background-secondary)] rounded-[var(--radius-2xl)] border border-[var(--border-default)] p-8 shadow-[var(--shadow-lg)]">
          {children}
        </div>

        {/* Footer */}
        {footer && (
          <div className="mt-6 text-center text-[var(--font-size-sm)] text-[var(--text-secondary)]">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
};

AuthLayout.displayName = "AuthLayout";
