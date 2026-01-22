# ICHMS2 Boilerplate

Figma 디자인 시스템 사상을 기반으로 한 Next.js 16+ 프로젝트 보일러플레이트입니다.

## 🎨 기술 스택

| 구분 | 스택 |
|------|------|
| Framework | Next.js 16+ (App Router) |
| Styling | Tailwind CSS v4+ |
| UI Library | shadcn/ui (Base) |
| Component Variants | class-variance-authority (CVA) |
| Documentation | Storybook 10+ |
| Testing | Vitest + Playwright |
| 배포 형태 | WebView |

## 🚀 시작하기

### 필수 요구사항

- Node.js 20.19+ 또는 22.12+
- npm 10+

### 설치 및 실행

```bash
# Node 버전 전환 (nvm 사용 시)
nvm use

# 의존성 설치
npm install

# 개발 서버 실행
npm run dev
```

개발 서버: http://localhost:3000

### Storybook 실행

```bash
# Storybook 개발 서버
npm run storybook
```

Storybook: http://localhost:6006

## 📁 프로젝트 구조

```
src/
├── app/                    # Next.js App Router
│   ├── globals.css        # 디자인 토큰 & 전역 스타일
│   ├── layout.tsx
│   └── page.tsx
├── components/            # 컴포넌트 (Atomic Design)
│   ├── primitives/       # Atoms (Button, Input, Badge)
│   │   └── Button/
│   │       ├── Button.tsx
│   │       ├── Button.stories.tsx  ← Co-location
│   │       └── index.ts
│   ├── compounds/        # Molecules
│   ├── patterns/         # Organisms
│   └── layouts/          # Templates
├── lib/
│   └── utils/            # 유틸리티 함수 (cn 등)
├── types/                # TypeScript 타입 정의
├── hooks/                # 커스텀 훅
└── stories/              # Storybook 문서 (MDX)
```

## 🎯 주요 특징

### 1. 디자인 토큰 시스템
- Primitive & Semantic 색상 토큰
- 타이포그래피 토큰 (Font size, weight, line height)
- 스페이싱 토큰 (4px 기반)
- 다크 모드 자동 지원
- **Figma 동기화 지원** - `globals.css` → Tokens Studio JSON

### 2. Atomic Design 구조
- **Primitives**: Button, Input, Badge 등 기본 컴포넌트
- **Compounds**: 조합 컴포넌트 (준비됨)
- **Patterns**: 복잡한 UI 패턴 (준비됨)
- **Layouts**: 레이아웃 템플릿 (준비됨)

### 3. Co-location 방식
- 컴포넌트와 Storybook 파일이 같은 폴더에 위치
- 유지보수 용이, 파일 찾기 쉬움
- **프로덕션 빌드에서 자동 제외** ✅

### 4. 접근성 우선
- WCAG 2.1 AA 기준 준수
- 키보드 네비게이션 지원
- ARIA 속성 완벽 적용
- 스크린 리더 호환

### 5. TypeScript 완벽 지원
- 모든 컴포넌트 타입 정의
- Props 타입 자동 완성
- 컴파일 타임 에러 체크

## 📝 스크립트

```bash
# 개발
npm run dev              # Next.js 개발 서버
npm run storybook        # Storybook 실행

# 빌드
npm run build            # Next.js 프로덕션 빌드
npm run build-storybook  # Storybook 정적 빌드
npm run storybook:build  # Storybook 빌드 (명시적)
npm run storybook:serve  # 빌드된 Storybook 로컬 확인

# 배포
npm run storybook:deploy # Storybook 빌드 + 배포 안내

# 디자인 토큰
npm run export:tokens-studio  # CSS Variables → Figma Tokens Studio JSON

# 린트
npm run lint             # ESLint 실행

# 테스트 (향후 추가)
npm run test             # Vitest 실행
```

## 🎨 컴포넌트 사용 예시

### Primitives (기본 컴포넌트)

```tsx
import { 
  Button, 
  Input, 
  Badge,
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/primitives";

export default function Example() {
  return (
    <div className="p-6 space-y-4">
      <Badge variant="primary">New Feature</Badge>
      
      <Input 
        label="Email" 
        type="email" 
        required 
        placeholder="your@email.com" 
      />
      
      <Button variant="primary" size="lg">
        Get Started
      </Button>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline">Options</Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem>Profile</DropdownMenuItem>
          <DropdownMenuItem>Settings</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
```

### Patterns (복잡한 UI 패턴)

```tsx
import { LoginForm } from "@/components/patterns";

export default function LoginPage() {
  return (
    <LoginForm
      showSocialLogin
      onSubmit={async (data) => {
        const result = await login(data.email, data.password);
        if (result.success) {
          router.push('/dashboard');
        }
      }}
      onSocialLogin={async (provider) => {
        await signInWithProvider(provider);
      }}
    />
  );
}
```

## 🎨 Figma 연동

이 프로젝트는 **Code as Single Source of Truth** 방식을 사용합니다.

### 워크플로우

```
globals.css (코드)
    ↓
npm run export:tokens-studio
    ↓
tokens-studio.json 생성
    ↓
Figma Tokens Studio 플러그인으로 Import
```

### 디자이너와 협업

1. **디자이너**: Figma에서 디자인 완성 → 새 토큰 필요 시 요청
2. **개발자**: `globals.css` 수정 → 토큰 추가
3. **개발자**: `npm run export:tokens-studio` 실행
4. **디자이너**: `tokens-studio.json` 받아서 Figma에 Import

**자세한 내용**: [디자이너용 가이드](./docs/DESIGN_SYSTEM_FOR_DESIGNERS.md)

---

## 📚 문서

### 디자인 시스템 가이드
- **[개발자용 가이드](./docs/DESIGN_SYSTEM_FOR_DEVELOPERS.md)** - ⭐ 컴포넌트 개발, 토큰 관리, 접근성 (필독)
- **[디자이너용 가이드](./docs/DESIGN_SYSTEM_FOR_DESIGNERS.md)** - 🎨 Figma 작업, Auto Layout, 토큰 동기화

### 컴포넌트
- **[src/components/README.md](./src/components/README.md)** - 컴포넌트 작성 규칙

## 🔧 빌드 최적화

### Storybook 파일 빌드 제외

이 프로젝트는 Co-location 방식을 사용하지만, `.stories.tsx` 파일은 프로덕션 빌드에서 자동으로 제외됩니다.

**설정 파일:**
- `next.config.ts` - Webpack ignore-loader 사용
- `tsconfig.json` - TypeScript 컴파일 제외

**확인 방법:**
```bash
npm run build
# .next/static 폴더에 *.stories.* 파일이 없어야 함
```

## 🌈 반응형 Breakpoints

```css
/* Mobile First 접근 */
--breakpoint-sm: 375px   /* Mobile (기준) */
--breakpoint-md: 768px   /* Tablet */
--breakpoint-lg: 1024px  /* Desktop (WebView 최대) */
```

**사용 예시:**
```tsx
className="text-sm md:text-base lg:text-lg"
```

## 🎯 다음 단계

### 완료된 컴포넌트

**Primitives (Atoms)**
- [x] Button - 기본 버튼 (CVA + 디자인 토큰)
- [x] Input - 입력 필드 (CVA + 디자인 토큰)
- [x] Badge - 배지 (CVA + 디자인 토큰)
- [x] Card - 카드 (CVA + 디자인 토큰)
- [x] DropdownMenu - 드롭다운 메뉴 (Radix UI + CVA + 디자인 토큰)

**Compounds (Molecules)**
- [x] EmptyState - 빈 상태 표시 (Icon + Title + Description + Actions)

**Patterns (Organisms)**
- [x] LoginForm - 로그인 폼 (완전한 기능, 소셜 로그인 지원)

**Layouts (Templates)**
- [x] AppLayout - 기본 앱 레이아웃
- [x] AuthLayout - 인증 레이아웃
- [x] DashboardLayout - 대시보드 레이아웃

### 추가할 컴포넌트
- [ ] Checkbox, Radio, Switch
- [ ] Select, Textarea
- [ ] Avatar, Skeleton
- [ ] Icon (래퍼)

### shadcn/ui 컴포넌트 추가 방법
```bash
# 기본 추가 후 디자인 토큰 및 CVA 적용 필요
npx shadcn@latest add dialog
npx shadcn@latest add toast
npx shadcn@latest add popover
```

## 🤝 기여

이슈 생성 시:
1. 요구사항 상세 설명
2. 스크린샷 또는 목업 첨부
3. 관련 디자인 참고 자료 (선택)

## 📄 라이선스

Private

---

**Last Updated:** 2026-01-19
