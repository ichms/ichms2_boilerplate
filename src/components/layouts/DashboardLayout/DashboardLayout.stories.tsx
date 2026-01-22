import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { DashboardLayout } from "./DashboardLayout";
import { Button, Badge, type BadgeProps } from "../../primitives";
import { Home, Users, Settings, BarChart, FileText, LogOut } from "lucide-react";

/**
 * ## DashboardLayout (대시보드 레이아웃)
 * 
 * Header, Sidebar, Main Content로 구성된 대시보드/관리자 레이아웃입니다.
 * 
 * ### 주요 특징
 * - ✅ 4가지 사이드바 너비 (sm, md, lg, xl)
 * - ✅ 좌측/우측 사이드바 지원
 * - ✅ 고정/스크롤 사이드바 옵션
 * - ✅ 4가지 컨텐츠 패딩 (none, sm, md, lg)
 * 
 * ### 사용 예시
 * ```tsx
 * <DashboardLayout 
 *   header={<Header />}
 *   sidebar={<Sidebar />}
 * >
 *   <YourDashboardContent />
 * </DashboardLayout>
 * ```
 */
const meta: Meta<typeof DashboardLayout> = {
  title: "Layouts/DashboardLayout",
  component: DashboardLayout,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "대시보드/관리자 페이지를 위한 레이아웃입니다. Header, Sidebar, Main Content로 구성되며 다양한 레이아웃 옵션을 지원합니다.",
      },
    },
  },
  argTypes: {
    sidebarWidth: {
      control: "select",
      options: ["sm", "md", "lg", "xl"],
      description: "사이드바 너비",
    },
    sidebarPosition: {
      control: "select",
      options: ["left", "right"],
      description: "사이드바 위치",
    },
    contentPadding: {
      control: "select",
      options: ["none", "sm", "md", "lg"],
      description: "메인 콘텐츠 패딩",
    },
    sidebarFixed: {
      control: "boolean",
      description: "사이드바 고정 여부",
    },
    headerFixed: {
      control: "boolean",
      description: "헤더 고정 여부",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Shared components
const DashboardHeader = () => (
  <div className="container mx-auto px-4 py-4 flex items-center justify-between">
    <h1 className="text-xl font-bold">Dashboard</h1>
    <div className="flex items-center gap-4">
      <Button variant="ghost" size="sm">
        <Settings size={18} />
      </Button>
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-full bg-[var(--color-primary)] flex items-center justify-center text-white text-sm font-semibold">
          JD
        </div>
      </div>
    </div>
  </div>
);

const DashboardSidebar = () => (
  <div className="p-4 space-y-2">
    <Button variant="ghost" fullWidth className="justify-start">
      <Home size={18} className="mr-2" />
      Dashboard
    </Button>
    <Button variant="ghost" fullWidth className="justify-start">
      <Users size={18} className="mr-2" />
      Users
    </Button>
    <Button variant="ghost" fullWidth className="justify-start">
      <BarChart size={18} className="mr-2" />
      Analytics
    </Button>
    <Button variant="ghost" fullWidth className="justify-start">
      <FileText size={18} className="mr-2" />
      Reports
    </Button>
    <div className="pt-4 mt-4 border-t border-[var(--border-default)]">
      <Button variant="ghost" fullWidth className="justify-start text-[var(--color-error)]">
        <LogOut size={18} className="mr-2" />
        Logout
      </Button>
    </div>
  </div>
);

const DashboardContent = () => (
  <div className="space-y-6">
    <div>
      <h2 className="text-2xl font-bold text-[var(--text-primary)] mb-2">
        Welcome back!
      </h2>
      <p className="text-[var(--text-secondary)]">
        Here&apos;s what&apos;s happening with your projects today.
      </p>
    </div>

    {/* Stats Grid */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {[
        { label: "Total Users", value: "2,543", change: "+12.5%", variant: "primary" },
        { label: "Active Now", value: "189", change: "+5.2%", variant: "success" },
        { label: "Revenue", value: "$12,345", change: "+8.1%", variant: "warning" },
      ].map((stat, i) => (
        <div
          key={i}
          className="p-6 bg-[var(--background-secondary)] rounded-lg border border-[var(--border-default)]"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-[var(--text-secondary)]">{stat.label}</span>
            <Badge variant={stat.variant as BadgeProps["variant"]} size="sm">
              {stat.change}
            </Badge>
          </div>
          <p className="text-3xl font-bold text-[var(--text-primary)]">
            {stat.value}
          </p>
        </div>
      ))}
    </div>

    {/* Recent Activity */}
    <div className="bg-[var(--background-secondary)] rounded-lg border border-[var(--border-default)] p-6">
      <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-4">
        Recent Activity
      </h3>
      <div className="space-y-4">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="flex items-center justify-between py-3 border-b border-[var(--border-default)] last:border-0"
          >
            <div>
              <p className="font-medium text-[var(--text-primary)]">
                New user registered
              </p>
              <p className="text-sm text-[var(--text-secondary)]">
                {i} hour{i > 1 ? "s" : ""} ago
              </p>
            </div>
            <Badge variant="success" size="sm">
              New
            </Badge>
          </div>
        ))}
      </div>
    </div>
  </div>
);

/**
 * 기본 대시보드 레이아웃입니다.
 */
export const Default: Story = {
  args: {
    header: <DashboardHeader />,
    sidebar: <DashboardSidebar />,
    children: <DashboardContent />,
  },
};

/**
 * 작은 사이드바를 사용하는 레이아웃입니다.
 * 아이콘 중심의 간결한 메뉴에 적합합니다.
 */
export const SmallSidebar: Story = {
  args: {
    ...Default.args,
    sidebarWidth: "sm",
    sidebar: (
      <div className="p-4 space-y-2 flex flex-col items-center">
        <Button variant="ghost" size="icon">
          <Home size={20} />
        </Button>
        <Button variant="ghost" size="icon">
          <Users size={20} />
        </Button>
        <Button variant="ghost" size="icon">
          <BarChart size={20} />
        </Button>
        <Button variant="ghost" size="icon">
          <FileText size={20} />
        </Button>
        <div className="pt-4 mt-4 border-t border-[var(--border-default)] w-full flex justify-center">
          <Button variant="ghost" size="icon" className="text-[var(--color-error)]">
            <LogOut size={20} />
          </Button>
        </div>
      </div>
    ),
  },
};

/**
 * 큰 사이드바를 사용하는 레이아웃입니다.
 * 복잡한 메뉴 구조에 적합합니다.
 */
export const LargeSidebar: Story = {
  args: {
    ...Default.args,
    sidebarWidth: "lg",
  },
};

/**
 * 우측 사이드바를 사용하는 레이아웃입니다.
 * 정보 패널이나 필터 등에 활용할 수 있습니다.
 */
export const RightSidebar: Story = {
  args: {
    header: <DashboardHeader />,
    sidebarPosition: "right",
    sidebarWidth: "sm",
    sidebar: (
      <div className="p-4 space-y-4">
        <div>
          <h3 className="text-sm font-semibold text-[var(--text-primary)] mb-2">
            Quick Info
          </h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-[var(--text-secondary)]">Status:</span>
              <Badge variant="success" size="sm">Active</Badge>
            </div>
            <div className="flex justify-between">
              <span className="text-[var(--text-secondary)]">Tasks:</span>
              <span className="font-medium">12</span>
            </div>
          </div>
        </div>
      </div>
    ),
    children: <DashboardContent />,
  },
};

/**
 * 패딩이 없는 레이아웃입니다.
 * 차트나 맵 등 전체 화면을 사용하는 콘텐츠에 적합합니다.
 */
export const NoPadding: Story = {
  args: {
    ...Default.args,
    contentPadding: "none",
    children: (
      <div className="h-[600px] bg-gradient-to-br from-[var(--color-primary-100)] to-[var(--color-primary-200)] flex items-center justify-center">
        <p className="text-2xl font-bold text-[var(--color-primary-700)]">
          Full Screen Chart Area
        </p>
      </div>
    ),
  },
};

/**
 * 스크롤 가능한 사이드바를 사용하는 레이아웃입니다.
 */
export const ScrollableSidebar: Story = {
  args: {
    ...Default.args,
    sidebarFixed: false,
    sidebar: (
      <div className="p-4 space-y-2">
        {[...Array(20)].map((_, i) => (
          <Button key={i} variant="ghost" fullWidth className="justify-start">
            Menu Item {i + 1}
          </Button>
        ))}
      </div>
    ),
  },
};

/**
 * 헤더 없는 레이아웃입니다.
 */
export const WithoutHeader: Story = {
  args: {
    sidebar: <DashboardSidebar />,
    children: <DashboardContent />,
  },
};

/**
 * 사이드바 없는 레이아웃입니다.
 */
export const WithoutSidebar: Story = {
  args: {
    header: <DashboardHeader />,
    children: <DashboardContent />,
  },
};
