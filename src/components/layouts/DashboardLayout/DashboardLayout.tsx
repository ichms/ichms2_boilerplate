import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * DashboardLayout Props
 */
export interface DashboardLayoutProps {
  /**
   * 메인 콘텐츠
   */
  children: React.ReactNode;
  /**
   * 사이드바 영역
   */
  sidebar?: React.ReactNode;
  /**
   * 헤더 영역
   */
  header?: React.ReactNode;
  /**
   * 사이드바 너비 (기본: 256px)
   */
  sidebarWidth?: "sm" | "md" | "lg";
  /**
   * 사이드바 고정 여부 (기본: true)
   */
  sidebarFixed?: boolean;
  /**
   * 추가 className
   */
  className?: string;
}

const sidebarWidths = {
  sm: "w-48",   // 192px
  md: "w-64",   // 256px
  lg: "w-80",   // 320px
};

/**
 * DashboardLayout Component
 * 
 * @description
 * 대시보드 레이아웃 구조를 제공합니다.
 * Header, Sidebar, Main Content로 구성됩니다.
 * 
 * @example
 * ```tsx
 * <DashboardLayout
 *   header={<DashboardHeader />}
 *   sidebar={<DashboardSidebar />}
 *   sidebarWidth="md"
 * >
 *   <YourDashboardContent />
 * </DashboardLayout>
 * ```
 */
export const DashboardLayout = ({
  children,
  sidebar,
  header,
  sidebarWidth = "md",
  sidebarFixed = true,
  className,
}: DashboardLayoutProps) => {
  return (
    <div className={cn("min-h-screen flex flex-col", className)}>
      {/* Header */}
      {header && (
        <header className="sticky top-0 z-[var(--z-sticky)] bg-[var(--background-primary)] border-b border-[var(--border-default)]">
          {header}
        </header>
      )}

      {/* Main Container (Sidebar + Content) */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        {sidebar && (
          <aside
            className={cn(
              "border-r border-[var(--border-default)] bg-[var(--background-secondary)]",
              sidebarWidths[sidebarWidth],
              sidebarFixed && "sticky top-0 h-screen overflow-y-auto"
            )}
          >
            {sidebar}
          </aside>
        )}

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto">
          <div className="container mx-auto p-6 md:p-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

DashboardLayout.displayName = "DashboardLayout";
