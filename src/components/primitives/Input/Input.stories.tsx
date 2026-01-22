import type { Meta, StoryObj } from "@storybook/react";
import { Input } from "./Input";
import { Search, Mail, Eye, EyeOff, User, Lock, Phone, CreditCard, Calendar, DollarSign } from "lucide-react";
import { useState } from "react";
import { Button } from "../Button";

/**
 * ## Input (입력 필드)
 * 
 * Figma 디자인 시스템을 기반으로 한 입력 필드 컴포넌트입니다.
 * 
 * ### 주요 특징
 * - ✅ 디자인 토큰 기반 스타일링
 * - ✅ CVA를 통한 variant 관리
 * - ✅ 3가지 size (sm, md, lg)
 * - ✅ 에러 상태 지원
 * - ✅ 도움말 텍스트 지원
 * - ✅ 좌측/우측 요소 (아이콘, 버튼 등)
 * - ✅ 라벨 및 필수 표시
 * - ✅ 완벽한 접근성 (ARIA, 라벨 연결)
 * 
 * ### 사용 예시
 * ```tsx
 * <Input
 *   label="Email"
 *   type="email"
 *   placeholder="Enter your email"
 *   required
 * />
 * 
 * <Input
 *   label="Search"
 *   leftElement={<Search size={16} />}
 *   placeholder="Search..."
 * />
 * 
 * <Input
 *   label="Password"
 *   type="password"
 *   error="Password is too short"
 * />
 * ```
 */
const meta = {
  title: "Primitives/Input",
  component: Input,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "텍스트 입력을 받는 기본 입력 필드 컴포넌트입니다. 디자인 토큰과 CVA를 사용하여 일관된 스타일을 제공합니다.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
      description: "입력 필드의 크기",
    },
    variant: {
      control: "select",
      options: ["default", "error"],
      description: "입력 필드의 스타일 변형",
    },
    disabled: {
      control: "boolean",
      description: "비활성화 상태",
    },
    required: {
      control: "boolean",
      description: "필수 입력 여부",
    },
  },
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * 기본 입력 필드입니다.
 */
export const Default: Story = {
  args: {
    placeholder: "Enter text...",
  },
  parameters: {
    layout: "padded",
  },
};

/**
 * 라벨이 있는 입력 필드입니다.
 */
export const WithLabel: Story = {
  args: {
    label: "Username",
    placeholder: "Enter your username",
  },
  parameters: {
    layout: "padded",
  },
};

/**
 * 필수 입력 필드입니다.
 * 라벨 옆에 * 표시가 나타납니다.
 */
export const Required: Story = {
  args: {
    label: "Email",
    placeholder: "email@example.com",
    required: true,
    type: "email",
  },
  parameters: {
    layout: "padded",
  },
};

/**
 * 에러 상태의 입력 필드입니다.
 */
export const WithError: Story = {
  args: {
    label: "Email",
    placeholder: "email@example.com",
    error: "This email is already registered",
    value: "test@example.com",
  },
  parameters: {
    layout: "padded",
  },
};

/**
 * 도움말 텍스트가 있는 입력 필드입니다.
 */
export const WithHelperText: Story = {
  args: {
    label: "Password",
    type: "password",
    placeholder: "Enter your password",
    helperText: "Must be at least 8 characters with numbers and symbols",
  },
  parameters: {
    layout: "padded",
  },
};

/**
 * 좌측 아이콘이 있는 입력 필드입니다.
 */
export const WithLeftIcon: Story = {
  render: () => (
    <div className="flex flex-col gap-4 w-full max-w-md">
      <Input
        label="Search"
        placeholder="Search..."
        leftElement={<Search size={16} />}
      />
      <Input
        label="Email"
        type="email"
        placeholder="email@example.com"
        leftElement={<Mail size={16} />}
      />
      <Input
        label="Username"
        placeholder="Enter username"
        leftElement={<User size={16} />}
      />
    </div>
  ),
  parameters: {
    layout: "padded",
  },
};

/**
 * 우측 요소가 있는 입력 필드입니다.
 */
export const WithRightElement: Story = {
  render: () => (
    <div className="flex flex-col gap-4 w-full max-w-md">
      <Input
        label="Website URL"
        placeholder="example"
        rightElement={
          <span className="text-sm text-[var(--text-tertiary)]">.com</span>
        }
      />
      <Input
        label="Price"
        type="number"
        placeholder="0.00"
        leftElement={<DollarSign size={16} />}
        rightElement={
          <span className="text-sm text-[var(--text-tertiary)]">USD</span>
        }
      />
    </div>
  ),
  parameters: {
    layout: "padded",
  },
};

/**
 * 비밀번호 표시/숨김 토글 예제입니다.
 */
export const PasswordToggle: Story = {
  render: () => {
    const [showPassword, setShowPassword] = useState(false);

    return (
      <div className="w-full max-w-md">
        <Input
          label="Password"
          type={showPassword ? "text" : "password"}
          placeholder="Enter your password"
          leftElement={<Lock size={16} />}
          rightElement={
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="focus:outline-none hover:text-[var(--text-primary)] transition-colors"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          }
        />
      </div>
    );
  },
  parameters: {
    layout: "padded",
  },
};

/**
 * 버튼이 있는 입력 필드입니다.
 */
export const WithButton: Story = {
  render: () => (
    <div className="flex flex-col gap-4 w-full max-w-md">
      <div className="flex gap-2">
        <Input
          placeholder="Enter email address"
          leftElement={<Mail size={16} />}
        />
        <Button variant="primary">Subscribe</Button>
      </div>
      
      <Input
        label="Promo Code"
        placeholder="Enter code"
        rightElement={
          <Button variant="ghost" size="sm">
            Apply
          </Button>
        }
      />
    </div>
  ),
  parameters: {
    layout: "padded",
  },
};

/**
 * 비활성화 상태의 입력 필드입니다.
 */
export const Disabled: Story = {
  args: {
    label: "Username",
    placeholder: "Enter your username",
    disabled: true,
    value: "Disabled input",
  },
  parameters: {
    layout: "padded",
  },
};

/**
 * 모든 크기를 한눈에 보여줍니다.
 */
export const AllSizes: Story = {
  render: () => (
    <div className="flex flex-col gap-4 w-full max-w-md">
      <Input size="sm" placeholder="Small input" label="Small" />
      <Input size="md" placeholder="Medium input" label="Medium" />
      <Input size="lg" placeholder="Large input" label="Large" />
    </div>
  ),
  parameters: {
    layout: "padded",
  },
};

/**
 * 다양한 입력 타입들입니다.
 */
export const InputTypes: Story = {
  render: () => (
    <div className="flex flex-col gap-4 w-full max-w-md">
      <Input
        label="Text"
        type="text"
        placeholder="Enter text"
      />
      <Input
        label="Email"
        type="email"
        placeholder="email@example.com"
        leftElement={<Mail size={16} />}
      />
      <Input
        label="Password"
        type="password"
        placeholder="Enter password"
        leftElement={<Lock size={16} />}
      />
      <Input
        label="Phone"
        type="tel"
        placeholder="+1 (555) 000-0000"
        leftElement={<Phone size={16} />}
      />
      <Input
        label="Number"
        type="number"
        placeholder="0"
      />
      <Input
        label="Date"
        type="date"
        leftElement={<Calendar size={16} />}
      />
      <Input
        label="URL"
        type="url"
        placeholder="https://example.com"
      />
    </div>
  ),
  parameters: {
    layout: "padded",
  },
};

/**
 * 실제 사용 사례 - 로그인 폼
 */
export const LoginFormExample: Story = {
  render: () => {
    const [showPassword, setShowPassword] = useState(false);

    return (
      <div className="flex flex-col gap-6 p-6 bg-[var(--background-primary)] rounded-lg border border-[var(--border-default)] max-w-md w-full">
        <div>
          <h2 className="text-2xl font-bold text-[var(--text-primary)] mb-2">
            Welcome Back
          </h2>
          <p className="text-sm text-[var(--text-secondary)]">
            Sign in to your account to continue
          </p>
        </div>

        <div className="space-y-4">
          <Input
            label="Email"
            type="email"
            placeholder="email@example.com"
            leftElement={<Mail size={16} />}
            required
          />

          <Input
            label="Password"
            type={showPassword ? "text" : "password"}
            placeholder="Enter your password"
            leftElement={<Lock size={16} />}
            rightElement={
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="focus:outline-none hover:text-[var(--text-primary)] transition-colors"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            }
            required
          />

          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2">
              <input type="checkbox" className="rounded" />
              <span className="text-[var(--text-secondary)]">Remember me</span>
            </label>
            <a href="#" className="text-[var(--text-link)] hover:text-[var(--text-link-hover)]">
              Forgot password?
            </a>
          </div>
        </div>

        <div className="space-y-3">
          <Button variant="primary" fullWidth>
            Sign In
          </Button>
          <Button variant="outline" fullWidth>
            Sign in with Google
          </Button>
        </div>

        <p className="text-center text-sm text-[var(--text-secondary)]">
          Don't have an account?{" "}
          <a href="#" className="text-[var(--text-link)] hover:text-[var(--text-link-hover)]">
            Sign up
          </a>
        </p>
      </div>
    );
  },
  parameters: {
    layout: "centered",
  },
};

/**
 * 실제 사용 사례 - 결제 정보 폼
 */
export const PaymentFormExample: Story = {
  render: () => (
    <div className="flex flex-col gap-6 p-6 bg-[var(--background-primary)] rounded-lg border border-[var(--border-default)] max-w-md w-full">
      <div>
        <h2 className="text-xl font-bold text-[var(--text-primary)] mb-2">
          Payment Information
        </h2>
        <p className="text-sm text-[var(--text-secondary)]">
          Enter your card details
        </p>
      </div>

      <div className="space-y-4">
        <Input
          label="Cardholder Name"
          placeholder="John Doe"
          leftElement={<User size={16} />}
          required
        />

        <Input
          label="Card Number"
          placeholder="1234 5678 9012 3456"
          leftElement={<CreditCard size={16} />}
          required
        />

        <div className="grid grid-cols-2 gap-4">
          <Input
            label="Expiry Date"
            placeholder="MM/YY"
            required
          />
          <Input
            label="CVV"
            type="password"
            placeholder="123"
            maxLength={3}
            required
          />
        </div>

        <Input
          label="Billing Address"
          placeholder="123 Main St, City, State"
          helperText="Enter your billing address for verification"
        />
      </div>

      <div className="flex gap-3">
        <Button variant="outline" fullWidth>
          Cancel
        </Button>
        <Button variant="primary" fullWidth>
          Pay Now
        </Button>
      </div>
    </div>
  ),
  parameters: {
    layout: "centered",
  },
};

/**
 * 실제 사용 사례 - 검색 필터
 */
export const SearchFilterExample: Story = {
  render: () => (
    <div className="flex flex-col gap-4 p-6 bg-[var(--background-primary)] rounded-lg border border-[var(--border-default)] max-w-md w-full">
      <h3 className="text-lg font-semibold text-[var(--text-primary)]">
        Search & Filters
      </h3>

      <Input
        placeholder="Search products..."
        leftElement={<Search size={16} />}
        rightElement={
          <Button variant="ghost" size="sm">
            Search
          </Button>
        }
      />

      <div className="grid grid-cols-2 gap-4">
        <Input
          label="Min Price"
          type="number"
          placeholder="0"
          leftElement={<DollarSign size={16} />}
        />
        <Input
          label="Max Price"
          type="number"
          placeholder="1000"
          leftElement={<DollarSign size={16} />}
        />
      </div>

      <Input
        label="Category"
        placeholder="Select category"
      />

      <Button variant="primary" fullWidth>
        Apply Filters
      </Button>
    </div>
  ),
  parameters: {
    layout: "centered",
  },
};

/**
 * 실제 사용 사례 - 프로필 편집
 */
export const ProfileEditExample: Story = {
  render: () => (
    <div className="flex flex-col gap-6 p-6 bg-[var(--background-primary)] rounded-lg border border-[var(--border-default)] max-w-md w-full">
      <h2 className="text-xl font-bold text-[var(--text-primary)]">
        Edit Profile
      </h2>

      <div className="space-y-4">
        <Input
          label="Full Name"
          defaultValue="John Doe"
          leftElement={<User size={16} />}
        />

        <Input
          label="Email"
          type="email"
          defaultValue="john@example.com"
          leftElement={<Mail size={16} />}
          helperText="We'll never share your email with anyone else"
        />

        <Input
          label="Phone"
          type="tel"
          defaultValue="+1 (555) 000-0000"
          leftElement={<Phone size={16} />}
        />

        <Input
          label="Website"
          type="url"
          placeholder="https://yourwebsite.com"
        />

        <div>
          <label className="block text-sm font-medium text-[var(--text-primary)] mb-2">
            Bio
          </label>
          <textarea
            className="w-full px-3 py-2 border border-[var(--border-default)] rounded-[var(--radius-md)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] text-[var(--text-primary)] bg-[var(--background-primary)]"
            rows={4}
            placeholder="Tell us about yourself"
          />
        </div>
      </div>

      <div className="flex gap-3">
        <Button variant="outline" fullWidth>
          Cancel
        </Button>
        <Button variant="primary" fullWidth>
          Save Changes
        </Button>
      </div>
    </div>
  ),
  parameters: {
    layout: "centered",
  },
};
