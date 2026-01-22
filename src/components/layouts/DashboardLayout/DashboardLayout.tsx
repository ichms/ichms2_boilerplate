import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * DashboardLayout Variants
 * 
 * @description
 * CVA(Class Variance Authority)를 사용하여 대시보드 레이아웃의 다양한 스타일을 관리합니다.
 * 모든 스타일은 디자인 토큰(CSS Variables)을 기반으로 구성되어 일관성을 유지합니다.
 * 
 * @variants
 * - **sidebarWidth**: 사이드바 너비
 *   - `sm`: 작은 너비 (192px) - 아이콘 위주
 *   - `md`: 중간 너비 (256px, 기본값) - 일반적인 메뉴
 *   - `lg`: 큰 너비 (320px) - 상세한 메뉴
 *   - `xl`: 매우 큰 너비 (384px) - 복잡한 네비게이션
 * 
 * - **sidebarPosition**: 사이드바 위치
 *   - `left`: 왼쪽 (기본값)
 *   - `right`: 오른쪽
 * 
 * - **contentPadding**: 메인 콘텐츠 패딩
 *   - `none`: 패딩 없음
 *   - `sm`: 작은 패딩 (16px)
 *   - `md`: 중간 패딩 (24px, 기본값)
 *   - `lg`: 큰 패딩 (32px)
 */
const sidebarVariants = cva(
  [
    "border-[var(--border-default)]",
    "bg-[var(--background-secondary)]",
  ],
  {
    variants: {
      width: {
        sm: "w-48",   // 192px
        md: "w-64",   // 256px
        lg: "w-80",   // 320px
        xl: "w-96",   // 384px
      },
      position: {
        left: "border-r",
        right: "border-l",
      },
      fixed: {
        true: "sticky top-0 h-screen overflow-y-auto",
        false: "h-full",
      },
    },
    defaultVariants: {
      width: "md",
      position: "left",
      fixed: true,
    },
  }
);

const mainContentVariants = cva(
  [
    "flex-1 overflow-y-auto",
  ],
  {
    variants: {
      padding: {
        none: "",
        sm: "p-4",
        md: "p-6 md:p-8",
        lg: "p-8 md:p-12",
      },
    },
    defaultVariants: {
      padding: "md",
    },
  }
);

/**
 * DashboardLayout Component Props
 * 
 * @interface DashboardLayoutProps
 */
export interface DashboardLayoutProps
  extends VariantProps<typeof sidebarVariants> {
  /**
   * 메인 콘텐츠
   * 
   * @example
   * ```tsx
   * <DashboardLayout>
   *   <YourDashboardContent />
   * </DashboardLayout>
   * ```
   */
  children: React.ReactNode;
  
  /**
   * 사이드바 영역
   * Navigation, Menu 등을 포함할 수 있습니다.
   * 
   * @example
   * ```tsx
   * <DashboardLayout
   *   sidebar={
   *     <nav>
   *       <MenuItem>Dashboard</MenuItem>
   *       <MenuItem>Users</MenuItem>
   *     </nav>
   *   }
   * >
   *   ...
   * </DashboardLayout>
   * ```
   */
  sidebar?: React.ReactNode;
  
  /**
   * 헤더 영역
   * 타이틀, 검색, 프로필 등을 포함할 수 있습니다.
   * 
   * @example
   * ```tsx
   * <DashboardLayout
   *   header={
   *     <div className="container mx-auto px-4 py-4 flex justify-between">
   *       <h1>Dashboard</h1>
   *       <UserMenu />
   *     </div>
   *   }
   * >
   *   ...
   * </DashboardLayout>
   * ```
   */
  header?: React.ReactNode;
  
  /**
   * 메인 콘텐츠 패딩
   * 
   * @default "md"
   */
  contentPadding?: VariantProps<typeof mainContentVariants>["padding"];
  
  /**
   * 사이드바 너비 (variants의 width와 동일)
   * 
   * @default "md"
   */
  sidebarWidth?: VariantProps<typeof sidebarVariants>["width"];
  
  /**
   * 사이드바 위치
   * 
   * @default "left"
   */
  sidebarPosition?: VariantProps<typeof sidebarVariants>["position"];
  
  /**
   * 사이드바 고정 여부
   * 
   * @default true
   */
  sidebarFixed?: boolean;
  
  /**
   * 헤더 고정 여부
   * 
   * @default true
   */
  headerFixed?: boolean;
  
  /**
   * 추가 className
   */
  className?: string;
  
  /**
   * 사이드바에 추가할 className
   */
  sidebarClassName?: string;
  
  /**
   * 헤더에 추가할 className
   */
  headerClassName?: string;
  
  /**
   * 메인 콘텐츠에 추가할 className
   */
  mainClassName?: string;
}

/**
 * DashboardLayout Component
 * 
 * @description
 * 대시보드/관리자 페이지를 위한 레이아웃입니다.
 * Header, Sidebar, Main Content로 구성되며, 다양한 레이아웃 옵션을 지원합니다.
 * 
 * ### 주요 특징
 * - ✅ 디자인 토큰 기반 스타일링
 * - ✅ 4가지 사이드바 너비 (sm, md, lg, xl)
 * - ✅ 좌측/우측 사이드바 지원
 * - ✅ 고정/스크롤 사이드바 옵션
 * - ✅ 고정/스크롤 헤더 옵션
 * - ✅ 4가지 컨텐츠 패딩 (none, sm, md, lg)
 * - ✅ 반응형 디자인
 * 
 * @example
 * **기본 대시보드**
 * ```tsx
 * <DashboardLayout
 *   header={<DashboardHeader />}
 *   sidebar={<DashboardSidebar />}
 * >
 *   <YourDashboardContent />
 * </DashboardLayout>
 * ```
 * 
 * @example
 * **우측 사이드바**
 * ```tsx
 * <DashboardLayout
 *   sidebar={<InfoPanel />}
 *   sidebarPosition="right"
 *   sidebarWidth="sm"
 * >
 *   <MainContent />
 * </DashboardLayout>
 * ```
 * 
 * @example
 * **패딩 없는 전체 화면**
 * ```tsx
 * <DashboardLayout
 *   sidebar={<Sidebar />}
 *   contentPadding="none"
 * >
 *   <FullScreenChart />
 * </DashboardLayout>
 * ```
 * 
 * @example
 * **스크롤 가능한 사이드바**
 * ```tsx
 * <DashboardLayout
 *   sidebar={<LongMenuList />}
 *   sidebarFixed={false}
 * >
 *   <Content />
 * </DashboardLayout>
 * ```
 */
export const DashboardLayout = ({
  children,
  sidebar,
  header,
  contentPadding = "md",
  sidebarWidth = "md",
  sidebarPosition = "left",
  sidebarFixed = true,
  headerFixed = true,
  className,
  sidebarClassName,
  headerClassName,
  mainClassName,
}: DashboardLayoutProps) => {
  return (
    <div className={cn("min-h-screen flex flex-col", className)}>
      {/* Header */}
      {header && (
        <header
          className={cn(
            headerFixed && "sticky top-0 z-[var(--z-index-sticky)]",
            "bg-[var(--background-primary)]",
            "border-b border-[var(--border-default)]",
            headerClassName
          )}
        >
          {header}
        </header>
      )}

      {/* Main Container (Sidebar + Content) */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar - Left */}
        {sidebar && sidebarPosition === "left" && (
          <aside
            className={cn(
              sidebarVariants({
                width: sidebarWidth,
                position: sidebarPosition,
                fixed: sidebarFixed,
              }),
              sidebarClassName
            )}
          >
            {sidebar}
          </aside>
        )}

        {/* Main Content */}
        <main
          className={cn(
            mainContentVariants({ padding: contentPadding }),
            mainClassName
          )}
        >
          {children}
        </main>

        {/* Sidebar - Right */}
        {sidebar && sidebarPosition === "right" && (
          <aside
            className={cn(
              sidebarVariants({
                width: sidebarWidth,
                position: sidebarPosition,
                fixed: sidebarFixed,
              }),
              sidebarClassName
            )}
          >
            {sidebar}
          </aside>
        )}
      </div>
    </div>
  );
};

DashboardLayout.displayName = "DashboardLayout";
