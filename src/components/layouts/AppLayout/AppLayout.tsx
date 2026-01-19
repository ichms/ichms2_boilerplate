import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * AppLayout Props
 */
export interface AppLayoutProps {
  /**
   * 메인 콘텐츠
   */
  children: React.ReactNode;
  /**
   * 헤더 영역 (옵션)
   */
  header?: React.ReactNode;
  /**
   * 푸터 영역 (옵션)
   */
  footer?: React.ReactNode;
  /**
   * 추가 className
   */
  className?: string;
}

/**
 * AppLayout Component
 * 
 * @description
 * 기본 앱 레이아웃 구조를 제공합니다.
 * Header, Main Content, Footer로 구성됩니다.
 * 
 * @example
 * ```tsx
 * <AppLayout
 *   header={<Header />}
 *   footer={<Footer />}
 * >
 *   <YourPageContent />
 * </AppLayout>
 * ```
 */
export const AppLayout = ({
  children,
  header,
  footer,
  className,
}: AppLayoutProps) => {
  return (
    <div className={cn("min-h-screen flex flex-col", className)}>
      {/* Header */}
      {header && (
        <header className="sticky top-0 z-[var(--z-sticky)] bg-[var(--background-primary)] border-b border-[var(--border-default)]">
          {header}
        </header>
      )}

      {/* Main Content */}
      <main className="flex-1 w-full">
        {children}
      </main>

      {/* Footer */}
      {footer && (
        <footer className="bg-[var(--background-secondary)] border-t border-[var(--border-default)]">
          {footer}
        </footer>
      )}
    </div>
  );
};

AppLayout.displayName = "AppLayout";
