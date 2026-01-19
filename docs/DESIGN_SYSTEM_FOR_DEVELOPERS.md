# 디자인 시스템 가이드 - 개발자용

> 프론트엔드 개발자를 위한 컴포넌트 개발 및 디자인 토큰 관리 가이드

## 📋 목차

1. [초기 설정](#1-초기-설정)
2. [일상 작업 프로세스](#2-일상-작업-프로세스)
3. [컴포넌트 개발 가이드](#3-컴포넌트-개발-가이드)
4. [코드 작성 규칙](#4-코드-작성-규칙)
5. [체크리스트](#5-체크리스트)

---

## 1. 초기 설정

### 1.1 디자인 토큰 정의 (globals.css)

**위치**: `src/app/globals.css`

**핵심 원칙**: 
- ✅ `globals.css`가 **진실의 원천** (Single Source of Truth)
- ✅ 모든 스타일은 CSS Variables로 정의
- ✅ 하드코딩된 값 사용 금지

**토큰 구조**:

```css
:root {
  /* Primitive Colors (원시값) */
  --color-primary-500: #00C76C;
  --color-gray-900: #111827;
  
  /* Semantic Colors (의미값) */
  --background-primary: var(--color-gray-50);
  --text-primary: var(--color-gray-900);
  --border-focus: var(--color-primary-500);
  
  /* Typography */
  --font-size-base: 1rem;
  --font-weight-medium: 500;
  --line-height-normal: 1.5;
  
  /* Spacing (4px 기반) */
  --spacing-4: 16px;
  
  /* Border Radius */
  --radius-lg: 8px;
}
```

**전체 토큰 목록**: `src/app/globals.css` 파일 참조

---

## 2. 일상 작업 프로세스

### 2.1 디자이너 → 개발자 협업 워크플로우

```
1. 디자이너가 Figma에서 디자인 완성
   └── 새 토큰 필요 시 → 토큰 변경 요청서 작성

2. 개발자가 토큰 검토
   ├── 기존 토큰 재사용 가능? → 그대로 사용
   └── 새 토큰 필요? → globals.css에 추가

3. 컴포넌트 개발
   ├── CVA로 variants 정의
   ├── CSS Variables 사용
   └── 접근성 구현

4. PR 생성 및 리뷰

5. 머지 후 디자이너에게 알림
```

### 2.2 토큰 수정 워크플로우

#### Case A: 기존 토큰 값 변경

```bash
# 1. globals.css 수정
--color-primary-500: #00A85D;  # 변경

# 2. 개발 서버에서 자동 반영 확인
npm run dev

# 3. 영향받는 컴포넌트 시각적 확인
# - http://localhost:3000
# - npm run storybook

# 4. 커밋
git add src/app/globals.css
git commit -m "chore: update primary color"
```

#### Case B: 새 토큰 추가

```css
/* globals.css */
:root {
  /* Success Colors - NEW */
  --color-success-50: #F0FDF4;
  --color-success-600: #16A34A;
  --color-success-700: #15803D;
}
```

```tsx
// 컴포넌트에서 즉시 사용 가능
const badgeVariants = cva("...", {
  variants: {
    variant: {
      success: "bg-[var(--color-success-50)] text-[var(--color-success-700)]",
    },
  },
});
```

---

## 3. 컴포넌트 개발 가이드

### 3.1 개발 체크리스트

```
[ ] 1. Figma 디자인 확인
    - 사용된 색상/토큰 확인
    - Variants 목록 확인
    
[ ] 2. 토큰 매핑
    - 필요한 토큰이 globals.css에 있는지 확인
    - 없으면 추가
    
[ ] 3. 컴포넌트 구현
    - CVA로 variants 정의
    - forwardRef 패턴 사용
    - TypeScript Props 정의
    
[ ] 4. 접근성 체크
    - 시맨틱 HTML
    - ARIA 속성
    - 키보드 네비게이션
```

### 3.2 컴포넌트 템플릿

```tsx
// components/primitives/[ComponentName]/[ComponentName].tsx
import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

// 1. Variants 정의
const componentVariants = cva(
  // Base styles - CSS Variables 사용
  "inline-flex items-center justify-center rounded-[var(--radius-md)] transition-colors",
  {
    variants: {
      variant: {
        default: "bg-[var(--background-secondary)] text-[var(--text-primary)]",
        primary: "bg-[var(--color-primary-600)] text-white hover:bg-[var(--color-primary-700)]",
      },
      size: {
        sm: "h-8 px-3 text-[var(--font-size-sm)]",
        md: "h-10 px-4 text-[var(--font-size-base)]",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  }
)

// 2. Props Interface
export interface ComponentProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof componentVariants> {}

// 3. Component
const Component = React.forwardRef<HTMLButtonElement, ComponentProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(componentVariants({ variant, size, className }))}
        {...props}
      />
    )
  }
)
Component.displayName = "Component"

export { Component, componentVariants }
```

### 3.3 CVA (Class Variance Authority) 사용법

**기본 구조**:

```tsx
const buttonVariants = cva(
  // Base styles (모든 variant에 공통)
  [
    "inline-flex items-center justify-center gap-2",
    "font-medium transition-all",
    "focus-visible:outline-none focus-visible:ring-2",
    "disabled:pointer-events-none disabled:opacity-50",
  ],
  {
    variants: {
      // variant: 스타일 종류
      variant: {
        primary: "bg-[var(--color-primary-600)] text-white",
        secondary: "bg-[var(--background-secondary)]",
      },
      // size: 크기
      size: {
        sm: "h-8 px-3 text-[var(--font-size-sm)]",
        md: "h-10 px-4 text-[var(--font-size-base)]",
      },
    },
    // compoundVariants: 조합별 특수 스타일
    compoundVariants: [
      {
        variant: "primary",
        size: "sm",
        class: "font-semibold", // primary + sm일 때만
      },
    ],
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
)
```

### 3.4 forwardRef 패턴

**올바른 예시**:

```tsx
import * as React from "react"

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(buttonVariants({ variant, size, className }))}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"  // DevTools에서 이름 표시

export { Button }
```

**왜 forwardRef를 사용하나?**
- 부모 컴포넌트에서 DOM 요소에 직접 접근 가능
- 예: focus(), scroll(), measure 등

---

## 4. 코드 작성 규칙

### 4.1 CSS Variables 사용 패턴

#### ✅ 올바른 사용

```tsx
// Tailwind arbitrary values로 CSS Variables 사용
className="bg-[var(--background-primary)] text-[var(--text-primary)]"
className="rounded-[var(--radius-lg)] p-[var(--spacing-4)]"

// CVA에서 사용
variants: {
  variant: {
    primary: "bg-[var(--color-primary-600)] hover:bg-[var(--color-primary-700)]",
  },
}
```

#### ❌ 잘못된 사용

```tsx
// 하드코딩된 값 (토큰 무시)
className="bg-blue-600"         // ❌
className="p-4"                 // ❌ 토큰 있으면 사용
className="rounded-lg"          // ❌ 토큰 있으면 사용

// 올바른 예
className="bg-[var(--color-primary-600)]"  // ✅
className="p-[var(--spacing-4)]"           // ✅
className="rounded-[var(--radius-lg)]"     // ✅
```

### 4.2 접근성 (Accessibility)

#### 시맨틱 HTML

```tsx
// ✅ 올바른 예
<button type="button">클릭</button>
<nav><a href="/about">About</a></nav>
<h1>제목</h1>

// ❌ 잘못된 예
<div onClick={handleClick}>클릭</div>  // button 사용
<div>링크</div>  // a 태그 사용
<div className="text-2xl font-bold">제목</div>  // h1 사용
```

#### ARIA 속성

```tsx
// 올바른 예
<button
  aria-label="메뉴 열기"
  aria-expanded={isOpen}
  aria-controls="menu"
>
  <MenuIcon aria-hidden="true" />
</button>

<input
  aria-invalid={!!error}
  aria-describedby={error ? "error-msg" : undefined}
/>
```

#### 키보드 네비게이션

```tsx
const handleKeyDown = (e: React.KeyboardEvent) => {
  switch (e.key) {
    case "Enter":
    case " ":
      e.preventDefault()
      handleClick()
      break
    case "Escape":
      handleClose()
      break
  }
}

<div
  role="button"
  tabIndex={0}
  onKeyDown={handleKeyDown}
  onClick={handleClick}
>
  Custom Button
</div>
```

#### Focus 상태

```tsx
// 올바른 예 - 명확한 focus 표시
const buttonVariants = cva([
  "focus-visible:outline-none",
  "focus-visible:ring-2",
  "focus-visible:ring-[var(--color-primary-500)]",
  "focus-visible:ring-offset-2",
])

// 잘못된 예 - focus 제거
className="outline-none"  // ❌
```

### 4.3 TypeScript Props 정의

```tsx
// ✅ 명확한 타입 정의
export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  helperText?: string
  required?: boolean
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, helperText, required, leftIcon, rightIcon, ...props }, ref) => {
    return (
      <div>
        {label && (
          <label>
            {label}
            {required && <span className="text-[var(--color-error-600)]">*</span>}
          </label>
        )}
        
        <div className="relative">
          {leftIcon && <div className="absolute left-3">{leftIcon}</div>}
          
          <input
            ref={ref}
            aria-invalid={!!error}
            {...props}
          />
          
          {rightIcon && <div className="absolute right-3">{rightIcon}</div>}
        </div>
        
        {error && <p id="error-msg">{error}</p>}
        {helperText && !error && <p>{helperText}</p>}
      </div>
    )
  }
)
```

---

## 5. 체크리스트

### 5.1 컴포넌트 개발 체크리스트

```
개발 전
[ ] Figma 디자인 확인
[ ] 필요한 토큰 확인 (있으면 사용, 없으면 추가)
[ ] 컴포넌트 variants 목록 작성

개발 중
[ ] CVA로 variants 정의
[ ] CSS Variables로 스타일링
[ ] Props interface 정의
[ ] forwardRef 패턴 적용
[ ] displayName 설정

접근성
[ ] 시맨틱 HTML 사용
[ ] ARIA 속성 적용
[ ] 키보드 네비게이션 지원
[ ] Focus 상태 시각화

테스트
[ ] 모든 variants 시각적 확인
[ ] 반응형 확인 (375px / 768px / 1024px)
[ ] 다크모드 확인
[ ] 인터랙션 상태 (hover/focus/active) 확인

문서화 (옵션)
[ ] Storybook 스토리 작성
[ ] Props 문서화
```

### 5.2 토큰 변경 체크리스트

```
변경 전
[ ] 변경 이유 명확화
[ ] 영향받는 컴포넌트 파악
[ ] 디자이너와 협의 완료

변경 중
[ ] globals.css 수정
[ ] Git commit message 명확히 작성

변경 후
[ ] 개발 서버에서 시각적 확인
[ ] 영향받는 페이지/컴포넌트 전체 확인
[ ] Storybook 확인 (있다면)
[ ] 디자이너에게 변경사항 알림
```

### 5.3 접근성 체크리스트

```
[ ] 키보드만으로 모든 기능 사용 가능
[ ] Tab 순서가 논리적
[ ] Focus 표시가 명확하게 보임
[ ] 스크린 리더로 테스트 (VoiceOver / NVDA)
[ ] 색상 대비 4.5:1 이상 (텍스트)
[ ] 색상 대비 3:1 이상 (UI 컴포넌트)
[ ] 모든 form 요소에 label 연결
[ ] 에러 메시지가 명확하고 접근 가능
```

---

## 6. 자주 묻는 질문 (FAQ)

### Q1: 디자이너가 Figma에서 색상을 변경했는데, 코드에 반영하려면?

**A**: 
1. 디자이너가 "토큰 변경 요청서" 작성 (Slack, 이슈)
2. 개발자가 globals.css 수정
3. PR 생성 및 리뷰
4. 머지 후 디자이너에게 반영 완료 알림

### Q2: Figma의 색상 이름과 코드의 CSS Variable 이름이 다르면?

**A**: 
- 코드의 CSS Variable 이름을 따릅니다 (코드가 진실의 원천)
- Figma에서 색상 이름은 참고용
- 매핑 테이블 문서화 권장

### Q3: Storybook 없이도 가능한가?

**A**: 
- 네, Storybook은 **옵션**입니다
- `npm run dev`만으로도 충분히 작업 가능
- 하지만 Storybook이 있으면 컴포넌트 확인이 훨씬 편리

### Q4: Tailwind 클래스 vs CSS Variables?

**A**:
- ✅ CSS Variables 사용: 토큰으로 관리되는 값 (색상, spacing, radius)
- ✅ Tailwind 클래스 사용: 레이아웃, 구조 (flex, grid, relative)
- ❌ 하드코딩 금지: `bg-blue-600` 대신 `bg-[var(--color-primary-600)]`

---

## 7. 요약

### 핵심 원칙

```
1. globals.css = 진실의 원천
2. CSS Variables로 토큰 관리
3. 하드코딩된 값 사용 금지
4. CVA + forwardRef 패턴 사용
5. 접근성 준수 (WCAG 2.1 AA)
```

### 데일리 워크플로우

```
1. 디자이너 → 토큰 요청
2. 개발자 → 토큰 검토/추가
3. 개발자 → 컴포넌트 개발
4. 개발자 → PR 생성
5. 머지 후 알림
```

### 성공 기준

- ✅ 모든 컴포넌트가 CSS Variables 사용
- ✅ 하드코딩된 색상/값 0개
- ✅ WCAG 2.1 AA 기준 준수
- ✅ forwardRef + displayName 설정
- ✅ TypeScript Props 완벽 정의

---

**관련 문서**:
- [디자이너용 가이드](./DESIGN_SYSTEM_FOR_DESIGNERS.md)
- [전체 토큰 목록](../src/app/globals.css)
- [컴포넌트 예시](../src/components/primitives/Button/)
