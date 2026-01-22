import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "./Button";
import {
  ChevronRight,
  Plus,
  Download,
  Upload,
  Save,
  Trash2,
  Edit,
  Share2,
  Heart,
  Settings,
} from "lucide-react";

/**
 * ## Button (버튼)
 * 
 * Figma 디자인 시스템을 기반으로 한 버튼 컴포넌트입니다.
 * 
 * ### 주요 특징
 * - ✅ 디자인 토큰 기반 스타일링
 * - ✅ CVA를 통한 variant 관리
 * - ✅ 6가지 variant (default, primary, secondary, outline, ghost, link)
 * - ✅ 3가지 size (sm, md, lg)
 * - ✅ 로딩 상태 지원
 * - ✅ 아이콘 지원 (좌측/우측)
 * - ✅ 전체 너비 옵션
 * - ✅ 완벽한 접근성 (ARIA, 키보드)
 * 
 * ### 사용 예시
 * ```tsx
 * <Button variant="primary" size="md">
 *   Click me
 * </Button>
 * 
 * <Button variant="outline" leftIcon={<Plus />}>
 *   Add Item
 * </Button>
 * 
 * <Button isLoading loadingText="Saving...">
 *   Save
 * </Button>
 * ```
 */
const meta = {
  title: "Primitives/Button",
  component: Button,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "기본 버튼 컴포넌트입니다. 다양한 스타일, 크기, 상태를 지원하며 디자인 토큰을 사용하여 일관된 스타일을 제공합니다.",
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
 * 주요 액션에 사용되는 버튼입니다.
 * 페이지에서 가장 중요한 액션에 사용합니다.
 */
export const Primary: Story = {
  args: {
    children: "Primary Button",
    variant: "primary",
    size: "md",
  },
};

/**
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
 * 테두리만 있는 버튼입니다.
 * 덜 중요한 액션이나 취소 버튼으로 사용합니다.
 */
export const Outline: Story = {
  args: {
    children: "Outline Button",
    variant: "outline",
    size: "md",
  },
};

/**
 * 배경이 투명한 버튼입니다.
 * 최소한의 시각적 강조가 필요한 액션에 사용합니다.
 */
export const Ghost: Story = {
  args: {
    children: "Ghost Button",
    variant: "ghost",
    size: "md",
  },
};

/**
 * 링크 스타일의 버튼입니다.
 * 텍스트 링크처럼 보이지만 버튼의 기능을 가집니다.
 */
export const Link: Story = {
  args: {
    children: "Link Button",
    variant: "link",
    size: "md",
  },
};

/**
 * 좌측 아이콘이 있는 버튼입니다.
 */
export const WithLeftIcon: Story = {
  render: () => (
    <div className="flex flex-wrap gap-3">
      <Button variant="primary" leftIcon={<Plus size={16} />}>
        Add Item
      </Button>
      <Button variant="outline" leftIcon={<Download size={16} />}>
        Download
      </Button>
      <Button variant="secondary" leftIcon={<Upload size={16} />}>
        Upload
      </Button>
      <Button variant="ghost" leftIcon={<Save size={16} />}>
        Save
      </Button>
    </div>
  ),
};

/**
 * 우측 아이콘이 있는 버튼입니다.
 */
export const WithRightIcon: Story = {
  render: () => (
    <div className="flex flex-wrap gap-3">
      <Button variant="primary" rightIcon={<ChevronRight size={16} />}>
        Next
      </Button>
      <Button variant="outline" rightIcon={<ChevronRight size={16} />}>
        Continue
      </Button>
      <Button variant="link" rightIcon={<ChevronRight size={16} />}>
        Learn More
      </Button>
    </div>
  ),
};

/**
 * 아이콘만 있는 버튼입니다.
 */
export const IconOnly: Story = {
  render: () => (
    <div className="flex items-center gap-3">
      <Button variant="primary" size="sm" aria-label="Edit">
        <Edit size={16} />
      </Button>
      <Button variant="outline" size="md" aria-label="Share">
        <Share2 size={18} />
      </Button>
      <Button variant="ghost" size="lg" aria-label="Like">
        <Heart size={20} />
      </Button>
      <Button variant="ghost" size="md" aria-label="Settings">
        <Settings size={18} />
      </Button>
      <Button variant="outline" size="md" aria-label="Delete">
        <Trash2 size={18} />
      </Button>
    </div>
  ),
};

/**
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
 * 로딩 중 텍스트가 변경되는 버튼입니다.
 */
export const LoadingWithText: Story = {
  render: () => (
    <div className="flex flex-wrap gap-3">
      <Button variant="primary" isLoading loadingText="Saving...">
        Save
      </Button>
      <Button variant="outline" isLoading loadingText="Loading...">
        Load Data
      </Button>
      <Button variant="secondary" isLoading loadingText="Processing...">
        Process
      </Button>
    </div>
  ),
};

/**
 * 비활성화 상태의 버튼입니다.
 */
export const Disabled: Story = {
  render: () => (
    <div className="flex flex-wrap gap-3">
      <Button variant="primary" disabled>
        Primary Disabled
      </Button>
      <Button variant="outline" disabled>
        Outline Disabled
      </Button>
      <Button variant="ghost" disabled>
        Ghost Disabled
      </Button>
      <Button variant="link" disabled>
        Link Disabled
      </Button>
    </div>
  ),
};

/**
 * 모든 크기를 한눈에 보여줍니다.
 */
export const AllSizes: Story = {
  render: () => (
    <div className="flex items-center gap-3">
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

/**
 * 모든 variant를 한눈에 보여줍니다.
 */
export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-col gap-3 w-full max-w-md">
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
 * 전체 너비를 사용하는 버튼입니다.
 */
export const FullWidth: Story = {
  render: () => (
    <div className="flex flex-col gap-3 w-full max-w-md">
      <Button variant="primary" fullWidth>
        Full Width Primary
      </Button>
      <Button variant="outline" fullWidth>
        Full Width Outline
      </Button>
      <Button variant="ghost" fullWidth>
        Full Width Ghost
      </Button>
    </div>
  ),
  parameters: {
    layout: "padded",
  },
};

/**
 * 실제 사용 사례 - 폼 액션
 */
export const FormActionsExample: Story = {
  render: () => (
    <div className="flex flex-col gap-6 p-6 bg-[var(--background-primary)] rounded-lg border border-[var(--border-default)] max-w-md">
      <div>
        <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-2">
          Create New Project
        </h3>
        <p className="text-sm text-[var(--text-secondary)]">
          Fill in the details to create your project
        </p>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-[var(--text-primary)] mb-1">
            Project Name
          </label>
          <input
            type="text"
            className="w-full px-3 py-2 border border-[var(--border-default)] rounded-[var(--radius-md)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
            placeholder="Enter project name"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-[var(--text-primary)] mb-1">
            Description
          </label>
          <textarea
            className="w-full px-3 py-2 border border-[var(--border-default)] rounded-[var(--radius-md)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
            rows={3}
            placeholder="Enter description"
          />
        </div>
      </div>

      <div className="flex gap-3 justify-end">
        <Button variant="outline">Cancel</Button>
        <Button variant="primary" leftIcon={<Plus size={16} />}>
          Create Project
        </Button>
      </div>
    </div>
  ),
};

/**
 * 실제 사용 사례 - 카드 액션
 */
export const CardActionsExample: Story = {
  render: () => (
    <div className="grid gap-4 md:grid-cols-2 max-w-2xl">
      <div className="p-6 bg-[var(--background-primary)] rounded-lg border border-[var(--border-default)]">
        <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-2">
          Document.pdf
        </h3>
        <p className="text-sm text-[var(--text-secondary)] mb-4">
          Last modified: 2 hours ago • 2.4 MB
        </p>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" leftIcon={<Download size={14} />}>
            Download
          </Button>
          <Button variant="ghost" size="sm" leftIcon={<Share2 size={14} />}>
            Share
          </Button>
          <Button variant="ghost" size="sm" aria-label="Delete">
            <Trash2 size={14} />
          </Button>
        </div>
      </div>

      <div className="p-6 bg-[var(--background-primary)] rounded-lg border border-[var(--border-default)]">
        <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-2">
          Presentation.pptx
        </h3>
        <p className="text-sm text-[var(--text-secondary)] mb-4">
          Last modified: Yesterday • 5.1 MB
        </p>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" leftIcon={<Download size={14} />}>
            Download
          </Button>
          <Button variant="ghost" size="sm" leftIcon={<Share2 size={14} />}>
            Share
          </Button>
          <Button variant="ghost" size="sm" aria-label="Delete">
            <Trash2 size={14} />
          </Button>
        </div>
      </div>
    </div>
  ),
};

/**
 * 실제 사용 사례 - 모달 액션
 */
export const ModalActionsExample: Story = {
  render: () => (
    <div className="p-6 bg-[var(--background-primary)] rounded-lg border border-[var(--border-default)] max-w-md">
      <h2 className="text-xl font-bold text-[var(--text-primary)] mb-2">
        Delete Project
      </h2>
      <p className="text-sm text-[var(--text-secondary)] mb-6">
        Are you sure you want to delete this project? This action cannot be undone and all
        associated data will be permanently removed.
      </p>
      <div className="flex gap-3 justify-end">
        <Button variant="outline">Cancel</Button>
        <Button variant="primary" className="bg-[var(--color-error)] hover:bg-[var(--color-error-700)]">
          Delete Project
        </Button>
      </div>
    </div>
  ),
};

/**
 * 실제 사용 사례 - 툴바
 */
export const ToolbarExample: Story = {
  render: () => (
    <div className="p-4 bg-[var(--background-primary)] rounded-lg border border-[var(--border-default)]">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" leftIcon={<Plus size={14} />}>
            New
          </Button>
          <div className="w-px h-6 bg-[var(--border-default)]" />
          <Button variant="ghost" size="sm" aria-label="Edit">
            <Edit size={14} />
          </Button>
          <Button variant="ghost" size="sm" aria-label="Share">
            <Share2 size={14} />
          </Button>
          <Button variant="ghost" size="sm" aria-label="Delete">
            <Trash2 size={14} />
          </Button>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" leftIcon={<Download size={14} />}>
            Export
          </Button>
          <Button variant="primary" size="sm" leftIcon={<Save size={14} />}>
            Save
          </Button>
        </div>
      </div>
    </div>
  ),
};
