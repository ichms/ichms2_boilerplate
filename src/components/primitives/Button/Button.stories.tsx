import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "./Button";
import { ChevronRight, Plus } from "lucide-react";

/**
 * Button 컴포넌트 스토리
 * 
 * Figma 디자인 시스템을 기반으로 한 버튼 컴포넌트의 다양한 variants를 보여줍니다.
 */
const meta = {
  title: "Primitives/Button",
  component: Button,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: "기본 버튼 컴포넌트입니다. 다양한 스타일과 크기, 상태를 지원합니다.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["default", "primary", "secondary", "outline", "ghost", "link"],
      description: "버튼의 스타일 변형",
    },
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
      description: "버튼의 크기",
    },
    fullWidth: {
      control: "boolean",
      description: "전체 너비 사용 여부",
    },
    disabled: {
      control: "boolean",
      description: "비활성화 상태",
    },
    isLoading: {
      control: "boolean",
      description: "로딩 상태",
    },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Default Button
 * 기본 스타일의 버튼입니다.
 */
export const Default: Story = {
  args: {
    children: "Button",
    variant: "default",
    size: "md",
  },
};

/**
 * Primary Button
 * 주요 액션에 사용되는 버튼입니다.
 */
export const Primary: Story = {
  args: {
    children: "Primary Button",
    variant: "primary",
    size: "md",
  },
};

/**
 * Secondary Button
 * 부수적인 액션에 사용되는 버튼입니다.
 */
export const Secondary: Story = {
  args: {
    children: "Secondary Button",
    variant: "secondary",
    size: "md",
  },
};

/**
 * Outline Button
 * 테두리만 있는 버튼입니다.
 */
export const Outline: Story = {
  args: {
    children: "Outline Button",
    variant: "outline",
    size: "md",
  },
};

/**
 * Ghost Button
 * 배경이 투명한 버튼입니다.
 */
export const Ghost: Story = {
  args: {
    children: "Ghost Button",
    variant: "ghost",
    size: "md",
  },
};

/**
 * Link Button
 * 링크 스타일의 버튼입니다.
 */
export const Link: Story = {
  args: {
    children: "Link Button",
    variant: "link",
    size: "md",
  },
};

/**
 * Small Button
 * 작은 크기의 버튼입니다.
 */
export const Small: Story = {
  args: {
    children: "Small Button",
    variant: "primary",
    size: "sm",
  },
};

/**
 * Large Button
 * 큰 크기의 버튼입니다.
 */
export const Large: Story = {
  args: {
    children: "Large Button",
    variant: "primary",
    size: "lg",
  },
};

/**
 * With Left Icon
 * 좌측 아이콘이 있는 버튼입니다.
 */
export const WithLeftIcon: Story = {
  args: {
    children: "Add Item",
    variant: "primary",
    size: "md",
    leftIcon: <Plus size={16} />,
  },
};

/**
 * With Right Icon
 * 우측 아이콘이 있는 버튼입니다.
 */
export const WithRightIcon: Story = {
  args: {
    children: "Next",
    variant: "primary",
    size: "md",
    rightIcon: <ChevronRight size={16} />,
  },
};

/**
 * Loading State
 * 로딩 상태의 버튼입니다.
 */
export const Loading: Story = {
  args: {
    children: "Submit",
    variant: "primary",
    size: "md",
    isLoading: true,
  },
};

/**
 * Loading with Text
 * 로딩 중 텍스트가 변경되는 버튼입니다.
 */
export const LoadingWithText: Story = {
  args: {
    children: "Submit",
    variant: "primary",
    size: "md",
    isLoading: true,
    loadingText: "Processing...",
  },
};

/**
 * Disabled State
 * 비활성화 상태의 버튼입니다.
 */
export const Disabled: Story = {
  args: {
    children: "Disabled Button",
    variant: "primary",
    size: "md",
    disabled: true,
  },
};

/**
 * Full Width Button
 * 전체 너비를 사용하는 버튼입니다.
 */
export const FullWidth: Story = {
  args: {
    children: "Full Width Button",
    variant: "primary",
    size: "md",
    fullWidth: true,
  },
  parameters: {
    layout: "padded",
  },
};

/**
 * All Variants
 * 모든 variant를 한눈에 보여줍니다.
 */
export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-col gap-4 w-full max-w-md">
      <Button variant="default">Default</Button>
      <Button variant="primary">Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="link">Link</Button>
    </div>
  ),
  parameters: {
    layout: "padded",
  },
};

/**
 * All Sizes
 * 모든 size를 한눈에 보여줍니다.
 */
export const AllSizes: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <Button variant="primary" size="sm">
        Small
      </Button>
      <Button variant="primary" size="md">
        Medium
      </Button>
      <Button variant="primary" size="lg">
        Large
      </Button>
    </div>
  ),
};
