/**
 * Component Type Definitions
 * 
 * 컴포넌트에서 공통으로 사용하는 타입 정의
 */

import { type ComponentPropsWithoutRef, type ElementType } from "react";

/**
 * 다형성(Polymorphic) 컴포넌트 Props
 * 
 * @description
 * as prop을 통해 렌더링할 요소를 변경할 수 있는 컴포넌트 타입
 * 
 * @example
 * ```tsx
 * <Button as="a" href="/home">Link Button</Button>
 * <Button as="div">Div Button</Button>
 * ```
 */
export type PolymorphicProps<E extends ElementType = ElementType> = {
  as?: E;
} & ComponentPropsWithoutRef<E>;

/**
 * 공통 Size Variants
 */
export type Size = "sm" | "md" | "lg" | "xl";

/**
 * 공통 Variant Types
 */
export type Variant = "default" | "primary" | "secondary" | "outline" | "ghost" | "link";

/**
 * 공통 State Types
 */
export type ComponentState = "default" | "hover" | "focus" | "active" | "disabled" | "loading";

/**
 * 색상 Semantic Types
 */
export type ColorScheme = 
  | "primary" 
  | "secondary" 
  | "success" 
  | "warning" 
  | "error" 
  | "info"
  | "neutral";

/**
 * Spacing 타입 (4px 기반)
 */
export type Spacing = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 10 | 12 | 16 | 20 | 24;

/**
 * Border Radius 타입
 */
export type Radius = "none" | "sm" | "base" | "md" | "lg" | "xl" | "2xl" | "full";

/**
 * Responsive Breakpoint 타입
 */
export type Breakpoint = "mobile" | "tablet" | "desktop";

/**
 * 반응형 값 타입
 * 
 * @example
 * ```tsx
 * const size: ResponsiveValue<Size> = {
 *   mobile: "sm",
 *   tablet: "md",
 *   desktop: "lg"
 * };
 * ```
 */
export type ResponsiveValue<T> = T | Partial<Record<Breakpoint, T>>;

/**
 * Children Props with specific types
 */
export type ChildrenProps = {
  children: React.ReactNode;
};

/**
 * Optional Children Props
 */
export type OptionalChildrenProps = {
  children?: React.ReactNode;
};

/**
 * Class Name Props
 */
export type ClassNameProps = {
  className?: string;
};

/**
 * ID Props
 */
export type IdProps = {
  id?: string;
};

/**
 * Common Component Props
 * 모든 컴포넌트가 기본적으로 받는 props
 */
export type CommonProps = ClassNameProps & IdProps & OptionalChildrenProps;

/**
 * Loading State Props
 */
export type LoadingProps = {
  isLoading?: boolean;
  loadingText?: string;
};

/**
 * Disabled State Props
 */
export type DisabledProps = {
  disabled?: boolean;
};

/**
 * 접근성 관련 Props
 */
export type AccessibilityProps = {
  "aria-label"?: string;
  "aria-labelledby"?: string;
  "aria-describedby"?: string;
  "aria-hidden"?: boolean;
  role?: string;
};

/**
 * Data Attribute Props
 * 테스트나 추적을 위한 data-* 속성
 */
export type DataProps = {
  "data-testid"?: string;
  "data-tracking"?: string;
};

/**
 * Compound Component Helper
 * Compound Component 패턴을 위한 타입 헬퍼
 */
export type CompoundComponent<T, U extends Record<string, any>> = T & U;
