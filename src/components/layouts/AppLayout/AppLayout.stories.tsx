import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { AppLayout } from "./AppLayout";
import { Button } from "../../primitives";

/**
 * ## AppLayout (기본 앱 레이아웃)
 * 
 * Header, Main Content, Footer로 구성된 기본 앱 레이아웃입니다.
 * 
 * ### 주요 특징
 * - ✅ 3가지 헤더 위치 (sticky, static, fixed)
 * - ✅ 3가지 컨텐츠 너비 (full, container, narrow)
 * - ✅ 투명 헤더 옵션
 * - ✅ 반응형 지원
 * 
 * ### 사용 예시
 * ```tsx
 * <AppLayout
 *   header={<Header />}
 *   footer={<Footer />}
 * >
 *   <YourPageContent />
 * </AppLayout>
 * ```
 */
const meta: Meta<typeof AppLayout> = {
  title: "Layouts/AppLayout",
  component: AppLayout,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "기본 앱 레이아웃 구조를 제공합니다. Header, Main Content, Footer로 구성되며 다양한 레이아웃 옵션을 지원합니다.",
      },
    },
  },
  argTypes: {
    headerPosition: {
      control: "select",
      options: ["sticky", "static", "fixed"],
      description: "헤더 위치 설정",
    },
    maxWidth: {
      control: "select",
      options: ["full", "container", "narrow"],
      description: "컨텐츠 최대 너비",
    },
    transparentHeader: {
      control: "boolean",
      description: "헤더 배경 투명 여부",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * 기본 레이아웃입니다.
 * Sticky 헤더와 전체 너비 콘텐츠를 사용합니다.
 */
export const Default: Story = {
  args: {
    header: (
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <h1 className="text-xl font-bold">Logo</h1>
        <nav className="flex gap-4">
          <Button variant="ghost" size="sm">Home</Button>
          <Button variant="ghost" size="sm">About</Button>
          <Button variant="primary" size="sm">Sign In</Button>
        </nav>
      </div>
    ),
    footer: (
      <div className="container mx-auto px-4 py-8 text-center text-sm text-[var(--text-secondary)]">
        © 2026 Your Company. All rights reserved.
      </div>
    ),
    children: (
      <div className="container mx-auto px-4 py-16">
        <h1 className="text-4xl font-bold mb-4">Welcome to Your App</h1>
        <p className="text-[var(--text-secondary)] mb-8">
          This is the main content area. Add your page content here.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="p-6 bg-[var(--background-secondary)] rounded-lg border border-[var(--border-default)]"
            >
              <h3 className="text-lg font-semibold mb-2">Feature {i}</h3>
              <p className="text-[var(--text-secondary)]">
                Description of feature {i}
              </p>
            </div>
          ))}
        </div>
      </div>
    ),
  },
};

/**
 * Static 헤더를 사용하는 레이아웃입니다.
 * 헤더가 스크롤과 함께 움직입니다.
 */
export const StaticHeader: Story = {
  args: {
    ...Default.args,
    headerPosition: "static",
  },
};

/**
 * Fixed 헤더를 사용하는 레이아웃입니다.
 * 헤더가 항상 화면 상단에 고정됩니다.
 */
export const FixedHeader: Story = {
  args: {
    ...Default.args,
    headerPosition: "fixed",
  },
};

/**
 * 좁은 컨텐츠 너비를 사용하는 레이아웃입니다.
 * 블로그, 문서 등 읽기 콘텐츠에 적합합니다.
 */
export const NarrowContent: Story = {
  args: {
    ...Default.args,
    maxWidth: "narrow",
    children: (
      <div className="py-16">
        <article>
          <h1 className="text-4xl font-bold mb-4">Blog Post Title</h1>
          <p className="text-[var(--text-secondary)] mb-8">Published on Jan 22, 2026</p>
          <div className="prose prose-lg">
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod
              tempor incididunt ut labore et dolore magna aliqua.
            </p>
            <p>
              Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi
              ut aliquip ex ea commodo consequat.
            </p>
          </div>
        </article>
      </div>
    ),
  },
};

/**
 * 투명 헤더를 사용하는 레이아웃입니다.
 * Hero 섹션이나 이미지 배경에 적합합니다.
 */
export const TransparentHeader: Story = {
  args: {
    transparentHeader: true,
    header: (
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <h1 className="text-xl font-bold text-white">Logo</h1>
        <nav className="flex gap-4">
          <Button variant="ghost" size="sm" className="text-white hover:text-white/80">
            Home
          </Button>
          <Button variant="ghost" size="sm" className="text-white hover:text-white/80">
            About
          </Button>
        </nav>
      </div>
    ),
    children: (
      <div
        className="h-[600px] flex items-center justify-center text-white"
        style={{
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        }}
      >
        <div className="text-center">
          <h1 className="text-6xl font-bold mb-4">Hero Section</h1>
          <p className="text-xl mb-8">With transparent header</p>
          <Button variant="primary" size="lg">Get Started</Button>
        </div>
      </div>
    ),
  },
};

/**
 * 헤더와 푸터 없는 레이아웃입니다.
 */
export const WithoutHeaderFooter: Story = {
  args: {
    children: (
      <div className="container mx-auto px-4 py-16">
        <h1 className="text-4xl font-bold mb-4">Full Content Area</h1>
        <p className="text-[var(--text-secondary)]">
          This layout has no header or footer.
        </p>
      </div>
    ),
  },
};
