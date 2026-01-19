import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import type { CommonProps, CompoundComponent } from "@/types";

/**
 * Card Variants
 * 
 * Figma 디자인 시스템의 Card 컴포넌트 variants
 * - variant: 카드 스타일 (elevated, outlined, filled, ghost)
 * - padding: 카드 내부 여백 (none, sm, md, lg)
 * - interactive: 클릭 가능한 카드 여부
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

export interface CardProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cardVariants>,
    CommonProps {
  /**
   * 카드가 클릭 가능한 경우 호출될 함수
   */
  onCardClick?: () => void;
}

/**
 * Card Component
 * 
 * @description
 * Figma 디자인 시스템을 기반으로 한 카드 컴포넌트입니다.
 * Compound Component 패턴을 사용하여 Header, Body, Footer를 포함합니다.
 * 
 * @example
 * ```tsx
 * <Card variant="elevated" padding="md">
 *   <Card.Header>
 *     <h3>Card Title</h3>
 *   </Card.Header>
 *   <Card.Body>
 *     <p>Card content goes here</p>
 *   </Card.Body>
 *   <Card.Footer>
 *     <Button>Action</Button>
 *   </Card.Footer>
 * </Card>
 * 
 * <Card variant="outlined" interactive onCardClick={() => console.log('clicked')}>
 *   <Card.Body>Interactive Card</Card.Body>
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
 */
const cardImageVariants = cva([
  "w-full",
  "object-cover",
]);

export interface CardImageProps
  extends React.ImgHTMLAttributes<HTMLImageElement>,
    CommonProps {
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
