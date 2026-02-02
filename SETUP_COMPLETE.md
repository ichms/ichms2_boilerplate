# 🎉 디자인 시스템 초기화 완료

Figma 디자인 시스템 사상을 기반으로 한 프로젝트 초기 설정이 완료되었습니다!

## ✅ 완료된 작업

### 1. 패키지 설치
- ✅ `clsx` - 조건부 클래스 처리
- ✅ `tailwind-merge` - Tailwind 클래스 병합
- ✅ `class-variance-authority` - 컴포넌트 Variants 관리
- ✅ `lucide-react` - 아이콘 라이브러리

### 2. 디자인 토큰 체계 구축
- ✅ Color Tokens (Primitive + Semantic)
- ✅ Typography Tokens
- ✅ Spacing Tokens (4px 기반)
- ✅ Border Radius Tokens
- ✅ Shadow Tokens
- ✅ Z-Index Tokens
- ✅ Transition Tokens
- ✅ 다크 모드 지원

**파일:** `@ichms/design-system/styles/globals.css`

### 3. Atomic Design 디렉토리 구조
```
src/
├── components/
│   ├── primitives/    # Atoms - Button, Input, Badge
│   ├── compounds/     # Molecules
│   ├── patterns/      # Organisms
│   └── layouts/       # Templates
├── lib/
│   └── utils/        # cn 함수
├── types/            # 공통 타입 정의
└── hooks/            # 커스텀 훅
```

### 4. 유틸리티 & 타입
- ✅ `cn()` 함수 - 클래스 병합 유틸리티
- ✅ 공통 컴포넌트 타입 정의
  - Size, Variant, ColorScheme
  - CommonProps, LoadingProps, DisabledProps
  - AccessibilityProps, DataProps
  - ResponsiveValue 등

### 5. shadcn/ui 설정
- ✅ `components.json` 생성
- ✅ `.shadcnrc.json` 설정
- ✅ Path aliases 설정
  - `@/components` → `src/components`
  - `@/lib` → `src/lib`
  - `@/types` → `src/types`
  - `@/hooks` → `src/hooks`

### 6. 기본 Primitive 컴포넌트

#### Button ✅
```tsx
import { Button } from "@/components/primitives";

<Button variant="primary" size="md">Click me</Button>
<Button variant="outline" leftIcon={<Icon />}>With Icon</Button>
<Button isLoading>Loading...</Button>
```

**Variants:**
- variant: default, primary, secondary, outline, ghost, link
- size: sm, md, lg

#### Input ✅
```tsx
import { Input } from "@/components/primitives";

<Input label="Email" type="email" required />
<Input error="Required field" />
<Input leftElement={<Icon />} />
```

**Features:**
- label, error, helperText 지원
- leftElement, rightElement 지원
- 접근성 완벽 지원 (ARIA)

#### Badge ✅
```tsx
import { Badge } from "@/components/primitives";

<Badge variant="primary">New</Badge>
<Badge variant="success" dot>Active</Badge>
```

**Variants:**
- variant: default, primary, secondary, success, warning, error, outline
- size: sm, md, lg

## 📚 다음 단계

### 1. Storybook 실행
```bash
npm run storybook
```
→ http://localhost:6006 에서 컴포넌트 확인 가능

### 2. 개발 서버 실행
```bash
npm run dev
```
→ http://localhost:3000

### 3. 추가 컴포넌트 만들기

#### Primitives (우선순위 높음)
- [ ] Checkbox
- [ ] Radio
- [ ] Switch
- [ ] Select
- [ ] Textarea
- [ ] Icon (래퍼)
- [ ] Avatar
- [ ] Skeleton

#### Compounds
- [ ] SearchBar (Input + Button)
- [ ] Card
- [ ] ListItem
- [ ] FormField

#### Patterns
- [ ] Header
- [ ] Navigation
- [ ] Footer
- [ ] Modal
- [ ] Dialog
- [ ] Dropdown

### 4. shadcn/ui 컴포넌트 추가
```bash
# 예시: Dialog 컴포넌트 추가
npx shadcn@latest add dialog

# 예시: Dropdown Menu 추가
npx shadcn@latest add dropdown-menu
```

컴포넌트는 자동으로 `src/components/primitives`에 설치됩니다.

### 5. 커스텀 훅 추가 (필요시)
```tsx
// src/hooks/use-media-query.ts
export function useMediaQuery(query: string) {
  // 반응형 처리를 위한 훅
}

// src/hooks/use-debounce.ts
export function useDebounce<T>(value: T, delay: number) {
  // 입력 디바운싱 훅
}
```

## 📖 문서

자세한 가이드는 다음 문서를 참고하세요:

- **`DESIGN_SYSTEM.md`** - 디자인 시스템 전체 가이드
- **`src/components/README.md`** - 컴포넌트 작성 가이드

## 🎨 디자인 토큰 사용 예시

### CSS Variables
```tsx
// Semantic 토큰 사용 (권장)
className="text-[var(--text-primary)] bg-[var(--background-primary)]"

// Border & Spacing
className="border-[var(--border-default)] p-[var(--spacing-4)]"
```

### Tailwind Classes
```tsx
// 반응형 디자인
className="text-sm md:text-base lg:text-lg"

// Spacing (4px 기반)
className="gap-4 p-6 mt-8"  // 16px, 24px, 32px
```

## 🧪 테스트

### Storybook Stories
모든 Primitive 컴포넌트에는 이미 Storybook 스토리가 작성되어 있습니다:

- `Button.stories.tsx` ✅
- `Input.stories.tsx` ✅
- `Badge.stories.tsx` ✅

### 단위 테스트 (Vitest)
```bash
# 테스트 실행
npm run test

# 커버리지 확인
npm run test:coverage
```

## 🎯 개발 워크플로우

### 1. 새 컴포넌트 작성
1. Figma 디자인 확인
2. `components/[category]/[Name]` 디렉토리 생성
3. CVA로 Variants 정의
4. TypeScript Props 정의
5. forwardRef로 구현
6. Storybook 스토리 작성
7. Export 추가

### 2. 체크리스트
- [ ] TypeScript 타입 정의
- [ ] CVA Variants 정의
- [ ] forwardRef & displayName
- [ ] 접근성 (ARIA) 속성
- [ ] Storybook 스토리
- [ ] 반응형 대응
- [ ] 다크 모드 확인

## 🔍 참고 사항

### Breakpoints
- **Mobile**: 375px (기준)
- **Tablet**: 768px
- **Desktop**: 1024px (WebView 최대)

### Z-Index 레이어
```
1000 - Dropdown
1100 - Sticky
1200 - Fixed
1300 - Modal Backdrop
1400 - Modal
1500 - Popover
1600 - Tooltip
```

### 색상 시스템
- **Primitive Colors**: 직접 사용 지양
- **Semantic Colors**: 권장 (`--text-primary`, `--background-primary` 등)

## 🚀 프로덕션 빌드

```bash
# 빌드
npm run build

# 프로덕션 서버 실행
npm start
```

## 💡 팁

1. **컴포넌트 import 단순화**
   ```tsx
   // ✅ Good
   import { Button, Input, Badge } from "@/components/primitives";
   
   // ❌ Avoid
   import { Button } from "@/components/primitives/Button";
   ```

2. **cn 함수 활용**
   ```tsx
   // Variants + Custom 클래스 병합
   className={cn(
     componentVariants({ variant, size }),
     "custom-class",
     condition && "conditional-class"
   )}
   ```

3. **디자인 토큰 우선**
   ```tsx
   // ✅ Semantic token
   bg-[var(--background-primary)]
   
   // ⚠️ Primitive token (특별한 경우)
   bg-[var(--color-gray-50)]
   
   // ❌ 직접 색상 (비권장)
   bg-gray-50
   ```

---

**설정 완료일:** 2026-01-19

모든 준비가 완료되었습니다! 🎉
이제 Figma 디자인을 기반으로 컴포넌트를 추가하고 프로젝트를 개발하시면 됩니다.

질문이나 도움이 필요하면 언제든지 문의해주세요! 🚀
