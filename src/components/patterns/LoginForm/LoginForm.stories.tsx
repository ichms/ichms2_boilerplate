import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { LoginForm } from "./LoginForm";
import { AuthLayout } from "../../layouts/AuthLayout";

/**
 * ## LoginForm (로그인 폼)
 * 
 * 완전한 기능을 갖춘 로그인 폼 컴포넌트입니다.
 * 
 * ### 주요 특징
 * - ✅ 이메일/비밀번호 입력
 * - ✅ 비밀번호 표시/숨김 토글
 * - ✅ Remember Me 체크박스
 * - ✅ 비밀번호 찾기 링크
 * - ✅ 회원가입 링크
 * - ✅ 소셜 로그인 (옵션)
 * - ✅ 로딩 상태 지원
 * - ✅ 에러 메시지 표시
 * 
 * ### 사용 예시
 * ```tsx
 * <LoginForm
 *   onSubmit={async (data) => {
 *     await login(data.email, data.password);
 *   }}
 * />
 * ```
 */
const meta: Meta<typeof LoginForm> = {
  title: "Patterns/LoginForm",
  component: LoginForm,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "완전한 기능을 갖춘 로그인 폼 컴포넌트입니다. 이메일, 비밀번호 입력, Remember Me, 소셜 로그인 등을 지원합니다.",
      },
    },
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["default", "compact"],
      description: "폼 스타일",
    },
    isLoading: {
      control: "boolean",
      description: "로딩 상태",
    },
    showSignUpLink: {
      control: "boolean",
      description: "회원가입 링크 표시 여부",
    },
    showForgotPassword: {
      control: "boolean",
      description: "비밀번호 찾기 링크 표시 여부",
    },
    showRememberMe: {
      control: "boolean",
      description: "Remember Me 체크박스 표시 여부",
    },
    showSocialLogin: {
      control: "boolean",
      description: "소셜 로그인 표시 여부",
    },
  },
  decorators: [
    (Story) => (
      <div className="w-full max-w-md p-8 bg-[var(--background-secondary)] rounded-[var(--radius-2xl)] border border-[var(--border-default)] shadow-[var(--shadow-lg)]">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * 기본 로그인 폼입니다.
 */
export const Default: Story = {
  args: {
    onSubmit: async (data) => {
      console.log("로그인:", data);
      alert(`로그인 시도\n이메일: ${data.email}\n비밀번호: ${data.password}\nRemember Me: ${data.rememberMe}`);
    },
  },
};

/**
 * 로딩 상태의 로그인 폼입니다.
 */
export const Loading: Story = {
  args: {
    isLoading: true,
  },
};

/**
 * 에러 메시지가 표시된 로그인 폼입니다.
 */
export const WithError: Story = {
  args: {
    error: "이메일 또는 비밀번호가 올바르지 않습니다.",
    onSubmit: async (data) => {
      console.log("로그인:", data);
    },
  },
};

/**
 * 소셜 로그인이 포함된 로그인 폼입니다.
 */
export const WithSocialLogin: Story = {
  args: {
    showSocialLogin: true,
    onSubmit: async (data) => {
      console.log("로그인:", data);
    },
    onSocialLogin: async (provider) => {
      console.log("소셜 로그인:", provider);
      alert(`${provider}로 로그인`);
    },
  },
};

/**
 * 간결한 스타일의 로그인 폼입니다.
 */
export const Compact: Story = {
  args: {
    variant: "compact",
    showRememberMe: false,
    showForgotPassword: false,
    submitButtonText: "로그인",
    onSubmit: async (data) => {
      console.log("로그인:", data);
    },
  },
};

/**
 * 최소 옵션의 로그인 폼입니다.
 */
export const Minimal: Story = {
  args: {
    variant: "compact",
    showSignUpLink: false,
    showForgotPassword: false,
    showRememberMe: false,
    submitButtonText: "로그인",
    onSubmit: async (data) => {
      console.log("로그인:", data);
    },
  },
};

/**
 * AuthLayout과 함께 사용한 예시입니다.
 */
export const WithAuthLayout: Story = {
  args: {
    showSocialLogin: true,
    onSubmit: async (data) => {
      console.log("로그인:", data);
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));
    },
    onSocialLogin: async (provider) => {
      console.log("소셜 로그인:", provider);
      await new Promise((resolve) => setTimeout(resolve, 1000));
    },
  },
  decorators: [
    (Story) => (
      <AuthLayout
        logo={
          <div>
            <h1 className="text-3xl font-bold text-[var(--text-primary)] mb-2">
              Welcome Back
            </h1>
            <p className="text-[var(--text-secondary)]">
              로그인하여 계속하세요
            </p>
          </div>
        }
      >
        <Story />
      </AuthLayout>
    ),
  ],
  parameters: {
    layout: "fullscreen",
  },
};

/**
 * 실제 사용 예시 - 상태 관리 포함
 */
export const RealWorldExample: Story = {
  render: () => {
    const [isLoading, setIsLoading] = React.useState(false);
    const [error, setError] = React.useState("");

    const handleSubmit = async (data: { email: string; password: string; rememberMe: boolean }) => {
      setIsLoading(true);
      setError("");

      try {
        // Simulate API call
        await new Promise((resolve, reject) => {
          setTimeout(() => {
            // Simulate error for demo@example.com
            if (data.email === "error@example.com") {
              reject(new Error("Invalid credentials"));
            } else {
              resolve(true);
            }
          }, 2000);
        });

        alert("로그인 성공!");
      } catch (err) {
        setError("이메일 또는 비밀번호가 올바르지 않습니다.");
      } finally {
        setIsLoading(false);
      }
    };

    const handleSocialLogin = async (provider: string) => {
      setIsLoading(true);
      setError("");

      try {
        await new Promise((resolve) => setTimeout(resolve, 1500));
        alert(`${provider}로 로그인 성공!`);
      } catch (err) {
        setError("소셜 로그인에 실패했습니다.");
      } finally {
        setIsLoading(false);
      }
    };

    return (
      <div className="w-full max-w-md">
        <div className="mb-6 p-4 bg-[var(--color-primary-100)] border border-[var(--color-primary-300)] rounded-[var(--radius-lg)] text-sm">
          <p className="font-semibold text-[var(--color-primary-700)] mb-2">
            💡 테스트 안내
          </p>
          <ul className="space-y-1 text-[var(--color-primary-600)]">
            <li>• 아무 이메일이나 입력하면 로그인 성공</li>
            <li>• error@example.com 입력 시 에러 발생</li>
            <li>• 소셜 로그인 버튼도 클릭 가능</li>
          </ul>
        </div>

        <div className="p-8 bg-[var(--background-secondary)] rounded-[var(--radius-2xl)] border border-[var(--border-default)] shadow-[var(--shadow-lg)]">
          <LoginForm
            isLoading={isLoading}
            error={error}
            showSocialLogin
            onSubmit={handleSubmit}
            onSocialLogin={handleSocialLogin}
          />
        </div>
      </div>
    );
  },
  parameters: {
    layout: "centered",
  },
};
