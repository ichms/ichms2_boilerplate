import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { EmptyState } from "./EmptyState";
import { Button } from "../../primitives";
import {
  Inbox,
  Search,
  FolderPlus,
  Package,
  Users,
  FileText,
  Bell,
  Heart,
  ShoppingCart,
  Calendar,
} from "lucide-react";

/**
 * ## EmptyState (빈 상태)
 * 
 * 데이터가 없거나 검색 결과가 없을 때 표시하는 컴포넌트입니다.
 * 
 * ### 주요 특징
 * - ✅ 3가지 크기 (sm, md, lg)
 * - ✅ 아이콘/이미지 지원
 * - ✅ 제목 + 설명
 * - ✅ 액션 버튼 (primary + secondary)
 * - ✅ 반응형 디자인
 * 
 * ### 사용 예시
 * ```tsx
 * <EmptyState
 *   icon={<Inbox />}
 *   title="데이터가 없습니다"
 *   description="새로운 항목을 추가해보세요"
 *   action={<Button>추가하기</Button>}
 * />
 * ```
 */
const meta: Meta<typeof EmptyState> = {
  title: "Compounds/EmptyState",
  component: EmptyState,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "데이터가 없거나 검색 결과가 없을 때 표시하는 컴포넌트입니다. 아이콘, 제목, 설명, 액션 버튼을 포함할 수 있습니다.",
      },
    },
  },
  argTypes: {
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
      description: "EmptyState 크기",
    },
  },
  decorators: [
    (Story) => (
      <div className="w-full max-w-2xl p-8 bg-[var(--background-secondary)] rounded-lg border border-[var(--border-default)]">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * 기본 EmptyState입니다.
 */
export const Default: Story = {
  args: {
    icon: <Inbox size={64} />,
    title: "데이터가 없습니다",
    description: "새로운 항목을 추가해보세요",
  },
};

/**
 * 액션 버튼이 있는 EmptyState입니다.
 */
export const WithAction: Story = {
  args: {
    icon: <FolderPlus size={64} />,
    title: "프로젝트가 없습니다",
    description: "첫 프로젝트를 생성하여 시작하세요",
    action: (
      <Button variant="primary" onClick={() => alert("프로젝트 생성!")}>
        프로젝트 생성
      </Button>
    ),
  },
};

/**
 * Primary와 Secondary 액션이 모두 있는 EmptyState입니다.
 */
export const WithSecondaryAction: Story = {
  args: {
    icon: <Search size={64} />,
    title: "검색 결과가 없습니다",
    description: "다른 키워드로 검색하거나 필터를 초기화해보세요",
    action: (
      <Button variant="primary" onClick={() => alert("필터 초기화")}>
        필터 초기화
      </Button>
    ),
    secondaryAction: (
      <Button variant="ghost" onClick={() => alert("도움말")}>
        도움말 보기
      </Button>
    ),
  },
};

/**
 * 작은 크기의 EmptyState입니다.
 * 사이드바나 작은 위젯에 적합합니다.
 */
export const Small: Story = {
  args: {
    size: "sm",
    icon: <Bell size={48} />,
    title: "알림이 없습니다",
    description: "새로운 알림이 도착하면 여기에 표시됩니다",
  },
};

/**
 * 큰 크기의 EmptyState입니다.
 * 전체 페이지 EmptyState에 적합합니다.
 */
export const Large: Story = {
  args: {
    size: "lg",
    icon: <Package size={96} />,
    title: "주문 내역이 없습니다",
    description: "첫 주문을 시작해보세요. 다양한 상품이 준비되어 있습니다.",
    action: (
      <Button variant="primary" size="lg" onClick={() => alert("쇼핑 시작")}>
        쇼핑 시작하기
      </Button>
    ),
  },
};

/**
 * 아이콘 없는 EmptyState입니다.
 */
export const WithoutIcon: Story = {
  args: {
    title: "데이터를 불러오는 중입니다",
    description: "잠시만 기다려주세요...",
  },
};

/**
 * 설명 없는 간단한 EmptyState입니다.
 */
export const WithoutDescription: Story = {
  args: {
    icon: <Inbox size={64} />,
    title: "데이터가 없습니다",
  },
};

/**
 * 실제 사용 예시 - 빈 받은편지함
 */
export const EmptyInboxExample: Story = {
  args: {
    icon: <Inbox size={64} />,
    title: "받은편지함이 비어있습니다",
    description: "모든 메일을 확인했습니다. 좋은 하루 보내세요!",
  },
};

/**
 * 실제 사용 예시 - 검색 결과 없음
 */
export const NoSearchResultsExample: Story = {
  args: {
    icon: <Search size={64} />,
    title: '"React"에 대한 검색 결과가 없습니다',
    description: "검색어를 다시 확인하거나 다른 키워드로 시도해보세요",
    action: (
      <Button variant="outline" onClick={() => alert("검색 초기화")}>
        검색 초기화
      </Button>
    ),
  },
};

/**
 * 실제 사용 예시 - 빈 팀 멤버
 */
export const EmptyTeamExample: Story = {
  args: {
    icon: <Users size={64} />,
    title: "팀 멤버가 없습니다",
    description: "팀원을 초대하여 함께 작업을 시작하세요",
    action: (
      <Button variant="primary" onClick={() => alert("팀원 초대")}>
        팀원 초대하기
      </Button>
    ),
    secondaryAction: (
      <Button variant="ghost" onClick={() => alert("나중에")}>
        나중에 하기
      </Button>
    ),
  },
};

/**
 * 실제 사용 예시 - 빈 문서 목록
 */
export const EmptyDocumentsExample: Story = {
  args: {
    icon: <FileText size={64} />,
    title: "문서가 없습니다",
    description: "첫 문서를 생성하거나 기존 문서를 가져오세요",
    action: (
      <Button variant="primary" onClick={() => alert("문서 생성")}>
        새 문서 생성
      </Button>
    ),
    secondaryAction: (
      <Button variant="outline" onClick={() => alert("문서 가져오기")}>
        문서 가져오기
      </Button>
    ),
  },
};

/**
 * 실제 사용 예시 - 빈 위시리스트
 */
export const EmptyWishlistExample: Story = {
  args: {
    icon: <Heart size={64} />,
    title: "위시리스트가 비어있습니다",
    description: "마음에 드는 상품을 저장해보세요",
    action: (
      <Button variant="primary" onClick={() => alert("쇼핑하기")}>
        쇼핑하러 가기
      </Button>
    ),
  },
};

/**
 * 실제 사용 예시 - 빈 장바구니
 */
export const EmptyCartExample: Story = {
  args: {
    icon: <ShoppingCart size={64} />,
    title: "장바구니가 비어있습니다",
    description: "상품을 담아 구매를 시작하세요",
    action: (
      <Button variant="primary" onClick={() => alert("쇼핑 계속하기")}>
        쇼핑 계속하기
      </Button>
    ),
  },
};

/**
 * 실제 사용 예시 - 빈 일정
 */
export const EmptyCalendarExample: Story = {
  args: {
    icon: <Calendar size={64} />,
    title: "예정된 일정이 없습니다",
    description: "새로운 이벤트나 미팅을 추가해보세요",
    action: (
      <Button variant="primary" onClick={() => alert("일정 추가")}>
        일정 추가하기
      </Button>
    ),
  },
};

/**
 * 전체 페이지 레이아웃에서의 사용 예시
 */
export const FullPageExample: Story = {
  args: {
    size: "lg",
    icon: <Package size={96} />,
    title: "아직 등록된 제품이 없습니다",
    description: "첫 번째 제품을 등록하여 판매를 시작하세요. 제품 등록은 몇 분이면 완료됩니다.",
    action: (
      <Button variant="primary" size="lg" onClick={() => alert("제품 등록")}>
        제품 등록하기
      </Button>
    ),
    secondaryAction: (
      <Button variant="outline" size="lg" onClick={() => alert("가이드 보기")}>
        가이드 보기
      </Button>
    ),
  },
  decorators: [
    (Story) => (
      <div className="w-full min-h-[600px] flex items-center justify-center p-8 bg-[var(--background-primary)]">
        <Story />
      </div>
    ),
  ],
  parameters: {
    layout: "fullscreen",
  },
};
