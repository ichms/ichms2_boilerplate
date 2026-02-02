# 디자인 시스템 가이드

## 개요

이 프로젝트는 **Figma 디자인 시스템 사상**을 기반으로 구축되었습니다.
Next.js 16+ (App Router), Tailwind CSS v4+, shadcn/ui를 사용하여 일관성 있고 확장 가능한 컴포넌트 시스템을 제공합니다.

## 기술 스택

| 구분 | 스택 |
|------|------|
| Framework | Next.js 16+ (App Router) |
| Styling | Tailwind CSS v4+ |
| UI Library | shadcn/ui (Base) |
| Component Variants | class-variance-authority (CVA) |
| 배포 형태 | WebView |

## 디렉토리 구조

```
src/
├── app/                    # Next.js App Router
│   ├── globals.css        # 디자인 토큰 & 전역 스타일
│   ├── layout.tsx
│   └── page.tsx
├── components/            # 컴포넌트 (Atomic Design)
│   ├── primitives/       # Atoms (Button, Input, Badge 등)
│   ├── compounds/        # Molecules (SearchBar, Card 등)
│   ├── patterns/         # Organisms (Header, Navigation 등)
│   └── layouts/          # Templates (AppLayout 등)
├── lib/
│   └── utils/            # 유틸리티 함수 (cn 등)
├── types/                # TypeScript 타입 정의
├── hooks/                # 커스텀 훅
└── stories/              # Storybook 스토리
```

## 디자인 토큰

### 색상 토큰

#### Primitive Colors (원시값)
- Gray Scale: `--color-gray-{50-950}`
- Primary: `--color-primary-{50-950}`
- Success: `--color-success-{50-900}`
- Warning: `--color-warning-{50-900}`
- Error: `--color-error-{50-900}`

#### Semantic Colors (의미값)
```css
/* Background */
--background-primary
--background-secondary
--background-tertiary
--background-hover
--background-active
--background-disabled

/* Text */
--text-primary
--text-secondary
--text-tertiary
--text-disabled
--text-inverse
--text-link
--text-link-hover

/* Border */
--border-default
--border-hover
--border-focus
--border-error
--border-disabled

/* Icon */
--icon-primary
--icon-secondary
--icon-tertiary
--icon-inverse
--icon-disabled
```

### 타이포그래피 토큰

```css
/* Font Size */
--font-size-xs: 12px
--font-size-sm: 14px
--font-size-base: 16px
--font-size-lg: 18px
--font-size-xl: 20px
--font-size-2xl: 24px
--font-size-3xl: 30px
--font-size-4xl: 36px

/* Font Weight */
--font-weight-normal: 400
--font-weight-medium: 500
--font-weight-semibold: 600
--font-weight-bold: 700

/* Line Height */
--line-height-tight: 1.25
--line-height-normal: 1.5
--line-height-relaxed: 1.625
```

### 스페이싱 토큰 (4px 기반)

```css
--spacing-0: 0
--spacing-1: 4px
--spacing-2: 8px
--spacing-3: 12px
--spacing-4: 16px
--spacing-5: 20px
--spacing-6: 24px
--spacing-8: 32px
--spacing-10: 40px
--spacing-12: 48px
--spacing-16: 64px
--spacing-20: 80px
--spacing-24: 96px
```

### Border Radius 토큰

```css
--radius-none: 0
--radius-sm: 2px
--radius-base: 4px
--radius-md: 6px
--radius-lg: 8px
--radius-xl: 12px
--radius-2xl: 16px
--radius-full: 9999px
```

## 반응형 Breakpoints

```css
/* Mobile First */
--breakpoint-sm: 375px   /* Mobile (기준) */
--breakpoint-md: 768px   /* Tablet */
--breakpoint-lg: 1024px  /* Desktop (WebView 최대) */
```

### Tailwind 반응형 클래스 사용

```tsx
// Mobile First 접근
className="text-sm md:text-base lg:text-lg"

// 모바일: 12px
// 태블릿 이상: 16px
// 데스크톱 이상: 18px
```

## 컴포넌트 작성 가이드

### 1. 기본 구조

```tsx
import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@ichms/design-system";

// 1. Variants 정의
const componentVariants = cva("base-classes", {
  variants: {
    variant: {
      default: "default-classes",
      primary: "primary-classes",
    },
    size: {
      sm: "sm-classes",
      md: "md-classes",
      lg: "lg-classes",
    },
  },
  defaultVariants: {
    variant: "default",
    size: "md",
  },
});

// 2. Props 타입 정의
export interface ComponentProps
  extends React.ComponentPropsWithoutRef<"element">,
    VariantProps<typeof componentVariants> {
  // 추가 props
}

// 3. 컴포넌트 구현
export const Component = React.forwardRef<HTMLElement, ComponentProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <element
        ref={ref}
        className={cn(componentVariants({ variant, size }), className)}
        {...props}
      />
    );
  }
);

Component.displayName = "Component";
```

### 2. 네이밍 컨벤션

#### 파일 & 컴포넌트
- 파일명: `PascalCase` (예: `Button.tsx`, `SearchBar.tsx`)
- 컴포넌트명: `PascalCase` (예: `Button`, `SearchBar`)
- Props 타입: `[ComponentName]Props` (예: `ButtonProps`)

#### 디렉토리 구조
```
Component/
├── Component.tsx         # 컴포넌트 구현
├── Component.stories.tsx # Storybook 스토리
└── index.ts             # Export
```

### 3. 필수 Variants

모든 컴포넌트는 최소한 다음을 고려해야 합니다:

- **variant**: 스타일 변형 (default, primary, secondary, outline, ghost 등)
- **size**: 크기 (sm, md, lg)
- **state**: 상태 (default, hover, focus, active, disabled, loading)

### 4. 접근성 (A11y)

```tsx
// ✅ 올바른 예
<button
  aria-label="Close dialog"
  aria-disabled={disabled}
  aria-busy={isLoading}
>
  {children}
</button>

// ✅ 에러 메시지 연결
<input
  aria-invalid={hasError}
  aria-describedby={errorId}
/>
<p id={errorId} role="alert">{error}</p>

// ✅ 필수 입력 표시
<label htmlFor="email">
  Email <span aria-label="required">*</span>
</label>
```

### 5. 유틸리티 함수 사용

#### cn (Class Name 병합)

```tsx
import { cn } from "@ichms/design-system";

// Tailwind 클래스 충돌 해결
cn("px-4 py-2", "px-6") // "py-2 px-6"

// 조건부 클래스
cn(
  "base-class",
  isActive && "active-class",
  disabled && "disabled-class"
)

// Variants + Custom 클래스
className={cn(componentVariants({ variant, size }), className)}
```

## 이미 구현된 컴포넌트

### Button
```tsx
import { Button } from "@ichms/design-system";

<Button variant="primary" size="md">
  Click me
</Button>

<Button variant="outline" leftIcon={<Icon />}>
  With Icon
</Button>

<Button isLoading loadingText="Processing...">
  Submit
</Button>
```

**Variants:**
- variant: `default`, `primary`, `secondary`, `outline`, `ghost`, `link`
- size: `sm`, `md`, `lg`

### Input
```tsx
import { Input } from "@ichms/design-system";

<Input
  label="Email"
  type="email"
  required
  placeholder="email@example.com"
/>

<Input
  error="This field is required"
  leftElement={<Icon />}
/>
```

**Props:**
- label, error, helperText
- leftElement, rightElement
- size: `sm`, `md`, `lg`

### Badge
```tsx
import { Badge } from "@ichms/design-system";

<Badge variant="primary">New</Badge>

<Badge variant="success" dot>
  Active
</Badge>
```

**Variants:**
- variant: `default`, `primary`, `secondary`, `success`, `warning`, `error`, `outline`
- size: `sm`, `md`, `lg`

## Storybook

### 스토리 작성

```tsx
import type { Meta, StoryObj } from "@storybook/react";
import { Component } from "./Component";

const meta = {
  title: "Primitives/Component",
  component: Component,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["default", "primary"],
    },
  },
} satisfies Meta<typeof Component>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    variant: "default",
  },
};
```

### Storybook 실행

```bash
npm run storybook
```

## 다크 모드

다크 모드는 `prefers-color-scheme: dark` 미디어 쿼리를 통해 자동으로 적용됩니다.

```css
/* globals.css에 이미 정의됨 */
@media (prefers-color-scheme: dark) {
  :root {
    --background-primary: var(--color-gray-950);
    --text-primary: var(--color-gray-50);
    /* ... */
  }
}
```

## shadcn/ui 컴포넌트 추가

```bash
npx shadcn@latest add [component-name]
```

설정 파일: `components.json`

```json
{
  "aliases": {
    "components": "@/components",
    "utils": "@/lib/utils",
    "ui": "@/components/primitives"
  }
}
```

## 개발 워크플로우

### 1. 새 컴포넌트 작성 시

1. Figma 디자인 확인
   - Auto Layout 구조 파악
   - Variants 확인
   - 토큰 값 확인

2. 컴포넌트 디렉토리 생성
   ```
   components/primitives/NewComponent/
   ├── NewComponent.tsx
   ├── NewComponent.stories.tsx
   └── index.ts
   ```

3. CVA를 사용한 Variants 정의

4. TypeScript Props 타입 정의

5. forwardRef로 구현

6. Storybook 스토리 작성

7. Export 추가

### 2. 체크리스트

- [ ] TypeScript 타입 정의 완료
- [ ] CVA Variants 정의
- [ ] forwardRef 적용
- [ ] displayName 설정
- [ ] 접근성 속성 추가 (ARIA)
- [ ] Storybook 스토리 작성
- [ ] 반응형 대응 확인
- [ ] 다크 모드 확인

## 참고 사항

### 디자인 토큰 사용 우선순위

1. **Semantic 토큰 사용 (권장)**
   ```tsx
   // ✅ Good
   className="text-[var(--text-primary)] bg-[var(--background-primary)]"
   ```

2. **Primitive 토큰 사용**
   ```tsx
   // ⚠️ 특별한 경우에만
   className="text-[var(--color-gray-900)]"
   ```

3. **직접 색상 값 사용 (비권장)**
   ```tsx
   // ❌ Avoid
   className="text-gray-900"
   ```

### Auto Layout → Flexbox 변환

Figma의 Auto Layout은 CSS Flexbox로 변환됩니다:

```
Figma Auto Layout          →  CSS Flexbox
─────────────────────────────────────────
Vertical                   →  flex-col
Horizontal                 →  flex-row
gap: 16                    →  gap-4 (16px / 4 = 4)
padding: 24                →  p-6 (24px / 4 = 6)
```

### 성능 최적화

- `React.memo()` 사용 (필요시)
- `useMemo()`, `useCallback()` 활용
- 이미지는 Next.js `Image` 컴포넌트 사용
- 코드 스플리팅 (`dynamic import`)

## 문의 및 기여

컴포넌트 추가나 개선이 필요한 경우:

1. 이슈 생성
2. Figma 디자인 링크 첨부
3. 요구사항 상세 설명

---

**Last Updated:** 2026-01-19
