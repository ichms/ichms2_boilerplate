import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * AppLayout Variants
 * 
 * @description
 * CVA(Class Variance Authority)를 사용하여 레이아웃의 다양한 스타일을 관리합니다.
 * 모든 스타일은 디자인 토큰(CSS Variables)을 기반으로 구성되어 일관성을 유지합니다.
 * 
 * @variants
 * - **headerPosition**: 헤더 위치
 *   - `sticky`: 스크롤 시 상단 고정 (기본값)
 *   - `static`: 일반 흐름
 *   - `fixed`: 화면 상단에 고정
 * 
 * - **maxWidth**: 컨텐츠 최대 너비
 *   - `full`: 전체 너비
 *   - `container`: 컨테이너 너비 (기본값)
 *   - `narrow`: 좁은 너비 (읽기 콘텐츠용)
 */
const appLayoutVariants = cva("min-h-screen flex flex-col", {
  variants: {
    headerPosition: {
      sticky: "",
      static: "",
      fixed: "",
    },
    maxWidth: {
      full: "",
      container: "",
      narrow: "",
    },
  },
  defaultVariants: {
    headerPosition: "sticky",
    maxWidth: "full",
  },
});

const mainContentVariants = cva("flex-1 w-full", {
  variants: {
    maxWidth: {
      full: "",
      container: "container mx-auto",
      narrow: "max-w-4xl mx-auto px-4 md:px-6",
    },
  },
  defaultVariants: {
    maxWidth: "full",
  },
});

/**
 * AppLayout Component Props
 * 
 * @interface AppLayoutProps
 */
export interface AppLayoutProps extends VariantProps<typeof appLayoutVariants> {
  /**
   * 메인 콘텐츠
   * 
   * @example
   * ```tsx
   * <AppLayout>
   *   <YourPageContent />
   * </AppLayout>
   * ```
   */
  children: React.ReactNode;
  
  /**
   * 헤더 영역 (옵션)
   * Navigation, Logo, User Menu 등을 포함할 수 있습니다.
   * 
   * @example
   * ```tsx
   * <AppLayout
   *   header={
   *     <div className="container mx-auto px-4 py-4">
   *       <nav>...</nav>
   *     </div>
   *   }
   * >
   *   ...
   * </AppLayout>
   * ```
   */
  header?: React.ReactNode;
  
  /**
   * 푸터 영역 (옵션)
   * 저작권, 링크, 연락처 등을 포함할 수 있습니다.
   * 
   * @example
   * ```tsx
   * <AppLayout
   *   footer={
   *     <div className="container mx-auto px-4 py-8">
   *       <p>© 2026 Your Company</p>
   *     </div>
   *   }
   * >
   *   ...
   * </AppLayout>
   * ```
   */
  footer?: React.ReactNode;
  
  /**
   * 추가 className
   */
  className?: string;
  
  /**
   * 메인 콘텐츠에 추가할 className
   */
  mainClassName?: string;
  
  /**
   * 헤더 배경을 투명하게 할지 여부
   * 
   * @default false
   */
  transparentHeader?: boolean;
}

/**
 * AppLayout Component
 * 
 * @description
 * 기본 앱 레이아웃 구조를 제공합니다.
 * Header, Main Content, Footer로 구성되며, 다양한 레이아웃 옵션을 지원합니다.
 * 
 * ### 주요 특징
 * - ✅ 디자인 토큰 기반 스타일링
 * - ✅ 3가지 헤더 위치 (sticky, static, fixed)
 * - ✅ 3가지 컨텐츠 너비 (full, container, narrow)
 * - ✅ 투명 헤더 옵션
 * - ✅ 반응형 지원
 * - ✅ z-index 관리
 * 
 * @example
 * **기본 사용**
 * ```tsx
 * <AppLayout
 *   header={<Header />}
 *   footer={<Footer />}
 * >
 *   <YourPageContent />
 * </AppLayout>
 * ```
 * 
 * @example
 * **좁은 컨텐츠 (블로그, 문서)**
 * ```tsx
 * <AppLayout
 *   maxWidth="narrow"
 *   headerPosition="static"
 * >
 *   <Article />
 * </AppLayout>
 * ```
 * 
 * @example
 * **투명 헤더**
 * ```tsx
 * <AppLayout
 *   header={<TransparentHeader />}
 *   transparentHeader
 * >
 *   <HeroSection />
 * </AppLayout>
 * ```
 * 
 * @example
 * **고정 헤더**
 * ```tsx
 * <AppLayout
 *   headerPosition="fixed"
 *   header={<FixedHeader />}
 * >
 *   <Content />
 * </AppLayout>
 * ```
 */
export const AppLayout = ({
  children,
  header,
  footer,
  headerPosition,
  maxWidth,
  className,
  mainClassName,
  transparentHeader = false,
}: AppLayoutProps) => {
  const headerPositionClass = {
    sticky: "sticky top-0 z-[var(--z-index-sticky)]",
    static: "relative",
    fixed: "fixed top-0 left-0 right-0 z-[var(--z-index-fixed)]",
  }[headerPosition || "sticky"];

  return (
    <div className={cn(appLayoutVariants({ headerPosition, maxWidth }), className)}>
      {/* Header */}
      {header && (
        <header
          className={cn(
            headerPositionClass,
            !transparentHeader && [
              "bg-[var(--background-primary)]",
              "border-b border-[var(--border-default)]",
            ],
            transparentHeader && "bg-transparent"
          )}
        >
          {header}
        </header>
      )}

      {/* Main Content */}
      <main
        className={cn(
          mainContentVariants({ maxWidth }),
          headerPosition === "fixed" && header && "pt-16", // Add padding for fixed header
          mainClassName
        )}
      >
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
