# Components Structure

Figma 디자인 시스템 사상을 기반으로 한 Atomic Design 구조입니다.

## 📁 디렉토리 구조

```
components/
├── primitives/     # Atoms - 가장 기본적인 UI 요소
│   ├── Button/
│   ├── Input/
│   ├── Badge/
│   ├── DropdownMenu/
│   ├── Card/
│   └── ...
├── compounds/      # Molecules - Primitives를 조합한 컴포넌트
│   ├── SearchBar/
│   ├── ListItem/
│   └── ...
├── patterns/       # Organisms - 복잡한 UI 패턴
│   ├── LoginForm/
│   ├── Header/
│   ├── Navigation/
│   └── ...
└── layouts/        # Templates - 페이지 레이아웃
    ├── AppLayout/
    ├── AuthLayout/
    └── ...
```

## 🎯 컴포넌트 작성 규칙

### 1. 네이밍 컨벤션
- 파일명: PascalCase (예: `Button.tsx`, `SearchBar.tsx`)
- 컴포넌트명: PascalCase (예: `Button`, `SearchBar`)
- Props 타입: `[ComponentName]Props` (예: `ButtonProps`)
- Variants 타입: `[ComponentName]Variants` (예: `ButtonVariants`)

### 2. 컴포넌트 구조
```tsx
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

// Variants 정의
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

// Props 타입 정의
export interface ComponentProps
  extends React.ComponentPropsWithoutRef<"element">,
    VariantProps<typeof componentVariants> {
  // 추가 props
}

// 컴포넌트 구현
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

### 3. Variants 정의 규칙
모든 컴포넌트는 최소한 다음 variants를 고려해야 합니다:
- `variant`: 스타일 변형 (default, primary, secondary 등)
- `size`: 크기 (sm, md, lg 등)
- `state`: 상태 (default, hover, focus, disabled 등)

### 4. 접근성 (Accessibility)
- 모든 인터랙티브 요소에 적절한 ARIA 속성 추가
- 키보드 네비게이션 지원
- 스크린 리더 호환성 고려

### 5. 반응형 대응
```tsx
// Tailwind CSS 반응형 클래스 사용
className="text-sm md:text-base lg:text-lg"

// Breakpoints
// sm: 375px  (mobile)
// md: 768px  (tablet)
// lg: 1024px (desktop/WebView max)
```

## 📝 컴포넌트 체크리스트

새 컴포넌트 작성 시 다음을 확인하세요:

- [ ] TypeScript 타입 정의 완료
- [ ] Variants 정의 (CVA 사용)
- [ ] forwardRef 적용
- [ ] displayName 설정
- [ ] 접근성 속성 추가
- [ ] Storybook 스토리 작성
- [ ] 단위 테스트 작성
- [ ] JSDoc 주석 추가

## 🎨 디자인 토큰 사용

```tsx
// CSS Variables 사용
style={{
  color: 'var(--text-primary)',
  backgroundColor: 'var(--background-primary)',
}}

// Tailwind 클래스 사용 (권장)
className="text-[var(--text-primary)] bg-[var(--background-primary)]"

// 또는 semantic color 클래스
className="text-foreground bg-background"
```

## 🔍 참고사항

- 컴포넌트는 가능한 한 작고 재사용 가능하게 작성
- Props는 명확하고 직관적으로 정의
- 외부 의존성 최소화
- Pure Component 지향 (Side Effect 최소화)
