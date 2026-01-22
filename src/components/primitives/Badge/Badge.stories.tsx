import type { Meta, StoryObj } from "@storybook/react";
import { Badge } from "./Badge";
import { X, Check, AlertCircle, Info, Star, TrendingUp } from "lucide-react";

/**
 * ## Badge (배지)
 * 
 * 상태, 라벨, 카테고리 등을 표시하는 배지 컴포넌트입니다.
 * 
 * ### 주요 특징
 * - ✅ 디자인 토큰 기반 스타일링
 * - ✅ CVA를 통한 variant 관리
 * - ✅ 7가지 variant (default, primary, secondary, success, warning, error, outline)
 * - ✅ 3가지 size (sm, md, lg)
 * - ✅ 아이콘 및 dot 지원
 * - ✅ 제거 가능한 배지 지원
 * 
 * ### 사용 예시
 * ```tsx
 * <Badge variant="primary">New</Badge>
 * <Badge variant="success" dot>Active</Badge>
 * <Badge variant="error" rightElement={<X size={12} />}>Removable</Badge>
 * ```
 */
const meta = {
  title: "Primitives/Badge",
  component: Badge,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "상태, 라벨, 카테고리 등을 표시하는 배지 컴포넌트입니다. 디자인 토큰과 CVA를 사용하여 일관된 스타일을 제공합니다.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["default", "primary", "secondary", "success", "warning", "error", "outline"],
      description: "배지의 스타일 변형",
    },
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
      description: "배지의 크기",
    },
    dot: {
      control: "boolean",
      description: "점(dot) 표시 여부",
    },
  },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * 기본 배지입니다.
 */
export const Default: Story = {
  args: {
    children: "Badge",
    variant: "default",
    size: "md",
  },
};

/**
 * 주요 액션이나 새로운 기능을 강조하는 배지입니다.
 */
export const Primary: Story = {
  args: {
    children: "New Feature",
    variant: "primary",
  },
};

/**
 * 성공 상태를 나타내는 배지입니다.
 */
export const Success: Story = {
  args: {
    children: "Active",
    variant: "success",
  },
};

/**
 * 경고 상태를 나타내는 배지입니다.
 */
export const Warning: Story = {
  args: {
    children: "Pending",
    variant: "warning",
  },
};

/**
 * 에러나 중요한 상태를 나타내는 배지입니다.
 */
export const Error: Story = {
  args: {
    children: "Failed",
    variant: "error",
  },
};

/**
 * 점(dot)이 있는 배지입니다.
 * 실시간 상태나 알림을 표시할 때 유용합니다.
 */
export const WithDot: Story = {
  render: () => (
    <div className="flex items-center gap-3">
      <Badge variant="success" dot>
        Online
      </Badge>
      <Badge variant="warning" dot>
        Away
      </Badge>
      <Badge variant="error" dot>
        Offline
      </Badge>
    </div>
  ),
};

/**
 * 좌측 아이콘이 있는 배지입니다.
 * 시각적 의미를 강화할 때 사용합니다.
 */
export const WithLeftIcon: Story = {
  render: () => (
    <div className="flex flex-wrap gap-3">
      <Badge variant="primary" leftElement={<Star size={12} />}>
        Featured
      </Badge>
      <Badge variant="success" leftElement={<Check size={12} />}>
        Verified
      </Badge>
      <Badge variant="warning" leftElement={<AlertCircle size={12} />}>
        Warning
      </Badge>
      <Badge variant="error" leftElement={<Info size={12} />}>
        Critical
      </Badge>
      <Badge variant="default" leftElement={<TrendingUp size={12} />}>
        Trending
      </Badge>
    </div>
  ),
};

/**
 * 우측 아이콘이 있는 배지입니다.
 * 제거 가능한 배지를 만들 때 주로 사용합니다.
 */
export const WithRightIcon: Story = {
  render: () => {
    const handleRemove = (label: string) => {
      console.log(`Remove ${label}`);
    };

    return (
      <div className="flex flex-wrap gap-3">
        <Badge
          variant="primary"
          rightElement={
            <button
              onClick={() => handleRemove("Design")}
              className="hover:bg-white/20 rounded-full p-0.5 transition-colors"
              aria-label="Remove Design tag"
            >
              <X size={12} />
            </button>
          }
        >
          Design
        </Badge>
        <Badge
          variant="secondary"
          rightElement={
            <button
              onClick={() => handleRemove("Development")}
              className="hover:bg-black/10 rounded-full p-0.5 transition-colors"
              aria-label="Remove Development tag"
            >
              <X size={12} />
            </button>
          }
        >
          Development
        </Badge>
        <Badge
          variant="success"
          rightElement={
            <button
              onClick={() => handleRemove("Testing")}
              className="hover:bg-white/20 rounded-full p-0.5 transition-colors"
              aria-label="Remove Testing tag"
            >
              <X size={12} />
            </button>
          }
        >
          Testing
        </Badge>
      </div>
    );
  },
};

/**
 * 모든 variant를 한눈에 보여줍니다.
 */
export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-wrap gap-3">
      <Badge variant="default">Default</Badge>
      <Badge variant="primary">Primary</Badge>
      <Badge variant="secondary">Secondary</Badge>
      <Badge variant="success">Success</Badge>
      <Badge variant="warning">Warning</Badge>
      <Badge variant="error">Error</Badge>
      <Badge variant="outline">Outline</Badge>
    </div>
  ),
};

/**
 * 모든 크기를 한눈에 보여줍니다.
 */
export const AllSizes: Story = {
  render: () => (
    <div className="flex items-center gap-3">
      <Badge variant="primary" size="sm">
        Small
      </Badge>
      <Badge variant="primary" size="md">
        Medium
      </Badge>
      <Badge variant="primary" size="lg">
        Large
      </Badge>
    </div>
  ),
};

/**
 * 실제 사용 사례 - 사용자 프로필
 */
export const UserProfileExample: Story = {
  render: () => (
    <div className="flex flex-col gap-4 p-6 bg-[var(--background-primary)] rounded-lg border border-[var(--border-default)] max-w-md">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-full bg-[var(--color-primary-100)] flex items-center justify-center">
          <span className="text-[var(--color-primary-700)] font-semibold">JD</span>
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <h3 className="font-semibold text-[var(--text-primary)]">John Doe</h3>
            <Badge variant="success" dot size="sm">
              Online
            </Badge>
          </div>
          <p className="text-sm text-[var(--text-secondary)]">Product Designer</p>
        </div>
      </div>
      <div className="flex flex-wrap gap-2">
        <Badge variant="primary" size="sm" leftElement={<Star size={10} />}>
          Premium
        </Badge>
        <Badge variant="secondary" size="sm">
          Team Lead
        </Badge>
        <Badge variant="outline" size="sm">
          Mentor
        </Badge>
      </div>
    </div>
  ),
};

/**
 * 실제 사용 사례 - 이슈 트래커
 */
export const IssueTrackerExample: Story = {
  render: () => (
    <div className="flex flex-col gap-3 p-6 bg-[var(--background-primary)] rounded-lg border border-[var(--border-default)] max-w-md">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <h3 className="font-semibold text-[var(--text-primary)] mb-1">
            Fix login authentication bug
          </h3>
          <p className="text-sm text-[var(--text-secondary)] mb-3">
            Users are unable to login with their credentials
          </p>
          <div className="flex flex-wrap gap-2">
            <Badge variant="error" size="sm">
              Critical
            </Badge>
            <Badge variant="warning" size="sm">
              In Progress
            </Badge>
            <Badge variant="outline" size="sm">
              Backend
            </Badge>
            <Badge variant="outline" size="sm">
              Security
            </Badge>
          </div>
        </div>
      </div>
    </div>
  ),
};

/**
 * 실제 사용 사례 - 알림 센터
 */
export const NotificationExample: Story = {
  render: () => (
    <div className="flex flex-col gap-3 max-w-md">
      <div className="flex items-start gap-3 p-4 bg-[var(--background-primary)] rounded-lg border border-[var(--border-default)]">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-sm font-medium text-[var(--text-primary)]">
              New message from Sarah
            </span>
            <Badge variant="primary" size="sm">
              New
            </Badge>
          </div>
          <p className="text-sm text-[var(--text-secondary)]">
            Hey! I've reviewed your design proposal...
          </p>
        </div>
      </div>

      <div className="flex items-start gap-3 p-4 bg-[var(--background-primary)] rounded-lg border border-[var(--border-default)]">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-sm font-medium text-[var(--text-primary)]">
              Task assigned
            </span>
            <Badge variant="warning" size="sm">
              Action Required
            </Badge>
          </div>
          <p className="text-sm text-[var(--text-secondary)]">
            You have been assigned to "Update documentation"
          </p>
        </div>
      </div>

      <div className="flex items-start gap-3 p-4 bg-[var(--background-primary)] rounded-lg border border-[var(--border-default)]">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-sm font-medium text-[var(--text-primary)]">
              Build completed
            </span>
            <Badge variant="success" size="sm" leftElement={<Check size={10} />}>
              Success
            </Badge>
          </div>
          <p className="text-sm text-[var(--text-secondary)]">
            Production build finished in 2m 34s
          </p>
        </div>
      </div>
    </div>
  ),
};
