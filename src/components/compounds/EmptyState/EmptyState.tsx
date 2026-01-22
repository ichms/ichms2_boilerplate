import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { Button } from "@/components/primitives";

/**
 * EmptyState Variants
 * 
 * @description
 * CVA(Class Variance Authority)를 사용하여 EmptyState의 다양한 스타일을 관리합니다.
 * 모든 스타일은 디자인 토큰(CSS Variables)을 기반으로 구성되어 일관성을 유지합니다.
 * 
 * @variants
 * - **size**: EmptyState 크기
 *   - `sm`: 작은 크기 (사이드바, 작은 위젯용)
 *   - `md`: 중간 크기 (기본값)
 *   - `lg`: 큰 크기 (전체 페이지용)
 */
const emptyStateVariants = cva(
  [
    "flex flex-col items-center justify-center text-center",
    "p-6",
  ],
  {
    variants: {
      size: {
        sm: "gap-2",
        md: "gap-4",
        lg: "gap-6",
      },
    },
    defaultVariants: {
      size: "md",
    },
  }
);

const emptyStateIconVariants = cva(
  [
    "text-[var(--text-tertiary)]",
    "mb-2",
  ],
  {
    variants: {
      size: {
        sm: "w-12 h-12",
        md: "w-16 h-16",
        lg: "w-24 h-24",
      },
    },
    defaultVariants: {
      size: "md",
    },
  }
);

const emptyStateTitleVariants = cva(
  [
    "font-semibold text-[var(--text-primary)]",
  ],
  {
    variants: {
      size: {
        sm: "text-sm",
        md: "text-lg",
        lg: "text-2xl",
      },
    },
    defaultVariants: {
      size: "md",
    },
  }
);

const emptyStateDescriptionVariants = cva(
  [
    "text-[var(--text-secondary)]",
    "max-w-md",
  ],
  {
    variants: {
      size: {
        sm: "text-xs",
        md: "text-sm",
        lg: "text-base",
      },
    },
    defaultVariants: {
      size: "md",
    },
  }
);

/**
 * EmptyState Component Props
 * 
 * @interface EmptyStateProps
 */
export interface EmptyStateProps extends VariantProps<typeof emptyStateVariants> {
  /**
   * 아이콘 또는 이미지
   * SVG 아이콘이나 이미지를 표시합니다.
   * 
   * @example
   * ```tsx
   * import { Inbox } from "lucide-react";
   * 
   * <EmptyState
   *   icon={<Inbox />}
   *   title="데이터가 없습니다"
   * />
   * ```
   */
  icon?: React.ReactNode;
  
  /**
   * 제목
   * 짧고 명확한 메시지를 표시합니다.
   * 
   * @example
   * ```tsx
   * <EmptyState title="검색 결과가 없습니다" />
   * ```
   */
  title: string;
  
  /**
   * 설명
   * 추가 정보나 해결 방법을 안내합니다.
   * 
   * @example
   * ```tsx
   * <EmptyState
   *   title="데이터가 없습니다"
   *   description="새로운 항목을 추가하거나 필터를 변경해보세요"
   * />
   * ```
   */
  description?: string;
  
  /**
   * 액션 버튼
   * 사용자가 취할 수 있는 행동을 제공합니다.
   * 
   * @example
   * ```tsx
   * <EmptyState
   *   title="프로젝트가 없습니다"
   *   action={
   *     <Button variant="primary" onClick={handleCreate}>
   *       프로젝트 생성
   *     </Button>
   *   }
   * />
   * ```
   */
  action?: React.ReactNode;
  
  /**
   * 보조 액션 버튼
   * 추가적인 행동 옵션을 제공합니다.
   * 
   * @example
   * ```tsx
   * <EmptyState
   *   title="검색 결과가 없습니다"
   *   action={<Button>필터 초기화</Button>}
   *   secondaryAction={<Button variant="ghost">도움말 보기</Button>}
   * />
   * ```
   */
  secondaryAction?: React.ReactNode;
  
  /**
   * 추가 className
   */
  className?: string;
}

/**
 * EmptyState Component
 * 
 * @description
 * 데이터가 없거나 검색 결과가 없을 때 표시하는 컴포넌트입니다.
 * 아이콘, 제목, 설명, 액션 버튼을 포함할 수 있습니다.
 * 
 * ### 주요 특징
 * - ✅ 디자인 토큰 기반 스타일링
 * - ✅ 3가지 크기 (sm, md, lg)
 * - ✅ 아이콘/이미지 지원
 * - ✅ 제목 + 설명
 * - ✅ 액션 버튼 (primary + secondary)
 * - ✅ 반응형 디자인
 * - ✅ 접근성 지원
 * 
 * @example
 * **기본 사용**
 * ```tsx
 * import { Inbox } from "lucide-react";
 * 
 * <EmptyState
 *   icon={<Inbox />}
 *   title="데이터가 없습니다"
 *   description="새로운 항목을 추가해보세요"
 * />
 * ```
 * 
 * @example
 * **액션 버튼 포함**
 * ```tsx
 * <EmptyState
 *   icon={<FolderPlus />}
 *   title="프로젝트가 없습니다"
 *   description="첫 프로젝트를 생성하여 시작하세요"
 *   action={
 *     <Button variant="primary" onClick={handleCreate}>
 *       프로젝트 생성
 *     </Button>
 *   }
 * />
 * ```
 * 
 * @example
 * **검색 결과 없음**
 * ```tsx
 * <EmptyState
 *   icon={<Search />}
 *   title="검색 결과가 없습니다"
 *   description="다른 키워드로 검색해보세요"
 *   action={
 *     <Button variant="outline" onClick={handleReset}>
 *       검색 초기화
 *     </Button>
 *   }
 * />
 * ```
 * 
 * @example
 * **보조 액션 포함**
 * ```tsx
 * <EmptyState
 *   icon={<FileQuestion />}
 *   title="필터 조건에 맞는 항목이 없습니다"
 *   description="필터를 변경하거나 초기화해보세요"
 *   action={
 *     <Button variant="primary" onClick={resetFilters}>
 *       필터 초기화
 *     </Button>
 *   }
 *   secondaryAction={
 *     <Button variant="ghost" onClick={openHelp}>
 *       도움말 보기
 *     </Button>
 *   }
 * />
 * ```
 * 
 * @example
 * **작은 크기 (위젯용)**
 * ```tsx
 * <EmptyState
 *   size="sm"
 *   icon={<Bell />}
 *   title="알림이 없습니다"
 * />
 * ```
 * 
 * @example
 * **큰 크기 (전체 페이지용)**
 * ```tsx
 * <EmptyState
 *   size="lg"
 *   icon={<Package />}
 *   title="주문 내역이 없습니다"
 *   description="첫 주문을 시작해보세요"
 *   action={
 *     <Button variant="primary" size="lg">
 *       쇼핑 시작하기
 *     </Button>
 *   }
 * />
 * ```
 */
export const EmptyState = ({
  icon,
  title,
  description,
  action,
  secondaryAction,
  size,
  className,
}: EmptyStateProps) => {
  return (
    <div
      className={cn(emptyStateVariants({ size }), className)}
      role="status"
      aria-label={title}
    >
      {/* Icon */}
      {icon && (
        <div className={cn(emptyStateIconVariants({ size }))}>
          {icon}
        </div>
      )}

      {/* Content */}
      <div className="space-y-2">
        {/* Title */}
        <h3 className={cn(emptyStateTitleVariants({ size }))}>
          {title}
        </h3>

        {/* Description */}
        {description && (
          <p className={cn(emptyStateDescriptionVariants({ size }))}>
            {description}
          </p>
        )}
      </div>

      {/* Actions */}
      {(action || secondaryAction) && (
        <div className="flex flex-wrap items-center justify-center gap-3">
          {action}
          {secondaryAction}
        </div>
      )}
    </div>
  );
};

EmptyState.displayName = "EmptyState";
