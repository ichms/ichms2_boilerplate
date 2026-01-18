import type { Meta, StoryObj } from "@storybook/react";
import { Input } from "./Input";
import { Search, Mail, Eye, EyeOff } from "lucide-react";
import { useState } from "react";

const meta = {
  title: "Primitives/Input",
  component: Input,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: "텍스트 입력을 받는 기본 입력 필드 컴포넌트입니다.",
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

export const Default: Story = {
  args: {
    placeholder: "Enter text...",
  },
  parameters: {
    layout: "padded",
  },
};

export const WithLabel: Story = {
  args: {
    label: "Username",
    placeholder: "Enter your username",
  },
  parameters: {
    layout: "padded",
  },
};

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

export const WithError: Story = {
  args: {
    label: "Email",
    placeholder: "email@example.com",
    error: "This field is required",
    value: "",
  },
  parameters: {
    layout: "padded",
  },
};

export const WithHelperText: Story = {
  args: {
    label: "Password",
    type: "password",
    placeholder: "Enter your password",
    helperText: "Must be at least 8 characters",
  },
  parameters: {
    layout: "padded",
  },
};

export const WithLeftIcon: Story = {
  args: {
    placeholder: "Search...",
    leftElement: <Search size={16} />,
  },
  parameters: {
    layout: "padded",
  },
};

export const WithRightIcon: Story = {
  args: {
    placeholder: "email@example.com",
    type: "email",
    leftElement: <Mail size={16} />,
    rightElement: <span className="text-xs text-[var(--text-tertiary)]">✓</span>,
  },
  parameters: {
    layout: "padded",
  },
};

export const PasswordToggle: Story = {
  render: () => {
    const [showPassword, setShowPassword] = useState(false);

    return (
      <Input
        label="Password"
        type={showPassword ? "text" : "password"}
        placeholder="Enter your password"
        rightElement={
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="focus:outline-none"
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        }
      />
    );
  },
  parameters: {
    layout: "padded",
  },
};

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

export const Small: Story = {
  args: {
    size: "sm",
    placeholder: "Small input",
  },
  parameters: {
    layout: "padded",
  },
};

export const Large: Story = {
  args: {
    size: "lg",
    placeholder: "Large input",
  },
  parameters: {
    layout: "padded",
  },
};

export const AllSizes: Story = {
  render: () => (
    <div className="flex flex-col gap-4 w-full max-w-md">
      <Input size="sm" placeholder="Small" />
      <Input size="md" placeholder="Medium" />
      <Input size="lg" placeholder="Large" />
    </div>
  ),
  parameters: {
    layout: "padded",
  },
};
