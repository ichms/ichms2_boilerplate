import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import type { CommonProps, CompoundComponent } from "@/types";

/**
 * Card Variants
 * 
 * Figma 디자인 시스템의 Card 컴포넌트 variants
 * 
 * @description
 * CVA(Class Variance Authority)를 사용하여 카드의 다양한 스타일을 관리합니다.
 * 모든 스타일은 디자인 토큰(CSS Variables)을 기반으로 구성되어 일관성을 유지합니다.
 * shadcn/ui의 기본 구조를 유지하면서 프로젝트의 디자인 시스템을 적용했습니다.
 * 
 * @variants
 * - **variant**: 카드 스타일 변형
 *   - `elevated`: 그림자가 있는 부각된 카드 (기본값)
 *   - `outlined`: 테두리로 구분된 카드
 *   - `filled`: 배경색으로 구분된 카드
 *   - `ghost`: 투명한 카드 (최소한의 스타일)
 * 
 * - **padding**: 카드 내부 여백
 *   - `none`: 여백 없음 (0px, 커스텀 레이아웃용)
 *   - `sm`: 작은 여백 (12px)
 *   - `md`: 중간 여백 (16px, 기본값)
 *   - `lg`: 큰 여백 (24px)
 * 
 * - **interactive**: 클릭 가능한 카드 여부
 *   - `true`: 호버 효과, 클릭 가능, 키보드 네비게이션
 *   - `false`: 정적 카드 (기본값)
 */
const cardVariants = cva(
  [
    // Base styles
    "rounded-[var(--radius-lg)]",
    "transition-all duration-200",
    "overflow-hidden",
  ],
  {
    variants: {
      variant: {
        elevated: [
          "bg-[var(--background-primary)]",
          "shadow-md",
          "border border-[var(--border-default)]",
        ],
        outlined: [
          "bg-[var(--background-primary)]",
          "border-2 border-[var(--border-default)]",
        ],
        filled: [
          "bg-[var(--background-secondary)]",
          "border border-[var(--border-subtle)]",
        ],
        ghost: [
          "bg-transparent",
        ],
      },
      padding: {
        none: "p-0",
        sm: "p-3",
        md: "p-4",
        lg: "p-6",
      },
      interactive: {
        true: [
          "cursor-pointer",
          "hover:shadow-lg hover:border-[var(--border-hover)]",
          "active:scale-[0.98]",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--color-primary-500)]",
        ],
        false: "",
      },
    },
    defaultVariants: {
      variant: "elevated",
      padding: "md",
      interactive: false,
    },
  }
);

/**
 * Card Component Props
 * 
 * @interface CardProps
 * @extends {React.HTMLAttributes<HTMLDivElement>}
 * @extends {VariantProps<typeof cardVariants>}
 */
export interface CardProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cardVariants>,
    CommonProps {
  /**
   * 카드가 클릭 가능한 경우 호출될 함수
   * interactive가 true일 때만 작동합니다.
   * 
   * @example
   * ```tsx
   * <Card 
   *   interactive 
   *   onCardClick={() => navigate('/details')}
   * >
   *   Click me
   * </Card>
   * ```
   */
  onCardClick?: () => void;
}

/**
 * Card Component
 * 
 * @description
 * Figma 디자인 시스템과 shadcn/ui를 결합한 카드 컴포넌트입니다.
 * Compound Component 패턴을 사용하여 Header, Title, Description, Body, Footer, Image를
 * 조합하여 다양한 카드 레이아웃을 구성할 수 있습니다.
 * 
 * ### 주요 특징
 * - ✅ 디자인 토큰 기반 스타일링
 * - ✅ 4가지 variant (elevated, outlined, filled, ghost)
 * - ✅ 4가지 padding (none, sm, md, lg)
 * - ✅ 클릭 가능한 카드 지원 (interactive)
 * - ✅ Compound Component 패턴
 * - ✅ 이미지 지원 (aspect ratio 옵션)
 * - ✅ 완벽한 접근성 (키보드 네비게이션)
 * 
 * @example
 * **기본 카드**
 * ```tsx
 * <Card variant="elevated" padding="md">
 *   <Card.Header>
 *     <Card.Title>Card Title</Card.Title>
 *     <Card.Description>Card description</Card.Description>
 *   </Card.Header>
 *   <Card.Body>
 *     <p>Card content goes here</p>
 *   </Card.Body>
 *   <Card.Footer>
 *     <Button>Action</Button>
 *   </Card.Footer>
 * </Card>
 * ```
 * 
 * @example
 * **클릭 가능한 카드**
 * ```tsx
 * <Card 
 *   variant="outlined" 
 *   interactive 
 *   onCardClick={() => navigate('/details')}
 * >
 *   <Card.Body>Interactive Card</Card.Body>
 * </Card>
 * ```
 * 
 * @example
 * **이미지가 있는 카드**
 * ```tsx
 * <Card variant="elevated" padding="none">
 *   <Card.Image 
 *     src="/image.jpg" 
 *     alt="Image" 
 *     aspectRatio="video" 
 *   />
 *   <div className="p-6">
 *     <Card.Header>
 *       <Card.Title>Title</Card.Title>
 *     </Card.Header>
 *     <Card.Body>Content</Card.Body>
 *   </div>
 * </Card>
 * ```
 */
const CardRoot = React.forwardRef<HTMLDivElement, CardProps>(
  (
    {
      className,
      variant,
      padding,
      interactive,
      onCardClick,
      children,
      onClick,
      ...props
    },
    ref
  ) => {
    const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
      if (interactive && onCardClick) {
        onCardClick();
      }
      onClick?.(e);
    };

    return (
      <div
        ref={ref}
        className={cn(cardVariants({ variant, padding, interactive }), className)}
        onClick={handleClick}
        role={interactive ? "button" : undefined}
        tabIndex={interactive ? 0 : undefined}
        onKeyDown={(e) => {
          if (interactive && (e.key === "Enter" || e.key === " ")) {
            e.preventDefault();
            onCardClick?.();
          }
        }}
        {...props}
      >
        {children}
      </div>
    );
  }
);

CardRoot.displayName = "Card";

/**
 * Card Header Component
 * 
 * @description
 * 카드의 헤더 영역을 감싸는 컴포넌트입니다.
 * 주로 Title과 Description을 포함합니다.
 * 
 * @example
 * ```tsx
 * <Card.Header>
 *   <Card.Title>Title</Card.Title>
 *   <Card.Description>Description</Card.Description>
 * </Card.Header>
 * ```
 */
const cardHeaderVariants = cva([
  "flex flex-col gap-1.5",
]);

export interface CardHeaderProps
  extends React.HTMLAttributes<HTMLDivElement>,
    CommonProps {}

const CardHeader = React.forwardRef<HTMLDivElement, CardHeaderProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(cardHeaderVariants(), className)}
        {...props}
      >
        {children}
      </div>
    );
  }
);

CardHeader.displayName = "CardHeader";

/**
 * Card Title Component
 * 
 * @description
 * 카드의 제목을 표시하는 컴포넌트입니다.
 * h3 태그를 사용하며 시멘틱 마크업을 제공합니다.
 * 
 * @example
 * ```tsx
 * <Card.Title>Card Title</Card.Title>
 * ```
 */
const cardTitleVariants = cva([
  "text-lg font-semibold",
  "text-[var(--text-primary)]",
  "leading-none tracking-tight",
]);

export interface CardTitleProps
  extends React.HTMLAttributes<HTMLHeadingElement>,
    CommonProps {}

const CardTitle = React.forwardRef<HTMLHeadingElement, CardTitleProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <h3
        ref={ref}
        className={cn(cardTitleVariants(), className)}
        {...props}
      >
        {children}
      </h3>
    );
  }
);

CardTitle.displayName = "CardTitle";

/**
 * Card Description Component
 * 
 * @description
 * 카드의 부가 설명을 표시하는 컴포넌트입니다.
 * 제목 아래 작은 텍스트로 표시됩니다.
 * 
 * @example
 * ```tsx
 * <Card.Description>
 *   This is a card description
 * </Card.Description>
 * ```
 */
const cardDescriptionVariants = cva([
  "text-sm",
  "text-[var(--text-secondary)]",
]);

export interface CardDescriptionProps
  extends React.HTMLAttributes<HTMLParagraphElement>,
    CommonProps {}

const CardDescription = React.forwardRef<HTMLParagraphElement, CardDescriptionProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <p
        ref={ref}
        className={cn(cardDescriptionVariants(), className)}
        {...props}
      >
        {children}
      </p>
    );
  }
);

CardDescription.displayName = "CardDescription";

/**
 * Card Body Component
 * 
 * @description
 * 카드의 주요 컨텐츠 영역입니다.
 * flex-1을 사용하여 남은 공간을 모두 차지합니다.
 * shadcn의 CardContent에 해당합니다.
 * 
 * @example
 * ```tsx
 * <Card.Body>
 *   <p>Main content goes here</p>
 * </Card.Body>
 * ```
 */
const cardBodyVariants = cva([
  "flex-1",
]);

export interface CardBodyProps
  extends React.HTMLAttributes<HTMLDivElement>,
    CommonProps {}

const CardBody = React.forwardRef<HTMLDivElement, CardBodyProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(cardBodyVariants(), className)}
        {...props}
      >
        {children}
      </div>
    );
  }
);

CardBody.displayName = "CardBody";

/**
 * Card Footer Component
 * 
 * @description
 * 카드의 하단 영역으로 주로 액션 버튼을 배치합니다.
 * 
 * @example
 * ```tsx
 * <Card.Footer>
 *   <Button variant="outline">Cancel</Button>
 *   <Button variant="primary">Confirm</Button>
 * </Card.Footer>
 * ```
 */
const cardFooterVariants = cva([
  "flex items-center gap-2",
  "pt-4",
]);

export interface CardFooterProps
  extends React.HTMLAttributes<HTMLDivElement>,
    CommonProps {}

const CardFooter = React.forwardRef<HTMLDivElement, CardFooterProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(cardFooterVariants(), className)}
        {...props}
      >
        {children}
      </div>
    );
  }
);

CardFooter.displayName = "CardFooter";

/**
 * Card Image Component
 * 
 * @description
 * 카드에 이미지를 표시하는 컴포넌트입니다.
 * aspect ratio를 지정하여 이미지 비율을 제어할 수 있습니다.
 * 
 * @example
 * ```tsx
 * <Card.Image 
 *   src="/image.jpg" 
 *   alt="Description" 
 *   aspectRatio="video" 
 * />
 * ```
 */
const cardImageVariants = cva([
  "w-full",
  "object-cover",
]);

export interface CardImageProps
  extends React.ImgHTMLAttributes<HTMLImageElement>,
    CommonProps {
  /**
   * 이미지의 가로세로 비율
   * 
   * @default "video"
   * 
   * - `video`: 16:9 비율
   * - `square`: 1:1 정사각형
   * - `portrait`: 3:4 세로 비율
   */
  aspectRatio?: "video" | "square" | "portrait";
}

const CardImage = React.forwardRef<HTMLImageElement, CardImageProps>(
  ({ className, aspectRatio = "video", ...props }, ref) => {
    const aspectRatioClass = {
      video: "aspect-video",
      square: "aspect-square",
      portrait: "aspect-[3/4]",
    }[aspectRatio];

    return (
      <img
        ref={ref}
        className={cn(cardImageVariants(), aspectRatioClass, className)}
        {...props}
      />
    );
  }
);

CardImage.displayName = "CardImage";

/**
 * Export as Compound Component
 * 
 * @description
 * Card 컴포넌트와 모든 서브 컴포넌트를 하나의 네임스페이스로 export합니다.
 * 이를 통해 Card.Header, Card.Title 등의 형태로 사용할 수 있습니다.
 */
export const Card = CardRoot as CompoundComponent<
  typeof CardRoot,
  {
    Header: typeof CardHeader;
    Title: typeof CardTitle;
    Description: typeof CardDescription;
    Body: typeof CardBody;
    Footer: typeof CardFooter;
    Image: typeof CardImage;
  }
>;

Card.Header = CardHeader;
Card.Title = CardTitle;
Card.Description = CardDescription;
Card.Body = CardBody;
Card.Footer = CardFooter;
Card.Image = CardImage;

export { cardVariants };
