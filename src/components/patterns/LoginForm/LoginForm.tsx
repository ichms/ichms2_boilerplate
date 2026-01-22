"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { Button, Input } from "@/components/primitives";
import Link from "next/link";
import { Eye, EyeOff } from "lucide-react";

/**
 * LoginForm Variants
 * 
 * @description
 * CVA(Class Variance Authority)를 사용하여 로그인 폼의 다양한 스타일을 관리합니다.
 * 모든 스타일은 디자인 토큰(CSS Variables)을 기반으로 구성되어 일관성을 유지합니다.
 * 
 * @variants
 * - **variant**: 폼 스타일
 *   - `default`: 기본 스타일 (기본값)
 *   - `compact`: 간결한 스타일 (작은 간격)
 */
const loginFormVariants = cva("w-full", {
  variants: {
    variant: {
      default: "space-y-6",
      compact: "space-y-4",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

/**
 * LoginForm Component Props
 * 
 * @interface LoginFormProps
 */
export interface LoginFormProps extends VariantProps<typeof loginFormVariants> {
  /**
   * 로그인 submit 핸들러
   * 
   * @param data - 이메일과 비밀번호를 포함한 로그인 데이터
   * 
   * @example
   * ```tsx
   * <LoginForm
   *   onSubmit={async (data) => {
   *     const result = await login(data.email, data.password);
   *     if (result.success) {
   *       router.push('/dashboard');
   *     }
   *   }}
   * />
   * ```
   */
  onSubmit?: (data: { email: string; password: string; rememberMe: boolean }) => void | Promise<void>;
  
  /**
   * 로딩 상태
   * true일 때 버튼이 로딩 상태로 표시되고 폼이 비활성화됩니다.
   * 
   * @default false
   */
  isLoading?: boolean;
  
  /**
   * 에러 메시지
   * 로그인 실패 시 표시할 에러 메시지입니다.
   * 
   * @example
   * ```tsx
   * <LoginForm error="이메일 또는 비밀번호가 올바르지 않습니다." />
   * ```
   */
  error?: string;
  
  /**
   * 회원가입 링크 표시 여부
   * 
   * @default true
   */
  showSignUpLink?: boolean;
  
  /**
   * 비밀번호 찾기 링크 표시 여부
   * 
   * @default true
   */
  showForgotPassword?: boolean;
  
  /**
   * Remember Me 체크박스 표시 여부
   * 
   * @default true
   */
  showRememberMe?: boolean;
  
  /**
   * 소셜 로그인 표시 여부
   * 
   * @default false
   */
  showSocialLogin?: boolean;
  
  /**
   * 소셜 로그인 핸들러
   * 
   * @param provider - 소셜 로그인 제공자 (google, github, etc.)
   */
  onSocialLogin?: (provider: string) => void | Promise<void>;
  
  /**
   * 회원가입 링크 URL
   * 
   * @default "/signup"
   */
  signUpUrl?: string;
  
  /**
   * 비밀번호 찾기 링크 URL
   * 
   * @default "/forgot-password"
   */
  forgotPasswordUrl?: string;
  
  /**
   * Submit 버튼 텍스트
   * 
   * @default "로그인"
   */
  submitButtonText?: string;
  
  /**
   * 추가 className
   */
  className?: string;
}

/**
 * LoginForm Component
 * 
 * @description
 * 완전한 기능을 갖춘 로그인 폼 컴포넌트입니다.
 * 이메일, 비밀번호 입력, Remember Me, 소셜 로그인 등을 지원합니다.
 * 
 * ### 주요 특징
 * - ✅ 디자인 토큰 기반 스타일링
 * - ✅ 이메일/비밀번호 입력
 * - ✅ 비밀번호 표시/숨김 토글
 * - ✅ Remember Me 체크박스
 * - ✅ 비밀번호 찾기 링크
 * - ✅ 회원가입 링크
 * - ✅ 소셜 로그인 (옵션)
 * - ✅ 로딩 상태 지원
 * - ✅ 에러 메시지 표시
 * - ✅ Form validation
 * - ✅ 접근성 (a11y) 지원
 * 
 * @example
 * **기본 사용**
 * ```tsx
 * <LoginForm
 *   onSubmit={async (data) => {
 *     await login(data.email, data.password);
 *   }}
 * />
 * ```
 * 
 * @example
 * **로딩 상태 및 에러 처리**
 * ```tsx
 * const [isLoading, setIsLoading] = useState(false);
 * const [error, setError] = useState("");
 * 
 * <LoginForm
 *   isLoading={isLoading}
 *   error={error}
 *   onSubmit={async (data) => {
 *     setIsLoading(true);
 *     setError("");
 *     try {
 *       await login(data.email, data.password);
 *     } catch (err) {
 *       setError("로그인에 실패했습니다.");
 *     } finally {
 *       setIsLoading(false);
 *     }
 *   }}
 * />
 * ```
 * 
 * @example
 * **소셜 로그인 포함**
 * ```tsx
 * <LoginForm
 *   showSocialLogin
 *   onSocialLogin={async (provider) => {
 *     await signInWithProvider(provider);
 *   }}
 * />
 * ```
 * 
 * @example
 * **간결한 스타일**
 * ```tsx
 * <LoginForm
 *   variant="compact"
 *   showRememberMe={false}
 *   showForgotPassword={false}
 * />
 * ```
 */
export const LoginForm = ({
  variant,
  onSubmit,
  isLoading = false,
  error,
  showSignUpLink = true,
  showForgotPassword = true,
  showRememberMe = true,
  showSocialLogin = false,
  onSocialLogin,
  signUpUrl = "/signup",
  forgotPasswordUrl = "/forgot-password",
  submitButtonText = "로그인",
  className,
}: LoginFormProps) => {
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [rememberMe, setRememberMe] = React.useState(false);
  const [showPassword, setShowPassword] = React.useState(false);
  const [formError, setFormError] = React.useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    // Basic validation
    if (!email) {
      setFormError("이메일을 입력해주세요.");
      return;
    }
    if (!password) {
      setFormError("비밀번호를 입력해주세요.");
      return;
    }
    
    setFormError("");
    
    if (onSubmit) {
      await onSubmit({ email, password, rememberMe });
    }
  };

  const handleSocialLogin = async (provider: string) => {
    if (onSocialLogin) {
      await onSocialLogin(provider);
    }
  };

  const displayError = error || formError;

  return (
    <form
      onSubmit={handleSubmit}
      className={cn(loginFormVariants({ variant }), className)}
    >
      {/* Title Section */}
      <div>
        <h2 className="text-xl font-semibold text-[var(--text-primary)] mb-2">
          로그인
        </h2>
        <p className="text-sm text-[var(--text-secondary)]">
          계정에 로그인하여 계속하세요
        </p>
      </div>

      {/* Error Message */}
      {displayError && (
        <div
          className="p-3 rounded-[var(--radius-lg)] bg-[var(--color-error-100)] border border-[var(--color-error-300)] text-[var(--color-error-700)] text-sm"
          role="alert"
        >
          {displayError}
        </div>
      )}

      {/* Form Fields */}
      <div className={variant === "compact" ? "space-y-3" : "space-y-4"}>
        <Input
          label="이메일"
          type="email"
          placeholder="email@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={isLoading}
          required
          autoComplete="email"
        />

        <Input
          label="비밀번호"
          type={showPassword ? "text" : "password"}
          placeholder="비밀번호를 입력하세요"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          disabled={isLoading}
          required
          autoComplete="current-password"
          rightElement={
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
              tabIndex={-1}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          }
        />
      </div>

      {/* Remember Me & Forgot Password */}
      {(showRememberMe || showForgotPassword) && (
        <div className="flex items-center justify-between text-sm">
          {showRememberMe && (
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                disabled={isLoading}
                className="w-4 h-4 rounded border-[var(--border-default)] text-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)] focus:ring-offset-2"
              />
              <span className="text-[var(--text-secondary)]">로그인 상태 유지</span>
            </label>
          )}
          {showForgotPassword && (
            <Link
              href={forgotPasswordUrl}
              className="text-[var(--text-link)] hover:underline"
            >
              비밀번호를 잊으셨나요?
            </Link>
          )}
        </div>
      )}

      {/* Submit Button */}
      <Button
        type="submit"
        variant="primary"
        fullWidth
        isLoading={isLoading}
        loadingText="로그인 중..."
      >
        {submitButtonText}
      </Button>

      {/* Social Login */}
      {showSocialLogin && (
        <>
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-[var(--border-default)]" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-[var(--background-primary)] text-[var(--text-secondary)]">
                또는
              </span>
            </div>
          </div>

          <div className={variant === "compact" ? "space-y-2" : "space-y-3"}>
            <Button
              type="button"
              variant="outline"
              fullWidth
              onClick={() => handleSocialLogin("google")}
              disabled={isLoading}
            >
              <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                <path
                  fill="currentColor"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="currentColor"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="currentColor"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="currentColor"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              Google로 계속하기
            </Button>
            
            <Button
              type="button"
              variant="outline"
              fullWidth
              onClick={() => handleSocialLogin("github")}
              disabled={isLoading}
            >
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
              </svg>
              GitHub로 계속하기
            </Button>
          </div>
        </>
      )}

      {/* Sign Up Link */}
      {showSignUpLink && (
        <p className="text-center text-sm text-[var(--text-secondary)]">
          계정이 없으신가요?{" "}
          <Link href={signUpUrl} className="text-[var(--text-link)] hover:underline font-medium">
            회원가입
          </Link>
        </p>
      )}
    </form>
  );
};

LoginForm.displayName = "LoginForm";
