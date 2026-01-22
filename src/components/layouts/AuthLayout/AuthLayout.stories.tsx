import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { AuthLayout } from "./AuthLayout";
import { Button, Input } from "../../primitives";
import Link from "next/link";

/**
 * ## AuthLayout (인증 레이아웃)
 * 
 * 로그인, 회원가입, 비밀번호 재설정 등 인증 페이지를 위한 레이아웃입니다.
 * 
 * ### 주요 특징
 * - ✅ 3가지 카드 variant (elevated, outlined, filled)
 * - ✅ 4가지 너비 옵션 (sm, md, lg, xl)
 * - ✅ 로고/제목 영역 지원
 * - ✅ 하단 링크/텍스트 지원
 * - ✅ 배경 커스터마이징
 * 
 * ### 사용 예시
 * ```tsx
 * <AuthLayout
 *   logo={<Logo />}
 *   footer={<Link href="/signup">Sign up</Link>}
 * >
 *   <LoginForm />
 * </AuthLayout>
 * ```
 */
const meta: Meta<typeof AuthLayout> = {
  title: "Layouts/AuthLayout",
  component: AuthLayout,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "인증 페이지(로그인, 회원가입 등)를 위한 레이아웃입니다. 화면 중앙에 카드 형태로 배치됩니다.",
      },
    },
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["elevated", "outlined", "filled"],
      description: "카드 스타일",
    },
    maxWidth: {
      control: "select",
      options: ["sm", "md", "lg", "xl"],
      description: "카드 최대 너비",
    },
    centerVertically: {
      control: "boolean",
      description: "수직 중앙 정렬 여부",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * 기본 로그인 폼입니다.
 */
export const Default: Story = {
  args: {
    logo: (
      <h1 className="text-2xl font-bold text-[var(--text-primary)]">
        Welcome Back
      </h1>
    ),
    footer: (
      <p>
        Don&apos;t have an account?{" "}
        <Link href="/signup" className="text-[var(--text-link)] hover:underline">
          Sign up
        </Link>
      </p>
    ),
    children: (
      <div className="space-y-6">
        <div>
          <h2 className="text-xl font-semibold text-[var(--text-primary)] mb-2">
            Sign in to your account
          </h2>
          <p className="text-sm text-[var(--text-secondary)]">
            Enter your credentials to continue
          </p>
        </div>
        
        <div className="space-y-4">
          <Input
            label="Email"
            type="email"
            placeholder="email@example.com"
            required
          />
          <Input
            label="Password"
            type="password"
            placeholder="Enter your password"
            required
          />
        </div>

        <div className="flex items-center justify-between text-sm">
          <label className="flex items-center gap-2">
            <input type="checkbox" />
            <span className="text-[var(--text-secondary)]">Remember me</span>
          </label>
          <Link href="/forgot-password" className="text-[var(--text-link)] hover:underline">
            Forgot password?
          </Link>
        </div>

        <Button variant="primary" fullWidth>
          Sign In
        </Button>

        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-[var(--border-default)]" />
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-[var(--background-secondary)] text-[var(--text-secondary)]">
              Or continue with
            </span>
          </div>
        </div>

        <Button variant="outline" fullWidth>
          Sign in with Google
        </Button>
      </div>
    ),
  },
};

/**
 * 회원가입 폼입니다.
 * 더 많은 필드를 포함하므로 xl 너비를 사용합니다.
 */
export const SignUp: Story = {
  args: {
    maxWidth: "xl",
    logo: (
      <h1 className="text-2xl font-bold text-[var(--text-primary)]">
        Create Account
      </h1>
    ),
    footer: (
      <p>
        Already have an account?{" "}
        <Link href="/login" className="text-[var(--text-link)] hover:underline">
          Sign in
        </Link>
      </p>
    ),
    children: (
      <div className="space-y-6">
        <div>
          <h2 className="text-xl font-semibold text-[var(--text-primary)] mb-2">
            Get started for free
          </h2>
          <p className="text-sm text-[var(--text-secondary)]">
            Create your account in seconds
          </p>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <Input label="First Name" placeholder="John" required />
          <Input label="Last Name" placeholder="Doe" required />
        </div>

        <Input
          label="Email"
          type="email"
          placeholder="email@example.com"
          required
        />

        <Input
          label="Password"
          type="password"
          placeholder="At least 8 characters"
          helperText="Must contain letters, numbers, and symbols"
          required
        />

        <Button variant="primary" fullWidth>
          Create Account
        </Button>

        <p className="text-xs text-center text-[var(--text-secondary)]">
          By creating an account, you agree to our{" "}
          <Link href="/terms" className="text-[var(--text-link)] hover:underline">
            Terms of Service
          </Link>{" "}
          and{" "}
          <Link href="/privacy" className="text-[var(--text-link)] hover:underline">
            Privacy Policy
          </Link>
        </p>
      </div>
    ),
  },
};

/**
 * Outlined variant를 사용한 레이아웃입니다.
 */
export const OutlinedVariant: Story = {
  args: {
    ...Default.args,
    variant: "outlined",
  },
};

/**
 * Filled variant를 사용한 레이아웃입니다.
 */
export const FilledVariant: Story = {
  args: {
    ...Default.args,
    variant: "filled",
  },
};

/**
 * 작은 너비의 간단한 로그인 폼입니다.
 */
export const SmallWidth: Story = {
  args: {
    maxWidth: "sm",
    logo: (
      <h1 className="text-xl font-bold text-[var(--text-primary)]">
        Sign In
      </h1>
    ),
    children: (
      <div className="space-y-4">
        <Input type="email" placeholder="Email" required />
        <Input type="password" placeholder="Password" required />
        <Button variant="primary" fullWidth>
          Sign In
        </Button>
      </div>
    ),
  },
};

/**
 * 배경 그라데이션이 있는 레이아웃입니다.
 */
export const WithBackground: Story = {
  args: {
    ...Default.args,
    background: (
      <div
        className="absolute inset-0"
        style={{
          background: "linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%)",
        }}
      />
    ),
  },
};

/**
 * 비밀번호 재설정 폼입니다.
 */
export const ForgotPassword: Story = {
  args: {
    maxWidth: "md",
    logo: (
      <h1 className="text-2xl font-bold text-[var(--text-primary)]">
        Reset Password
      </h1>
    ),
    footer: (
      <Link href="/login" className="text-[var(--text-link)] hover:underline">
        ← Back to sign in
      </Link>
    ),
    children: (
      <div className="space-y-6">
        <div className="text-center">
          <p className="text-[var(--text-secondary)]">
            Enter your email address and we&apos;ll send you a link to reset your password.
          </p>
        </div>
        
        <Input
          label="Email"
          type="email"
          placeholder="email@example.com"
          required
        />

        <Button variant="primary" fullWidth>
          Send Reset Link
        </Button>
      </div>
    ),
  },
};
