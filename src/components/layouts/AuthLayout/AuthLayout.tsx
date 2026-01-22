import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * AuthLayout Variants
 * 
 * @description
 * CVA(Class Variance Authority)를 사용하여 인증 레이아웃의 다양한 스타일을 관리합니다.
 * 모든 스타일은 디자인 토큰(CSS Variables)을 기반으로 구성되어 일관성을 유지합니다.
 * 
 * @variants
 * - **maxWidth**: 카드 최대 너비
 *   - `sm`: 작은 너비 (384px) - 간단한 로그인
 *   - `md`: 중간 너비 (448px, 기본값) - 일반적인 폼
 *   - `lg`: 큰 너비 (512px) - 복잡한 폼
 *   - `xl`: 매우 큰 너비 (576px) - 상세한 정보 포함
 * 
 * - **variant**: 카드 스타일
 *   - `elevated`: 그림자가 있는 카드 (기본값)
 *   - `outlined`: 테두리만 있는 카드
 *   - `filled`: 배경색이 다른 카드
 */
const authLayoutContainerVariants = cva(
  [
    "w-full",
  ],
  {
    variants: {
      maxWidth: {
        sm: "max-w-sm",   // 384px
        md: "max-w-md",   // 448px
        lg: "max-w-lg",   // 512px
        xl: "max-w-xl",   // 576px
      },
    },
    defaultVariants: {
      maxWidth: "md",
    },
  }
);

const authLayoutCardVariants = cva(
  [
    "rounded-[var(--radius-2xl)]",
    "p-8",
    "transition-all",
  ],
  {
    variants: {
      variant: {
        elevated: [
          "bg-[var(--background-secondary)]",
          "border border-[var(--border-default)]",
          "shadow-[var(--shadow-lg)]",
        ],
        outlined: [
          "bg-[var(--background-primary)]",
          "border-2 border-[var(--border-default)]",
        ],
        filled: [
          "bg-[var(--background-secondary)]",
          "border border-[var(--border-subtle)]",
        ],
      },
    },
    defaultVariants: {
      variant: "elevated",
    },
  }
);

/**
 * AuthLayout Component Props
 * 
 * @interface AuthLayoutProps
 */
export interface AuthLayoutProps
  extends VariantProps<typeof authLayoutContainerVariants>,
    VariantProps<typeof authLayoutCardVariants> {
  /**
   * 메인 콘텐츠 (로그인/회원가입 폼)
   * 
   * @example
   * ```tsx
   * <AuthLayout>
   *   <LoginForm />
   * </AuthLayout>
   * ```
   */
  children: React.ReactNode;
  
  /**
   * 로고/제목 영역
   * 카드 위에 표시됩니다.
   * 
   * @example
   * ```tsx
   * <AuthLayout
   *   logo={
   *     <div>
   *       <Logo />
   *       <h1>Welcome Back</h1>
   *     </div>
   *   }
   * >
   *   ...
   * </AuthLayout>
   * ```
   */
  logo?: React.ReactNode;
  
  /**
   * 하단 링크/텍스트
   * 카드 아래에 표시됩니다.
   * 
   * @example
   * ```tsx
   * <AuthLayout
   *   footer={
   *     <p>
   *       Don't have an account?{" "}
   *       <Link href="/signup">Sign up</Link>
   *     </p>
   *   }
   * >
   *   ...
   * </AuthLayout>
   * ```
   */
  footer?: React.ReactNode;
  
  /**
   * 배경 이미지 또는 패턴
   * 
   * @example
   * ```tsx
   * <AuthLayout
   *   background={
   *     <div className="absolute inset-0 bg-gradient-to-br from-primary to-secondary opacity-10" />
   *   }
   * >
   *   ...
   * </AuthLayout>
   * ```
   */
  background?: React.ReactNode;
  
  /**
   * 추가 className
   */
  className?: string;
  
  /**
   * 카드에 추가할 className
   */
  cardClassName?: string;
  
  /**
   * 수직 중앙 정렬 여부
   * 
   * @default true
   */
  centerVertically?: boolean;
}

/**
 * AuthLayout Component
 * 
 * @description
 * 인증 페이지(로그인, 회원가입, 비밀번호 재설정 등)를 위한 레이아웃입니다.
 * 화면 중앙에 카드 형태로 배치되며, 다양한 커스터마이징 옵션을 제공합니다.
 * 
 * ### 주요 특징
 * - ✅ 디자인 토큰 기반 스타일링
 * - ✅ 3가지 카드 variant (elevated, outlined, filled)
 * - ✅ 4가지 너비 옵션 (sm, md, lg, xl)
 * - ✅ 로고/제목 영역 지원
 * - ✅ 하단 링크/텍스트 지원
 * - ✅ 배경 커스터마이징 지원
 * - ✅ 반응형 디자인
 * 
 * @example
 * **기본 로그인 페이지**
 * ```tsx
 * <AuthLayout
 *   logo={<Logo />}
 *   footer={
 *     <p>
 *       Don't have an account?{" "}
 *       <Link href="/signup">Sign up</Link>
 *     </p>
 *   }
 * >
 *   <LoginForm />
 * </AuthLayout>
 * ```
 * 
 * @example
 * **큰 회원가입 폼**
 * ```tsx
 * <AuthLayout
 *   maxWidth="xl"
 *   variant="outlined"
 *   logo={<h1 className="text-2xl font-bold">Create Account</h1>}
 * >
 *   <SignupForm />
 * </AuthLayout>
 * ```
 * 
 * @example
 * **배경 이미지 포함**
 * ```tsx
 * <AuthLayout
 *   background={
 *     <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/10" />
 *   }
 * >
 *   <LoginForm />
 * </AuthLayout>
 * ```
 */
export const AuthLayout = ({
  children,
  logo,
  footer,
  background,
  maxWidth,
  variant,
  className,
  cardClassName,
  centerVertically = true,
}: AuthLayoutProps) => {
  return (
    <div
      className={cn(
        "min-h-screen",
        centerVertically && "flex items-center justify-center",
        !centerVertically && "py-16",
        "bg-[var(--background-primary)]",
        "p-4",
        "relative",
        className
      )}
    >
      {/* Background */}
      {background && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {background}
        </div>
      )}

      {/* Content */}
      <div className={cn(authLayoutContainerVariants({ maxWidth }), "relative z-10")}>
        {/* Logo / Title */}
        {logo && (
          <div className="mb-8 text-center">
            {logo}
          </div>
        )}

        {/* Main Card */}
        <div className={cn(authLayoutCardVariants({ variant }), cardClassName)}>
          {children}
        </div>

        {/* Footer */}
        {footer && (
          <div className="mt-6 text-center text-sm text-[var(--text-secondary)]">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
};

AuthLayout.displayName = "AuthLayout";
